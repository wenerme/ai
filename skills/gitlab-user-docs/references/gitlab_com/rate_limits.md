# GitLab.com rate limits

Learn about the rate limits that apply to GitLab.com, including the limits for each subscription plan.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com

The following rate limits apply to GitLab.com.

GitLab Self-Managed and GitLab Dedicated instances have their own limits, which the operator
of the instance controls. If you do not use GitLab.com, see
[rate limits](../../rate_limits/_index.md) or
[authenticated user rate limits](../../administration/dedicated/user_rate_limits.md) instead.

## Rate limits by plan

> [!note]
> The Free limits and the limits for unauthenticated traffic are in effect.
> [Current rate limits](#current-rate-limits) also apply.
> The Premium and Ultimate limits and the limits for a top-level group are not in effect.
> Before a limit is enforced, GitLab runs scheduled brownout windows when the new limit
> is briefly active so you can see how the new limit affects your workloads.

Rate limits are tier-aware. Instead of a single number for everyone, limits reflect your
plan and apply for each user and for each top-level group. Authenticated requests receive your
plan's full allowance. Anonymous requests receive a much lower allowance, in line with similar
platforms.

Each plan has two limits for authenticated traffic, and the sustained limit takes precedence:

- A sustained limit, measured each hour. Use this number to plan your usage.
- A burst limit, measured each minute. GitLab sets this default so a short spike does not consume
  an entire hourly allowance at once.

For steady work, you reach the sustained limit first. Sending requests at the burst limit for a
full hour would exceed the sustained limit on every plan. Treat the burst limit as a ceiling for
short spikes, not a rate you can maintain.

Requests at the burst limit reach the sustained limit in approximately 50 minutes in Free,
12 minutes in Premium, and 12.5 minutes in Ultimate.

These limits apply to API requests, web requests, and authenticated Git over HTTPS requests.
Each Git clone, fetch, or push counts as one request, and so does each Git LFS transfer.
Package registry API requests, such as package installs and uploads, do not count against these
limits, for authenticated or unauthenticated users. Package requests to the
[dependency proxy for packages](../packages/package_registry/dependency_proxy/_index.md) still count
against these limits.
Some unauthenticated requests do not count against the unauthenticated limit of 60 requests
each hour from an IP address:

- Git over HTTPS requests
- Requests to the home page (`/`)
- Sign-in requests, including [SAML SSO](../group/saml_sso/_index.md) and sign-in with a
  third-party provider such as Google or GitHub
- Sign-up requests, including username availability checks and identity verification
- Requests to reset a password, confirm an email address, or unlock an account
- Free trial sign-up requests
- Container image requests to the [dependency proxy](../packages/dependency_proxy/_index.md)
- [OAuth 2.0](../../api/oauth2.md) authorization, access token, device authorization, and dynamic client
  registration requests
- [OpenID Connect](../../integration/openid_connect_provider.md) discovery requests, such as the ones
  cloud providers make to verify [CI/CD ID tokens](../../ci/secrets/id_token_authentication.md)
- OAuth discovery requests that [MCP clients](../model_context_protocol/mcp_server.md) make before they sign in
- Terraform service discovery requests, made before installing modules from the
  [Terraform module registry](../packages/terraform_module_registry/_index.md)
- [Feature flag](../../operations/feature_flags.md) polling from Unleash clients
- Requests that register a runner with a registration token
- [SCIM](../group/saml_sso/scim_setup.md) provisioning requests from an identity provider
- Requests that Jira Cloud sends to the [GitLab for Jira Cloud app](../../integration/jira/connect-app.md),
  such as searching for and linking repositories
- Create-branch links from Jira that GitLab.com
  [redirects to a GitLab Self-Managed or GitLab Dedicated instance](../../administration/settings/jira_cloud_app.md#gitlabcom-handling-of-branch-creation)
- Requests from the [GitLab for Slack app](../project/integrations/gitlab_slack_application.md)
- Requests that [trigger a pipeline with a pipeline trigger token](../../ci/triggers/_index.md)
- Webhook deliveries that GitHub sends to a project with GitHub continuous sync enabled
- API requests that list or download
  [GitLab-maintained CI/CD components](../../ci/components/_index.md#verified-component-creators)
- [Alerts](../../operations/incident_management/integrations.md) that monitoring tools send to an
  alert integration endpoint

These requests stay subject to the [current limits](#current-rate-limits). The GitLab for Slack
app also has its own limit for an IP address of 1,000 requests each hour and 100 requests each
minute.

Unauthenticated GraphQL requests (`/api/graphql`) have a separate limit of 240 requests each hour
from an IP address, and do not count against the limit of 60.
Each page you view while signed out can send several GraphQL requests, so the GraphQL limit is
higher.
When you exceed this limit, the `429` response has the header
`RateLimit-Name: unauthenticated_graphql_traffic_per_ip`.

### Sustained limits

| Rate limit                                 | Free            | Premium          | Ultimate         |
| ------------------------------------------ | --------------- | ---------------- | ---------------- |
| Authenticated traffic for a user           | 5,000 each hour | 15,000 each hour | 25,000 each hour |
| Traffic for a top-level group              | 5,000 each hour | Not yet confirmed | Not yet confirmed |
| Unauthenticated traffic from an IP address | 60 each hour    | 60 each hour     | 60 each hour     |
| Unauthenticated GraphQL traffic from an IP address | 240 each hour | 240 each hour | 240 each hour |

### Burst limits

| Rate limit                       | Free                                              | Premium           | Ultimate           |
| -------------------------------- | ------------------------------------------------- | ----------------- | ------------------ |
| Authenticated traffic for a user | 100 each minute, 300 for web traffic[^free-burst] | 1,250 each minute | 2,000 each minute  |
| Traffic for a top-level group    | 400 each minute                                   | 5,000 each minute | 10,000 each minute |

[^free-burst]: In Free, the burst limit for a user is counted separately for each kind of traffic:

    - Web traffic: 300 requests each minute. Web traffic is what your browser sends while
      you use GitLab, such as page loads and the GraphQL queries the pages make.
    - Avatars, the web app manifest, and files attached to issues, merge requests, comments,
      and wiki pages: 300 requests each minute.
    - API traffic: 100 requests each minute.
    - Git over HTTPS, Git LFS, and dependency proxy traffic: 100 requests each minute, shared.

## When you exceed a limit

When a request is rate limited, GitLab responds with a `429 Too Many Requests` status code. Wait
before you attempt the request again.

Responses to throttled requests include a `Retry-After` header that tells you how many seconds
remain until your quota resets, and a `RateLimit-ResetTime` header with the same information as a
date and time. For project and group creation limits, the window is 24 hours, so `Retry-After`
can be up to 86,400 seconds. All responses, throttled or not, include `RateLimit-Limit`,
`RateLimit-Remaining`, and related headers that you can use to track your usage before you reach
a limit. For the full
list, see
[response headers](../../administration/settings/user_and_ip_rate_limits.md#response-headers).

To handle limits correctly:

- Wait for the duration given in `Retry-After` before you retry.
- Back off exponentially if you continue to be throttled.
- Monitor `RateLimit-Remaining` and slow down before you exhaust your quota.

Rate limiting responses for the Projects, Groups, and Users APIs do not include informational
headers. Response headers also do not reflect some other limits, so you can receive a `429`
response even when the headers on your previous response showed remaining quota.

## If you need more headroom

If you reach a limit regularly, you have several options, from least to most committed:

1. Optimize how you use the API. Batch requests, cache responses, use pagination, and honor the
   `Retry-After` header. Most usage stays below the limits.
1. Authenticate your requests. Anonymous traffic receives the lowest allowance. Authenticating
   with a [personal access token, an OAuth token, or a CI/CD job token](../../api/rest/authentication.md)
   gives you your plan's full limits.
1. Upgrade your plan. Premium and Ultimate carry higher limits.

### Advanced Capacity

- Tier: Premium, Ultimate
- Offering: GitLab.com

> [!disclaimer]
> This page contains information related to upcoming products, features, and functionality. It is important to note that the information presented is for informational purposes only. Please do not rely on this information for purchasing or planning purposes. The development, release, and timing of any products, features, or functionality may be subject to change or delay and remain at the sole discretion of GitLab Inc.

Advanced Capacity raises the rate limits for a top-level group.

The Advanced Capacity Pack is a flat annual add-on for a group with a sustained need above
its plan's limits. This add-on has no usage charges.

Overage covers occasional spikes above your limit.
On each day your group exceeds its plan or Advanced Capacity Pack limit, you pay a fixed daily price.
Your group cannot exceed the overage band you select when you buy or renew. For the bands, see
[GitLab pricing](https://about.gitlab.com/pricing/).
Overage is on by default when you buy or renew a subscription. An Owner of the top-level group can
turn off overage at any time, which keeps the group at its plan or Advanced Capacity Pack limit.

The Enterprise Capacity Pack covers sustained needs above the Advanced Capacity Pack.
For more information, contact your account team or [GitLab sales](https://about.gitlab.com/sales/).

If your usage is already above a new plan limit, requests above that limit are not rate-limited
through your current subscription term. The new Premium and Ultimate limits are planned to take
effect in January 2027, and GitLab does not enforce them until Advanced Capacity is available to buy.
For more information, see [GitLab pricing](https://about.gitlab.com/pricing/).

## Current rate limits

These limits are in effect on GitLab.com, and they apply in addition to
[rate limits by plan](#rate-limits-by-plan).

GitLab checks your plan's limits first, then the limits in this table. Whichever limit is lower
applies. A limit in this table can be lower than your plan's limit, so you might reach it first.

For example, authenticated API traffic for a user is limited to 2,000 requests each minute. On
Free and Premium, the burst limit for your plan is lower, so you reach that first. On Ultimate,
the burst limit is also 2,000 requests each minute, so the two limits are the same.

| Rate limit                                                                                                    | Setting                         |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| Protected paths for an IP address                                                                             | 10 requests each minute         |
| Sign-in attempts (`POST /users/sign_in`) for an IP address                                                    | 10 requests every 5 minutes     |
| Raw endpoint traffic for a project, commit, or file path                                                      | 300 requests each minute        |
| Unauthenticated raw endpoint traffic for a project                                                            | 800 requests each minute        |
| Unauthenticated traffic from an IP address                                                                    | 500 requests each minute        |
| Requests with an expired OAuth access token, for each token                                                   | 60 requests each hour           |
| Requests with expired OAuth access tokens from an IP address                                                  | 1,200 requests each hour        |
| Authenticated API traffic for a user                                                                          | 2,000 requests each minute      |
| Authenticated non-API HTTP traffic for a user                                                                 | 1,000 requests each minute      |
| Authenticated Git HTTPS traffic for a user                                                                    | 10,000 requests each minute     |
| Unauthenticated Git HTTPS traffic from an IP address                                                          | 15,000 requests each minute     |
| Git SSH operations for a user, project, and Git command                                                       | 600 operations each minute      |
| All traffic from an IP address                                                                                | 2,000 requests each minute      |
| Issue creation                                                                                                | 200 requests each minute        |
| Project creation (`POST /api/v4/projects` and UI) for a user                                                  | 200 requests each day           |
| Group creation (`POST /api/v4/groups` and UI) for a user                                                      | 200 requests each day           |
| Note creation on issues and merge requests                                                                    | 60 requests each minute         |
| Advanced, project, or group search API for an IP address                                                      | 100 requests each minute        |
| Advanced, project, or group search API for a user                                                             | 100 requests each minute        |
| [GitLab Query Language (GLQL)](../../api/glql.md#database-time-limits) database time for a user               | 1,000 seconds every 15 minutes  |
| GLQL database time for a user, in GitLab Duo Agent Platform flows                                             | 2,000 seconds every 15 minutes  |
| GLQL database time for a query, across all users                                                              | 300 seconds every 15 minutes    |
| GLQL database time for an unauthenticated IP address                                                          | 60 seconds every 15 minutes     |
| GitLab Pages requests for an IP address                                                                       | 1,000 requests every 50 seconds |
| GitLab Pages requests for a GitLab Pages domain                                                               | 5,000 requests every 10 seconds |
| GitLab Pages TLS connections for an IP address                                                                | 1,000 requests every 50 seconds |
| GitLab Pages TLS connections for a GitLab Pages domain                                                        | 400 requests every 10 seconds   |
| [GitLab Pages custom domain creation](../../administration/settings/pages_domain_rate_limits.md) for a user   | 50 domains each day             |
| GitLab Pages custom domain verification for a user                                                            | 5 requests each minute          |
| Pipeline creation requests for a project, user, or commit                                                     | 25 requests each minute         |
| Pipeline creation requests for a user                                                                         | 2,000 requests each minute      |
| [CI Lint](../../ci/yaml/lint.md) requests for a user                                                          | 400 requests each minute        |
| Alert integration endpoint requests for a project                                                             | 3,600 requests every hour       |
| GitLab Duo `aiAction` requests                                                                                | 160 requests every 8 hours      |
| [Pull mirroring](../project/repository/mirror/pull.md) intervals                                              | 5 minutes                       |
| API requests from a user to `/api/v4/users/:id`                                                               | 300 requests every 10 minutes   |
| GitLab package hosting system requests for an IP address                                                      | 1,000 requests each minute      |
| [Virtual registry](../packages/virtual_registry/_index.md) requests for an IP address and top-level group     | 4,000 requests every 15 seconds |
| Rejected virtual registry package requests for an IP address                                                  | 4,000 requests every 15 seconds |
| Repository files API requests (`GET /api/v4/projects/:id/repository/files/*`) for an IP address and file path | 500 requests each minute        |
| User followers requests (`/api/v4/users/:id/followers`)                                                       | 100 requests each minute        |
| User following requests (`/api/v4/users/:id/following`)                                                       | 100 requests each minute        |
| User status requests (`/api/v4/users/:user_id/status`)                                                        | 240 requests each minute        |
| User SSH keys requests (`/api/v4/users/:user_id/keys`)                                                        | 120 requests each minute        |
| Single SSH key requests (`/api/v4/users/:id/keys/:key_id`)                                                    | 120 requests each minute        |
| User GPG keys requests (`/api/v4/users/:id/gpg_keys`)                                                         | 120 requests each minute        |
| Single GPG key requests (`/api/v4/users/:id/gpg_keys/:key_id`)                                                | 120 requests each minute        |
| User projects requests (`/api/v4/users/:user_id/projects`)                                                    | 300 requests each minute        |
| User contributed projects requests (`/api/v4/users/:user_id/contributed_projects`)                            | 100 requests each minute        |
| User starred projects requests (`/api/v4/users/:user_id/starred_projects`)                                    | 100 requests each minute        |
| Projects list requests (`/api/v4/projects`)                                                                   | 2,000 requests every 10 minutes |
| Unauthenticated projects list requests (`/api/v4/projects`) from an IP address                                | 400 requests every 10 minutes   |
| Group projects requests (`/api/v4/groups/:id/projects`)                                                       | 600 requests each minute        |
| Single project requests (`/api/v4/projects/:id`)                                                              | 400 requests each minute        |
| Groups list requests (`/api/v4/groups`)                                                                       | 50 requests each minute         |
| Single group requests (`/api/v4/groups/:id`)                                                                  | 400 requests each minute        |
| Runner jobs requests using a runner token (`/api/v4/jobs/request`)                                            | 2,000 requests each minute      |
| Runner jobs requests using a runner token from an IP address (`/api/v4/jobs/request`)                         | 2,400 requests each minute      |
| Runner job trace patch requests using a job token (`/api/v4/jobs/trace`)                                      | 200 requests each minute        |
| Runner jobs requests using a job token (`/api/v4/jobs/*`)                                                     | 200 requests each minute        |
| List all project members in a project                                                                         | 200 requests each minute        |

More details are available on the rate limits for
[protected paths](#protected-paths-throttle) and
[raw endpoints](../../administration/settings/rate_limits_on_raw_endpoints.md).

GitLab can rate-limit requests at several layers. These limits are the most
restrictive for each IP address.

### Expired OAuth access tokens

An API request with an expired OAuth 2.0 access token does not count
against the unauthenticated limit of 60 requests each hour.
GitLab responds with `401 Unauthorized`, so your client can refresh the access token.

These requests have their own limits:

- 60 requests each hour for each expired access token.
- 1,200 requests each hour from an IP address, for all expired access tokens.

These limits also apply to requests to `/oauth/userinfo`, and to `/oauth/token/info`,
which [retrieves the token information](../../api/oauth2.md#retrieve-the-token-information).
When a client exceeds a limit, GitLab responds with `429 Too Many Requests`
instead of `401 Unauthorized`.

Requests that do not count against the unauthenticated limit, such as requests that register
a runner, do not count against these limits either.

## Virtual registry rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/521692) in GitLab 17.11.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/227323) default limit from 1,000 to 4,000 requests every 15 seconds in GitLab 18.11.
- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257055) a rate limit for requests that fail access checks in GitLab 19.5 [with a flag](../../administration/feature_flags/_index.md) named `virtual_registries_skip_authenticated_throttles`. Disabled by default.

The virtual registry applies dedicated rate limits to package requests, such as Maven.
The rate limit a request counts toward depends on whether the request
passes access checks:

| Request                      | Rate limit                      | Rate limit scope               |
|------------------------------|---------------------------------|--------------------------------|
| Request passes access checks | 4,000 requests every 15 seconds | IP address and top-level group |
| Request fails access checks  | 4,000 requests every 15 seconds | IP address                     |

A request fails access checks when:

- The registry ID does not exist.
- The credentials are missing or invalid.
- The user does not have access to the registry.

Authenticated virtual registry package requests do not count toward the
authenticated API traffic limit for a user or the [rate limits by plan](#rate-limits-by-plan).
The virtual registry rate limit applies instead.

The per-user exemption and the limit for requests that fail access checks
apply to package requests only, not to container virtual registry requests.

When you go over either limit, GitLab returns a `429 Too Many Requests` error.
The [protected paths throttle](#protected-paths-throttle) still applies.

## Service Desk email rate limit

GitLab.com limits by plan the number of outbound Service Desk notification emails
a top-level group can send each hour and each day:

| Plan                                   | Hourly limit | Daily limit |
| -------------------------------------- | ------------ | ----------- |
| Free, Premium trial, Ultimate trial    | 100          | 700         |
| Open Source                            | 1,500        | 10,000      |
| Premium                                | 5,000        | 50,000      |
| Ultimate, Ultimate trial paid customer | Unlimited    | Unlimited   |

For details, see
[Service Desk email rate limit](../../administration/instance_limits.md#service-desk-email-rate-limit).

## Service Desk external participant limit

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268802) in GitLab 19.7 [with a flag](../../administration/feature_flags/_index.md) named `service_desk_external_participant_limit`. Disabled by default.

> [!flag]
> The availability of this limit is controlled by a feature flag.
> For more information, see the history.

GitLab.com limits by plan the number of new [external participants](../project/service_desk/external_participants.md)
a top-level group can add each day:

| Plan                                   | Daily limit |
| -------------------------------------- | ----------- |
| Free, Premium trial, Ultimate trial    | 20          |
| Premium, Open Source                   | 50          |
| Ultimate, Ultimate trial paid customer | 150         |

The limit applies to email addresses added with:

- The [`/add_email` quick action](../project/quick_actions.md#add_email).
- The [`/convert_to_ticket` quick action](../project/quick_actions.md#convert_to_ticket).
- The `Cc` header of an email to Service Desk, if you
  [add external participants from the `Cc` header](../project/service_desk/external_participants.md#add-external-participants-from-the-cc-header).

All projects and subgroups in the top-level group share the limit.
The sender of the email that creates a Service Desk ticket does not count against the limit.

Each day lasts 24 hours from when the top-level group adds its first new external participant.
Each email address counts only one time each day, even if you add it to more than one ticket.

When the top-level group reaches the limit:

- GitLab does not add new email addresses with the `/add_email` quick action,
  and shows an error message.
- GitLab does not convert an issue to a ticket with the `/convert_to_ticket` quick action,
  and shows an error message.
- GitLab does not add new email addresses from the `Cc` header, and adds an internal note to the ticket.
- GitLab still adds email addresses already counted that day.

## Group and project import by uploading export files

To help avoid abuse, GitLab.com applies rate limits to:

- Project and group imports.
- Group and project exports that use files.
- Export downloads.

For more information, see:

- [Project import/export rate limits](../project/settings/import_export.md#rate-limits).
- [Group import/export rate limits](../project/settings/import_export.md#rate-limits-1).

## IP blocks

IP blocks can occur when GitLab.com receives unusual traffic from a single IP address that the
system views as potentially malicious. These blocks can be based on rate limit settings. After the
unusual traffic ceases, GitLab automatically releases the IP address. The release timing depends
on the type of block, as described in the following section.

If you receive a `403 Forbidden` error for all requests to GitLab.com, check for any automated
processes that might be triggering a block. For assistance, contact
[GitLab Support](https://support.gitlab.com) with details, such as the affected IP address.

### Git and container registry failed authentication ban

GitLab.com responds with a `403 Forbidden` status code for 15 minutes when a single IP address
sends 300 failed authentication requests in a one-minute period.

This response applies only to Git requests and container registry (`/jwt/auth`) requests (combined).

This limit:

- Is reset by requests that authenticate successfully. For example, 299 failed authentication
  requests followed by a successful request, followed by 299 more failed authentication requests,
  does not trigger a ban.
- Does not apply to JWT requests authenticated by `gitlab-ci-token`.

For an IPv6 client, the ban applies to its whole `/64` network.
A ban blocks every address in the network, including clients with valid credentials.

No response headers are provided.

Git requests over HTTPS always send an unauthenticated request first, which for private
repositories results in a `401 Unauthorized` error. Git then attempts an authenticated request
with a username, password, or access token, if available. These requests might lead to a
temporary IP block if too many requests are sent simultaneously. To resolve this issue, use
[SSH keys to communicate with GitLab](../ssh.md).

## Non-configurable limits

For more information about non-configurable rate limits used on GitLab.com, see
[non-configurable limits](../../rate_limits/non_configurable.md).

## Pagination response headers

For performance reasons, if a query returns more than 10,000 records,
[GitLab excludes some headers](../../api/rest/_index.md#pagination-response-headers).

## Protected paths throttle

If the same IP address sends more than 10 POST requests in a minute to protected paths, GitLab.com
returns a `429 Too Many Requests` status code.

Protected paths include user creation, user confirmation, user sign-in, and password reset. For
the full list, see [protected paths](../../administration/settings/protected_paths.md).

For the headers GitLab includes on blocked requests, see
[user and IP rate limits](../../administration/settings/user_and_ip_rate_limits.md#response-headers).

## SSH maximum number of connections

GitLab.com defines the maximum number of concurrent, unauthenticated SSH connections by using the
[`MaxStartups` setting](https://man.openbsd.org/sshd_config.5#MaxStartups). If more than the
maximum number of allowed connections occur concurrently, GitLab drops the excess connections.
Users then get
[an `ssh_exchange_identification` error](../../topics/git/troubleshooting_git.md#ssh_exchange_identification-error).

## Related topics

- [GitLab.com settings](_index.md)
- [Rate limits](../../rate_limits/_index.md)
- [GitLab MCP server rate limits](../model_context_protocol/mcp_server.md#rate-limits)
- [Rate limits on Git operations](../../rate_limits/git.md)
- [REST API authentication](../../api/rest/authentication.md)
