---
date: "2021-07-20T00:00:00+00:00"
---

# PyPI Package Registry

## Configure the registry

Configure [Twine](https://pypi.org/project/twine/) in `~/.pypirc`.

```ini
[distutils]
index-servers = gitea

[gitea]
repository = https://gitea.example.com/api/packages/{owner}/pypi
username = {username}
password = {password}
```

| Placeholder  | Description |
| ------------ | ----------- |
| `owner`      | User or organization |
| `username`   | Gitea username |
| `password`   | Password or [personal access token](development/api-usage.md#authentication) (required with 2FA or OAuth) |

## Publish a package

Upload your `.tar.gz` and `.whl` files.

```shell
python3 -m twine upload --repository gitea /path/to/files/*
```

To reuse a filename in the same version, delete the version first.

## Install a package

```shell
pip install --index-url https://{username}:{password}@gitea.example.com/api/packages/{owner}/pypi/simple --no-deps {package_name}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `username`        | Gitea username |
| `password`        | Password or personal access token |
| `owner`           | Package owner |
| `package_name`    | Package name |

```shell
pip install --index-url https://testuser:password123@gitea.example.com/api/packages/testuser/pypi/simple --no-deps test_package
```

## Supported commands

```
pip install
twine upload
```
