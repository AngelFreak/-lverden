package main

import (
	"embed"
	"fmt"
	"io/fs"
	"log"
	"net"
	"net/http"
	"os"
	"strconv"
)

//go:embed web
var webFS embed.FS

func main() {
	// Build candidate ports: PORT env > 8080 > several common dev ports > auto high port
	candidates := candidatePorts()

	webContent, err := fs.Sub(webFS, "web")
	if err != nil {
		log.Fatal(err)
	}

	http.Handle("/", http.FileServer(http.FS(webContent)))
	http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.Write([]byte("ok"))
	})

	ln, port := listenOnFirstAvailable(candidates)
	if ln == nil {
		log.Fatal("could not find any available port")
	}

	url := fmt.Sprintf("http://localhost:%d", port)
	fmt.Printf("\n🍺  Ølverden is ready!\n")
	fmt.Printf("    → %s\n\n", url)
	fmt.Println("    Press Ctrl+C to stop.\n")

	log.Fatal(http.Serve(ln, nil))
}

// candidatePorts returns an ordered list of ports to try.
func candidatePorts() []int {
	var ports []int

	if p := os.Getenv("PORT"); p != "" {
		if n, err := strconv.Atoi(p); err == nil && n > 0 && n < 65536 {
			ports = append(ports, n)
		}
	}

	// Preferred defaults + common dev ports
	defaults := []int{8080, 8081, 3000, 3456, 5173, 8000, 9000}
	ports = append(ports, defaults...)

	// Add a few random-ish high ports as final fallback
	for _, p := range []int{14253, 17321, 18477, 19633} {
		ports = append(ports, p)
	}

	return ports
}

// listenOnFirstAvailable tries the given ports in order and returns the first successful listener + port.
func listenOnFirstAvailable(ports []int) (net.Listener, int) {
	for _, p := range ports {
		ln, err := net.Listen("tcp", fmt.Sprintf(":%d", p))
		if err == nil {
			return ln, p
		}
		// If PORT was explicitly set and it failed, we still continue to fallbacks
	}
	// Last resort: let the OS pick a free high port
	ln, err := net.Listen("tcp", ":0")
	if err != nil {
		return nil, 0
	}
	addr := ln.Addr().(*net.TCPAddr)
	return ln, addr.Port
}
