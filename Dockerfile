# syntax=docker/dockerfile:1
# ── Ølverden — multi-stage build ──────────────────────────────────────────
# Stage 1 builds a static (CGO-free) Linux binary; stage 2 is a minimal, non-root
# runtime. The binary embeds web/ via go:embed, so no assets are copied at runtime.

# ---- build ----------------------------------------------------------------
FROM golang:1.26-alpine AS build
WORKDIR /src

# Cache modules first (go.mod only — no external deps, so this is tiny/stable).
COPY go.mod ./
RUN go mod download

# Source + embedded web assets.
COPY main.go ./
COPY web ./web

# Static binary: no CGO, stripped, trimmed paths for reproducibility.
ENV CGO_ENABLED=0 GOOS=linux
RUN go build -trimpath -ldflags="-s -w" -o /out/olverden .

# ---- runtime --------------------------------------------------------------
FROM alpine:3.20 AS runtime

# wget (in alpine's busybox) is used by the compose healthcheck; add CA certs
# for completeness. Create an unprivileged user to run as.
RUN apk add --no-cache ca-certificates wget \
    && addgroup -S app && adduser -S -G app app

COPY --from=build /out/olverden /usr/local/bin/olverden

# Fixed internal port — Caddy reverse-proxies to this. main.go honours $PORT.
ENV PORT=8087
EXPOSE 8087

USER app

# Healthcheck target: the app's built-in /health endpoint.
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -qO- "http://127.0.0.1:${PORT}/health" >/dev/null 2>&1 || exit 1

ENTRYPOINT ["/usr/local/bin/olverden"]
