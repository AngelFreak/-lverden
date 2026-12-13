package main

import (
	"embed"
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"strconv"
	"time"
)

//go:embed web
var webFS embed.FS

func main() {
	if len(os.Args) == 2 && os.Args[1] == "-health" {
		client := http.Client{Timeout: 2 * time.Second}
		resp, err := client.Get(fmt.Sprintf("http://127.0.0.1:%d/health", candidatePorts()[0]))
		if err != nil || resp.StatusCode != http.StatusOK {
			os.Exit(1)
		}
		resp.Body.Close()
		return
	}
	// Build candidate ports: PORT env > 8080 > several common dev ports > auto high port
	candidates := candidatePorts()

	site, err := newWebServer()
	if err != nil {
		log.Fatalf("loading embedded site: %v", err)
	}

	http.Handle("/", site)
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
	fmt.Print("    Press Ctrl+C to stop.\n\n")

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
