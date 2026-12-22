# User Applications API

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

Use this API to manage user-level OAuth applications that:

- [Use GitLab as an authentication provider](../integration/oauth_provider.md).
- [Allow access to GitLab resources on a user's behalf](oauth2.md).

> [!note]
> To manage instance-wide applications, use the [Applications API](applications.md).

Prerequisites:

- Administrator access or authenticated as the user who owns the application.

## Create an application

- `granular_scopes` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643797) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `granular_oauth_tokens`. Disabled by default.

> [!flag]
> The availability of the `granular_scopes` attribute is controlled by a feature flag. For more information, see the history.

Creates a new OAuth application for the authenticated user.

Returns `201` if the request succeeds.

```plaintext
POST /user/applications
```

Supported attributes:

| Attribute      | Type    | Required | Description                      |
|:---------------|:--------|:---------|:---------------------------------|
| `name`         | string  | yes      | Name of the application.         |
| `redirect_uri` | string  | yes      | Redirect URI of the application. |
| `scopes`       | string  | yes      | Scopes available to the application. Separate multiple scopes with a space. |
| `confidential` | boolean | no       | If `true`, the application can securely store client credentials, such as the client secret. Non-confidential applications (such as native mobile apps and Single Page Apps) might expose client credentials. If unspecified, defaults to `true`. |
| `granular_scopes` | array | no | Granular scopes to declare on the application, each pairing an access level with a list of permissions. |
| `granular_scopes[].access` | string | yes | Access level of the scope. One of `user`, `instance`, `all_memberships`, or `selected_memberships`. |
| `granular_scopes[].permissions` | array of strings | yes | Names of the permissions the scope grants, for example `execute_mcp_tool` or `read_member_role`. A deprecated permission returns a `400 Bad request` error that names the permissions that replace it, or says that it can no longer be assigned. |
| `granular_scopes[].group_ids` | array of integers | no | IDs of the groups the scope applies to. Used only when `access` is `selected_memberships`. |
| `granular_scopes[].project_ids` | array of integers | no | IDs of the projects the scope applies to. Used only when `access` is `selected_memberships`. |

Declaring granular scopes records which fine-grained permissions the application has, as a set of access levels and permissions. GitLab creates the application and stores this set together in one step. If GitLab rejects the set, it does not create the application.

Each group and project in a `selected_memberships` scope must be one that the authenticated user can access.

If you authenticate with a [fine-grained access token](../auth/tokens/fine_grained_access_tokens.md), set `scopes` to `granular` and declare the permissions in `granular_scopes`. Any other value in `scopes` returns `403 Forbidden`.

Example request:

```shell
curl --request POST \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --data "name=MyApplication&redirect_uri=http://redirect.uri&scopes=api read_user email" \
    --url "https://gitlab.example.com/api/v4/user/applications"
```

Example response:

```json
{
    "id":1,
    "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
    "application_name": "MyApplication",
    "secret": "ee1dd64b6adc89cf7e2c23099301ccc2c61b441064e9324d963c46902a85ec34",
    "callback_url": "http://redirect.uri",
    "confidential": true
}
```

Example request with granular scopes:

```shell
curl --request POST \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --header "Content-Type: application/json" \
    --data '{"name": "MyApplication", "redirect_uri": "http://redirect.uri", "scopes": "api", "granular_scopes": [{"access": "user", "permissions": ["execute_mcp_tool"]}, {"access": "all_memberships", "permissions": ["read_job"]}]}' \
    --url "https://gitlab.example.com/api/v4/user/applications"
```

