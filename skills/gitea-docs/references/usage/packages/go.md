---
date: "2023-05-10T00:00:00+00:00"
---

# Go Package Registry

## Publish a package

Upload a [Go module ZIP file](https://go.dev/ref/mod#zip-files) with [Basic authentication or custom headers](development/api-usage.md#authentication).

```
PUT https://gitea.example.com/api/packages/{owner}/go/upload
```

| Parameter | Description |
| --------- | ----------- |
| `owner`   | User or organization |

For 2FA or OAuth, use a [personal access token](development/api-usage.md#authentication).

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/file.zip \
     https://gitea.example.com/api/packages/testuser/go/upload
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `201 Created`     | Package published |
| `400 Bad Request` | Invalid package |
| `409 Conflict`    | Delete the version before republishing it |

## Install a package

1. Set `GOPROXY` to proxies that serve the module and its dependencies.
2. Add modules hosted only on Gitea to [`GONOSUMDB`](https://go.dev/ref/mod#private-modules).
3. For private owners, [provide credentials](https://go.dev/ref/mod#private-module-proxy-auth).

Use `go install` for executables and `go get` inside your module for libraries.

```shell
GOPROXY=https://gitea.example.com/api/packages/{owner}/go go install {package_name}@latest
```

**Specific version**

```shell
GOPROXY=https://gitea.example.com/api/packages/{owner}/go go install {package_name}@{package_version}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `owner`           | Package owner |
| `package_name`    | Package import path |
| `package_version` | Module version |

Check [proxy settings](https://go.dev/ref/mod#private-modules) to avoid leaking private module paths.
