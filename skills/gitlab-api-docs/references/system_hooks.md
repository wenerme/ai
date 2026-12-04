# System hooks API

Set up and manage system hooks with the REST API.

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed

- System hooks for an organization [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/632591) in GitLab 19.6.

Use this API to manage [system hooks](../administration/system_hooks.md). System hooks
are different from [group webhooks](group_webhooks.md) that impact all projects and subgroups
in a group and [project webhooks](project_webhooks.md) that are limited to a single project.

Each system hook belongs to one organization, and the `organization_id` attribute shows which one.
All endpoints work only with the hooks of the current organization:

- Lists return only hooks in the current organization.
- New hooks are created in the current organization.
- Requests for a hook in another organization return `404 Not Found`.
  These requests include retrieving, updating, deleting, and testing the hook and managing its
  URL variables and custom headers.

Prerequisites:

- Administrator access.

Organization administrators who are not instance administrators cannot use this API.
They can manage system hooks in the  area.
For more information, see
[manage system hooks as an organization administrator](../administration/system_hooks.md#manage-system-hooks-as-an-organization-administrator).

## List all system hooks

Lists all system hooks in the current organization.

```plaintext
GET /hooks
```

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/hooks"
```

Example response:

```json
[
  {
    "id":1,
    "url":"https://gitlab.example.com/hook",
    "name": "Hook name",
    "description": "Hook description",
    "created_at":"2016-10-31T12:32:15.192Z",
    "push_events":true,
    "tag_push_events":false,
    "merge_requests_events": true,
    "repository_update_events": true,
    "enable_ssl_verification":true,
    "log_successful_deliveries":true,
    "log_failed_deliveries":true,
    "organization_id": 1,
    "alert_status": "executable",
    "disabled_until": null,
    "url_variables": [],
    "push_events_branch_filter": "",
    "branch_filter_strategy": "wildcard",
    "custom_webhook_template": "{\"event\":\"{{object_kind}}\"}",
    "custom_headers": [
      {
        "key": "X-Custom-Header"
      }
    ],
    "token_present": false,
    "signing_token_present": false
  }
]
```

## Retrieve system hook

- `name` and `description` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/460887) in GitLab 17.1.
- `token_present` and `signing_token_present` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231325) in GitLab 19.0.
- `log_successful_deliveries` and `log_failed_deliveries` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643569) in GitLab 19.7.

Retrieves a system hook by its ID.

```plaintext
GET /hooks/:id
```

| Attribute | Type    | Required | Description |
|-----------|---------|----------|-------------|
| `id`      | integer | Yes      | The ID of the hook. |

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/hooks/1"
```

Example response:

```json
{
  "id": 1,
  "url": "https://gitlab.example.com/hook",
  "name": "Hook name",
  "description": "Hook description",
  "created_at": "2016-10-31T12:32:15.192Z",
  "push_events": true,
  "tag_push_events": false,
  "merge_requests_events": true,
  "repository_update_events": true,
  "enable_ssl_verification": true,
  "log_successful_deliveries": true,
  "log_failed_deliveries": true,
  "organization_id": 1,
  "alert_status": "executable",
  "disabled_until": null,
  "url_variables": [],
  "push_events_branch_filter": "",
  "branch_filter_strategy": "wildcard",
  "custom_webhook_template": "{\"event\":\"{{object_kind}}\"}",
  "custom_headers": [
    {
      "key": "X-Custom-Header"
    }
  ],
  "token_present": false,
  "signing_token_present": false
}
```

## Add new system hook

- `name` and `description` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/460887) in GitLab 17.1.
- `signing_token` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231325) in GitLab 19.0 [with a feature flag](../administration/feature_flags/_index.md) named `webhook_signing_token`. Enabled by default.
- Feature flag `webhook_signing_token` [removed](https://gitlab.com/gitlab-org/gitlab/-/issues/596374) in GitLab 19.1.
- Rate limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264311) in GitLab 19.6.
- `log_successful_deliveries` and `log_failed_deliveries` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643569) in GitLab 19.7.

Adds a new system hook.

This endpoint has a rate limit of five requests per minute for each authenticated user.
Administrators can [change this limit](../administration/settings/rate-limit-on-webhook-operations.md).

```plaintext
POST /hooks
```

| Attribute                   | Type    | Required | Description |
|-----------------------------|---------|----------|-------------|
| `url`                       | string  | Yes      | The hook URL. |
| `branch_filter_strategy`    | string  | No       | Filter push events by branch. Possible values are `wildcard` (default), `regex`, and `all_branches`. |
| `custom_webhook_template`   | string  | No       | Custom template for the request payload. |
| `description`               | string  | No       | Description of the hook. |
| `enable_ssl_verification`   | boolean | No       | Do SSL verification when triggering the hook. |
| `log_failed_deliveries`     | boolean | No       | Record failed deliveries in recent events. Defaults to `true`. |
| `log_successful_deliveries` | boolean | No       | Record successful deliveries in recent events. Defaults to `false`. |
| `merge_requests_events`     | boolean | No       | Trigger hook on merge request events. |
| `name`                      | string  | No       | Name of the hook. |
| `push_events`               | boolean | No       | When true, the hook fires on push events. |
| `push_events_branch_filter` | string  | No       | Trigger hook on push events for matching branches only. |
| `repository_update_events`  | boolean | No       | Trigger hook on repository update events. |
| `signing_token`             | string  | No       | HMAC signing token used to compute the `webhook-signature` header. Must be in `whsec_<base64>` format encoding a 32-byte key. Not returned in the response. |
| `tag_push_events`           | boolean | No       | When true, the hook fires on new tags being pushed. |
| `token`                     | string  | No       | Secret token to validate received payloads. Not returned in the response. |
| `url_variables`             | array   | No       | URL variables for the hook. Each item has a `key` and a `value`. Reference a variable in `url` with `{key}`. |

