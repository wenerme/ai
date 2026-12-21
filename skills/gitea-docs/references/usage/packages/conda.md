---
date: "2022-12-28T00:00:00+00:00"
---

# Conda Package Registry

## Configure the registry

Install [Conda](https://docs.conda.io/projects/conda/en/stable/user-guide/install/index.html) and edit [`.condarc`](https://conda.io/projects/conda/en/latest/user-guide/configuration/use-condarc.html).

```yaml
channel_alias: https://gitea.example.com/api/packages/{owner}/conda
channels:
  - https://gitea.example.com/api/packages/{owner}/conda
default_channels:
  - https://gitea.example.com/api/packages/{owner}/conda
```

| Placeholder  | Description |
| ------------ | ----------- |
| `owner`      | User or organization |

For private channels, use `https://user:password@gitea.example.com/...`.

## Publish a package

```
PUT https://gitea.example.com/api/packages/{owner}/conda/{channel}/{filename}
```

| Placeholder  | Description |
| ------------ | ----------- |
| `owner`      | Package owner |
| `channel`    | Optional [channel](https://conda.io/projects/conda/en/latest/user-guide/concepts/channels.html) |
| `filename`   | `.conda` or `.tar.bz2` filename |

For 2FA or OAuth, use a [personal access token](development/api-usage.md#authentication).

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/package-1.0.conda \
     https://gitea.example.com/api/packages/testuser/conda/package-1.0.conda
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `201 Created`     | Package published |
| `400 Bad Request` | Invalid package |
| `409 Conflict`    | File already exists in this channel |

To replace a file, use **Delete version**. This removes every file in that version.

## Install a package

```shell
conda install {package_name}
```

**By version**

```shell
conda install {package_name}={package_version}
```

**By channel**

```shell
conda install -c {channel} {package_name}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `package_name`    | Package name |
| `package_version` | Package version |
| `channel`         | Optional channel |
