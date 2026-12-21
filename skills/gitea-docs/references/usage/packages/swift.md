---
date: "2023-01-10T00:00:00+00:00"
---

# Swift Package Registry

## Configure the registry

1. Set the registry URL.

   ```shell
   swift package-registry set https://gitea.example.com/api/packages/{owner}/swift
   ```

2. Sign in for private registries.

   ```shell
   swift package-registry login https://gitea.example.com/api/packages/{owner}/swift --username {username} --password {password}
   ```

| Placeholder  | Description |
| ------------ | ----------- |
| `owner`      | User or organization |
| `username`   | Gitea username |
| `password`   | Password or [personal access token](development/api-usage.md#authentication) (required with 2FA or OAuth) |

## Publish a package

1. Archive the package.

   ```shell
   swift package archive-source
   ```

2. Upload the archive.

   ```shell
   curl -X PUT --user {username}:{password} \
        -H "Accept: application/vnd.swift.registry.v1+json" \
        -F source-archive=@/path/to/package.zip \
        -F metadata={metadata} \
        https://gitea.example.com/api/packages/{owner}/swift/{scope}/{name}/{version}
   ```

| Placeholder | Description |
| ----------- | ----------- |
| `username`  | Gitea username |
| `password`  | Password or personal access token |
| `owner`     | Package owner |
| `scope`     | Package scope |
| `name`      | Package name |
| `version`   | Package version |
| `metadata`  | Optional JSON subset of [SoftwareSourceCode](https://schema.org/SoftwareSourceCode) |

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `201 Created`     | Package published |
| `400 Bad Request` | Invalid package |
| `409 Conflict`    | Delete the version before republishing it |

## Install a package

1. Add the dependency to `Package.swift`.

   ```swift
   dependencies: [
       .package(id: "{scope}.{name}", from: "{version}")
   ]
   ```

   | Parameter   | Description |
   | ----------- | ----------- |
   | `scope`     | Package scope |
   | `name`      | Package name |
   | `version`   | Package version |

2. Resolve dependencies.

   ```shell
   swift package resolve
   ```
