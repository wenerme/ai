# Cargo API

REST API to retrieve the Cargo registry index and to download or publish crates.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed
- Status: Experiment

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254282) as an [experiment](../../policy/development_stages_support.md#experiment) in GitLab 19.5 [with a feature flag](../../administration/feature_flags/_index.md) named `package_registry_cargo_support`. Disabled by default.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/issues/525330) in GitLab 19.5 for a subset of projects.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.
> This feature is available for testing, but not ready for production use.

Use this API to interact with the [Cargo package manager client](../../user/packages/cargo_registry/_index.md).

> [!warning]
> This API is used by the Cargo client
> and is generally not meant for manual consumption.

These endpoints do not adhere to the standard API authentication methods.
They accept a personal access token, deploy token, or CI/CD job token in the
`Authorization` header as a `Bearer` token.
For the supported token types and scopes, see
[authenticate to the package registry](../../user/packages/cargo_registry/_index.md#authenticate-to-the-package-registry).
Undocumented authentication methods might be removed in the future.

Public projects do not require a token to read from the registry.

## Enable the Cargo API

The Cargo API is behind a feature flag that is disabled by default.
Until you enable it, the endpoints on this page return `404 Not Found`.
On GitLab.com, you cannot enable the flag yourself.
For details, see [enable the Cargo registry](../../user/packages/cargo_registry/_index.md#enable-the-cargo-registry).

## Retrieve the registry configuration

Retrieves the `config.json` file of the registry's sparse index.
Cargo reads this file to find the download and API URLs.

```plaintext
GET /projects/:id/packages/cargo/config.json
```

| Attribute | Type   | Required | Description |
| --------- | ------ | -------- | ----------- |
| `id`      | string | Yes      | The ID or full path of the project. |

```shell
curl --request GET \
  --header "Authorization: Bearer <personal_access_token>" \
  --url "https://gitlab.example.com/api/v4/projects/1/packages/cargo/config.json"
```

Example response:

```json
{
  "dl": "https://gitlab.example.com/api/v4/projects/1/packages/cargo",
  "api": "https://gitlab.example.com/api/v4/projects/1/packages/cargo",
  "auth-required": true
}
```

`auth-required` is `false` for public projects.

## Retrieve the index file for a crate

Retrieves the sparse index file for a crate.
The path follows the [Cargo index layout](https://doc.rust-lang.org/cargo/reference/registry-index.html#index-files),
which depends on the length of the crate name.

```plaintext
GET /projects/:id/packages/cargo/1/:package_name
GET /projects/:id/packages/cargo/2/:package_name
GET /projects/:id/packages/cargo/3/:first_char/:package_name
GET /projects/:id/packages/cargo/:prefix_1/:prefix_2/:package_name
```

| Attribute      | Type   | Required | Description |
| -------------- | ------ | -------- | ----------- |
| `id`           | string | Yes      | The ID or full path of the project. |
| `package_name` | string | Yes      | The name of the crate. |
| `first_char`   | string | Conditional | The first character of the crate name. Required if the crate name has three characters. |
| `prefix_1`     | string | Conditional | The first two characters of the crate name. Required if the crate name has four or more characters. |
| `prefix_2`     | string | Conditional | The third and fourth characters of the crate name. Required if the crate name has four or more characters. |

Use the path that matches the crate name:

| Crate name length | Path | Example |
| ----------------- | ---- | ------- |
| 1 character       | `1/:package_name` | `1/a` |
| 2 characters      | `2/:package_name` | `2/ab` |
| 3 characters      | `3/:first_char/:package_name` | `3/a/abc` |
| 4 or more characters | `:prefix_1/:prefix_2/:package_name` | `my/-c/my-crate` |

The prefixes are lowercase.
If the path does not match the crate name, the endpoint returns `400 Bad Request`.

If successful, returns [`200 OK`](../rest/troubleshooting.md#status-codes) and
newline-delimited JSON with one line for each published version.
The most recently published version comes first.
The response lists at most the 500 most recently published versions.

If no published version exists, returns `404 Not Found`.

```shell
curl --request GET \
  --header "Authorization: Bearer <personal_access_token>" \
  --url "https://gitlab.example.com/api/v4/projects/1/packages/cargo/my/-c/my-crate"
```

Example response:

```plaintext
{"name":"my-crate","vers":"0.2.0","deps":[],"cksum":"<sha256>","features":{},"yanked":false,"links":null,"v":2}
{"name":"my-crate","vers":"0.1.0","deps":[],"cksum":"<sha256>","features":{},"yanked":false,"links":null,"v":2}
```

## Download a crate

Downloads the `.crate` file for a crate version.

```plaintext
GET /projects/:id/packages/cargo/:package_name/:package_version/download
```

| Attribute         | Type   | Required | Description |
| ----------------- | ------ | -------- | ----------- |
| `id`              | string | Yes      | The ID or full path of the project. |
| `package_name`    | string | Yes      | The name of the crate. |
| `package_version` | string | Yes      | The version of the crate. |

```shell
curl --request GET \
  --header "Authorization: Bearer <personal_access_token>" \
  --location \
  --url "https://gitlab.example.com/api/v4/projects/1/packages/cargo/my-crate/0.1.0/download" \
  --output my-crate-0.1.0.crate
```

This writes the downloaded file to `my-crate-0.1.0.crate` in the current directory.

## Publish a crate

Publishes a crate.
The request body uses the binary format of the
[Cargo publish API](https://doc.rust-lang.org/cargo/reference/registry-web-api.html#publish).
Use `cargo publish` instead of calling this endpoint directly.

```plaintext
PUT /projects/:id/packages/cargo/api/v1/crates/new
```

| Attribute | Type   | Required | Description |
| --------- | ------ | -------- | ----------- |
| `id`      | string | Yes      | The ID or full path of the project. |

GitLab processes the crate in the background.
The crate appears in the index after processing finishes.
A crate over 10 MB still returns `200 OK`, but processing fails and the crate
never appears in the index.

If successful, returns [`200 OK`](../rest/troubleshooting.md#status-codes) and the
response body Cargo expects:

```json
{
  "warnings": {
    "invalid_categories": [],
    "invalid_badges": [],
    "other": []
  }
}
```

Other possible status codes:

| Status | Reason |
| ------ | ------ |
| `400 Bad Request` | The version already exists, or the request is not valid. |
| `403 Forbidden`   | The crate name matches a [package protection rule](../../user/packages/package_registry/package_protection_rules.md), or you can't publish to the project. |
| `413 Request Entity Too Large` | The request exceeds the [Cargo package file size limit](../../administration/instance_limits.md#file-size-limits). |

Errors from the publish step, such as a duplicate version or a protected crate name,
use the format the Cargo client prints:

```json
{
  "errors": [
    { "detail": "Package already exists" }
  ]
}
```

Other errors, such as a missing permission, return a standard `message` body.
The `413` response has a plain-text body, not a `message` body.
