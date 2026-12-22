# Group Applications API

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/416504) in GitLab 19.6.

Use this API to manage [group-owned OAuth applications](../integration/oauth_provider.md#create-a-group-owned-application) that:

- [Use GitLab as an authentication provider](../integration/oauth_provider.md).
- [Allow access to GitLab resources on a user's behalf](oauth2.md).

> [!note]
> To manage instance-wide applications, use the [Applications API](applications.md).
> To manage user-owned applications, use the [User Applications API](user_applications.md).

Prerequisites:

- You must have the Owner role for the group.

## Create a group application

- `granular_scopes` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643795) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `granular_oauth_tokens`. Disabled by default.

> [!flag]
> The availability of the `granular_scopes` attribute is controlled by a feature flag. For more information, see the history.

Creates an OAuth application owned by the specified group.

```plaintext
POST /groups/:id/applications
```

Supported attributes:

| Attribute      | Type              | Required | Description                      |
|:---------------|:------------------|:---------|:---------------------------------|
| `id`           | integer or string | yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `name`         | string            | yes      | Name of the application.         |
| `redirect_uri` | string            | yes      | Redirect URI of the application. |
| `scopes`       | string            | yes      | Scopes available to the application. Separate multiple scopes with a space. |
| `confidential` | boolean           | no       | If `true`, the application can securely store client credentials, such as the client secret. Non-confidential applications (such as native mobile apps and Single Page Apps) might expose client credentials. If unspecified, defaults to `true`. |
| `granular_scopes` | array | no | Granular scopes to declare on the application, each pairing an access level with a list of permissions. |
| `granular_scopes[].access` | string | yes | Access level of the scope. One of `user` or `selected_memberships`. |
| `granular_scopes[].permissions` | array of strings | yes | Names of the permissions the scope grants, for example `execute_mcp_tool` or `read_member_role`. A deprecated permission returns a `400 Bad request` error that names the permissions that replace it, or says that it can no longer be assigned. |
| `granular_scopes[].group_ids` | array of integers | no | IDs of the groups the scope applies to. Used only when `access` is `selected_memberships`. Each group must be the group or one of its subgroups. |
| `granular_scopes[].project_ids` | array of integers | no | IDs of the projects the scope applies to. Used only when `access` is `selected_memberships`. Each project must belong to the group or one of its subgroups. |

Declaring granular scopes records which fine-grained permissions the application has, as a set of access levels and permissions. GitLab creates the application and stores this set together in one step. If GitLab rejects the set, it does not create the application. While an application has granular scopes, GitLab adds the `granular` scope to its `scopes`.

Across all its granular scopes, an application can declare at most 20 groups and projects.

If you authenticate with a [fine-grained access token](../auth/tokens/fine_grained_access_tokens.md), set `scopes` to `granular` and declare the permissions in `granular_scopes`. Any other value in `scopes` returns `403 Forbidden`.

If successful, returns [`201 Created`](rest/troubleshooting.md#status-codes) and the following response attributes:

| Attribute          | Type             | Description |
|:-------------------|:-----------------|:------------|
| `application_id`   | string           | OAuth client ID of the application. Differs from `id`. |
| `application_name` | string           | Name of the application. |
| `callback_url`     | string           | Redirect URI of the application. |
| `confidential`     | boolean          | If `true`, the application can securely store client credentials. |
| `granular_scopes` | array            | Granular scopes stored on the application, each with `access`, `permissions`, `group_id`, and `project_id`. Returned only when the `granular_oauth_tokens` feature flag is enabled. |
| `granular_scopes[].access` | string  | Access level of the scope. |
| `granular_scopes[].group_id` | integer | ID of the group when the scope targets a group, otherwise `null`. |
| `granular_scopes[].permissions` | array of strings | Names of the permissions the scope grants. |
| `granular_scopes[].project_id` | integer | ID of the project when the scope targets a project, otherwise `null`. |
| `id`               | integer          | ID of the application. |
| `scopes`           | array of strings | Scopes available to the application. |
| `secret`           | string           | Client secret of the application. Returned only when you create the application. |
| `warnings`         | array of strings | Warnings returned when no `user` scope grants `execute_mcp_tool`. Tokens for such an application cannot use the GitLab MCP server. Returned only when you declare granular scopes. |

Example request:

```shell
curl --request POST \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --data "name=MyApplication&redirect_uri=http://redirect.uri&scopes=api read_user email" \
    --url "https://gitlab.example.com/api/v4/groups/1/applications"
```

Example response:

```json
{
    "id": 1,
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
    --url "https://gitlab.example.com/api/v4/groups/1/applications"
```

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

> [!note]
> The `secret` value is returned only when you create the application.

## List all group applications

- `granular_scopes` response attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643795) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `granular_oauth_tokens`. Disabled by default.

Lists all OAuth applications owned by a specified group.

```plaintext
GET /groups/:id/applications
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `id`      | integer or string | yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and a list of applications, each with the following response attributes:

| Attribute          | Type             | Description |
|:-------------------|:-----------------|:------------|
| `application_id`   | string           | OAuth client ID of the application. Differs from `id`. |
| `application_name` | string           | Name of the application. |
| `callback_url`     | string           | Redirect URI of the application. |
| `confidential`     | boolean          | If `true`, the application can securely store client credentials. |
| `granular_scopes` | array            | Granular scopes stored on the application, each with `access`, `permissions`, `group_id`, and `project_id`. Returned only when the `granular_oauth_tokens` feature flag is enabled. |
| `granular_scopes[].access` | string  | Access level of the scope. |
| `granular_scopes[].group_id` | integer | ID of the group when the scope targets a group, otherwise `null`. |
| `granular_scopes[].permissions` | array of strings | Names of the permissions the scope grants. |
| `granular_scopes[].project_id` | integer | ID of the project when the scope targets a project, otherwise `null`. |
| `id`               | integer          | ID of the application. |
| `scopes`           | array of strings | Scopes available to the application. |

Example request:

```shell
curl --request GET \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/groups/1/applications"
```

Example response:

```json
[
    {
        "id": 1,
        "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
        "application_name": "MyApplication",
        "callback_url": "http://redirect.uri",
        "confidential": true,
        "scopes": ["api", "read_user"]
    }
]
```

## Retrieve a specific group application

- `granular_scopes` response attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643795) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `granular_oauth_tokens`. Disabled by default.

Retrieves details of a specified OAuth application owned by a group.

```plaintext
GET /groups/:id/applications/:application_id
```

Supported attributes:

| Attribute        | Type              | Required | Description |
|:-----------------|:------------------|:---------|:------------|
| `id`             | integer or string | yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `application_id` | integer           | yes      | ID of the application. Differs from the `application_id` field in the response, which is the OAuth client ID. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following response attributes:

| Attribute          | Type             | Description |
|:-------------------|:-----------------|:------------|
| `application_id`   | string           | OAuth client ID of the application. Differs from `id`. |
| `application_name` | string           | Name of the application. |
| `callback_url`     | string           | Redirect URI of the application. |
| `confidential`     | boolean          | If `true`, the application can securely store client credentials. |
| `granular_scopes` | array            | Granular scopes stored on the application, each with `access`, `permissions`, `group_id`, and `project_id`. Returned only when the `granular_oauth_tokens` feature flag is enabled. |
| `granular_scopes[].access` | string  | Access level of the scope. |
| `granular_scopes[].group_id` | integer | ID of the group when the scope targets a group, otherwise `null`. |
| `granular_scopes[].permissions` | array of strings | Names of the permissions the scope grants. |
| `granular_scopes[].project_id` | integer | ID of the project when the scope targets a project, otherwise `null`. |
| `id`               | integer          | ID of the application. |
| `scopes`           | array of strings | Scopes available to the application. |

Example request:

```shell
curl --request GET \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/groups/1/applications/1"
```

Example response:

```json
{
    "id": 1,
    "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
    "application_name": "MyApplication",
    "callback_url": "http://redirect.uri",
    "confidential": true,
    "scopes": ["api", "read_user"]
}
```

## Update a group application

- `granular_scopes` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643795) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `granular_oauth_tokens`. Disabled by default.

> [!flag]
> The availability of the `granular_scopes` attribute is controlled by a feature flag. For more information, see the history.

Updates a specified OAuth application owned by a group.

You cannot update the `redirect_uri` and `confidential` attributes of an
existing application. To change them, delete the application and create it
again.

```plaintext
PUT /groups/:id/applications/:application_id
```

Supported attributes:

| Attribute        | Type              | Required | Description |
|:-----------------|:------------------|:---------|:------------|
| `id`             | integer or string | yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `application_id` | integer           | yes      | ID of the application. Differs from the `application_id` field in the response, which is the OAuth client ID. |
| `granular_scopes` | array | no | Granular scopes to declare on the application, each pairing an access level with a list of permissions. |
| `granular_scopes[].access` | string | yes | Access level of the scope. One of `user` or `selected_memberships`. |
| `granular_scopes[].permissions` | array of strings | yes | Names of the permissions the scope grants, for example `execute_mcp_tool` or `read_member_role`. A deprecated permission returns a `400 Bad request` error that names the permissions that replace it, or says that it can no longer be assigned. |
| `granular_scopes[].group_ids` | array of integers | no | IDs of the groups the scope applies to. Used only when `access` is `selected_memberships`. Each group must be the group or one of its subgroups. |
| `granular_scopes[].project_ids` | array of integers | no | IDs of the projects the scope applies to. Used only when `access` is `selected_memberships`. Each project must belong to the group or one of its subgroups. |
| `name`           | string            | no       | Name of the application. |
| `scopes`         | string            | no       | Scopes available to the application. Separate multiple scopes with a space. |

Sending `granular_scopes` replaces the declared set of the application, and an empty array removes it.
GitLab updates the attributes and the set together in one step. If GitLab rejects the set, it changes nothing.
When the set changes, GitLab revokes each user's authorization of the application and the tokens issued with that authorization.
Each user must authorize the application again.
To keep the declared set, do not send `granular_scopes`.
To remove every other scope from an application that has granular scopes, set `scopes` to `granular`.
GitLab rejects an update that would leave the application without scopes.

Across all its granular scopes, an application can declare at most 20 groups and projects.

If you authenticate with a [fine-grained access token](../auth/tokens/fine_grained_access_tokens.md), you cannot clear the declared set or add scopes to the application. GitLab returns `403 Forbidden` instead.

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following response attributes:

| Attribute          | Type             | Description |
|:-------------------|:-----------------|:------------|
| `application_id`   | string           | OAuth client ID of the application. Differs from `id`. |
| `application_name` | string           | Name of the application. |
| `callback_url`     | string           | Redirect URI of the application. |
| `confidential`     | boolean          | If `true`, the application can securely store client credentials. |
| `granular_scopes` | array            | Granular scopes stored on the application, each with `access`, `permissions`, `group_id`, and `project_id`. Returned only when the `granular_oauth_tokens` feature flag is enabled. |
| `granular_scopes[].access` | string  | Access level of the scope. |
| `granular_scopes[].group_id` | integer | ID of the group when the scope targets a group, otherwise `null`. |
| `granular_scopes[].permissions` | array of strings | Names of the permissions the scope grants. |
| `granular_scopes[].project_id` | integer | ID of the project when the scope targets a project, otherwise `null`. |
| `id`               | integer          | ID of the application. |
| `scopes`           | array of strings | Scopes available to the application. |
| `warnings`         | array of strings | Warnings returned when no `user` scope grants `execute_mcp_tool`. Tokens for such an application cannot use the GitLab MCP server. Returned only when you declare granular scopes. |

Example request:

```shell
curl --request PUT \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --data "name=UpdatedApplication" \
    --url "https://gitlab.example.com/api/v4/groups/1/applications/1"
```

Example response:

```json
{
    "id": 1,
    "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
    "application_name": "UpdatedApplication",
    "callback_url": "http://redirect.uri",
    "confidential": true,
    "scopes": ["api", "read_user"]
}
```

Example request that replaces the declared set:

```shell
curl --request PUT \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --header "Content-Type: application/json" \
    --data '{"granular_scopes": [{"access": "user", "permissions": ["execute_mcp_tool"]}]}' \
    --url "https://gitlab.example.com/api/v4/groups/1/applications/1"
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

## Delete a group application

Deletes a specified OAuth application owned by a group.

```plaintext
DELETE /groups/:id/applications/:application_id
```

Supported attributes:

| Attribute        | Type              | Required | Description |
|:-----------------|:------------------|:---------|:------------|
| `id`             | integer or string | yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `application_id` | integer           | yes      | ID of the application. Differs from the `application_id` field in the response, which is the OAuth client ID. |

If successful, returns [`204 No Content`](rest/troubleshooting.md#status-codes).

Example request:

```shell
curl --request DELETE \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/groups/1/applications/1"
```
