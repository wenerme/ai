# Group-level protected branches API

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed

- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/500250) in GitLab 17.6. Feature flag `group_protected_branches` removed.

Use this API to manage [protected branch settings](../user/project/repository/branches/protected.md#in-a-group)
that are inherited by all projects in a group.
Group protected branches only support [valid access levels](#valid-access-levels) and, on GitLab Ultimate,
[custom roles](../user/custom_roles/_index.md).
Individual users and groups cannot be specified.

> [!warning]
> Protected branch settings for groups are restricted to top-level groups only.

## Rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267714) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `protected_branch_write_rate_limit_enforce`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

By default, each user can protect or unprotect branches 5,000 times every hour in each top-level group.
Protect and unprotect requests share this limit.
Requests to update a protected branch do not count against it.
Administrators can change the limit with the `protected_branch_write_limit` [application setting](settings.md#available-settings).
After you reach the limit, you receive [`429 Too Many Requests`](rest/troubleshooting.md#status-codes).

## Valid access levels

The access levels are defined in the `ProtectedRefAccess.allowed_access_levels` method.
These levels are recognized:

```plaintext
0  => No access
30 => Developer access
40 => Maintainer access
60 => Admin access
```

## List protected branches

Gets a list of protected branches from a group. If a wildcard is set, it is returned instead
of the exact name of the branches that match that wildcard.

```plaintext
GET /groups/:id/protected_branches
```

| Attribute | Type | Required | Description |
| --------- | ---- | -------- | ----------- |
| `id` | integer or string | yes | The ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `search` | string | no | Name or part of the name of protected branches to be searched for. |

```shell
curl --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/groups/5/protected_branches"
```

Example response:

```json
[
  {
    "id": 1,
    "name": "main",
    "push_access_levels": [
      {
        "id":  1,
        "access_level": 40,
        "user_id": null,
        "group_id": null,
        "access_level_description": "Maintainers"
      }
    ],
    "merge_access_levels": [
      {
        "id":  1,
        "access_level": 40,
        "user_id": null,
        "group_id": null,
        "access_level_description": "Maintainers"
      }
    ],
    "allow_force_push":false,
    "code_owner_approval_required": false
  },
  {
    "id": 1,
    "name": "release/*",
    "push_access_levels": [
      {
        "id":  1,
        "access_level": 40,
        "user_id": null,
        "group_id": null,
        "access_level_description": "Maintainers"
      }
    ],
    "merge_access_levels": [
      {
        "id":  1,
        "access_level": 40,
        "user_id": null,
        "group_id": null,
        "access_level_description": "Maintainers"
      }
    ],
    "allow_force_push":false,
    "code_owner_approval_required": false
  },
  ...
]
```

## Get a single protected branch or wildcard protected branch

Gets a single protected branch or wildcard protected branch.

```plaintext
GET /groups/:id/protected_branches/:name
```

| Attribute | Type | Required | Description |
| --------- | ---- | -------- | ----------- |
| `id` | integer or string | yes | The ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `name` | string | yes | The name of the branch or wildcard. |

```shell
curl --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/groups/5/protected_branches/main"
```

Example response:

```json
{
  "id": 1,
  "name": "main",
  "push_access_levels": [
    {
      "id":  1,
      "access_level": 40,
      "user_id": null,
      "group_id": null,
      "access_level_description": "Maintainers"
    }
  ],
  "merge_access_levels": [
    {
      "id":  1,
      "access_level": 40,
      "user_id": null,
      "group_id": null,
      "access_level_description": "Maintainers"
    }
  ],
  "allow_force_push":false,
  "code_owner_approval_required": false
}
```

## Protect repository branches

- `member_role_id` parameter [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/241819) in GitLab 19.2 [with a feature flag](../administration/feature_flags/_index.md) named `custom_roles_for_protected_branches`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/594891) in GitLab 19.4. Feature flag `custom_roles_for_protected_branches` removed.
- Support for instance-wide custom roles on GitLab Self-Managed and GitLab Dedicated [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/636515) in GitLab 19.7.

Protects a single repository branch using a wildcard protected branch.

```plaintext
POST /groups/:id/protected_branches
```

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/groups/5/protected_branches?name=*-stable&push_access_level=30&merge_access_level=30&unprotect_access_level=40"
```

| Attribute                                    | Type | Required | Description |
| -------------------------------------------- | ---- | -------- | ----------- |
| `id`                                         | integer or string | yes | The ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `name`                                       | string         | yes | The name of the branch or wildcard. |
| `allow_force_push`                           | boolean        | no  | Allow all users with push access to force push. Default: `false`. |
| `allowed_to_merge`                           | array          | no  | Array of access levels allowed to merge, with each described by a hash of the form `{access_level: integer}` or `{member_role_id: integer}`. `member_role_id` is Ultimate only. |
| `allowed_to_push`                            | array          | no  | Array of access levels allowed to push, with each described by a hash of the form `{access_level: integer}` or `{member_role_id: integer}`. `member_role_id` is Ultimate only. |
| `allowed_to_unprotect`                       | array          | no  | Array of access levels allowed to unprotect, with each described by a hash of the form `{access_level: integer}` or `{member_role_id: integer}`. `member_role_id` is Ultimate only. |
| `code_owner_approval_required`               | boolean        | no  | Prevent pushes to this branch if it matches an item in the [`CODEOWNERS` file](../user/project/codeowners/_index.md). Default: `false`. |
| `merge_access_level`                         | integer        | no  | Access levels allowed to merge. Defaults: `40`, Maintainer role. Does not support custom roles. Use `allowed_to_merge` with `member_role_id` instead. |
| `push_access_level`                          | integer        | no  | Access levels allowed to push. Defaults: `40`, Maintainer role. Does not support custom roles. Use `allowed_to_push` with `member_role_id` instead. |
| `unprotect_access_level`                     | integer        | no  | Access levels allowed to unprotect. Defaults: `40`, Maintainer role. Does not support custom roles. Use `allowed_to_unprotect` with `member_role_id` instead. |
{.sortable}

Example response:

```json
{
  "id": 1,
  "name": "*-stable",
  "push_access_levels": [
    {
      "id":  1,
      "access_level": 30,
      "user_id": null,
      "group_id": null,
      "access_level_description": "Developers + Maintainers"
    }
  ],
  "merge_access_levels": [
    {
      "id":  1,
      "access_level": 30,
      "user_id": null,
      "group_id": null,
      "access_level_description": "Developers + Maintainers"
    }
  ],
  "unprotect_access_levels": [
    {
      "id":  1,
      "access_level": 40,
      "user_id": null,
      "group_id": null,
      "access_level_description": "Maintainers"
    }
  ],
  "allow_force_push":false,
  "code_owner_approval_required": false
}
```

### Example with access levels

Use access levels to configure group protected branches:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{
    "name": "main",
    "allowed_to_push": [{"access_level": 30}],
    "allowed_to_merge": [{
        "access_level": 30
      },{
        "access_level": 40
      }
    ]}' \
  --url "https://gitlab.example.com/api/v4/groups/5/protected_branches"
```

Example response:

```json
{
    "id": 5,
    "name": "main",
    "push_access_levels": [
        {
            "id": 1,
            "access_level": 30,
            "access_level_description": "Developers + Maintainers",
            "user_id": null,
            "group_id": null
        }
    ],
    "merge_access_levels": [
        {
            "id": 1,
            "access_level": 30,
            "access_level_description": "Developers + Maintainers",
            "user_id": null,
            "group_id": null
        },
        {
            "id": 2,
            "access_level": 40,
            "access_level_description": "Maintainers",
            "user_id": null,
            "group_id": null
        }
    ],
    "unprotect_access_levels": [
        {
            "id": 1,
            "access_level": 40,
            "access_level_description": "Maintainers",
            "user_id": null,
            "group_id": null
        }
    ],
    "allow_force_push":false,
    "code_owner_approval_required": false
}
```

### Example with a custom role

- Tier: Ultimate

Use `member_role_id` to allow a [custom role](../user/custom_roles/_index.md) to merge to a group protected branch.
On GitLab.com, the custom role must belong to the same top-level group as the protected branch.
On GitLab Self-Managed and GitLab Dedicated, the custom role must be instance-wide
or belong to the same top-level group.
You cannot use a custom admin role.

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{
    "name": "main",
    "allowed_to_merge": [{"member_role_id": 42}],
    "push_access_level": 40
  }' \
  --url "https://gitlab.example.com/api/v4/groups/5/protected_branches"
```

Example response:

```json
{
    "id": 5,
    "name": "main",
    "push_access_levels": [
        {
            "id": 1,
            "access_level": 40,
            "access_level_description": "Maintainers",
            "user_id": null,
            "group_id": null
        }
    ],
    "merge_access_levels": [
        {
            "id": 1,
            "access_level": 30,
            "access_level_description": "Lead Developer",
            "user_id": null,
            "group_id": null,
            "member_role_id": 42,
            "member_role_name": "Lead Developer"
        }
    ],
    "allow_force_push":false,
    "code_owner_approval_required": false
}
```

## Unprotect repository branches

Unprotects the given protected branch or wildcard protected branch.

```plaintext
DELETE /groups/:id/protected_branches/:name
```

```shell
curl --request DELETE \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/groups/5/protected_branches/*-stable"
```

| Attribute | Type | Required | Description |
| --------- | ---- | -------- | ----------- |
| `id` | integer or string | yes | The ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `name` | string | yes | The name of the branch. |

Example response:

```json
{
   "name": "main",
   "push_access_levels": [
      {
         "id": 12,
         "access_level": 40,
         "access_level_description": "Maintainers",
         "user_id": null,
         "group_id": null
      }
   ]
}
```

## Update a protected branch

- `member_role_id` parameter [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/241819) in GitLab 19.2 [with a feature flag](../administration/feature_flags/_index.md) named `custom_roles_for_protected_branches`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/594891) in GitLab 19.5. Feature flag `custom_roles_for_protected_branches` removed.
- Support for instance-wide custom roles on GitLab Self-Managed and GitLab Dedicated [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/636515) in GitLab 19.7.

Updates a protected branch.

```plaintext
PATCH /groups/:id/protected_branches/:name
```

```shell
curl --request PATCH \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/groups/5/protected_branches/feature-branch?allow_force_push=true&code_owner_approval_required=true"
```

| Attribute                                    | Type           | Required | Description                                                                                                                          |
| -------------------------------------------- | ---- | -------- | ----------- |
| `id`                                         | integer or string | yes      | The ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group.                       |
| `name`                                       | string         | yes      | The name of the branch.                                                                                                               |
| `allow_force_push`                           | boolean        | no       | When enabled, members who can push to this branch can also force push.                                                               |
| `allowed_to_push`                            | array          | no       | Array of push access levels, with each described by a hash.                                                                          |
| `allowed_to_merge`                           | array          | no       | Array of merge access levels, with each described by a hash.                                                                         |
| `allowed_to_unprotect`                       | array          | no       | Array of unprotect access levels, with each described by a hash.                                                                     |
| `code_owner_approval_required`               | boolean        | no       | Prevent pushes to this branch if it matches an item in the [`CODEOWNERS` file](../user/project/codeowners/_index.md). Default: `false`. |
{.sortable}

Elements in the `allowed_to_push`, `allowed_to_merge`, and `allowed_to_unprotect` arrays should take the form
`{access_level: integer}` or, on GitLab Ultimate, `{member_role_id: integer}` to allow a
[custom role](../user/custom_roles/_index.md).
Each access level must be a valid value from the [valid access levels](#valid-access-levels).
On GitLab.com, the custom role referenced by `member_role_id` must belong to the same top-level group
as the protected branch.
On GitLab Self-Managed and GitLab Dedicated, the custom role must be instance-wide
or belong to the same top-level group.
You cannot use a custom admin role.

- To update access levels, you must also pass the `id` of the `access_level` in the respective hash.
- To delete access levels, you must pass `_destroy` set to `true`. See the following examples.

### Example: create a `push_access_level` record

```shell
curl --request PATCH \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{"allowed_to_push": [{"access_level": 40}]}' \
  --url "https://gitlab.example.com/api/v4/groups/5/protected_branches/main"
```

Example response:

```json
{
   "name": "main",
   "push_access_levels": [
      {
         "id": 12,
         "access_level": 40,
         "access_level_description": "Maintainers",
         "user_id": null,
         "group_id": null
      }
   ]
}
```

### Example: update a `push_access_level` record

```shell
curl --request PATCH \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{"allowed_to_push": [{"id": 12, "access_level": 0}]}' \
  --url "https://gitlab.example.com/api/v4/groups/5/protected_branches/main"
```

Example response:

```json
{
   "name": "main",
   "push_access_levels": [
      {
         "id": 12,
         "access_level": 0,
         "access_level_description": "No One",
         "user_id": null,
         "group_id": null
      }
   ]
}
```

### Example: delete a `push_access_level` record

```shell
curl --request PATCH \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{"allowed_to_push": [{"id": 12, "_destroy": true}]}' \
  --url "https://gitlab.example.com/api/v4/groups/5/protected_branches/main"
```

Example response:

```json
{
   "name": "main",
   "push_access_levels": []
}
```
