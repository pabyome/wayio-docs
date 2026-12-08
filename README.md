# WayIO

Self-hosted, S3-compatible object storage (Go gateway + Rust storage engine) packaged as a single-container all-in-one preview image (`ghcr.io/pabyome/wayio`).

- **Documentation:** https://pabyome.github.io/wayio-docs/
- **Container image:** `ghcr.io/pabyome/wayio:preview` (`linux/amd64`, `linux/arm64`)
- **Licence:** [WayIO Binary Licence (Preview) 1.0](LICENSE) (`LicenseRef-WayIO-Binary-Licence-1.0`)

## Quick start

Read the [WayIO Binary Licence (Preview) 1.0](LICENSE) first. `wayio server` refuses to start (exit 2) until `WAYIO_ACCEPT_LICENSE=yes` is set.

```sh
docker run -d --name wayio \
  -p 127.0.0.1:9000:9000 -p 127.0.0.1:9001:9001 \
  -e WAYIO_ACCEPT_LICENSE=yes \
  -e MINIO_ROOT_USER=admin \
  -e MINIO_ROOT_PASSWORD="$(openssl rand -base64 30)" \
  -v wayio-data:/data \
  ghcr.io/pabyome/wayio:preview server /data --console-address :9001
```

Or with Docker Compose using [`compose.yaml`](compose.yaml):

```sh
WAYIO_ACCEPT_LICENSE=yes \
MINIO_ROOT_USER=admin \
MINIO_ROOT_PASSWORD="$(openssl rand -base64 30)" \
docker compose up -d --wait
```

## Available tags

| Tag | Platforms | Contents |
| --- | --- | --- |
| `ghcr.io/pabyome/wayio:preview` | `linux/amd64`, `linux/arm64` | Latest preview all-in-one image (`wayio`, `wayio-gateway`, `wayio-storage`, web console) |
| `ghcr.io/pabyome/wayio:0.1.0-preview` | `linux/amd64`, `linux/arm64` | Pinned preview release `0.1.0-preview` |
| `ghcr.io/pabyome/wayio:preview-source` | `linux/amd64`, `linux/arm64` | Complete corresponding Debian base-layer source packages (GPL/LGPL) |
| `ghcr.io/pabyome/wayio:0.1.0-preview-source` | `linux/amd64`, `linux/arm64` | Base-layer source packages for `0.1.0-preview` |

> There is deliberately no `latest` tag while WayIO is in preview.

## Key notes when switching from MinIO

- **Licence acceptance:** set `WAYIO_ACCEPT_LICENSE=yes` to accept the licence and start.
- **New data directory:** WayIO uses its own on-disk format and refuses directories containing `.minio.sys`. Migrate existing buckets over S3 with `wayio migrate`.
- **Root password length:** minimum **16 bytes** (MinIO accepts 8). Leave `MINIO_ROOT_USER` and `MINIO_ROOT_PASSWORD` unset to auto-generate a credential in `/data/.wayio/credentials`.
- **Non-root user (`65532:65532`):** named Docker volumes work out of the box; for Linux bind mounts, `chown -R 65532:65532 DIR` or pass `--user "$(id -u):$(id -g)"`.

## Licence & permissions

WayIO is free to download and run on any number of machines, including commercially and in production, as the storage back end for your own websites, applications, and services.

Redistribution, modification, rebranding, extracting components, or offering WayIO as a hosted **Storage Service** to third parties requires prior written permission from the licensor.

See [LICENSE](LICENSE) for the complete terms and contact details (`pabyome@gmail.com`).

## Base-layer open-source notices

Third-party notices are shipped inside the image at `/usr/share/wayio/THIRD_PARTY_NOTICES.txt`. To extract the Debian base-layer source packages:

```sh
docker create --name wayio-src ghcr.io/pabyome/wayio:preview-source x
docker cp wayio-src:/source ./wayio-base-source
docker rm wayio-src
```
