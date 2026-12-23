# GitLab application limits

Configure limits on an instance.

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed

GitLab, like most large applications, enforces limits in certain features to maintain a
minimum quality of performance. Allowing some features to be limitless could affect security,
performance, data, or could even exhaust the allocated resources for the application.

## Instance configuration

In the instance configuration page, you can find information about some of the
settings that are used in your current GitLab instance.

Depending on which limits you have configured, you can see:

- SSH host keys information
- [CI/CD limits](cicd/limits.md)
- GitLab Pages limits
- Package registry limits
- Rate limits
- Size limits

Because this page is visible to everybody, unauthenticated users only see the
information that is relevant to them.

To visit the instance configuration page:

1. In the left sidebar, select  () > .
1. On the Help page, select

The direct URL is `<gitlab_url>/help/instance_configuration`. For GitLab.com,
you can visit <https://gitlab.com/help/instance_configuration>.

## Rate limits

Rate limits can be used to improve the security and durability of GitLab.

For a complete list of rate limits, and how to change each one, see
[rate limits](../rate_limits/_index.md).

### By protected path

This setting limits the request rate on specific paths.

GitLab rate limits the following paths for POST requests by default:

```plaintext
'/users/password',
'/users/sign_in',
'/api/#{API::API.version}/session.json',
'/api/#{API::API.version}/session',
'/users',
'/users/confirmation',
'/unsubscribes/',
'/import/github/personal_access_token',
'/admin/session'
```

GitLab rate limits the following paths for GET requests by default:

```plaintext
'/users/sign_in_path'
```

Read more about [protected path rate limits](settings/protected_paths.md).

- **Default rate limit**: After 10 requests, the client must wait 60 seconds before trying again.

### Import and export

These settings limit file imports and exports for groups and projects, and imports from other sources.

| Limit                   | Default (per minute per user) |
|:------------------------|:------------------------------|
| Project import          | 6 import requests             |
| Project export          | 6 export requests             |
| Project export download | 1 download request            |
| Group import            | 6 import requests             |
| Group export            | 6 export requests             |
| Group export download   | 1 download request            |
| GitHub gists import     | 6 import requests             |
| Bitbucket Server import repository list | 6 requests |
| Gitea import repository list | 6 requests |

These settings [can be configured](settings/import_export_rate_limits.md).

#### Direct transfer migration

The following limits apply on migration by direct transfer.

| Limit                                                                      | Default     | Configurable |
|:---------------------------------------------------------------------------|:------------|:-------------|
| Number of migrations by a destination GitLab instance per minute per user. | 6           | No   |
| Relations export requests per minute per user for each project or group.   | 6           | Yes  |
| Relations export downloads per minute per user for each project or group.  | 100         | Yes  |
| Time to wait for decompressing an archive file.                            | 210 seconds | No   |
| Length of an NDJSON row.                                                   | 50 MiB      | Yes  |
| Time until an empty export status on source instance is raised.            | 5 minutes   | No   |
| Relation size that can be downloaded from the source instance.             | 5 GiB       | Yes  |
| Size of a decompressed archive.                                            | 10 GiB      | Yes  |

For more information on changing configurable limits, see
[import and export settings](settings/import_and_export_settings.md) and
[import and export rate limits](settings/import_export_rate_limits.md).

### Member Invitations

Limit the maximum daily member invitations allowed per group hierarchy.

- GitLab.com: Free members may invite 20 members per day, Premium trial and Ultimate trial members may invite 50 members per day.
- GitLab Self-Managed: Invites are not limited.

### Webhook rate limit

Limit the number of times each minute that webhooks in a top-level namespace can be called.
All project and group webhooks in the namespace share this limit.

System hooks managed by [organization](../user/organization/_index.md) administrators use the same
limit, counted for each organization. All system hooks in an organization share this limit.
System hooks managed by instance administrators are not rate limited.

Calls that exceed the rate limit are logged in `auth.log`.

