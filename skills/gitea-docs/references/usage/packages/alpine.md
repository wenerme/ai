---
date: "2023-03-25T00:00:00+00:00"
---

# Alpine Package Registry

## Configure the registry

1. Add the registry URL to `/etc/apk/repositories`.

   ```
   https://gitea.example.com/api/packages/{owner}/alpine/<branch>/<repository>
   ```

   For private registries, include your password or a [personal access token](development/api-usage.md#authentication).

   ```
   https://{username}:{your_password_or_token}@gitea.example.com/api/packages/{owner}/alpine/<branch>/<repository>
   ```

2. Run this in `/etc/apk/keys/` to download the RSA public key.

   ```shell
   curl -JO https://gitea.example.com/api/packages/{owner}/alpine/key
   ```

3. Update the package index.

   ```shell
   apk update
   ```

| Placeholder  | Description |
| ------------ | ----------- |
| `owner`      | User or organization |
| `branch`     | Alpine branch |
| `repository` | Alpine repository |

## Publish a package

Upload the `.apk` file in the request body.

```
PUT https://gitea.example.com/api/packages/{owner}/alpine/{branch}/{repository}
```

| Parameter    | Description |
| ------------ | ----------- |
| `owner`      | Package owner |
| `branch`     | Alpine branch, such as `v3.17` |
| `repository` | [Package group](https://wiki.alpinelinux.org/wiki/Repositories), such as `main` |

For 2FA or OAuth, use a [personal access token](development/api-usage.md#authentication).

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/file.apk \
     https://gitea.example.com/api/packages/testuser/alpine/v3.17/main
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `201 Created`     | Package published |
| `400 Bad Request` | Invalid name, version, branch, repository or architecture |
| `409 Conflict`    | Delete the file before replacing it |

## Delete a package

Deleting the last file deletes the version.

```
DELETE https://gitea.example.com/api/packages/{owner}/alpine/{branch}/{repository}/{architecture}/{filename}
```

| Parameter      | Description |
| -------------- | ----------- |
| `owner`        | Package owner |
| `branch`       | Alpine branch |
| `repository`   | Alpine repository |
| `architecture` | Package architecture |
| `filename`     | `{package_name}-{package_version}.apk` |

```shell
curl --user your_username:your_token_or_password -X DELETE \
     https://gitea.example.com/api/packages/testuser/alpine/v3.17/main/x86_64/test-package-1.0.0-r0.apk
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `204 No Content`  | File deleted |
| `404 Not Found`   | Package or file not found |

## Install a package

```shell
apk add {package_name}
```

**Specific version**

```shell
apk add {package_name}={package_version}
```
