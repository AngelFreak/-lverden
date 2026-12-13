package main

import (
	"bytes"
	"compress/gzip"
	"io"
	"net/http"
	"net/http/httptest"
	"regexp"
	"strings"
	"testing"
	"testing/fstest"
)

func testFS() fstest.MapFS {
	return fstest.MapFS{
		"index.html":    {Data: []byte(`<!doctype html><link rel="stylesheet" href="css/a.css"><link rel="preload" href="fonts/f.woff2" as="font"><script defer src="js/app.js"></script><a href="#top">x</a><a href="https://example.com/js/app.js">ext</a>`)},
		"css/a.css":     {Data: []byte(`@font-face{src:url(../fonts/f.woff2) format("woff2")} body{background:url("../img/missing.png")} ` + strings.Repeat("a{color:red}", 200))},
		"js/app.js":     {Data: []byte(strings.Repeat("console.log('hi');", 100))},
		"fonts/f.woff2": {Data: []byte("wOF2-binary")},
	}
}

func newTestServer(t *testing.T) *assetServer {
	t.Helper()
	s, err := newAssetServer(testFS())
	if err != nil {
		t.Fatalf("newAssetServer: %v", err)
	}
	return s
}

func get(s http.Handler, path string, hdr map[string]string) *httptest.ResponseRecorder {
	req := httptest.NewRequest(http.MethodGet, path, nil)
	for k, v := range hdr {
		req.Header.Set(k, v)
	}
	rec := httptest.NewRecorder()
	s.ServeHTTP(rec, req)
	return rec
}

var versionRe = regexp.MustCompile(`css/a\.css\?v=([0-9a-f]{12})`)

func TestIndexIsServedAtRootAndNeverCachedBlindly(t *testing.T) {
	rec := get(newTestServer(t), "/", nil)
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200", rec.Code)
	}
	if got := rec.Header().Get("Cache-Control"); got != "no-cache" {
		t.Errorf("Cache-Control = %q, want no-cache", got)
	}
	if got := rec.Header().Get("Content-Type"); !strings.HasPrefix(got, "text/html") {
		t.Errorf("Content-Type = %q, want text/html", got)
	}
}

func TestIndexReferencesAreFingerprinted(t *testing.T) {
	body := get(newTestServer(t), "/", nil).Body.String()
	for _, want := range []string{"css/a.css?v=", "js/app.js?v=", "fonts/f.woff2?v="} {
		if !strings.Contains(body, want) {
			t.Errorf("index.html missing %q in %s", want, body)
		}
	}
	if !strings.Contains(body, `href="https://example.com/js/app.js"`) {
		t.Errorf("external URL was rewritten: %s", body)
	}
	if !strings.Contains(body, `href="#top"`) {
		t.Errorf("fragment link was rewritten: %s", body)
	}
}

func TestCSSURLsAreFingerprintedRelativeToTheStylesheet(t *testing.T) {
	body := get(newTestServer(t), "/css/a.css", nil).Body.String()
	if !strings.Contains(body, "url(../fonts/f.woff2?v=") {
		t.Errorf("font url not fingerprinted: %.120s", body)
	}
	if !strings.Contains(body, `url("../img/missing.png")`) {
		t.Errorf("unknown url should be left alone: %.200s", body)
	}
}

func TestVersionedRequestIsImmutable(t *testing.T) {
	s := newTestServer(t)
	m := versionRe.FindStringSubmatch(get(s, "/", nil).Body.String())
	if m == nil {
		t.Fatal("no versioned css reference in index")
	}
	rec := get(s, "/css/a.css?v="+m[1], nil)
	if got := rec.Header().Get("Cache-Control"); !strings.Contains(got, "immutable") {
		t.Errorf("Cache-Control = %q, want immutable for matching version", got)
	}
}

func TestStaleOrMissingVersionIsRevalidated(t *testing.T) {
	s := newTestServer(t)
	for _, p := range []string{"/css/a.css", "/css/a.css?v=000000000000"} {
		if got := get(s, p, nil).Header().Get("Cache-Control"); got != "no-cache" {
			t.Errorf("%s: Cache-Control = %q, want no-cache", p, got)
		}
	}
}

func TestMatchingETagReturns304(t *testing.T) {
	s := newTestServer(t)
	etag := get(s, "/js/app.js", nil).Header().Get("ETag")
	if etag == "" {
		t.Fatal("no ETag")
	}
	rec := get(s, "/js/app.js", map[string]string{"If-None-Match": etag})
	if rec.Code != http.StatusNotModified {
		t.Errorf("status = %d, want 304", rec.Code)
	}
	if rec.Body.Len() != 0 {
		t.Errorf("304 carried a body of %d bytes", rec.Body.Len())
	}
}

