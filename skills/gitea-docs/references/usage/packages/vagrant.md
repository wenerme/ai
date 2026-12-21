---
date: "2022-08-23T00:00:00+00:00"
---

# Vagrant Package Registry

## Publish a package

```
PUT https://gitea.example.com/api/packages/{owner}/vagrant/{package_name}/{package_version}/{provider}.box
```

| Parameter         | Description |
| ----------------- | ----------- |
| `owner`           | User or organization |
| `package_name`    | Box name |
| `package_version` | Semantic version |
| `provider`        | [Provider name](https://www.vagrantup.com/docs/providers) |

For 2FA or OAuth, use a [personal access token](development/api-usage.md#authentication).

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/your/vagrant.box \
     https://gitea.example.com/api/packages/testuser/vagrant/test_system/1.0.0/hyperv.box
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `201 Created`     | Package published |
| `400 Bad Request` | Invalid package |
| `409 Conflict`    | Delete the existing box for this version and provider before replacing it |

## Install a package

[Vagrant](https://www.vagrantup.com/downloads) installs the latest version unless you specify `--box-version`.

```shell
vagrant box add "https://gitea.example.com/api/packages/{owner}/vagrant/{package_name}"
```

| Parameter      | Description |
| -------------- | ----------- |
| `owner`        | Package owner |
| `package_name` | Box name |

```shell
vagrant box add "https://gitea.example.com/api/packages/testuser/vagrant/test_system"
```

For private registries, set `VAGRANT_SERVER_URL` to your Gitea URL and `VAGRANT_CLOUD_TOKEN` to your [personal access token](development/api-usage.md#authentication).

```shell
VAGRANT_SERVER_URL=https://gitea.example.com VAGRANT_CLOUD_TOKEN={token} vagrant box add "https://gitea.example.com/api/packages/testuser/vagrant/test_system"
```

## Supported commands

```
vagrant box add
```
