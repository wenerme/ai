# Project webhooks API

Set up and manage webhooks for a project with the REST API.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Use this API to manage [project webhooks](../user/project/integrations/webhooks.md). Project webhooks
are different from [system hooks](system_hooks.md) that impact the entire instance, and
[group webhooks](group_webhooks.md) that impact all projects and subgroups in a group.

Prerequisites:

- You must be an administrator or have the Maintainer or Owner role for the project.

## List webhooks for a project

Get a list of project webhooks.

```plaintext
GET /projects/:id/hooks
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `id`      | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |

## Retrieve a project webhook

- `name` and `description` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/460887) in GitLab 17.1.
- `token_present` and `signing_token_present` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231325) in GitLab 19.0.
- `log_successful_deliveries` and `log_failed_deliveries` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643569) in GitLab 19.7.

Retrieves a specified webhook for a project.

```plaintext
GET /projects/:id/hooks/:hook_id
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `hook_id` | integer           | Yes      | ID of a project webhook. |
| `id`      | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |

Example response:

```json
{
  "id": 1,
  "url": "http://example.com/hook",
  "name": "Hook name",
  "description": "Hook description",
  "project_id": 3,
  "push_events": true,
  "push_events_branch_filter": "",
  "issues_events": true,
  "confidential_issues_events": true,
  "merge_requests_events": true,
  "tag_push_events": true,
  "note_events": true,
  "confidential_note_events": true,
  "job_events": true,
  "pipeline_events": true,
  "wiki_page_events": true,
  "deployment_events": true,
  "releases_events": true,
  "milestone_events": true,
  "feature_flag_events": true,
  "enable_ssl_verification": true,
  "log_successful_deliveries": true,
  "log_failed_deliveries": true,
  "repository_update_events": false,
  "alert_status": "executable",
  "disabled_until": null,
  "url_variables": [ ],
  "created_at": "2012-10-12T17:04:47Z",
  "resource_access_token_events": true,
  "custom_webhook_template": "{\"event\":\"{{object_kind}}\"}",
  "custom_headers": [
    {
      "key": "Authorization"
    }
  ],
  "token_present": false,
  "signing_token_present": false
}
```

## List project webhook events

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/151048) in GitLab 17.3.

Lists all events for a specified project webhook in the past 7 days from start date.

```plaintext
GET /projects/:id/hooks/:hook_id/events
```

Supported attributes:

| Attribute  | Type              | Required | Description |
|:-----------|:------------------|:---------|:------------|
| `hook_id`  | integer           | Yes      | ID of a project webhook. |
| `id`       | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `status`   | integer or string | No       | Response status code of the events, for example: `200` or `500`. You can search by status category: `successful` (200-299), `client_failure` (400-499), and `server_failure` (500-599). |
| `page`     | integer           | No       | Page to retrieve. Defaults to `1`. |
| `per_page` | integer           | No       | Number of records to return per page. Defaults to `20`. |

