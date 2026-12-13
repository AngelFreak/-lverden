package main

import (
	"bytes"
	"compress/gzip"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io/fs"
	"mime"
	"net/http"
	"path"
	"regexp"
	"sort"
	"strconv"
	"strings"
)

// asset is one embedded file, prepared once at startup.
type asset struct {
	body     []byte
	br       []byte // production Brotli sidecar
	gz       []byte // nil when compression would not help
	ctype    string
	version  string // short content hash, used as ?v= cache-buster
	etag     string
	etagGzip string
}

// assetServer serves an fs.FS from memory with three things http.FileServer
// cannot do for go:embed files (which carry no modtime):
//   - fingerprinting: references in .html/.css get ?v=<hash>, and a request
//     with the matching hash is cached for a year as immutable;
//   - validators: every response has a strong ETag, so revalidation is a 304;
//   - gzip: text assets are pre-compressed once.
type assetServer struct {
	files map[string]*asset
}

// Matches href="…" / src="…" in HTML and url(…) in CSS. Group 2 is the URL.
var (
	htmlRefRe = regexp.MustCompile(`((?:href|src)=")([^"]+)(")`)
	cssRefRe  = regexp.MustCompile(`(url\(\s*['"]?)([^'")]+)(['"]?\s*\))`)
)

var compressible = map[string]bool{
	".html": true, ".css": true, ".js": true, ".json": true, ".svg": true, ".txt": true,
}

func newAssetServer(fsys fs.FS) (*assetServer, error) {
	raw := map[string][]byte{}
	err := fs.WalkDir(fsys, ".", func(p string, d fs.DirEntry, err error) error {
		if err != nil || d.IsDir() {
			return err
		}
		b, err := fs.ReadFile(fsys, p)
		if err != nil {
			return fmt.Errorf("read %s: %w", p, err)
		}
		raw[p] = b
		return nil
	})
	if err != nil {
		return nil, err
	}
	if _, ok := raw["index.html"]; !ok {
		return nil, fmt.Errorf("asset root has no index.html")
	}

	s := &assetServer{files: map[string]*asset{}}
	// Rewriting a file changes its hash, so hash in dependency order:
	// leaves first, then CSS (points at fonts/images), then HTML (points at CSS/JS).
	rank := func(p string) int {
		switch path.Ext(p) {
		case ".html":
			return 2
		case ".css":
			return 1
		}
		return 0
	}
	paths := make([]string, 0, len(raw))
	for p := range raw {
		paths = append(paths, p)
	}
	sort.Slice(paths, func(i, j int) bool {
		if rank(paths[i]) != rank(paths[j]) {
			return rank(paths[i]) < rank(paths[j])
		}
		return paths[i] < paths[j]
	})

	for _, p := range paths {
		if strings.HasSuffix(p, ".br") {
			continue
		}
		body := raw[p]
		switch path.Ext(p) {
		case ".html":
			body = s.rewrite(body, htmlRefRe, path.Dir(p))
		case ".css":
			body = s.rewrite(body, cssRefRe, path.Dir(p))
		}
		a, err := prepare(p, body)
		if err != nil {
			return nil, err
		}
		a.br = raw[p+".br"]
		s.files[p] = a
	}
	return s, nil
}

// rewrite appends ?v=<hash> to every relative reference that resolves to an
// already-prepared file. Absolute URLs, fragments and unknown paths are untouched.
func (s *assetServer) rewrite(body []byte, re *regexp.Regexp, dir string) []byte {
	return re.ReplaceAllFunc(body, func(m []byte) []byte {
		g := re.FindSubmatch(m)
		ref := string(g[2])
		if ref == "" || strings.ContainsAny(ref, ":?#") || strings.HasPrefix(ref, "/") {
			return m
		}
		a, ok := s.files[path.Clean(path.Join(dir, ref))]
		if !ok {
			return m
		}
		return []byte(string(g[1]) + ref + "?v=" + a.version + string(g[3]))
	})
}

func prepare(p string, body []byte) (*asset, error) {
	sum := sha256.Sum256(body)
	version := hex.EncodeToString(sum[:])[:12]
	ext := path.Ext(p)
	ctype := mime.TypeByExtension(ext)
	if ext == ".woff2" {
		ctype = "font/woff2" // not in every system mime table
	}
	if ctype == "" {
		ctype = "application/octet-stream"
	}
	a := &asset{body: body, ctype: ctype, version: version, etag: `"` + version + `"`}
	if compressible[ext] && len(body) > 512 {
		var buf bytes.Buffer
		zw, _ := gzip.NewWriterLevel(&buf, gzip.BestCompression)
		if _, err := zw.Write(body); err != nil {
			return nil, fmt.Errorf("gzip %s: %w", p, err)
		}
		if err := zw.Close(); err != nil {
			return nil, fmt.Errorf("gzip %s: %w", p, err)
		}
		if buf.Len() < len(body) {
			a.gz = buf.Bytes()
			a.etagGzip = `"` + version + `-gz"`
		}
	}
	return a, nil
}

func (s *assetServer) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet && r.Method != http.MethodHead {
		w.Header().Set("Allow", "GET, HEAD")
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	p := strings.TrimPrefix(path.Clean("/"+r.URL.Path), "/")
	if p == "" {
		p = "index.html"
	}
	a, ok := s.files[p]
	if !ok {
		http.NotFound(w, r)
		return
	}

	h := w.Header()
	h.Set("Content-Type", a.ctype)
	h.Set("X-Content-Type-Options", "nosniff")
	if v := r.URL.Query().Get("v"); v != "" && v == a.version {
		h.Set("Cache-Control", "public, max-age=31536000, immutable")
	} else {
		h.Set("Cache-Control", "no-cache")
	}

	body, etag := a.body, a.etag
	if a.gz != nil || a.br != nil {
		h.Add("Vary", "Accept-Encoding")
		br, gz := quality(r, "br"), quality(r, "gzip")
		switch {
		case a.br != nil && br > 0 && (a.gz == nil || br >= gz):
			body, etag = a.br, `"`+a.version+`-br"`
			h.Set("Content-Encoding", "br")
		case a.gz != nil && gz > 0:
			body, etag = a.gz, a.etagGzip
			h.Set("Content-Encoding", "gzip")
		}
	}
	h.Set("ETag", etag)
	if inm := r.Header.Get("If-None-Match"); inm != "" && etagMatches(inm, etag) {
		w.WriteHeader(http.StatusNotModified)
		return
	}
	h.Set("Content-Length", fmt.Sprint(len(body)))
	if r.Method == http.MethodHead {
		return
	}
	w.Write(body)
}

func quality(r *http.Request, coding string) float64 {
	for _, part := range strings.Split(r.Header.Get("Accept-Encoding"), ",") {
		enc, params, _ := strings.Cut(strings.TrimSpace(part), ";")
		if !strings.EqualFold(strings.TrimSpace(enc), coding) {
			continue
		}
		q := 1.0
		if v, ok := strings.CutPrefix(strings.ReplaceAll(params, " ", ""), "q="); ok {
			if f, err := strconv.ParseFloat(v, 64); err == nil {
				q = f
			}
		}
		return q
	}
	return 0
}

func etagMatches(header, etag string) bool {
	for _, t := range strings.Split(header, ",") {
		t = strings.TrimPrefix(strings.TrimSpace(t), "W/")
		if t == "*" || t == etag {
			return true
		}
	}
	return false
}

// newWebServer builds the handler for the embedded web/ directory.
func newWebServer() (*assetServer, error) {
	sub, err := fs.Sub(webFS, "web")
	if err != nil {
		return nil, err
	}
	return newAssetServer(sub)
}
