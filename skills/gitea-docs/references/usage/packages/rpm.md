---
date: "2023-03-08T00:00:00+00:00"
---

# RPM Package Registry

Install [RPM](https://rpm.org/) packages with `yum`, `dnf` or `zypper`.

## Configure the registry

```shell
dnf config-manager --add-repo https://gitea.example.com/api/packages/{owner}/rpm/{group}.repo
```

| Placeholder | Description |
| ----------- | ----------- |
| `owner`     | User or organization |
| `group`     | Optional group |

**Without a group**

```shell
dnf config-manager --add-repo https://gitea.example.com/api/packages/testuser/rpm.repo
```

**With a group**

```shell
dnf config-manager --add-repo https://gitea.example.com/api/packages/testuser/rpm/centos/el7.repo
```

On DNF5, use `addrepo --from-repofile=`.

```shell
dnf config-manager addrepo --from-repofile=https://gitea.example.com/api/packages/testuser/rpm.repo
```

For private registries, include your password or a [personal access token](development/api-usage.md#authentication).

```shell
dnf config-manager --add-repo https://{username}:{your_password_or_token}@gitea.example.com/api/packages/{owner}/rpm/{group}.repo
```

Add the same credentials to URLs in the `.repo` file under `/etc/yum.repos.d`.

## Publish a package

```
PUT https://gitea.example.com/api/packages/{owner}/rpm/{group}/upload
```

| Parameter | Description |
| --------- | ----------- |
| `owner`   | Package owner |
| `group`   | Optional group |

For 2FA or OAuth, use a [personal access token](development/api-usage.md#authentication).

**Without a group**

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/file.rpm \
     https://gitea.example.com/api/packages/testuser/rpm/upload
```

**With a group**

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/file.rpm \
     https://gitea.example.com/api/packages/testuser/rpm/centos/el7/upload
```

The generated `.repo` file enables `gpgcheck`, so clients reject unsigned packages. Use `sign=true` to sign with the registry key.

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/file.rpm \
     'https://gitea.example.com/api/packages/testuser/rpm/upload?sign=true'
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `201 Created`     | Package published |
| `400 Bad Request` | Invalid package |
| `409 Conflict`    | [Delete the conflicting file](#delete-a-package) before replacing it |

## Delete a package

Deleting the last file deletes the version.

```
DELETE https://gitea.example.com/api/packages/{owner}/rpm/{group}/package/{package_name}/{package_version}/{architecture}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `owner`           | Package owner |
| `group`           | Optional group |
| `package_name`    | Package name |
| `package_version` | Version with release and any nonzero epoch, such as `2-1.0.0-1` |
| `architecture`    | Package architecture |

**Without a group**

```shell
curl --user your_username:your_token_or_password -X DELETE \
     https://gitea.example.com/api/packages/testuser/rpm/package/test-package/1.0.0-1/x86_64
```

**With a group**

```shell
curl --user your_username:your_token_or_password -X DELETE \
     https://gitea.example.com/api/packages/testuser/rpm/centos/el7/package/test-package/1.0.0-1/x86_64
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `204 No Content`  | File deleted |
| `404 Not Found`   | Package or file not found |

## Install a package

```shell
dnf install {package_name}
```

**Specific version**

```shell
dnf install {package_name}-{package_version}.{architecture}
```