In each event, `request_data` is the request body sent to the webhook. It is usually a JSON object.
With a [custom webhook template](../user/project/integrations/webhooks.md#custom-webhook-template),
it can be any JSON value, such as an array.

Example response:

```json
[
  {
    "id": 1,
    "url": "https://example.net/",
    "trigger": "push_hooks",
    "request_headers": {
      "Content-Type": "application/json",
      "User-Agent": "GitLab/17.1.0-pre",
      "Idempotency-Key": "3a427872-00df-429c-9bc9-a9475de2efe4",
      "X-Gitlab-Event": "Push Hook",
      "X-Gitlab-Webhook-UUID": "3c5c0404-c866-44bc-a5f6-452bb1bfc76e",
      "X-Gitlab-Instance": "https://gitlab.example.com",
      "X-Gitlab-Event-UUID": "9cebe914-4827-408f-b014-cfa23a47a35f",
      "X-Gitlab-Token": "[REDACTED]"
    },
    "request_data": {
      "object_kind": "push",
      "event_name": "push",
      "before": "468abc807a2b2572f43e72c743b76cee6db24025",
      "after": "f15b32277d2c55c6c595845a87109b09c913c556",
      "ref": "refs/heads/master",
      "ref_protected": true,
      "checkout_sha": "f15b32277d2c55c6c595845a87109b09c913c556",
      "message": null,
      "user_id": 1,
      "user_name": "Administrator",
      "user_username": "root",
      "user_email": null,
      "user_avatar": "https://www.gravatar.com/avatar/13efe0d4559475ba84ecc802061febbdea6e224fcbffd7ec7da9cd431845299c?s=80&d=identicon",
      "project_id": 7,
      "project": {
        "id": 7,
        "name": "Flight",
        "description": "Incidunt ea ab officia a veniam.",
        "web_url": "https://gitlab.example.com/flightjs/Flight",
        "avatar_url": null,
        "git_ssh_url": "ssh://git@gitlab.example.com:2222/flightjs/Flight.git",
        "git_http_url": "https://gitlab.example.com/flightjs/Flight.git",
        "namespace": "Flightjs",
        "visibility_level": 10,
        "path_with_namespace": "flightjs/Flight",
        "default_branch": "master",
        "ci_config_path": null,
        "homepage": "https://gitlab.example.com/flightjs/Flight",
        "url": "ssh://git@gitlab.example.com:2222/flightjs/Flight.git",
        "ssh_url": "ssh://git@gitlab.example.com:2222/flightjs/Flight.git",
        "http_url": "https://gitlab.example.com/flightjs/Flight.git"
      },
      "commits": [
        {
          "id": "f15b32277d2c55c6c595845a87109b09c913c556",
          "message": "v1.5.2\n",
          "title": "v1.5.2",
          "timestamp": "2017-06-19T14:39:53-07:00",
          "url": "https://gitlab.example.com/flightjs/Flight/-/commit/f15b32277d2c55c6c595845a87109b09c913c556",
          "author": {
            "name": "Andrew Lunny",
            "email": "[REDACTED]"
          },
          "added": [],
          "modified": [
            "package.json"
          ],
          "removed": []
        },
        {
          "id": "8749d49930866a4871fa086adbd7d2057fcc3ebb",
          "message": "Merge pull request #378 from flightjs/alunny/publish_lib\n\npublish lib and index to npm",
          "title": "Merge pull request #378 from flightjs/alunny/publish_lib",
          "timestamp": "2017-06-16T10:26:39-07:00",
          "url": "https://gitlab.example.com/flightjs/Flight/-/commit/8749d49930866a4871fa086adbd7d2057fcc3ebb",
          "author": {
            "name": "angus croll",
            "email": "[REDACTED]"
          },
          "added": [],
          "modified": [
            "package.json"
          ],
          "removed": []
        },
        {
          "id": "468abc807a2b2572f43e72c743b76cee6db24025",
          "message": "publish lib and index to npm\n",
          "title": "publish lib and index to npm",
          "timestamp": "2017-06-16T10:23:04-07:00",
          "url": "https://gitlab.example.com/flightjs/Flight/-/commit/468abc807a2b2572f43e72c743b76cee6db24025",
          "author": {
            "name": "Andrew Lunny",
            "email": "[REDACTED]"
          },
          "added": [],
          "modified": [
            "package.json"
          ],
          "removed": []
        }
      ],
      "total_commits_count": 3,
      "push_options": {},
      "repository": {
        "name": "Flight",
        "url": "ssh://git@gitlab.example.com:2222/flightjs/Flight.git",
        "description": "Incidunt ea ab officia a veniam.",
        "homepage": "https://gitlab.example.com/flightjs/Flight",
        "git_http_url": "https://gitlab.example.com/flightjs/Flight.git",
        "git_ssh_url": "ssh://git@gitlab.example.com:2222/flightjs/Flight.git",
        "visibility_level": 10
      }
    },
    "response_headers": {
      "Date": "Sun, 26 May 2024 03:03:17 GMT",
      "Content-Type": "application/json; charset=utf-8",
      "Content-Length": "16",
      "Connection": "close",
      "X-Powered-By": "Express",
      "Access-Control-Allow-Origin": "*",
      "X-Pd-Status": "sent to primary"
    },
    "response_body": "{\"success\":true}",
    "execution_duration": 1.0906479999999874,
    "response_status": "200"
  },
  {
    "id": 2,
    "url": "https://example.net/",
    "trigger": "push_hooks",
    "request_headers": {
      "Content-Type": "application/json",
      "User-Agent": "GitLab/17.1.0-pre",
      "Idempotency-Key": "7c6e0583-49f2-4dc5-a50b-4c0bcf3c1b27",
      "X-Gitlab-Event": "Push Hook",
      "X-Gitlab-Webhook-UUID": "a753eedb-1d72-4549-9ca7-eac8ea8e50dd",
      "X-Gitlab-Instance": "https://gitlab.example.com",
      "X-Gitlab-Event-UUID": "842d7c3e-3114-4396-8a95-66c084d53cb1",
      "X-Gitlab-Token": "[REDACTED]"
    },
    "request_data": {
      "object_kind": "push",
      "event_name": "push",
      "before": "468abc807a2b2572f43e72c743b76cee6db24025",
      "after": "f15b32277d2c55c6c595845a87109b09c913c556",
      "ref": "refs/heads/master",
      "ref_protected": true,
      "checkout_sha": "f15b32277d2c55c6c595845a87109b09c913c556",
      "message": null,
      "user_id": 1,
      "user_name": "Administrator",
      "user_username": "root",
      "user_email": null,
      "user_avatar": "https://www.gravatar.com/avatar/13efe0d4559475ba84ecc802061febbdea6e224fcbffd7ec7da9cd431845299c?s=80&d=identicon",
      "project_id": 7,
      "project": {
        "id": 7,
        "name": "Flight",
        "description": "Incidunt ea ab officia a veniam.",
        "web_url": "https://gitlab.example.com/flightjs/Flight",
        "avatar_url": null,
        "git_ssh_url": "ssh://git@gitlab.example.com:2222/flightjs/Flight.git",
        "git_http_url": "https://gitlab.example.com/flightjs/Flight.git",
        "namespace": "Flightjs",
        "visibility_level": 10,
        "path_with_namespace": "flightjs/Flight",
        "default_branch": "master",
        "ci_config_path": null,
        "homepage": "https://gitlab.example.com/flightjs/Flight",
        "url": "ssh://git@gitlab.example.com:2222/flightjs/Flight.git",
        "ssh_url": "ssh://git@gitlab.example.com:2222/flightjs/Flight.git",
        "http_url": "https://gitlab.example.com/flightjs/Flight.git"
      },
      "commits": [
        {
          "id": "f15b32277d2c55c6c595845a87109b09c913c556",
          "message": "v1.5.2\n",
          "title": "v1.5.2",
          "timestamp": "2017-06-19T14:39:53-07:00",
          "url": "https://gitlab.example.com/flightjs/Flight/-/commit/f15b32277d2c55c6c595845a87109b09c913c556",
          "author": {
            "name": "Andrew Lunny",
            "email": "[REDACTED]"
          },
          "added": [],
          "modified": [
            "package.json"
          ],
          "removed": []
        },
        {
          "id": "8749d49930866a4871fa086adbd7d2057fcc3ebb",
          "message": "Merge pull request #378 from flightjs/alunny/publish_lib\n\npublish lib and index to npm",
          "title": "Merge pull request #378 from flightjs/alunny/publish_lib",
          "timestamp": "2017-06-16T10:26:39-07:00",
          "url": "https://gitlab.example.com/flightjs/Flight/-/commit/8749d49930866a4871fa086adbd7d2057fcc3ebb",
          "author": {
            "name": "angus croll",
            "email": "[REDACTED]"
          },
          "added": [],
          "modified": [
            "package.json"
          ],
          "removed": []
        },
        {
          "id": "468abc807a2b2572f43e72c743b76cee6db24025",
          "message": "publish lib and index to npm\n",
          "title": "publish lib and index to npm",
          "timestamp": "2017-06-16T10:23:04-07:00",
          "url": "https://gitlab.example.com/flightjs/Flight/-/commit/468abc807a2b2572f43e72c743b76cee6db24025",
          "author": {
            "name": "Andrew Lunny",
            "email": "[REDACTED]"
          },
          "added": [],
          "modified": [
            "package.json"
          ],
          "removed": []
        }
      ],
      "total_commits_count": 3,
      "push_options": {},
      "repository": {
        "name": "Flight",
        "url": "ssh://git@gitlab.example.com:2222/flightjs/Flight.git",
        "description": "Incidunt ea ab officia a veniam.",
        "homepage": "https://gitlab.example.com/flightjs/Flight",
        "git_http_url": "https://gitlab.example.com/flightjs/Flight.git",
        "git_ssh_url": "ssh://git@gitlab.example.com:2222/flightjs/Flight.git",
        "visibility_level": 10
      }
    },
    "response_headers": {
      "Date": "Sun, 26 May 2024 03:03:19 GMT",
      "Content-Type": "application/json; charset=utf-8",
      "Content-Length": "16",
      "Connection": "close",
      "X-Powered-By": "Express",
      "Access-Control-Allow-Origin": "*",
      "X-Pd-Status": "sent to primary"
    },
    "response_body": "{\"success\":true}",
    "execution_duration": 1.0716120000000728,
    "response_status": "200"
  }
]
```

## Resend a project webhook event

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/151130) in GitLab 17.4.
- Configurable rate limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/587887) in GitLab 19.3. Feature flag `web_hook_event_resend_api_endpoint_rate_limit` removed.

