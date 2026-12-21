---
date: "2021-07-20T00:00:00+00:00"
---

# Conan Package Registry

## Configure the registry

Add a remote and sign in with [Conan 2](https://conan.io/downloads).

```shell
conan remote add {remote} https://gitea.example.com/api/packages/{owner}/conan
conan remote login {remote} {username} --password {password}
```

| Parameter  | Description |
| -----------| ----------- |
| `remote`   | Remote name |
| `username` | Gitea username |
| `password` | Password or [personal access token](development/api-usage.md#authentication) (required with 2FA or OAuth) |
| `owner`    | User or organization |

```shell
conan remote add gitea https://gitea.example.com/api/packages/testuser/conan
conan remote login gitea testuser --password password123
```

## Publish a package

Uploads overwrite files with the same name in the same [revision](https://docs.conan.io/2/tutorial/versioning/revisions.html).

```shell
conan upload --remote={remote} {recipe}
```

| Parameter | Description |
| ----------| ----------- |
| `remote`  | Remote name |
| `recipe`  | Recipe to upload |

```shell
conan upload --remote=gitea conanpackage/1.2@gitea/final
```

## Install a package

```shell
conan install --remote={remote} --requires={recipe}
```

| Parameter | Description |
| ----------| ----------- |
| `remote`  | Remote name |
| `recipe`  | Recipe to install |

```shell
conan install --remote=gitea --requires=conanpackage/1.2@gitea/final
```

## Supported commands

```
conan install
conan list
conan search
conan upload
conan download
conan remove
conan remote login
```
