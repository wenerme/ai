---
date: "2016-12-01T16:00:00+02:00"
aliases:
  - /en-us/install-from-source
---

# Installation from source

## Download

1. Clone Gitea.

   ```bash
   git clone https://github.com/go-gitea/gitea
   cd gitea
   ```

2. [Build](#build) from `main` or check out a release or pull request.

   **Release branch**

   ```bash
   git branch -a
   git checkout release/v28
   ```

   **Tagged release**

   ```bash
   git tag -l
   git checkout v28.5.0
   ```

   **Pull request** (replace `xyz` with its number)

   ```bash
   git fetch origin pull/xyz/head:pr-xyz
   git checkout pr-xyz
   ```

## Build

1. Install [Make](https://github.com/go-gitea/gitea/blob/@sourceBranch@/docs/build-setup.md) and the tools for your [build targets](https://github.com/go-gitea/gitea/blob/@sourceVersion@/Makefile).

   - `make backend` needs [Go](https://go.dev/dl/) @minGoVersion@ or later.
   - `make frontend` needs [Node.js](https://nodejs.org/en/download/) @minNodeVersion@ or later and [pnpm](https://pnpm.io/installation) 12.29.0 or later.

2. Choose build tags.

   - Production builds require `bindata` to bundle assets.
   - `pam` enables PAM and needs a C compiler and PAM development headers.

   SQLite works by default. For the cgo driver, use `TAGS="bindata sqlite_mattn sqlite_unlock_notify"`.

3. Build for production.

   ```bash
   TAGS="bindata" make build
   ```

   With a prebuilt frontend, build only the backend.

   ```bash
   TAGS="bindata" make backend
   ```

## Test

Run Gitea from the build directory. Press `Ctrl+C` to stop.

```bash
./gitea web
```

> **note**: If SELinux is enforcing, [label the binary](selinux.md) before installing the service.

## Changing default paths

Override paths in a startup script or with `-X` options in `LDFLAGS` at build time.

| Path | Default | Build option |
| --- | --- | --- |
| Working directory | Binary directory | `LDFLAGS='-X "gitea.dev/modules/setting.AppWorkPath=/var/lib/gitea"'` |
| Custom files | `custom/` in the working directory | `LDFLAGS='-X "gitea.dev/modules/setting.CustomPath=custom-path"'` |
| Configuration | `conf/app.ini` in the custom directory | `LDFLAGS='-X "gitea.dev/modules/setting.CustomConf=conf.ini"'` |
| Static files | Working directory | `LDFLAGS='-X "gitea.dev/modules/setting.StaticRootPath=static-root-path"'` |

Use an absolute working directory. After changing `LDFLAGS`, run `make -B build` with your tags.
Check paths with `gitea help`.
To write a PID file, use `gitea web --pid /path/to/gitea.pid` with a writable path.

## Cross-compiling

Set [`GOOS` and `GOARCH`](https://go.dev/doc/install/source#environment) for the target platform. Use `-B` when switching targets.

```bash
GOOS=linux GOARCH=arm64 TAGS="bindata" make -B build
```

For PAM or the cgo SQLite driver, set `CC` to a C cross-compiler.

## Adding shell autocompletion

Use `bash`, `fish`, `pwsh` or `zsh` for `<shell>`.

```sh
gitea completion <shell>
```

## Source maps

- `ENABLE_SOURCEMAP=true` generates full maps (development default).
- `ENABLE_SOURCEMAP=reduced` generates limited maps (production default).
- `ENABLE_SOURCEMAP=false` disables maps.