Resend a specific project webhook event from the past seven days.
GitLab resends the event with its logged `request_data`. GitLab replaces any value that is only an email address with `[REDACTED]`, so the resent body can differ from the original.
You can't resend an event whose request body was not logged. For these events, `request_data` is
`{"oversize": true}` or `{"non_object": true}`, or `request_data` is `{}` and `response_status` is `internal error`.

This endpoint has a rate limit of five requests per minute for each authenticated user for a given project.
All webhooks in the same project share the limit. On GitLab Self-Managed and GitLab Dedicated,
administrators can [change this limit](../administration/settings/rate-limit-on-webhook-operations.md).

```plaintext
POST /projects/:id/hooks/:hook_id/events/:hook_log_id/resend
```

Supported attributes:

| Attribute     | Type              | Required | Description |
|:--------------|:------------------|:---------|:------------|
| `hook_id`     | integer           | Yes      | ID of a project webhook. |
| `hook_log_id` | integer           | Yes      | ID of a project webhook event. |
| `id`          | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |

Example response:

```json
{
  "response_status": 200
}
```

## Add a webhook to a project

- `name` and `description` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/460887) in GitLab 17.1.
- `signing_token` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231325) in GitLab 19.0 [with a feature flag](../administration/feature_flags/_index.md) named `webhook_signing_token`. Enabled by default.
- Feature flag `webhook_signing_token` [removed](https://gitlab.com/gitlab-org/gitlab/-/issues/596374) in GitLab 19.1.
- `duo_flow_callback_enabled` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/249149) in GitLab 19.4 [with a feature flag](../administration/feature_flags/_index.md) named `duo_flow_callback_hooks`. Disabled by default.
- Rate limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263931) in GitLab 19.6.
- `log_successful_deliveries` and `log_failed_deliveries` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643569) in GitLab 19.7.