To set this limit for a GitLab Self-Managed instance, use the [Plan Limits API](../api/plan_limits.md)
or run the following in the [GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(web_hook_calls: 10)
```

Set the limit to `0` to disable it.

- **Default rate limit**: Disabled (unlimited).

### Integration execution rate limit

- Introduced as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](feature_flags/_index.md) named `integration_execution_budget`. Disabled by default.

This setting is in beta and might be changed or removed without notice.

Limit the number of times each minute that integration events in a top-level namespace
are enqueued for execution. All project and group integrations in the namespace share this limit,
including integrations inherited from an instance-level or group-level integration.
[Datadog](../integration/datadog.md) has its own, separate limit, because it
receives every pipeline and job event.

The limits are:

- `integration_executions`: all integrations except Datadog.
- `integration_executions_datadog`: Datadog only.

Events that exceed a limit are dropped and are not retried.

To set these limits for a GitLab Self-Managed instance, use the [Plan Limits API](../api/plan_limits.md)
or run the following in the [GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(integration_executions: 500, integration_executions_datadog: 3000)
```

Set a limit to `0` to disable it.

By default, the feature only counts events that exceed a limit and logs them, without dropping
anything. Events are dropped only when the `enforce_integration_execution_budget` (or, for Datadog,
`enforce_integration_execution_budget_datadog`) feature flag is also enabled.

- **Default rate limit**: Disabled (unlimited).

### Service Desk email rate limit

- Introduced in GitLab 19.4 [with a feature flag](feature_flags/_index.md) named `service_desk_email_rate_limit`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

Limit the number of outbound Service Desk notification emails that a
top-level namespace can send per hour and per day. This includes the
ticket creation confirmation email, new comment notification emails,
and new participant notification emails. All projects and subgroups in
the namespace share these limits. Each email sent counts as one
increment, so a comment that notifies 10 participants counts as 10
emails.

When a namespace reaches either limit, GitLab suppresses the outbound
email but still creates the ticket, processes the comment, or adds the
participant. GitLab adds an internal note to the affected ticket to
record that email sending was suppressed, at most once per ticket per
hour.

To set these limits for a GitLab Self-Managed instance, use the
[Plan Limits API](../api/plan_limits.md) or run the following in the
[GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(
  service_desk_outbound_emails_per_hour: 100,
  service_desk_outbound_emails_per_day: 1000
)
```

Set a limit to `0` to disable it.

- **Default rate limit**: Disabled (unlimited) on GitLab Self-Managed.
  For GitLab.com plan-specific limits, see
  [Rate limits on GitLab.com](../user/gitlab_com/rate_limits.md#service-desk-email-rate-limit).

### Search rate limit

This setting limits search requests as follows:

| Limit                | Default (requests per minute) |
|----------------------|-------------------------------|
| Authenticated user   | 30                            |
| Unauthenticated user | 10                            |

Search requests that exceed the search rate limit per minute return the following error:

```plaintext
This endpoint has been requested too many times. Try again later.
```

### Autocomplete users rate limit

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/368926) in GitLab 17.10 [with a feature flag](feature_flags/_index.md) named `autocomplete_users_rate_limit`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/523595) in GitLab 18.1. Feature flag `autocomplete_users_rate_limit` removed.

This setting limits autocomplete users requests as follows:

| Limit                | Default (requests per minute) |
|----------------------|-------------------------------|
| Authenticated user   | 300                           |
| Unauthenticated user | 100                           |

Autocomplete requests that exceed the autocomplete rate limit per minute return the following error:

```plaintext
This endpoint has been requested too many times. Try again later.
```

### Dependency proxy rate limit

Authenticated requests to the
[dependency proxy for container images](../user/packages/dependency_proxy/_index.md) can use a
[dedicated rate limit](settings/user_and_ip_rate_limits.md#enable-authenticated-dependency-proxy-request-rate-limit)
instead of the authenticated web request rate limit.

- **Default rate limit**: Disabled. When enabled, defaults to 1,000 requests per 15 seconds per user.

### MCP server rate limit

Authenticated requests to the
[GitLab MCP server](../user/model_context_protocol/mcp_server.md) (`POST /api/v4/mcp`) can use a
[dedicated rate limit](settings/user_and_ip_rate_limits.md#enable-authenticated-mcp-server-request-rate-limit)
in addition to the authenticated API request rate limit.

- **Default rate limit**: Disabled. When enabled, defaults to 600 requests per 60 seconds per user.

## Git egress limit through Gitway

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/645014) in GitLab 19.7.
- Limit for clones and fetches over HTTPS and SSH [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/645369) in GitLab 19.8. Enforcing the `hard` and `throttle` modes is behind a Gitway [feature flag](feature_flags/_index.md) named `gitaly_gitway_enforce_egress`. Disabled by default.
- `throttle` mode [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/648167) in GitLab 19.8.

> [!flag]
> Whether Gitway refuses or slows clones and fetches over HTTPS and SSH in the `hard` and `throttle` modes
> is controlled by a feature flag. Without it, Gitway counts and logs the bytes but does not enforce the limit.
> For more information, see the history.

Gitway, a gateway in front of Gitaly, can limit how much Git data each top-level group or
personal namespace fetches each month. Gitway counts the bytes it sends for the namespace's
repositories, and the count starts over at the start of each calendar month in UTC. GitLab sends
the limit to Gitway but does not apply it itself, so the limit has no effect on an instance without Gitway.
The Git egress limit has these defaults:

- Monthly limit: Unlimited.
- Mode: `log`.

What Gitway does with Git requests for a namespace that has reached its limit depends on
`git_egress_limit_mode`:

- `log`: Allows the requests and logs them.
- `throttle`: Allows the requests and slows down clones and fetches over HTTPS and SSH. Gitway sets the rate.
- `hard`: Refuses the requests.

To set a limit for a GitLab Self-Managed instance,
run the following in the [GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
# Limit to 100 GiB a month.
# Refuse requests when the limit is reached.
Plan.default.actual_limits.update!(git_egress_bytes_per_month: 100.gigabytes, git_egress_limit_mode: 'hard')
```

To remove the limit, set `git_egress_bytes_per_month` to `0`.

On GitLab.com, each plan has its own limit, and a plan without one, such as a trial plan, is unlimited.

## Gitaly concurrency limit

Clone traffic can put a large strain on your Gitaly service. To prevent such workloads from overwhelming your Gitaly server, you can set concurrency limits in the Gitaly configuration file.

Read more about [Gitaly concurrency limits](gitaly/concurrency_limiting.md#limit-rpc-concurrency).

- **Default rate limit**: Disabled.

## Number of comments per issue, merge request, or commit

There's a limit to the number of comments that can be submitted on an issue,
merge request, or commit. When the limit is reached, system notes can still be
added so that the history of events is not lost, but the user-submitted
comment fails.

- **Max limit**: 5,000 comments.

## Number of comments per thread

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272385) in GitLab 19.7 [with a feature flag](feature_flags/_index.md) named `limit_notes_per_discussion`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

There's a limit to the number of comments in a comment thread.
The limit counts the first comment, every reply, and any system
notes in the thread.
When a thread reaches the limit, new replies fail, but GitLab
can still add system notes.

- **Max limit**: 500 comments.

## Size of comments and descriptions of issues, merge requests, and epics

There is a limit to the size of comments and descriptions of issues, merge requests, and epics.
Attempting to add a body of text larger than the limit, results in an error, and the
item is also not created.

It's possible that this limit changes to a lower number in the future.

- **Max size**: ~1 million characters / ~1 MB.

## Size of commit titles and descriptions

Commits with arbitrarily large messages may be pushed to GitLab, but the following
display limits apply:

- **Title** - The first line of the commit message. Limited to 1 KiB.
- **Description** - The rest of the commit message. Limited to 1 MiB.

When a commit is pushed, GitLab processes the title and description to replace
references to issues (`#123`) and merge requests (`!123`) with links to the
issues and merge requests.

When a branch with a large number of commits is pushed, only the last 100 commits
are processed.

### Size during rebase operations

When you rebase commits, commit messages that exceed the size limit are truncated.
This limit is separate from the size limits for commit titles and descriptions.

- **Limit**: 10,240 bytes (10 KB).

## Number of child items added in one request

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266141) in GitLab 19.6 [with a feature flag](feature_flags/_index.md) named `work_item_hierarchy_add_children_limits`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

A single request can add at most 50 child items to a work item or epic.
The limit applies when you add existing items in the UI, use the `/add_child` quick action,
or use the GraphQL API.
Requests that exceed the limit fail, and no child items are added.

- **Max limit**: 50 child items.

## Number of issues in the milestone overview

The maximum number of issues loaded on the milestone overview page is 500.
When the number exceeds the limit the page displays an alert and links to a paginated
[issue list](../user/project/issues/managing_issues.md) of all issues in the milestone.

- **Limit**: 500 issues.

## Retention of activity history

Activity history for projects and individuals' profiles is limited to three years.

## Number of embedded metrics

There is a limit when embedding metrics in GitLab Flavored Markdown (GLFM) for performance reasons.

- **Max limit**: 100 embeds.

## HTTP response limits

### Maximum Gzip-compressed size

- Introduced in GitLab 17.10.

This setting restricts the maximum allowed size in MiB for Gzip-compressed
HTTP responses after decompression.

The default maximum size is 100 MiB. To disable this limit, set the value to 0.

You can change this limit by using the GitLab Rails console or use
[application setting API](../api/settings.md)

 ```ruby
 ApplicationSetting.update(max_http_decompressed_size: 50)
 ```

### Maximum HTTP responses size from outbound requests

- Introduced in GitLab 17.10.

This setting restricts the maximum allowed size in MiB for decompressed
HTTP responses. It applies to integrations, importers, and webhooks.

The default maximum size is 100 MiB. To disable this limit, set the value to 0.

You can change this limit by using the GitLab Rails console or use
[application setting API](../api/settings.md)

 ```ruby
 ApplicationSetting.update(max_http_response_size_limit: 60)
 ```

### Maximum allowed object count in JSON HTTP responses from outbound requests

- Introduced in GitLab 18.4.

This setting restricts the maximum allowed object count in JSON HTTP
responses from outbound requests. The number of objects is estimated based on
the number of occurrences of `:`, `,`, `{`, and `[` in the response.

The default maximum count is 1,000,000 objects. To disable this limit, set the value to 0.

You can change this limit by using the GitLab Rails console or use the
[application setting API](../api/settings.md):

```ruby
ApplicationSetting.update(max_http_response_json_structural_chars: 500000)
```

### Maximum allowed nesting depth in JSON HTTP responses from outbound requests

- Introduced in GitLab 18.4.

This setting restricts the maximum allowed nesting depth in JSON HTTP
responses from outbound requests.

The default maximum nesting depth is 32.

You can change this limit by using the GitLab Rails console or use the
[application setting API](../api/settings.md):

```ruby
ApplicationSetting.update(max_http_response_json_depth: 100)
```

### Maximum allowed object count in XML HTTP responses from outbound requests

- Introduced in GitLab 18.4.

This setting restricts the maximum allowed object count in XML HTTP
responses from outbound requests. The number of objects is estimated based on
the number of occurrences of `<`, `=` in the response.

The default maximum count is 250,000 objects. To disable this limit, set the value to 0.

You can change this limit by using the GitLab Rails console or use the
[application setting API](../api/settings.md):

```ruby
ApplicationSetting.update(max_http_response_xml_structural_chars: 500000)
```

### Maximum allowed object count in CSV HTTP responses from outbound requests

- Introduced in GitLab 18.4.

This setting restricts the maximum allowed object count in CSV HTTP
responses from outbound requests. The number of objects is estimated based on
the number of occurrences of `,`, `;`, `\t`, `\r`, and `\n` in the response.

The default maximum count is 250,000 objects. To disable this limit, set the value to 0.

You can change this limit by using the GitLab Rails console or use the
[application setting API](../api/settings.md):

```ruby
ApplicationSetting.update(max_http_response_csv_structural_chars: 500000)
```

## HTTP request limits

By default, JSON parameters in requests are limited. For more information, see [JSON validation limits by endpoint](#json-validation-limits-by-endpoint).

### Linux package (Omnibus)

To disable this check:

1. Set the `GITLAB_JSON_GLOBAL_VALIDATION_MODE` environment variable on all nodes that run Puma:

   ```shell
   sudo -e /etc/gitlab/gitlab.rb
   ```

   ```ruby
   gitlab_rails['env'] = { 'GITLAB_JSON_GLOBAL_VALIDATION_MODE' => 'disabled' }
   ```

1. Reconfigure the updated nodes for the change to take effect:

   ```shell
   sudo gitlab-ctl reconfigure
   ```

### Helm chart (Kubernetes)

To disable this check, you can use `--set gitlab.webservice.extraEnv.GITLAB_JSON_GLOBAL_VALIDATION_MODE="disabled"`, or
specify the following in your values file:

```yaml
gitlab:
  webservice:
    extraEnv:
      GITLAB_JSON_GLOBAL_VALIDATION_MODE: "disabled"
```

### JSON validation limits by endpoint

Some API endpoints have specific JSON validation limits.

| Endpoint                                                                                     | Description           | Methods | Max depth | Max array size | Max hash size | Max total elements | Max JSON size | Mode |
|:---------------------------------------------------------------------------------------------|:----------------------|:--------|:----------|:---------------|:--------------|:-------------------|:--------------|:-----|
| All other paths                                                                              | Default               | All     | 32        | 50,000         | 50,000        | 100,000            | 0 (disabled)  | enforced |
| `/api/v4/projects/{id}/terraform/state/`                                                     | Terraform state       | POST    | 64        | 50,000         | 50,000        | 250,000            | 50 MB         | logging[^terraform-state-max] |
| `/api/v4/packages/npm/-/npm/v1/security/``{advisories/bulk\|audits/quick}`               | NPM instance packages | POST    | 32        | 50,000         | 50,000        | 250,000            | 50 MB         | enforced |
| `/api/v4/groups/{id}/-/packages/npm/-/npm/v1/security/``{advisories/bulk\|audits/quick}` | NPM group packages    | POST    | 32        | 50,000         | 50,000        | 250,000            | 50 MB         | enforced |
| `/api/v4/projects/{id}/packages/npm/-/npm/v1/security/``{advisories/bulk\|audits/quick}` | NPM project packages  | POST    | 32        | 50,000         | 50,000        | 250,000            | 50 MB         | enforced |
| `/api/v4/internal/*`                                                                         | Internal API          | POST    | 32        | 50,000         | 50,000        | 0 (disabled)       | 10 MB         | enforced |
| `/api/v4/ai/duo_workflows/workflows/*`                                                        | GitLab Duo Workflow API      | POST    | 32        | 5,000          | 5,000         | 100,000            | 4 MB          | enforced |

[^terraform-state-max]: The Terraform state max size limit can be set by using the [application settings API](../api/settings.md) to set `max_terraform_state_size_bytes`.

### Environment variable configuration

The following environment variables modify the default limits and the validation
modes:

| Environment variable                 | Purpose                     | Default      | Scope |
|:-------------------------------------|:----------------------------|:-------------|:------|
| `GITLAB_JSON_MAX_DEPTH`              | Default max nesting depth   | 32           | Default limits only |
| `GITLAB_JSON_MAX_ARRAY_SIZE`         | Default max array elements  | 50,000       | Default limits only |
| `GITLAB_JSON_MAX_HASH_SIZE`          | Default max hash keys       | 50,000       | Default limits only |
| `GITLAB_JSON_MAX_TOTAL_ELEMENTS`     | Default max total elements  | 100,000      | Default limits only |
| `GITLAB_JSON_MAX_JSON_SIZE_BYTES`    | Default max body size       | 0 (disabled) | Default limits only |
| `GITLAB_JSON_VALIDATION_MODE`        | Default validation mode     | `enforced`   | Default limits only |
| `GITLAB_JSON_GLOBAL_VALIDATION_MODE` | Override all endpoint modes | Not set      | All endpoints (global override) |

The `GITLAB_JSON_GLOBAL_VALIDATION_MODE` environment variable can be set to one of these modes.

| Mode       | Description |
|:-----------|:------------|
| `enforced` | Validates and blocks requests exceeding limits (returns HTTP 400). Used for production protection. |
| `logging`  | Validates and logs violations but allows requests through. Used for monitoring and debugging. All endpoints log only, which overrides `enforced`. |
| disabled   | Skips validation entirely. Used as an emergency bypass. |

When using `GITLAB_JSON_GLOBAL_VALIDATION_MODE`:

- Route-specific configurations override default limits but not the global validation mode.
- When limits are exceeded in enforced mode, the response is HTTP 400 with a JSON error message.
- Total elements count includes all elements in arrays and hashes throughout the entire JSON structure.

## Webhook limits

Also see [Webhook rate limits](#webhook-rate-limit).

### Number of webhooks

To set the maximum number of webhooks for a GitLab Self-Managed instance,
run the following in the [GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
# For project webhooks
Plan.default.actual_limits.update!(project_hooks: 200)

# For group webhooks
Plan.default.actual_limits.update!(group_hooks: 100)

# For system hooks managed by organization administrators
Plan.default.actual_limits.update!(organization_hooks: 100)
```

Set the limit to `0` to disable it.

The default maximum number of webhooks is `100` per project and `50` per group. Webhooks in a subgroup do not count towards the webhook limit of their parent group.

The default maximum number of [system hooks](system_hooks.md) managed by organization administrators
is `50` per organization. System hooks in the default organization, managed by instance administrators,
have no limit.

For GitLab.com, see the [webhook limits for GitLab.com](../user/gitlab_com/_index.md#webhooks).

### Webhook payload size

The maximum webhook payload size is 25 MB.

### Webhook timeout

The number of seconds GitLab waits for an HTTP response after sending a webhook.

To change the webhook timeout value:

1. Edit `/etc/gitlab/gitlab.rb` on all GitLab nodes that are running Sidekiq:

   ```ruby
   gitlab_rails['webhook_timeout'] = 60
   ```

1. Save the file.
1. Reconfigure and restart GitLab for the changes to
   take effect:

   ```shell
   gitlab-ctl reconfigure
   gitlab-ctl restart
   ```

See also [webhook limits for GitLab.com](../user/gitlab_com/_index.md#other-limits).

### Recursive webhooks

GitLab detects and blocks webhooks that are recursive or that exceed the limit
of webhooks that can be triggered from other webhooks. This enables GitLab to
continue to support workflows that use webhooks to call the API non-recursively, or that
do not trigger an unreasonable number of other webhooks.

Recursion can happen when a webhook is configured to make a call
to its own GitLab instance (for example, the API). The call then triggers the same
webhook and creates an infinite loop.

The maximum number of requests to an instance made by a series of webhooks that
trigger other webhooks is 100. When the limit is reached, GitLab blocks any further
webhooks that would be triggered by the series.

Blocked recursive webhook calls are logged in `auth.log` with the message `"Recursive webhook blocked from executing"`.

## Import placeholder user limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/455903) in GitLab 17.4.

The number of [placeholder users](../user/import/mapping/post_migration_mapping.md#placeholder-users) created during an import can be limited per top-level namespace.

The default limit for [GitLab Self-Managed](../subscriptions/manage_subscription.md) is `0` (unlimited).

To change this limit for a GitLab Self-Managed instance, run the following in the [GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(import_placeholder_user_limit_tier_1: 200)
```

Set the limit to `0` to disable it.

## Pull mirroring interval

The [minimum wait time between pull refreshes](../user/project/repository/mirror/_index.md)
defaults to 300 seconds (5 minutes). For example, a pull refresh only runs once in a given 300 second period, regardless of how many times you trigger it.

This setting applies in the context of pull refreshes invoked by using the [projects API](../api/project_pull_mirroring.md#start-the-pull-mirroring-process-for-a-project),
or when forcing an update by selecting  () in  >  > .
This setting has no effect on the automatic 30 minute interval schedule used by Sidekiq for [pull mirroring](../user/project/repository/mirror/pull.md).

To change this limit for a GitLab Self-Managed instance, run the following in the
[GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(pull_mirror_interval_seconds: 200)
```

## Incoming emails from auto-responders

GitLab ignores all incoming emails sent from auto-responders by looking for the `X-Autoreply`
header. Such emails don't create comments on issues or merge requests.

## Amount of data sent from Sentry through Error Tracking

Sentry payloads sent to GitLab have a 1 MB maximum limit, both for security reasons
and to limit memory consumption.

## Max offset allowed by the REST API for offset-based pagination

When using offset-based pagination in the REST API, there is a limit to the maximum
requested offset into the set of results. This limit is only applied to endpoints that
also support keyset-based pagination. More information about pagination options can be
found in the [API documentation section on pagination](../api/rest/_index.md#pagination).

To set this limit for a GitLab Self-Managed instance, run the following in the
[GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(offset_pagination_limit: 10000)
```

- **Default offset pagination limit**: `50000`.

Set the limit to `0` to disable it.

## GitLab Pages limits

### Number of files per GitLab Pages website

The total number of file entries (including directories and symlinks) is limited to `200,000` per
GitLab Pages website.

This is the default limit for [GitLab Self-Managed and GitLab.com](https://about.gitlab.com/pricing/).

To update the limit in your GitLab Self-Managed instance, use the
[GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session).
For example, to change the limit to `100`:

```ruby
Plan.default.actual_limits.update!(pages_file_entries: 100)
```

### Number of custom domains per GitLab Pages website

The total number of custom domains per GitLab Pages website is limited to `150` for [GitLab.com](../subscriptions/manage_seats.md#gitlabcom-billing-and-usage).

The default limit for [GitLab Self-Managed](../subscriptions/manage_subscription.md) is `0` (unlimited).
To set a limit on your instance, use the
[ area](pages/_index.md#set-maximum-number-of-gitlab-pages-custom-domains-for-a-project).

### Number of parallel Pages deployments

When using [parallel Pages deployments](../user/project/pages/parallel_deployments.md), the total number
of parallel Pages deployments permitted for a top-level namespace is 1000.

When a project has a [unique domain](../user/project/pages/_index.md#unique-domains) enabled,
the project's unique domain is treated as its own top-level namespace with a separate limit of 1000 deployments.

## Instance monitoring and metrics

### Limit inbound incident management alerts

This setting limits the number of inbound alert payloads over a period of time.

Read more about [incident management rate limits](settings/incident_management_rate_limits.md).

### Prometheus Alert JSON payloads

Prometheus alert payloads sent to the `notify.json` endpoint are limited to 1 MB in size.

### Generic Alert JSON payloads

Alert payloads sent to the `notify.json` endpoint are limited to 1 MB in size.

## Environment Dashboard limits

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

See [Environment Dashboard](../ci/environments/environments_dashboard.md#adding-a-project-to-the-dashboard) for the maximum number of displayed projects.

## Environment data on deploy boards

[Deploy boards](../user/project/deploy_boards.md) load information from Kubernetes about
Pods and Deployments. However, data over 10 MB for a certain environment read from
Kubernetes aren't shown.

## Release evidence size limit

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269740) in GitLab 19.6 [with a feature flag](feature_flags/_index.md) named `release_evidence_size_limit`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

Large [release evidence](../user/project/releases/release_evidence.md) can put significant load on your instance.
To protect against this, you can limit the size of each release evidence.

The limit:

- Applies to every release evidence, including the evidence collected when a release is created
  or on the date of an upcoming release.
- Defaults to `2097152` bytes (2 MiB).
- Can be set to `0` to disable the limit.

To stay within the limit, GitLab stores fewer issues in the evidence. If the rest of the
evidence still exceeds the limit, no evidence is collected for the release. For more information, see
[release evidence size limit](../user/project/releases/release_evidence.md#release-evidence-size-limit).

To change the limit:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **CI/CD**.
1. Expand **Continuous Integration and Deployment**.
1. In the **Maximum release evidence size (bytes)** text box, enter a value.
1. Select **Save changes**.

You can also set the limit with the [application settings API](../api/settings.md)
attribute `release_evidence_max_size_bytes`.

## Merge requests

### Diff limits

GitLab has limits around:

- The patch size for a single file. [This is configurable on GitLab Self-Managed](diff_limits.md).
- The total size of all the diffs for a merge request.

An upper and lower limit applies to each of these:

- The number of changed files.
- The number of changed lines.
- The cumulative size of the changes displayed.

The lower limits result in additional diffs being collapsed. The higher limits
prevent any more changes from rendering. For more information about these limits,
read the GitLab development documentation about working with diffs.

### Diff version limit

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/521970) in GitLab 17.10 [with a feature flag](feature_flags/_index.md) named `merge_requests_diffs_limit`. Disabled by default.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/issues/521970) in GitLab 17.10.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/537447) in GitLab 19.0. Feature flag `merge_requests_diffs_limit` removed.

GitLab limits each merge request to 1000 [diff versions](../user/project/merge_requests/versions.md).
Merge requests that reach this limit cannot be updated further. Instead,
close the affected merge request and create a new merge request.

To configure this limit, see [diff limits administration](diff_limits.md).

### Draft notes per merge request

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267480) in GitLab 19.6.

Each user can have up to 200 unpublished [draft notes](../user/project/merge_requests/reviews/_index.md)
on a merge request. To add more draft notes, submit or discard the review first.

To set the maximum number of draft notes for a GitLab Self-Managed instance,
run the following in the [GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(draft_notes_per_merge_request: 500)
```

Set the limit to `0` to disable it.

### Merge request reports size limit

Reports that go over the 20 MB limit aren't loaded. Affected reports:

- [Merge request security reports](../ci/testing/_index.md#security-reports)
- [CI/CD parameter `artifacts:expose_as`](../ci/yaml/_index.md#artifactsexpose_as)
- [Unit test reports](../ci/testing/unit_test_reports.md)

## Scanned resources limits

- Tier: Ultimate

- Introduced in GitLab 19.6 for [scanned resources CSV](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268224) [with a feature flag](feature_flags/_index.md) named `scanned_resources_csv_limits` and for [GraphQL fields](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269459) with a feature flag named `scanned_resources_graphql_limits`. Disabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272432) to application settings in GitLab 19.7.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

GitLab parses a pipeline's DAST reports, including those in child pipelines, when you:

- Download the scanned resources CSV from the pipeline's **Security** tab.
- Request the `scannedResources` or `scannedResourcesCount` GraphQL fields. These fields also
  parse API fuzzing reports.

You can limit how much GitLab parses for one pipeline with these
[application settings](../api/settings.md#available-settings):

- `scanned_resources_artifacts_size_limit_megabytes`: the total size of the reports, in megabytes.
- `scanned_resources_artifacts_count_limit`: the number of reports.

Both limits are disabled by default. When a pipeline's reports are over a limit:

- The CSV download fails. Download the DAST report artifact instead.
- The GraphQL fields return `null` with an error.

On GitLab.com, the reports can total at most 20 MB and number at most 100.

For the rate limits on these downloads and fields, see [rate limits](../rate_limits/_index.md#api-and-rails-console).

## Advanced search limits

### Maximum file size indexed

You can set a limit on the content of repository files that are indexed in
Elasticsearch. Any files larger than this limit only index the filename.
The file content is neither indexed nor searchable.

Setting a limit helps reduce the memory usage of the indexing processes and
the overall index size. This value defaults to `1024 KiB` (1 MiB) as any
text files larger than this likely aren't meant to be read by humans.

You must set a limit because unlimited file sizes aren't supported. Setting this
value to be greater than the amount of memory on GitLab Sidekiq nodes causes
the GitLab Sidekiq nodes to run out of memory because this amount of memory
is pre-allocated during indexing.

### Maximum field length

You can set a limit on the content of text fields indexed for advanced search.
Setting a maximum helps to reduce the load of the indexing processes. If any
text field exceeds this limit, then the text is truncated to this number of
characters. The rest of the text is not indexed, and not searchable.
This applies to all indexed data except repository files that get
indexed, which have a separate limit. For more information, read
[Maximum file size indexed](#maximum-file-size-indexed).

- On GitLab.com, the field length limit is 20,000 characters.
- For GitLab Self-Managed instances, the field length is unlimited by default.

You can configure this limit for GitLab Self-Managed instances when you
[enable Elasticsearch](../integration/advanced_search/elasticsearch.md#enable-advanced-search).
Set the limit to `0` to disable it.

## Math rendering limits

- [Increased](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/243169) the maximum number of nodes rendered from 50 to 1000 in GitLab 19.2.

GitLab imposes default limits when rendering math in Markdown fields. These limits provide better security and performance.

The limits for issues, merge requests, epics, wikis, and repository files:

- Maximum number of macro expansions: `1000`.
- Maximum user-specified size in [em](https://en.wikipedia.org/wiki/Em_(typography)): `20`.
- Maximum number of nodes rendered: `1000`.
- Maximum number of characters in a math block: `1000`.
- Maximum rendering time: `2000 ms`.

You can disable these limits when you run GitLab Self-Managed and trust the user input.

Use the [GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
ApplicationSetting.update(math_rendering_limits_enabled: false)
```

These limits can also be disabled per-group using the GraphQL or REST API.

If the limits are disabled, math is rendered with mostly no limits in issues, merge requests, epics, wikis, and repository files.
This means a malicious actor could add math that would cause a DoS when viewing in the browser. You must ensure
that only people you trust can add content.

## Wiki limits

- [Wiki page content size limit](wikis/_index.md#wiki-page-content-size-limit).
- [Length restrictions for file and directory names](../user/project/wiki/_index.md#length-restrictions-for-file-and-directory-names).

## Snippets limits

See the [documentation about Snippets settings](snippets/_index.md).

## Design Management limits

See the limits in the [Add a design to an issue](../user/project/issues/design_management.md#add-a-design-to-an-issue) section.

## Push Event Limits

### Max push size

The maximum allowed [push size](settings/account_and_limit_settings.md#max-push-size).

Not set by default on GitLab Self-Managed. For GitLab.com, see [Account and limit settings](../user/gitlab_com/_index.md#account-and-limit-settings)

### Number of refs in a push

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271573) in GitLab 19.7 [with a feature flag](feature_flags/_index.md) named `git_push_ref_limit_enforce`. Disabled by default.

> [!flag]
> Enforcement of this limit is controlled by a feature flag.
> For more information, see the history.

The maximum number of refs (branches or tags) that a single push can create, update, or delete.
GitLab rejects a push that changes more refs than this limit.
The rejection message tells the user to push the refs in smaller batches.
Each ref in a push adds permission checks before GitLab accepts the push, and more work after.
One very large push can therefore consume resources that other users need.

To set the limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. In the **Max refs per push** text box, enter a value.
   The default, `0`, means no limit.
1. Select .

You can also set the limit with the [application settings API](../api/settings.md)
attribute `max_refs_per_push`.

While the feature flag is disabled, GitLab logs a push over the limit instead of rejecting it.

### Webhooks and Project Services

Total number of changes (branches or tags) in a single push. If changes are more
than the specified limit, hooks are not executed.

For more information, see:

- [Webhook push events](../user/project/integrations/webhook_events.md#push-events)
- [Push hook limit for project integrations](../user/project/integrations/_index.md#push-hook-limit)

### Activities

Total number of changes (branches or tags) in a single push to determine whether
individual push events or a bulk push event are created.

More information can be found in the [Push event activities limit and bulk push events documentation](settings/push_event_activities_limit.md).

## Package registry limits

### File size limits

- File size limit for Cargo packages [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/240512) in GitLab 19.3.

The default maximum file size for a package that's uploaded to the [GitLab package registry](../user/packages/package_registry/_index.md) varies by format:

- Cargo: 5 GB. Each crate is also limited to 10 MB. You can't change this limit.
- Conan: 3 GB
- Generic: 5 GB
- Helm: 5 MB
- Maven: 3 GB
- npm: 500 MB
- NuGet: 500 MB
- PyPI: 3 GB
- Terraform: 1 GB

The [maximum file sizes on GitLab.com](../user/gitlab_com/_index.md#package-registry-limits)
might be different.

To set these limits for a GitLab Self-Managed instance, you can do it [through the  area](settings/continuous_integration.md#set-package-file-size-limits)
or run the following in the
[GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
# File size limit is stored in bytes

# For Cargo Packages
Plan.default.actual_limits.update!(cargo_max_file_size: 100.megabytes)

# For Conan Packages
Plan.default.actual_limits.update!(conan_max_file_size: 100.megabytes)

# For npm Packages
Plan.default.actual_limits.update!(npm_max_file_size: 100.megabytes)

# For NuGet Packages
Plan.default.actual_limits.update!(nuget_max_file_size: 100.megabytes)

# For Maven Packages
Plan.default.actual_limits.update!(maven_max_file_size: 100.megabytes)

# For PyPI Packages
Plan.default.actual_limits.update!(pypi_max_file_size: 100.megabytes)

# For Debian Packages
Plan.default.actual_limits.update!(debian_max_file_size: 100.megabytes)

# For Helm Charts
Plan.default.actual_limits.update!(helm_max_file_size: 100.megabytes)

# For Generic Packages
Plan.default.actual_limits.update!(generic_packages_max_file_size: 100.megabytes)
```

Set the limit to `0` to allow any file size.

### Package versions returned

When asking for versions of a given NuGet package name, the GitLab package registry returns a maximum of 300 versions.

## Dependency Proxy Limits

The maximum file size for an image cached in the
[Dependency Proxy](../user/packages/dependency_proxy/_index.md)
varies by file type:

- Image blob: 5 GB
- Image manifest: 10 MB

## Maximum number of assignees and reviewers

Issues and merge requests enforce these maximums:

- Maximum assignees: 200
- Maximum reviewers: 200

## Maximum number of labels on a work item

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/606182) in GitLab 19.5 [with a feature flag](feature_flags/_index.md) named `limit_labels_per_work_item`. Disabled by default.
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/issues/634342) in GitLab 19.6.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/634343) in GitLab 19.8. Feature flag `limit_labels_per_work_item` removed.

Work items (issues, epics, and tasks) can have a maximum of 100 labels.
Work items that already have more than 100 labels are not affected. You can
still remove their labels, but you cannot add more.

Merge requests have a separate limit. For more information, see
[maximum number of labels on a merge request](#maximum-number-of-labels-on-a-merge-request).

## Maximum number of labels on a merge request

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/606719) in GitLab 19.7 [with a feature flag](feature_flags/_index.md) named `limit_labels_per_merge_request`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

Merge requests can have a maximum of 100 labels.
Merge requests that already have more than 100 labels are not affected. You can
still remove their labels, but you cannot add more.

## Maximum number of project push mirrors

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/221965) in GitLab 18.9.

Each project can have a maximum of 10 enabled push mirrors.
This limit prevents performance issues from excessive concurrent sync jobs.

If you require more mirrors, you can:

- Disable unused mirrors.
- Consolidate mirrors by combining multiple destinations into a single mirror.

## CDN-based limits on GitLab.com

In addition to application-based limits, GitLab.com is configured to use Cloudflare's standard DDoS protection and Spectrum to protect Git over SSH. Cloudflare terminates client TLS connections but is not application aware and cannot be used for limits tied to users or groups. Cloudflare page rules and rate limits are configured with Terraform. These configurations are not public because they include security and abuse implementations that detect malicious activities and making them public would undermine those operations.

During an active DDoS attack, automatic mitigation by Cloudflare can briefly block legitimate
requests that share network traits with the attack, such as traffic from shared corporate proxy
or egress networks.
These blocks usually last a few minutes.
If Cloudflare blocks your requests, check the [GitLab status page](https://status.gitlab.com/)
and open a [support ticket](https://support.gitlab.com/) that includes the Cloudflare Ray ID.
The Ray ID is on the block page and in the `CF-RAY` response header.

## Container Repository tag deletion limit

Container repository tags are in the container registry, so each tag deletion triggers network requests to the container registry. Because of this, we limit the number of tags that a single API call can delete to 20.

## Project-level Secure Files API limits

The [secure files API](../api/secure_files.md) enforces the following limits:

- Files must be smaller than 5 MB.
- Projects cannot have more than 100 secure files.

## Changelog API limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/89032) in GitLab 15.1 [with a feature flag](feature_flags/_index.md) named `changelog_commits_limitation`. Disabled by default.
- [Enabled on GitLab.com and by default on GitLab Self-Managed](https://gitlab.com/gitlab-org/gitlab/-/issues/33893) in GitLab 15.3.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/364101) in GitLab 17.3. Feature flag `changelog_commits_limitation` removed.
- Commit range limit [increased](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273194) from 15000 to 20000 commits in GitLab 19.7.

The [changelog API](../api/repositories.md#add-changelog-data-to-file) enforces the following limits:

- The commit range between `from` and `to` cannot exceed 20000 commits.

## Value Stream Analytics limits

- Each namespace (such as a group or a project) can have a maximum of 50 value streams.
- Each value stream can have a maximum of 15 stages.

### Stages per top-level namespace

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267098) in GitLab 19.6 [with a feature flag](feature_flags/_index.md) named `vsa_hierarchy_stage_limit`. Disabled by default.
- Enabled on GitLab.com in GitLab 19.6.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

A top-level group or personal namespace, including all of its subgroups and projects,
can have a maximum of 750 stages across all of its value streams. Existing stages are
kept when a hierarchy is at the limit. You can still edit or remove them, but you cannot
add more.

## Audit events streaming destination limits

- Total destination limit and rate limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267270) in GitLab 19.6 [with a feature flag](feature_flags/_index.md) named `enforce_audit_streaming_destination_limits`. Disabled by default.
- Total destination limit and rate limit [generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277097) in GitLab 19.7. Feature flag `enforce_audit_streaming_destination_limits` removed.

Each top-level group can have a maximum of 5 active streaming destinations in total. This limit counts HTTP, Google Cloud Logging, and Amazon S3 destinations together.

Each top-level group can also have a maximum of 50 streaming destinations in total, including inactive ones. This limit is checked only when you create a destination. Groups that are already over it can still update, deactivate, and delete destinations.

The GraphQL mutations that create and update group streaming destinations share a limit of 10 calls per user per minute. This includes `groupAuditEventStreamingDestinationsCreate`, `groupAuditEventStreamingDestinationsUpdate`, and the deprecated `externalAuditEventDestinationCreate`, `externalAuditEventDestinationUpdate`, `googleCloudLoggingConfigurationCreate`, `googleCloudLoggingConfigurationUpdate`, `auditEventsAmazonS3ConfigurationCreate`, and `auditEventsAmazonS3ConfigurationUpdate` mutations.

## Dependency scanning using SBOM limits

The [dependency scanning using SBOM feature](../user/application_security/dependency_scanning/dependency_scanning_sbom/_index.md) uses an internal API with the following limits:

- Maximum number of upload requests per project per hour: 400
- Maximum number of download requests per project per hour: 6000

You can configure these upload and download limits for GitLab Self-Managed instances using the [dependency scanning settings](settings/security_and_compliance.md#sbom-scan-api-limits).

The API also applies a soft throttle of 50 SBOM scans per project per hour, across all pipelines in a project.
Scans above this threshold still run, but at a lower priority, so they can take longer to complete.
This throttle is separate from the upload and download limits, and you cannot configure it.

## Commits and Files API limits

- Introduced in GitLab 18.7.
- [Added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/246405) support for the GraphQL `commitCreate` mutation in GitLab 19.7.

The Commits and Files APIs enforce maximum size and rate limits on the following endpoints:

- `POST /projects/:id/repository/commits` - [Create a commit](../api/commits.md#create-a-commit)
- `POST /projects/:id/repository/files/:file_path` - [Create a file in a repository](../api/repository_files.md#create-a-file-in-a-repository)
- `PUT /projects/:id/repository/files/:file_path` - [Update a file in a repository](../api/repository_files.md#update-a-file-in-a-repository)
- [`commitCreate`](../api/graphql/reference/mutations.md#commitcreate) GraphQL mutation, for files uploaded with the `contentFile` argument
- **Maximum request size**: Requests that exceed this limit receive an error. The default is 300 MB (314,572,800 bytes).
  - REST API: `413 Request Entity Too Large` error with message: `RequestBody: upload failed: the upload size <size> is over maximum of 314572800 bytes: entity is too large`.
  - GraphQL API: top-level error with message: `total contentFile size is too long (<size>). The maximum size is 300 MiB.`
- **Rate limit**: 3 requests per 30 seconds for requests above 20 MB.

The maximum request size is configurable on GitLab Self-Managed by setting the `GITLAB_COMMITS_MAX_REQUEST_SIZE_BYTES` environment variable. This variable sets the maximum request size in bytes. Instructions on how to set an environment variable can be found in [HTTP Request Limits](#http-request-limits).

## Secrets Manager limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/219436) in GitLab 18.9.

[GitLab Secrets Manager](../ci/secrets/secrets_manager/_index.md) enforces these limits:

| Limit               | Default              | Configurable |
|:--------------------|:---------------------|:-------------|
| Secrets per project | 100                  | Yes  |
| Secrets per group   | 500                  | Yes  |
| Secret value size   | 10 KB (10,000 bytes) | No   |

To change the secret count limits, use the `project_secrets_limit` and `group_secrets_limit`
settings in the [application settings API](../api/settings.md). These settings apply to every
project and group on the instance.

> [!warning]
> Setting `project_secrets_limit` or `group_secrets_limit` to `0` removes the limit entirely. Without a limit, users can create an unlimited number of secrets, which can exhaust instance resources.

## List all instance limits

To list all instance limit values, run the following from the [GitLab Rails console](operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits
```

Sample output:

```plaintext
id: 1,
plan_id: 1,
ci_pipeline_size: 0,
ci_active_jobs: 0,
project_hooks: 100,
group_hooks: 50,
ci_project_subscriptions: 3,
ci_pipeline_schedules: 10,
offset_pagination_limit: 50000,
ci_instance_level_variables: "[FILTERED]",
storage_size_limit: 0,
ci_max_artifact_size_lsif: 200,
ci_max_artifact_size_archive: 0,
ci_max_artifact_size_metadata: 0,
ci_max_artifact_size_trace: "[FILTERED]",
ci_max_artifact_size_junit: 0,
ci_max_artifact_size_sast: 0,
ci_max_artifact_size_dependency_scanning: 350,
ci_max_artifact_size_container_scanning: 150,
ci_max_artifact_size_dast: 0,
ci_max_artifact_size_codequality: 0,
ci_max_artifact_size_license_management: 0,
ci_max_artifact_size_license_scanning: 100,
ci_max_artifact_size_performance: 0,
ci_max_artifact_size_metrics: 0,
ci_max_artifact_size_metrics_referee: 0,
ci_max_artifact_size_network_referee: 0,
ci_max_artifact_size_dotenv: 0,
ci_max_artifact_size_cobertura: 0,
ci_max_artifact_size_terraform: 5,
ci_max_artifact_size_accessibility: 0,
ci_max_artifact_size_cluster_applications: 0,
ci_max_artifact_size_secret_detection: "[FILTERED]",
ci_max_artifact_size_requirements: 0,
ci_max_artifact_size_coverage_fuzzing: 0,
ci_max_artifact_size_browser_performance: 0,
ci_max_artifact_size_load_performance: 0,
ci_needs_size_limit: 2,
cargo_max_file_size: 5368709120,
conan_max_file_size: 3221225472,
maven_max_file_size: 3221225472,
npm_max_file_size: 524288000,
nuget_max_file_size: 524288000,
pypi_max_file_size: 3221225472,
generic_packages_max_file_size: 5368709120,
golang_max_file_size: 104857600,
debian_max_file_size: 3221225472,
project_feature_flags: 200,
ci_max_artifact_size_api_fuzzing: 0,
ci_pipeline_deployments: 500,
pull_mirror_interval_seconds: 300,
daily_invites: 0,
rubygems_max_file_size: 3221225472,
terraform_module_max_file_size: 1073741824,
helm_max_file_size: 5242880,
ci_registered_group_runners: 1000,
ci_registered_project_runners: 1000,
ci_daily_pipeline_schedule_triggers: 0,
ci_max_artifact_size_cluster_image_scanning: 0,
ci_jobs_trace_size_limit: "[FILTERED]",
pages_file_entries: 200000,
dast_profile_schedules: 1,
external_audit_event_destinations: 5,
dotenv_variables: "[FILTERED]",
dotenv_size: 5120,
pipeline_triggers: 25000,
project_ci_secure_files: 100,
repository_size: 0,
security_policy_scan_execution_schedules: 0,
web_hook_calls_mid: 0,
web_hook_calls_low: 0,
project_ci_variables: "[FILTERED]",
group_ci_variables: "[FILTERED]",
ci_max_artifact_size_cyclonedx: 1,
rpm_max_file_size: 5368709120,
pipeline_hierarchy_size: 1000,
ci_max_artifact_size_requirements_v2: 0,
enforcement_limit: 0,
notification_limit: 0,
dashboard_limit_enabled_at: nil,
web_hook_calls: 0,
project_access_token_limit: 0,
google_cloud_logging_configurations: 5,
ml_model_max_file_size: 10737418240,
limits_history: {},
audit_events_amazon_s3_configurations: 5
```

Some limit values display as `[FILTERED]` in the list due to
[filtering in the Rails console](operations/rails_console.md#filtered-console-output).
