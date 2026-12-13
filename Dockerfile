FROM node:22-bookworm-slim AS minifier
WORKDIR /tools
COPY build-tools/package*.json ./
RUN npm ci --no-audit --no-fund
COPY build-tools/d3.js build-tools/globe.js ./
COPY web/js/tour-player.js ./
RUN node_modules/.bin/esbuild tour-player.js --inject:globe.js --bundle --minify --charset=utf8 --target=es2020 --outfile=/player.js
RUN node_modules/.bin/esbuild d3.js --bundle --minify --global-name=d3 --outfile=/d3.min.js && \
    cat node_modules/d3*/LICENSE* node_modules/internmap/LICENSE* > /d3-licenses.txt

FROM python:3.13-slim AS assets
RUN pip install --no-cache-dir fonttools==4.60.1 brotli==1.1.0
COPY --from=minifier /tools/node_modules/@esbuild/linux-*/bin/esbuild /usr/local/bin/esbuild
WORKDIR /src
COPY web ./web
COPY --from=minifier /player.js ./web/js/tour-player.js
COPY --from=minifier /d3.min.js ./web/vendor/d3-7.9.2.min.js
COPY --from=minifier /d3-licenses.txt ./web/vendor/
COPY optimize.py .
RUN python optimize.py /out/web

COPY assets.py .
RUN python assets.py /out/web /assets

FROM rust:1.100-alpine AS builder
WORKDIR /app
RUN apk add --no-cache musl-dev
COPY Cargo.toml Cargo.lock ./
RUN mkdir src && touch src/main.rs && cargo fetch --locked
COPY --from=assets /assets /assets
ENV SITE_ASSETS=/assets
COPY build.rs .
COPY src src
RUN cargo test --locked --release && cargo build --locked --release

FROM scratch
COPY --from=builder /app/target/release/olverden /olverden
ENV PORT=8087
EXPOSE 8087
USER 65532:65532
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD ["/olverden","-health"]
ENTRYPOINT ["/olverden"]
