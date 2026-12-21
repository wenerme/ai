---
date: "2023-05-15T00:00:00+00:00"
---

# Arch Package Registry

## Configure the registry

1. Download the verification key.

   ```sh
   wget https://gitea.example.com/api/packages/{owner}/arch/repository.key
   ```

2. Find the key ID.

   ```sh
   gpg --show-keys repository.key
   ```

3. Add the key to `pacman` and sign it.

   ```sh
   pacman-key --add repository.key
   pacman-key --lsign-key {key id}
   ```

4. Add the registry to `/etc/pacman.conf`.

   ```conf
   [{repository}]
   SigLevel = Required
   Server = https://gitea.example.com/api/packages/{owner}/arch/$repo/$arch
   ```

   For private registries, include your password or a [personal access token](development/api-usage.md#authentication).

   ```
   [{repository}]
   SigLevel = Required
   Server = https://{username}:{your_password_or_token}@gitea.example.com/api/packages/{owner}/arch/$repo/$arch
   ```

| Placeholder    | Description |
| -------------- | ----------- |
| `owner`        | User or organization |
| `repository`   | Arch repository |

## Publish a package

```
PUT https://gitea.example.com/api/packages/{owner}/arch/{repository}
```

| Parameter    | Description |
| ------------ | ----------- |
| `owner`      | Package owner |
| `repository` | Package group, such as `core` |

For 2FA or OAuth, use a [personal access token](development/api-usage.md#authentication).

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/file.pkg.tar.zst \
     https://gitea.example.com/api/packages/testuser/arch/core
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `201 Created`     | Package published |
| `400 Bad Request` | Invalid package |
| `409 Conflict`    | Delete the file before replacing it |

## Install packages

```sh
pacman -Sy {package_name}
```

| Parameter      | Description |
| -------------- | ----------- |
| `package_name` | Package name |

## Delete a package

Deleting the last file deletes the version.

```
DELETE https://gitea.example.com/api/packages/{owner}/arch/{repository}/{package_name}/{package_version}/{architecture}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `owner`           | Package owner |
| `repository`      | Arch repository |
| `architecture`    | Package architecture |
| `package_name`    | Package name |
| `package_version` | Version with release, such as `1.0.0-1` |

```shell
curl --user your_username:your_token_or_password -X DELETE \
     https://gitea.example.com/api/packages/testuser/arch/core/test-package/1.0.0-1/x86_64
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `204 No Content`  | File deleted |
| `404 Not Found`   | Package or file not found |
