---
date: "2023-01-01T00:00:00+00:00"
---

# CRAN Package Registry

## Configure the registry

Install [R](https://cran.r-project.org/) and add the registry to `Rprofile.site`, `~/.Rprofile` or your project's `.Rprofile`.

```r
options("repos" = c(getOption("repos"), c(gitea="https://gitea.example.com/api/packages/{owner}/cran")))
```

| Parameter | Description |
| --------- | ----------- |
| `owner`   | User or organization |

For private registries, use `https://user:password@gitea.example.com/...`.

## Publish a package

**Source package**

```
PUT https://gitea.example.com/api/packages/{owner}/cran/src
```

| Parameter | Description |
| --------- | ----------- |
| `owner`   | Package owner |

**Binary package**

```
PUT https://gitea.example.com/api/packages/{owner}/cran/bin?platform={platform}&rversion={rversion}
```

| Parameter  | Description |
| ---------- | ----------- |
| `owner`    | Package owner |
| `platform` | Target platform |
| `rversion` | R version |

For 2FA or OAuth, use a [personal access token](development/api-usage.md#authentication).

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/package.zip \
     'https://gitea.example.com/api/packages/testuser/cran/bin?platform=windows&rversion=4.2'
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `201 Created`     | Package published |
| `400 Bad Request` | Invalid package |
| `409 Conflict`    | File already exists |

To replace a file, use **Delete version**. This removes every file in that version.

## Install a package

```r
install.packages("{package_name}")
```

| Parameter      | Description |
| -------------- | ----------- |
| `package_name` | Package name |

```r
install.packages("testpackage")
```