Example request:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/hooks?url=https://gitlab.example.com/hook"
```

Example response:

```json
{
  "id":1,
  "url":"https://gitlab.example.com/hook",
  "name": "Hook name",
  "description": "Hook description",
  "created_at":"2016-10-31T12:32:15.192Z",
  "push_events":true,
  "tag_push_events":false,
  "merge_requests_events": true,
  "repository_update_events": true,
  "enable_ssl_verification":true,
  "log_successful_deliveries":false,
  "log_failed_deliveries":true,
  "organization_id": 1,
  "alert_status": "executable",
  "disabled_until": null,
  "url_variables": [],
  "push_events_branch_filter": "",
  "branch_filter_strategy": "wildcard",
  "custom_webhook_template": "{\"event\":\"{{object_kind}}\"}",
  "custom_headers": [
    {
      "key": "X-Custom-Header"
    }
  ],
  "token_present": false,
  "signing_token_present": false
}
```

## Update system hook

- `name` and `description` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/460887) in GitLab 17.1.
- `signing_token` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231325) in GitLab 19.0 [with a feature flag](../administration/feature_flags/_index.md) named `webhook_signing_token`. Enabled by default.
- Feature flag `webhook_signing_token` [removed](https://gitlab.com/gitlab-org/gitlab/-/issues/596374) in GitLab 19.1.
- `log_successful_deliveries` and `log_failed_deliveries` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643569) in GitLab 19.7.

Updates an existing system hook.

```plaintext
PUT /hooks/:hook_id
```

| Attribute                   | Type    | Required | Description |
|-----------------------------|---------|----------|-------------|
| `hook_id`                   | integer | Yes      | The ID of the system hook. |
| `branch_filter_strategy`    | string  | No       | Filter push events by branch. Possible values are `wildcard` (default), `regex`, and `all_branches`. |
| `custom_webhook_template`   | string  | No       | Custom template for the request payload. |
| `description`               | string  | No       | Description of the hook. |
| `enable_ssl_verification`   | boolean | No       | Do SSL verification when triggering the hook. |
| `log_failed_deliveries`     | boolean | No       | Record failed deliveries in recent events. |
| `log_successful_deliveries` | boolean | No       | Record successful deliveries in recent events. |
| `merge_requests_events`     | boolean | No       | Trigger hook on merge request events. |
| `name`                      | string  | No       | Name of the hook. |
| `push_events`               | boolean | No       | When true, the hook fires on push events. |
| `push_events_branch_filter` | string  | No       | Trigger hook on push events for matching branches only. |
| `repository_update_events`  | boolean | No       | Trigger hook on repository update events. |
| `signing_token`             | string  | No       | HMAC signing token used to compute the `webhook-signature` header. Must be in `whsec_<base64>` format encoding a 32-byte key. Not returned in the response. |
| `tag_push_events`           | boolean | No       | When true, the hook fires on new tags being pushed. |
| `token`                     | string  | No       | Secret token to validate received payloads. Not returned in the response. |
| `url`                       | string  | No       | The hook URL. |
| `url_variables`             | array   | No       | URL variables for the hook. Each item has a `key` and a `value`. Reference a variable in `url` with `{key}`. Merged with the existing URL variables. If the hook has URL variables and the update changes the resulting URL, GitLab clears all URL variables, even the ones in the request. |

## Test system hook

Executes the system hook with mock data.

```plaintext
POST /hooks/:id
```

| Attribute | Type    | Required | Description |
|-----------|---------|----------|-------------|
| `id`      | integer | Yes      | The ID of the hook. |

Example request:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/hooks/1"
```

The response is always the mock data:

```json
{
   "project_id" : 1,
   "owner_email" : "example@gitlabhq.com",
   "owner_name" : "Someone",
   "name" : "Ruby",
   "path" : "ruby",
   "event_name" : "project_create"
}
```

## Delete system hook

Deletes a system hook.

```plaintext
DELETE /hooks/:id
```

| Attribute | Type    | Required | Description |
|-----------|---------|----------|-------------|
| `id`      | integer | Yes      | The ID of the hook. |

Example request:

```shell
curl --request DELETE \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/hooks/2"
```

## Set a URL variable

```plaintext
PUT /hooks/:hook_id/url_variables/:key
```

Supported attributes:

| Attribute | Type    | Required | Description |
|-----------|---------|----------|-------------|
| `hook_id` | integer | Yes      | ID of the system hook. |
| `key`     | string  | Yes      | Key of the URL variable. |
| `value`   | string  | Yes      | Value of the URL variable. |

On success, this endpoint returns the response code `204 No Content`.

## Delete a URL variable

```plaintext
DELETE /hooks/:hook_id/url_variables/:key
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `hook_id` | integer           | Yes      | ID of the system hook. |
| `key`     | string            | Yes      | Key of the URL variable. |

On success, this endpoint returns the response code `204 No Content`.