With the `granular_oauth_tokens` feature flag enabled, the response adds the `granular_scopes` attribute, and `warnings` when no `user` scope grants `execute_mcp_tool`. Both are described in [Update an application](#update-an-application).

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
        { "access": "all_memberships", "permissions": ["read_job"], "project_id": null, "group_id": null }
    ]
}
```

## List all applications

Lists all applications owned by the authenticated user.

```plaintext
GET /user/applications
```

Example request:

```shell
curl --request GET \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/user/applications"
```

Example response:

```json
[
    {
        "id":1,
        "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
        "application_name": "MyApplication",
        "callback_url": "http://redirect.uri",
        "confidential": true
    }
]
```

## Retrieve a specific application

Retrieves details of a specific application owned by the authenticated user.

Returns `200` if the request succeeds.

```plaintext
GET /user/applications/:id
```

Supported attributes:

| Attribute | Type    | Required | Description                                         |
|:----------|:--------|:---------|:----------------------------------------------------|
| `id`      | integer | yes      | ID of the application. Differs from the `application_id`.' |

Example request:

```shell
curl --request GET \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/user/applications/:id"
```

Example response:

```json
{
    "id":1,
    "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
    "application_name": "MyApplication",
    "callback_url": "http://redirect.uri",
    "confidential": true
}
```

## Update an application

- `granular_scopes` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/633744) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `granular_oauth_tokens`. Disabled by default.

> [!flag]
> The availability of the `granular_scopes` attribute is controlled by a feature flag. For more information, see the history.

Updates an existing application owned by the authenticated user.

Returns `200` if the request succeeds.

```plaintext
PUT /user/applications/:id
```

Supported attributes:

| Attribute      | Type    | Required | Description                      |
|:---------------|:--------|:---------|:---------------------------------|
| `id`           | integer | yes      | ID of the application. Differs from the `application_id`.' |
| `granular_scopes` | array | no | Granular scopes to declare on the application, each pairing an access level with a list of permissions. Replaces the scopes the application declares. An empty array removes them. |
| `granular_scopes[].access` | string | yes | Access level of the scope. One of `user`, `instance`, `all_memberships`, or `selected_memberships`. |
| `granular_scopes[].permissions` | array of strings | yes | Names of the permissions the scope grants, for example `execute_mcp_tool` or `read_member_role`. A deprecated permission returns a `400 Bad request` error that names the permissions that replace it, or says that it can no longer be assigned. |
| `granular_scopes[].group_ids` | array of integers | no | IDs of the groups the scope applies to. Used only when `access` is `selected_memberships`. |
| `granular_scopes[].project_ids` | array of integers | no | IDs of the projects the scope applies to. Used only when `access` is `selected_memberships`. |
| `name`         | string  | no       | Name of the application.         |
| `scopes`       | string  | no       | Scopes available to the application. Separate multiple scopes with a space. |

Declaring granular scopes records which fine-grained permissions the application has, as a set of access levels and permissions. GitLab updates the application and stores this set together in one step. If GitLab rejects the set, it does not update the application.

Each group and project in a `selected_memberships` scope must be one that the authenticated user can access.

When an application that already declared a set gets a different one, GitLab revokes the consent that users gave to the application, together with their access tokens and authorization codes. The revocation runs in the background after GitLab responds to the request. Users must authorize the application again to accept the new set.

If you authenticate with a [fine-grained access token](../auth/tokens/fine_grained_access_tokens.md), you cannot clear the declared set or add scopes to the application. GitLab returns `403 Forbidden` instead.

To remove every granular scope from an application that has no other scope, set `scopes` in the same request.

Example request:

```shell
curl --request PUT \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --data "name=UpdatedApplication" \
    --url "https://gitlab.example.com/api/v4/user/applications/:id"
```

Example response:

```json
{
    "id":1,
    "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
    "application_name": "UpdatedApplication",
    "callback_url": "http://redirect.uri",
    "confidential": true
}
```

Example request with granular scopes:

```shell
curl --request PUT \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --header "Content-Type: application/json" \
    --data '{"granular_scopes": [{"access": "user", "permissions": ["execute_mcp_tool"]}, {"access": "selected_memberships", "permissions": ["read_member_role"], "group_ids": [5]}]}' \
    --url "https://gitlab.example.com/api/v4/user/applications/:id"
```

With the `granular_oauth_tokens` feature flag enabled, the response adds these attributes:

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
    "id": 1,
    "application_id": "5832fc6e14300a0d962240a8144466eef4ee93ef0d218477e55f11cf12fc3737",
    "application_name": "MyApplication",
    "callback_url": "http://redirect.uri",
    "confidential": true,
    "scopes": ["api", "granular"],
    "granular_scopes": [
        { "access": "user", "permissions": ["execute_mcp_tool"], "project_id": null, "group_id": null },
        { "access": "selected_memberships", "permissions": ["read_member_role"], "project_id": null, "group_id": 5 }
    ]
}
```

## Delete an application

Deletes a specified application owned by the authenticated user.

Returns `204` if the request succeeds.

```plaintext
DELETE /user/applications/:id
```

Supported attributes:

| Attribute | Type    | Required | Description                                         |
|:----------|:--------|:---------|:----------------------------------------------------|
| `id`      | integer | yes      | ID of the application. Differs from the `application_id`.' |

Example request:

```shell
curl --request DELETE \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/user/applications/:id"
```
