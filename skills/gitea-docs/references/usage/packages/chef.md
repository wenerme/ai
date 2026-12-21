---
date: "2023-01-20T00:00:00+00:00"
---

# Chef Package Registry

## Configure the registry

1. Generate a key pair in Gitea package settings. Download the private key.
2. [Configure `knife`](https://docs.chef.io/workstation/latest/tools/knife/set_up/) with the key. Set `client_name` to your Gitea username.
3. Add the registry to `~/.chef/config.rb`.

   ```ruby
   knife[:supermarket_site] = 'https://gitea.example.com/api/packages/{owner}/chef'
   ```

| Parameter | Description |
| --------- | ----------- |
| `owner`   | User or organization |

## Publish a cookbook

```shell
knife supermarket share {package_name}
```

| Parameter      | Description |
| -------------- | ----------- |
| `package_name` | Cookbook name |

Delete a version before republishing it.

## Install a cookbook

```shell
knife supermarket install {package_name}
```

**Specific version**

```shell
knife supermarket install {package_name} {package_version}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `package_name`    | Cookbook name |
| `package_version` | Cookbook version |

## Delete a cookbook

**All versions**

```shell
knife supermarket unshare {package_name}
```

**One version**

```shell
knife supermarket unshare {package_name}/versions/{package_version}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `package_name`    | Cookbook name |
| `package_version` | Cookbook version |
