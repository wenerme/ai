# Applications API

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

Use this API to manage instance-wide OAuth applications that:

- [Use GitLab as an authentication provider](../integration/oauth_provider.md).
- [Allow access to GitLab resources on a user's behalf](oauth2.md).

> [!note]
> You cannot use this API to manage group applications or individual user applications.

Prerequisites:

- You must have administrator access to the instance.

## Create an application

- `granular_scopes` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/631825) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `granular_oauth_tokens`. Disabled by default.

> [!flag]
> The availability of the `granular_scopes` attribute is controlled by a feature flag. For more information, see the history.

Creates an application.

Returns `200` if the request succeeds.

```plaintext
POST /applications
```

Supported attributes:

| Attribute      | Type    | Required | Description                      |
|:---------------|:--------|:---------|:---------------------------------|
| `name`         | string  | yes      | Name of the application.         |
| `redirect_uri` | string  | yes      | Redirect URI of the application. |
| `scopes`       | string  | yes      | Scopes available to the application. Separate multiple scopes with a space. |
| `confidential` | boolean | no       | If `true`, the application can securely store client credentials, such as the client secret. Non-confidential applications (such as native mobile apps and Single Page Apps) might expose client credentials. Defaults to `true` if unspecified. |
| `granular_scopes` | array | no | Granular scopes to declare on the application, each pairing an access level with a list of permissions. |
| `granular_scopes[].access` | string | yes | Access level of the scope. One of `user`, `instance`, `all_memberships`, or `selected_memberships`. |
| `granular_scopes[].permissions` | array of strings | yes | Names of the permissions the scope grants, for example `execute_mcp_tool` or `read_member_role`. A deprecated permission returns a `400 Bad request` error that names the permissions that replace it, or says that it can no longer be assigned. |
| `granular_scopes[].group_ids` | array of integers | no | IDs of the groups the scope applies to. Used only when `access` is `selected_memberships`. |
| `granular_scopes[].project_ids` | array of integers | no | IDs of the projects the scope applies to. Used only when `access` is `selected_memberships`. |

Declaring granular scopes records which fine-grained permissions the application has, as a set of access levels and permissions. GitLab creates the application and stores this set together in one step. If GitLab rejects the set, it does not create the application.

Across all its granular scopes, an application can declare at most 20 groups and projects.

If you authenticate with a [fine-grained access token](../auth/tokens/fine_grained_access_tokens.md), set `scopes` to `granular` and declare the permissions in `granular_scopes`. Any other value in `scopes` returns `403 Forbidden`.

If the set of granular scopes an application declares changes later, GitLab revokes the consent that users gave to the application, together with their access tokens and authorization codes. Users must authorize the application again to accept the new set.

Example request:

```shell
curl --request POST \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --data "name=MyApplication&redirect_uri=http://redirect.uri&scopes=api read_user email" \
    --url "https://gitlab.example.com/api/v4/applications"
```

Example response:

```json
{
    "id":1,
    "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
    "application_name": "MyApplication",
    "secret": "ee1dd64b6adc89cf7e2c23099301ccc2c61b441064e9324d963c46902a85ec34",
    "callback_url": "http://redirect.uri",
    "confidential": true,
    "scopes": ["api", "read_user", "email"]
}
```

Example request with granular scopes:

```shell
curl --request POST \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --header "Content-Type: application/json" \
    --data '{"name": "MyApplication", "redirect_uri": "http://redirect.uri", "scopes": "api", "granular_scopes": [{"access": "user", "permissions": ["execute_mcp_tool"]}, {"access": "selected_memberships", "permissions": ["read_member_role"], "group_ids": [5]}]}' \
    --url "https://gitlab.example.com/api/v4/applications"
```

The response adds these attributes:

| Attribute | Type | Description |
|:----------|:-----|:------------|
| `granular_scopes` | array | Granular scopes stored on the application, each with `access`, `permissions`, `group_id`, and `project_id`. |
| `granular_scopes[].group_id` | integer | ID of the group when the scope targets a group, otherwise `null`. |
| `granular_scopes[].project_id` | integer | ID of the project when the scope targets a project, otherwise `null`. |
| `warnings` | array of strings | Warnings returned when no `user` scope grants `execute_mcp_tool`. Tokens for such an application cannot use the GitLab MCP server. |

While an application has granular scopes, GitLab adds the `granular` scope to its `scopes`.

Example response:

```json
{
    "id": 2,
    "application_id": "0a9c3b1f2e4d5c6b7a8f9e0d1c2b3a4f5e6d7c8b9a0f1e2d3c4b5a6f7e8d9c0b",
    "application_name": "MyApplication",
    "secret": "<application_secret>",
    "callback_url": "http://redirect.uri",
    "confidential": true,
    "scopes": ["api", "granular"],
    "granular_scopes": [
        { "access": "user", "permissions": ["execute_mcp_tool"], "project_id": null, "group_id": null },
        { "access": "selected_memberships", "permissions": ["read_member_role"], "project_id": null, "group_id": 5 }
    ]
}
```

## List all applications

Lists all applications.

```plaintext
GET /applications
```

Example request:

```shell
curl --request GET \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/applications"
```

Example response:

```json
[
    {
        "id":1,
        "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
        "application_name": "MyApplication",
        "callback_url": "http://redirect.uri",
        "confidential": true,
        "scopes": ["api", "read_user"]
    }
]
```

> [!note]
> The `secret` value is not exposed by this API.

## Update an application

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643796) in GitLab 19.8.
- `granular_scopes` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643796) in GitLab 19.8 [with a feature flag](../administration/feature_flags/_index.md) named `granular_oauth_tokens`. Disabled by default.

> [!flag]
> The availability of the `granular_scopes` attribute is controlled by a feature flag. For more information, see the history.

Updates a specified application.

You cannot update the `redirect_uri` and `confidential` attributes of an
existing application. To change them, delete the application and create it
again.

```plaintext
PUT /applications/:id
```

Supported attributes:

| Attribute         | Type    | Required | Description |
|:------------------|:--------|:---------|:------------|
| `id`              | integer | yes      | The ID of the application (not the `application_id`). |
| `granular_scopes` | array   | no       | Granular scopes to declare on the application, each pairing an access level with a list of permissions. Replaces the declared set. An empty array clears it. |
| `granular_scopes[].access` | string | yes | Access level of the scope. One of `user`, `instance`, `all_memberships`, or `selected_memberships`. |
| `granular_scopes[].permissions` | array of strings | yes | Names of the permissions the scope grants, for example `execute_mcp_tool` or `read_member_role`. |
| `granular_scopes[].group_ids` | array of integers | no | IDs of the groups the scope applies to. Used only when `access` is `selected_memberships`. |
| `granular_scopes[].project_ids` | array of integers | no | IDs of the projects the scope applies to. Used only when `access` is `selected_memberships`. |
| `name`            | string  | no       | Name of the application. |
| `scopes`          | string  | no       | Scopes available to the application. Separate multiple scopes with a space. |

GitLab updates the attributes and the declared set together in one step. If GitLab rejects the set,
it updates nothing.

When an application that already declared a set gets a different one, GitLab revokes the consent that users
gave to the application, together with their access tokens and authorization codes. The revocation runs in the
background after GitLab responds to the request. Users must authorize the application again to accept the new set.

If you authenticate with a [fine-grained access token](../auth/tokens/fine_grained_access_tokens.md),
you cannot clear the declared set or add scopes to the application. GitLab returns `403 Forbidden` instead.

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following response attributes:

| Attribute          | Type             | Description |
|:-------------------|:-----------------|:------------|
| `application_id`   | string           | OAuth client ID of the application. Differs from `id`. |
| `application_name` | string           | Name of the application. |
| `callback_url`     | string           | Redirect URI of the application. |
| `confidential`     | boolean          | If `true`, the application can securely store client credentials. |
| `granular_scopes`  | array            | Granular scopes stored on the application, each with `access`, `permissions`, `group_id`, and `project_id`. Returned only when the `granular_oauth_tokens` feature flag is enabled. |
| `granular_scopes[].group_id` | integer | ID of the group when the scope targets a group, otherwise `null`. |
| `granular_scopes[].project_id` | integer | ID of the project when the scope targets a project, otherwise `null`. |
| `id`               | integer          | ID of the application. |
| `scopes`           | array of strings | Scopes available to the application. While an application has granular scopes, includes `granular`. |
| `warnings`         | array of strings | Warnings returned when no `user` scope grants `execute_mcp_tool`. Tokens for such an application cannot use the GitLab MCP server. |

Example request:

```shell
curl --request PUT \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --header "Content-Type: application/json" \
    --data '{"name": "UpdatedApplication", "granular_scopes": [{"access": "user", "permissions": ["execute_mcp_tool"]}]}' \
    --url "https://gitlab.example.com/api/v4/applications/1"
```

Example response:

```json
{
    "id": 1,
    "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
    "application_name": "UpdatedApplication",
    "callback_url": "http://redirect.uri",
    "confidential": true,
    "scopes": ["api", "read_user", "granular"],
    "granular_scopes": [
        { "access": "user", "permissions": ["execute_mcp_tool"], "project_id": null, "group_id": null }
    ]
}
```

## Delete an application

Deletes a specified application.

Returns `204` if the request succeeds.

```plaintext
DELETE /applications/:id
```

Supported attributes:

| Attribute | Type    | Required | Description                                         |
|:----------|:--------|:---------|:----------------------------------------------------|
| `id`      | integer | yes      | The ID of the application (not the `application_id`). |

Example request:

```shell
curl --request DELETE \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/applications/:id"
```

## Renew an application secret

Renews the secret for a specified application. Returns `200` if the request succeeds.

```plaintext
POST /applications/:id/renew-secret
```

Supported attributes:

| Attribute | Type    | Required | Description                                         |
|:----------|:--------|:---------|:----------------------------------------------------|
| `id`      | integer | yes      | The ID of the application (not the `application_id`). |

Example request:

```shell
curl --request POST \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/applications/:id/renew-secret"
```

Example response:

```json
{
    "id":1,
    "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
    "application_name": "MyApplication",
    "secret": "ee1dd64b6adc89cf7e2c23099301ccc2c61b441064e9324d963c46902a85ec34",
    "callback_url": "http://redirect.uri",
    "confidential": true,
    "scopes": ["api", "read_user"]
}
```