> [!flag]
> The availability of the `duo_flow_callback_enabled` attribute is controlled by a feature flag.
> For more information, see the history.
> Enabling the attribute where the feature is unavailable returns `400 Bad request`.
> Disabling it is always accepted.

Add a webhook to a specified project.

This endpoint has a rate limit of five requests per minute for each authenticated user for a given project.
On GitLab Self-Managed and GitLab Dedicated, administrators can
[change this limit](../administration/settings/rate-limit-on-webhook-operations.md).

```plaintext
POST /projects/:id/hooks
```

Supported attributes:

| Attribute                      | Type              | Required | Description |
|:-------------------------------|:------------------|:---------|:------------|
| `id`                           | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `url`                          | string            | Yes      | Project webhook URL. |
| `branch_filter_strategy`       | string            | No       | Filter push events by branch. Possible values are `wildcard` (default), `regex`, and `all_branches`. |
| `confidential_issues_events`   | boolean           | No       | Trigger project webhook on confidential issue events. |
| `confidential_note_events`     | boolean           | No       | Trigger project webhook on confidential note events. |
| `custom_headers`               | array             | No       | Custom headers for the project webhook. |
| `custom_webhook_template`      | string            | No       | Custom webhook template for the project webhook. |
| `deployment_events`            | boolean           | No       | Trigger project webhook on deployment events. |
| `description`                  | string            | No       | Description of the webhook. |
| `duo_flow_callback_enabled`    | boolean           | No       | Send GitLab Duo flow events to the project webhook. |
| `enable_ssl_verification`      | boolean           | No       | Do SSL verification when triggering the webhook. |
| `feature_flag_events`          | boolean           | No       | Trigger project webhook on feature flag events. |
| `issues_events`                | boolean           | No       | Trigger project webhook on issue events. |
| `job_events`                   | boolean           | No       | Trigger project webhook on job events. |
| `log_failed_deliveries`        | boolean           | No       | Record failed deliveries in recent events. Defaults to `true`. |
| `log_successful_deliveries`    | boolean           | No       | Record successful deliveries in recent events. Defaults to `false`. |
| `merge_requests_events`        | boolean           | No       | Trigger project webhook on merge request events. |
| `milestone_events`             | boolean           | No       | Trigger project webhook on milestone events. |
| `name`                         | string            | No       | Name of the project webhook. |
| `note_events`                  | boolean           | No       | Trigger project webhook on note events. |
| `pipeline_events`              | boolean           | No       | Trigger project webhook on pipeline events. |
| `push_events`                  | boolean           | No       | Trigger project webhook on push events. |
| `push_events_branch_filter`    | string            | No       | Trigger project webhook on push events for matching branches only. |
| `releases_events`              | boolean           | No       | Trigger project webhook on release events. |
| `resource_access_token_events` | boolean           | No       | Trigger project webhook on project access token expiry events. |
| `signing_token`                | string            | No       | HMAC signing token used to compute the `webhook-signature` header. Must be in `whsec_<base64>` format encoding a 32-byte key. Not returned in the response. |
| `tag_push_events`              | boolean           | No       | Trigger project webhook on tag push events. |
| `token`                        | string            | No       | Secret token to validate received payloads. Not returned in the response. |
| `url_variables`                | array             | No       | URL variables for the project webhook. Each item has a `key` and a `value`. Reference a variable in `url` with `{key}`. |
| `wiki_page_events`             | boolean           | No       | Trigger project webhook on wiki events. |
| `resource_deploy_token_events` | boolean           | No       | Trigger project webhook on project deploy token expiry events. |

