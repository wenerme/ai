---
date: "2022-11-20T00:00:00+00:00"
---

# Cargo Package Registry

Install [Rust and Cargo](https://www.rust-lang.org/tools/install).

## Choose an index

The sparse HTTP index needs no setup.

For a Git index, select **Initialize Index** in user or organization package settings. Use **Rebuild Index** if `_cargo-index` falls out of sync.

## Configure the registry

1. Choose one index in `~/.cargo/config.toml`.

   ```toml
   [registry]
   default = "gitea"

   [registries.gitea]
   index = "sparse+https://gitea.example.com/api/packages/{owner}/cargo/" # Sparse index
   # index = "https://gitea.example.com/{owner}/_cargo-index.git" # Git

   # [net]
   # git-fetch-with-cli = true
   ```

   | Parameter | Description |
   | --------- | ----------- |
   | `owner`   | User or organization |

2. For publishing or private packages, add your token to `~/.cargo/credentials.toml`.

   ```toml
   [registries.gitea]
   token = "Bearer {token}"
   ```

   | Parameter | Description |
   | --------- | ----------- |
   | `token`   | [Personal access token](development/api-usage.md#authentication) |

## Publish a package

Publish from your project directory.

```shell
cargo publish
```

Delete a version before republishing it.

## Install a package

```shell
cargo add {package_name}
```

| Parameter      | Description |
| -------------- | ----------- |
| `package_name` | Crate name |

## Supported commands

```
cargo publish
cargo add
cargo install
cargo yank
cargo yank --undo
cargo search
```
