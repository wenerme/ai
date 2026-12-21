---
date: "2021-07-20T00:00:00+00:00"
---

# Composer Package Registry

## Publish a package

Upload your PHP project as a `.zip` file with `composer.json`.

| Parameter  | Description |
| ---------- | ----------- |
| `owner`    | User or organization |

For 2FA or OAuth, use a [personal access token](development/api-usage.md#authentication).

**With `version` in `composer.json`**

```
PUT https://gitea.example.com/api/packages/{owner}/composer
```

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/project.zip \
     https://gitea.example.com/api/packages/testuser/composer
```

If `composer.json` omits `version`, pass it in the query string.

```
PUT https://gitea.example.com/api/packages/{owner}/composer?version={x.y.z}
```

```shell
curl --user your_username:your_password_or_token \
     --upload-file path/to/project.zip \
     'https://gitea.example.com/api/packages/testuser/composer?version=1.0.3'
```

| HTTP Status Code  | Meaning |
| ----------------- | ------- |
| `201 Created`     | Package published |
| `400 Bad Request` | Invalid package |
| `409 Conflict`    | Delete the version before republishing it |

## Configure the registry

1. Locate `COMPOSER_HOME` with `composer config --global home`.
2. Add the registry to `config.json` in that directory.

   ```json
   {
     "repositories": [
       {
         "type": "composer",
         "url": "https://gitea.example.com/api/packages/{owner}/composer"
       }
     ]
   }
   ```

3. If required, add credentials to `auth.json`.

   ```json
   {
     "http-basic": {
       "gitea.example.com": {
         "username": "{username}",
         "password": "{password}"
       }
     }
   }
   ```

| Parameter  | Description |
| ---------- | ----------- |
| `owner`    | Package owner |
| `username` | Gitea username |
| `password` | Gitea password or personal access token |

## Install a package

```shell
composer require {package_name}
```

**Specific version**

```shell
composer require {package_name}:{package_version}
```

| Parameter         | Description |
| ----------------- | ----------- |
| `package_name`    | Package name |
| `package_version` | Package version |