## Update a project webhook

- `name` and `description` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/460887) in GitLab 17.1.
- `signing_token` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231325) in GitLab 19.0 [with a feature flag](../administration/feature_flags/_index.md) named `webhook_signing_token`. Enabled by default.
- Feature flag `webhook_signing_token` [removed](https://gitlab.com/gitlab-org/gitlab/-/issues/596374) in GitLab 19.1.
- `duo_flow_callback_enabled` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/249149) in GitLab 19.4 [with a feature flag](../administration/feature_flags/_index.md) named `duo_flow_callback_hooks`. Disabled by default.
- `log_successful_deliveries` and `log_failed_deliveries` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643569) in GitLab 19.7.

> [!flag]
> The availability of the `duo_flow_callback_enabled` attribute is controlled by a feature flag.
> For more information, see the history.
> Enabling the attribute where the feature is unavailable returns `400 Bad request`.
> Disabling it is always accepted.

Updates a project webhook for a specified project.

```plaintext
PUT /projects/:id/hooks/:hook_id
```

Supported attributes:

| Attribute                      | Type              | Required | Description |
|:-------------------------------|:------------------|:---------|:------------|
| `hook_id`                      | integer           | Yes      | ID of the project webhook. |
| `id`                           | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `url`                          | string            | Yes      | Project webhook URL. |
| `branch_filter_strategy`       | string            | No       | Filter push events by branch. Possible values are `wildcard` (default), `regex`, and `all_branches`. |
| `custom_headers`               | array             | No       | Custom headers for the project webhook. |
| `custom_webhook_template`      | string            | No       | Custom webhook template for the project webhook. |
| `description`                  | string            | No       | Description of the project webhook. |
| `confidential_issues_events`   | boolean           | No       | Trigger project webhook on confidential issue events. |
| `confidential_note_events`     | boolean           | No       | Trigger project webhook on confidential note events. |
| `deployment_events`            | boolean           | No       | Trigger project webhook on deployment events. |
| `duo_flow_callback_enabled`    | boolean           | No       | Send GitLab Duo flow events to the project webhook. |
| `enable_ssl_verification`      | boolean           | No       | Do SSL verification when triggering the hook. |
| `feature_flag_events`          | boolean           | No       | Trigger project webhook on feature flag events. |
| `issues_events`                | boolean           | No       | Trigger project webhook on issue events. |
| `job_events`                   | boolean           | No       | Trigger project webhook on job events. |
| `log_failed_deliveries`        | boolean           | No       | Record failed deliveries in recent events. |
| `log_successful_deliveries`    | boolean           | No       | Record successful deliveries in recent events. |
| `merge_requests_events`        | boolean           | No       | Trigger project webhook on merge request events. |
| `milestone_events`             | boolean           | No       | Trigger project webhook on milestone events. |
| `name`                         | string            | No       | Name of the project webhook. |
| `note_events`                  | boolean           | No       | Trigger project webhook on note events. |
| `pipeline_events`              | boolean           | No       | Trigger project webhook on pipeline events. |
| `push_events`                  | boolean           | No       | Trigger project webhook on push events. |
| `push_events_branch_filter`    | string            | No       | Trigger project webhook on push events for matching branches only. |
| `releases_events`              | boolean           | No       | Trigger project webhook on release events. |
| `resource_access_token_events` | boolean           | No       | Trigger project webhook on project access token expiry events. |
| `signing_token`                | string            | No       | HMAC signing token used to compute the `webhook-signature` header. Must be in `whsec_<base64>` format encoding a 32-byte key. Not returned in the response. |
| `tag_push_events`              | boolean           | No       | Trigger project webhook on tag push events. |
| `token`                        | string            | No       | Secret token to validate received payloads. Not returned in the response. When you change the webhook URL, the secret token is reset and not retained. |
| `url_variables`                | array             | No       | URL variables for the project webhook. Each item has a `key` and a `value`. Reference a variable in `url` with `{key}`. Merged with the existing URL variables. If the webhook has URL variables and the update changes the resulting URL, GitLab clears all URL variables, even the ones in the request. |
| `wiki_page_events`             | boolean           | No       | Trigger project webhook on wiki page events. |
| `resource_deploy_token_events` | boolean           | No       | Trigger project webhook on project deploy token expiry events. |

