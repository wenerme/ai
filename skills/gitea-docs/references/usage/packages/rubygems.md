---
date: "2021-07-20T00:00:00+00:00"
---

# RubyGems Package Registry

## Configure the registry

Add your [`gem`](https://guides.rubygems.org/command-reference/) token to `~/.gem/credentials`.

```yaml
---
https://gitea.example.com/api/packages/{owner}/rubygems: Bearer {token}
```

| Parameter     | Description |
| ------------- | ----------- |
| `owner`       | User or organization |
| `token`       | [Personal access token](development/api-usage.md#authentication) |

```yaml
---
https://gitea.example.com/api/packages/testuser/rubygems: Bearer personal_access_token
```

## Publish a package

```shell
gem push --host {host} {package_file}
```

| Parameter      | Description |
| -------------- | ----------- |
| `host`         | Registry URL |
| `package_file` | `.gem` file path |

```shell
gem push --host https://gitea.example.com/api/packages/testuser/rubygems test_package-1.0.0.gem
```

Delete a version before republishing it.

## Install a package

### [Bundler](https://bundler.io)

1. Add the source to `Gemfile`.

   ```ruby
   source "https://gitea.example.com/api/packages/{owner}/rubygems" do
     gem "{package_name}"
   end
   ```

   | Parameter         | Description |
   | ----------------- | ----------- |
   | `owner`           | Package owner |
   | `package_name`    | Gem name |

   ```ruby
   source "https://gitea.example.com/api/packages/testuser/rubygems" do
     gem "test_package"
   end
   ```

2. Install dependencies.

   ```shell
   bundle install
   ```

### gem

```shell
gem install --clear-sources --source https://gitea.example.com/api/packages/{owner}/rubygems {package_name}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `owner`           | Package owner |
| `package_name`    | Gem name |

```shell
gem install --clear-sources --source https://gitea.example.com/api/packages/testuser/rubygems test_package
```

## Supported commands

```
gem install
bundle install
gem push
```
