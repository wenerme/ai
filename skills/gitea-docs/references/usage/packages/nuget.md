---
date: "2021-07-20T00:00:00+00:00"
---

# NuGet Package Registry

## Configure the registry

On systems other than Windows, add `--store-password-in-clear-text`. This saves the password unencrypted.

```shell
dotnet nuget add source --name {source_name} --username {username} --password {password} https://gitea.example.com/api/packages/{owner}/nuget/index.json
```

| Parameter     | Description |
| ------------- | ----------- |
| `source_name` | Feed name |
| `username`    | Gitea username |
| `password`    | Password or [personal access token](development/api-usage.md#authentication) (required with 2FA or OAuth) |
| `owner`       | User or organization |

```shell
dotnet nuget add source --name gitea --username testuser --password password123 https://gitea.example.com/api/packages/testuser/nuget/index.json
```

Or add the source without credentials and publish with a [personal access token](development/api-usage.md#authentication) via [`--api-key`](https://docs.microsoft.com/en-us/dotnet/core/tools/dotnet-nuget-push).

## Publish a package

```shell
dotnet nuget push --source {source_name} {package_file}
```

| Parameter      | Description |
| -------------- | ----------- |
| `source_name`  | Feed name |
| `package_file` | `.nupkg` file path |

```shell
dotnet nuget push --source gitea test_package.1.0.0.nupkg
```

Delete a version before republishing it.

### Symbol packages

Register this source for PDB files from [symbol packages](https://docs.microsoft.com/en-us/nuget/create-packages/symbol-packages-snupkg) (`.snupkg`).

```
https://gitea.example.com/api/packages/{owner}/nuget/symbols
```

| Parameter | Description |
| --------- | ----------- |
| `owner`   | Package owner |

```
https://gitea.example.com/api/packages/testuser/nuget/symbols
```

## Install a package

```shell
dotnet add package --source {source_name} --version {package_version} {package_name}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `source_name`     | Feed name |
| `package_name`    | Package name |
| `package_version` | Package version |

```shell
dotnet add package --source gitea --version 1.0.0 test_package
```

## Supported commands

```
dotnet add
dotnet nuget push
dotnet nuget delete
```