## Delete project webhook

Remove a webhook from a project. This method is idempotent and can be called multiple times. The project webhook is either
available or not.

```plaintext
DELETE /projects/:id/hooks/:hook_id
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `hook_id` | integer           | Yes      | ID of the project webhook. |
| `id`      | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |

If the project webhook is available, it's returned in the JSON response.
Otherwise, an empty response is returned.

## Trigger a test project webhook

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/147656) in GitLab 16.11.
- Special rate limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/150066) in GitLab 17.0 [with a feature flag](../administration/feature_flags/_index.md) named `web_hook_test_api_endpoint_rate_limit`. Enabled by default.
- Configurable rate limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/587887) in GitLab 19.3. Feature flag `web_hook_test_api_endpoint_rate_limit` removed.

Trigger a test project webhook for a specified project.

In GitLab 17.0 and later, this endpoint has a special rate limit:

- In GitLab 17.0, the rate was three requests per minute for each project webhook.
- In GitLab 17.1, this was changed to five requests per minute for each project and authenticated user.

On GitLab Self-Managed and GitLab Dedicated, administrators can
[change this limit](../administration/settings/rate-limit-on-webhook-operations.md).

```plaintext
POST /projects/:id/hooks/:hook_id/test/:trigger
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `hook_id` | integer           | Yes      | ID of the project webhook. |
| `id`      | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `trigger` | string            | Yes      | One of `push_events`, `tag_push_events`, `issues_events`, `confidential_issues_events`, `note_events`, `merge_requests_events`, `job_events`, `pipeline_events`, `wiki_page_events`, `releases_events`, `milestone_events`, `emoji_events`,`resource_access_token_events` or `resource_deploy_token_events`. |

