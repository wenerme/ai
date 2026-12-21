---
date: "2021-07-20T00:00:00+00:00"
---

# Generic Package Registry

Use [HTTP Basic authentication or custom headers](development/api-usage.md#authentication). For 2FA or OAuth, use a personal access token.

## Publish a package

Send the file in the request body.

```
PUT https://gitea.example.com/api/packages/{owner}/generic/{package_name}/{package_version}/{file_name}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `owner`           | User or organization |
| `package_name`    | ASCII letters, digits and `.-+_` |
| `package_version` | Nonempty, no leading or trailing whitespace |
| `file_name`       | ASCII letters, digits, internal spaces and `-_+=:;.()[]{}~!@#$%^&` |

URL-encode special characters, such as `build%20%231.zip` for `build #1.zip`.

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/file.bin \
     https://gitea.example.com/api/packages/testuser/generic/test_package/1.0.0/file.bin
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `201 Created`     | Package published |
| `400 Bad Request` | Invalid package name, version or filename |
| `409 Conflict`    | Delete the file from this version before replacing it |

## Download a package

```
GET https://gitea.example.com/api/packages/{owner}/generic/{package_name}/{package_version}/{file_name}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `owner`           | Package owner |
| `package_name`    | Package name |
| `package_version` | Package version |
| `file_name`       | Filename |

```shell
curl --user your_username:your_token_or_password \
     https://gitea.example.com/api/packages/testuser/generic/test_package/1.0.0/file.bin
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `200 OK`          | File content |
| `404 Not Found`   | Package or file not found |

## Delete a package

This deletes all files in the version.

```
DELETE https://gitea.example.com/api/packages/{owner}/generic/{package_name}/{package_version}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `owner`           | Package owner |
| `package_name`    | Package name |
| `package_version` | Version to delete |

```shell
curl --user your_username:your_token_or_password -X DELETE \
     https://gitea.example.com/api/packages/testuser/generic/test_package/1.0.0
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `204 No Content`  | Version deleted |
| `404 Not Found`   | Package not found |

## Delete a package file

Deleting the last file deletes the version.

```
DELETE https://gitea.example.com/api/packages/{owner}/generic/{package_name}/{package_version}/{filename}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `owner`           | Package owner |
| `package_name`    | Package name |
| `package_version` | Package version |
| `filename`        | Filename |

```shell
curl --user your_username:your_token_or_password -X DELETE \
     https://gitea.example.com/api/packages/testuser/generic/test_package/1.0.0/file.bin
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `204 No Content`  | File deleted |
| `404 Not Found`   | Package or file not found |
