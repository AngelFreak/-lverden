FROM node:22-bookworm-slim AS minifier
RUN npm install --prefix /tools esbuild@0.25.12 --no-audit --no-fund

FROM python:3.13-slim AS assets
RUN pip install --no-cache-dir fonttools==4.60.1 brotli==1.1.0
COPY --from=minifier /tools/node_modules/@esbuild/linux-*/bin/esbuild /usr/local/bin/esbuild
WORKDIR /src
COPY web ./web
COPY optimize.py .
RUN python optimize.py /out/web

FROM golang:1.26-alpine AS build
WORKDIR /src
COPY go.mod *.go ./
COPY --from=assets /out/web ./web
ENV CGO_ENABLED=0 GOOS=linux
RUN go test ./... && go build -trimpath -ldflags="-s -w" -o /out/olverden .

FROM scratch
COPY --from=build /out/olverden /olverden
ENV PORT=8087
EXPOSE 8087
USER 65532:65532
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD ["/olverden","-health"]
ENTRYPOINT ["/olverden"]