Example response:

```json
{"message":"201 Created"}
```

## Set a custom header

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/153768) in GitLab 17.1.

```plaintext
PUT /projects/:id/hooks/:hook_id/custom_headers/:key
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `hook_id` | integer           | Yes      | ID of the project webhook. |
| `id`      | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `key`     | string            | Yes      | Key of the custom header. |
| `value`   | string            | Yes      | Value of the custom header. |

On success, this endpoint returns the response code `204 No Content`.

## Delete a custom header

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/153768) in GitLab 17.1.

```plaintext
DELETE /projects/:id/hooks/:hook_id/custom_headers/:key
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `hook_id` | integer           | Yes      | ID of the project webhook. |
| `id`      | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `key`     | string            | Yes      | Key of the custom header. |

On success, this endpoint returns the response code `204 No Content`.

## Set a URL variable

```plaintext
PUT /projects/:id/hooks/:hook_id/url_variables/:key
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `hook_id` | integer           | Yes      | ID of the project webhook. |
| `id`      | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `key`     | string            | Yes      | Key of the URL variable. |
| `value`   | string            | Yes      | Value of the URL variable. |

On success, this endpoint returns the response code `204 No Content`.

Setting the variable value does not automatically replace a literal value in the existing URL
with the placeholder.

To create a webhook that uses a URL variable, call
[`POST /projects/:id/hooks`](#add-a-webhook-to-a-project) with both the `url` attribute,
including the `{key}` placeholder, and the `url_variables` attribute.
To add URL variables to an existing webhook that has none, call
[`PUT /projects/:id/hooks/:hook_id`](#update-a-project-webhook) with the same attributes.

When an update changes the resulting URL, including the value of a URL variable the URL
references, GitLab clears the custom headers. If the webhook has URL variables, GitLab also clears
all URL variables, even the ones in the request. In this case, if the URL still contains a
placeholder, the request returns `422 Unprocessable Entity`.

To change the URL or a URL variable value of a webhook that has URL variables:

1. Call `PUT /projects/:id/hooks/:hook_id` with a `url` attribute that has no placeholders.
1. Call `PUT /projects/:id/hooks/:hook_id` with the new `url` attribute and a `url_variables` entry
   for each placeholder. If the webhook uses a secret token, include the `token` attribute,
   because changing the URL resets it.
1. If the webhook uses custom headers, call `PUT /projects/:id/hooks/:hook_id` with the
   `custom_headers` attribute to set them again.

## Delete a URL variable

```plaintext
DELETE /projects/:id/hooks/:hook_id/url_variables/:key
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `hook_id` | integer           | Yes      | ID of the project webhook. |
| `id`      | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `key`     | string            | Yes      | Key of the URL variable. |

On success, this endpoint returns the response code `204 No Content`.