func TestTextAssetsAreGzippedWhenAccepted(t *testing.T) {
	s := newTestServer(t)
	plain := get(s, "/js/app.js", nil)
	gz := get(s, "/js/app.js", map[string]string{"Accept-Encoding": "br, gzip"})
	if gz.Header().Get("Content-Encoding") != "gzip" {
		t.Fatalf("Content-Encoding = %q, want gzip", gz.Header().Get("Content-Encoding"))
	}
	if !strings.Contains(gz.Header().Get("Vary"), "Accept-Encoding") {
		t.Errorf("Vary = %q, want Accept-Encoding", gz.Header().Get("Vary"))
	}
	r, err := gzip.NewReader(gz.Body)
	if err != nil {
		t.Fatal(err)
	}
	got, _ := io.ReadAll(r)
	if !bytes.Equal(got, plain.Body.Bytes()) {
		t.Error("gzip body does not decompress to the plain body")
	}
	if gz.Header().Get("ETag") == plain.Header().Get("ETag") {
		t.Error("gzip and identity representations share an ETag")
	}
}

func TestBinaryAssetsAreNotGzipped(t *testing.T) {
	rec := get(newTestServer(t), "/fonts/f.woff2", map[string]string{"Accept-Encoding": "gzip"})
	if rec.Header().Get("Content-Encoding") != "" {
		t.Errorf("woff2 was re-compressed: %q", rec.Header().Get("Content-Encoding"))
	}
	if got := rec.Header().Get("Content-Type"); got != "font/woff2" {
		t.Errorf("Content-Type = %q, want font/woff2", got)
	}
}

func TestMissingFileIs404(t *testing.T) {
	if rec := get(newTestServer(t), "/nope.js", nil); rec.Code != http.StatusNotFound {
		t.Errorf("status = %d, want 404", rec.Code)
	}
}

func TestHeadHasNoBody(t *testing.T) {
	req := httptest.NewRequest(http.MethodHead, "/js/app.js", nil)
	rec := httptest.NewRecorder()
	newTestServer(t).ServeHTTP(rec, req)
	if rec.Code != http.StatusOK || rec.Body.Len() != 0 {
		t.Errorf("HEAD: status %d, body %d bytes", rec.Code, rec.Body.Len())
	}
}

func TestRealSiteBuildsAndEveryLocalReferenceResolves(t *testing.T) {
	s, err := newWebServer()
	if err != nil {
		t.Fatalf("embedded site failed to load: %v", err)
	}
	body := get(s, "/", nil).Body.String()
	refs := regexp.MustCompile(`(?:href|src)="([a-z][^":#]*\?v=[0-9a-f]+)"`).FindAllStringSubmatch(body, -1)
	if len(refs) == 0 {
		t.Fatal("embedded index.html has no fingerprinted references")
	}
	for _, r := range refs {
		if rec := get(s, "/"+r[1], nil); rec.Code != http.StatusOK {
			t.Errorf("%s -> %d", r[1], rec.Code)
		}
	}
}

func TestGzipRefusedWithAnyZeroQuality(t *testing.T) {
	s := newTestServer(t)
	for _, ae := range []string{"gzip;q=0", "gzip; q=0.0", "gzip;q=0.000, br"} {
		if got := get(s, "/js/app.js", map[string]string{"Accept-Encoding": ae}).Header().Get("Content-Encoding"); got != "" {
			t.Errorf("Accept-Encoding %q: got Content-Encoding %q, want identity", ae, got)
		}
	}
}

func TestBrotliSidecar(t *testing.T) {
	files := testFS()
	files["js/app.js.br"] = &fstest.MapFile{Data: []byte("compressed")}
	s, err := newAssetServer(files)
	if err != nil {
		t.Fatal(err)
	}
	for header, want := range map[string]string{"gzip, br": "br", "br;q=0, gzip": "gzip", "gzip, br;q=0.1": "gzip", "br;q=0": ""} {
		rec := get(s, "/js/app.js", map[string]string{"Accept-Encoding": header})
		if got := rec.Header().Get("Content-Encoding"); got != want {
			t.Errorf("%s: got %q, want %q", header, got, want)
		}
	}
	if get(s, "/js/app.js.br", nil).Code != 404 {
		t.Fatal("sidecar exposed")
	}
}
