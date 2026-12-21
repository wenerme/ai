---
date: "2021-07-20T00:00:00+00:00"
---

# npm Package Registry

Install [Node.js](https://nodejs.org/en/download/) with [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm/) or [Yarn](https://classic.yarnpkg.com/en/docs/install).

## Configure the registry

```shell
npm config set {scope}:registry=https://gitea.example.com/api/packages/{owner}/npm/
npm config set -- '//gitea.example.com/api/packages/{owner}/npm/:_authToken' "{token}"
```

| Parameter    | Description |
| ------------ | ----------- |
| `scope`      | [Scope](https://docs.npmjs.com/misc/scope/), such as `@test` |
| `owner`      | User or organization |
| `token`      | [Personal access token](development/api-usage.md#authentication) with `package` permissions |

**With a scope**

```shell
npm config set @test:registry=https://gitea.example.com/api/packages/testuser/npm/
npm config set -- '//gitea.example.com/api/packages/testuser/npm/:_authToken' "personal_access_token"
```

**Without a scope**

```shell
npm config set registry https://gitea.example.com/api/packages/testuser/npm/
npm config set -- '//gitea.example.com/api/packages/testuser/npm/:_authToken' "personal_access_token"
```

## Publish a package

Publish from your project directory.

```shell
npm publish
```

Delete a version before republishing it.

## Unpublish a package

| Parameter         | Description |
| ----------------- | ----------- |
| `package_name`    | Package name |
| `package_version` | Version to delete |

### Delete one version

Add `--force` if only one version remains.

```shell
npm unpublish {package_name}@{package_version}
```

```shell
npm unpublish @test/test_package@1.0.0
```

### Delete all versions

This permanently deletes the package.

```shell
npm unpublish {package_name} --force
```

```shell
npm unpublish @test/test_package --force
```

## Install a package

```shell
npm install {package_name}
```

| Parameter      | Description |
| -------------- | ----------- |
| `package_name` | Package name |

```shell
npm install @test/test_package
```

## Tag a package

Choose a [tag](https://docs.npmjs.com/adding-dist-tags-to-packages/) that npm cannot parse as a version.

```shell
npm dist-tag add {package_name}@{version} {tag}
```

| Parameter      | Description |
| -------------- | ----------- |
| `package_name` | Package name |
| `version`      | Version to tag |
| `tag`          | Tag name |

```shell
npm dist-tag add test_package@1.0.2 release
```

## Supported commands

```
npm install
npm ci
npm publish
npm unpublish
npm deprecate
npm dist-tag
npm view
npm search
```
