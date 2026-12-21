---
date: "2016-12-01T16:00:00+02:00"
aliases:
  - /en-us/webhooks
  - /webhooks
---

# Webhooks

Repository admins can set up webhooks at `/:username/:reponame/settings/hooks`.

| Scope | Activity |
| --- | --- |
| Repository | One repository |
| Organization | All repositories in the organization |
| User | All repositories the user owns |
| System | All eligible activity on the instance |

Gitea copies default webhooks to new repositories.

Gitea and Gogs webhooks send generic payloads. Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu, Matrix, WeCom (Wechat Work) and Packagist use their own formats.

## Configuration

| Setting | Value |
| --- | --- |
| Webhook name | Optional display name |
| Target URL | Receiving endpoint |
| HTTP Method | `POST` by default, `GET` available for Gitea webhooks |
| POST Content Type | `application/json` or `application/x-www-form-urlencoded` for generic webhooks |
| Secret | HMAC key for signing generic payloads |
| Authorization Header | Optional [`Authorization` header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Authorization) for each request |
| Branch filter | Optional glob for branches and tags |
| Trigger On | **Push Events**, **All Events** or selected events |
| Active | Enable delivery |

> **note**: Verify generic webhooks with the signature headers. The payload omits the secret.

### Branch filters

Filters apply only to `create`, `delete`, `push` and `merge_group` events. For `merge_group`, they match the target branch.

Use [glob syntax](https://pkg.go.dev/github.com/gobwas/glob#Compile) to match branch names or full refs.

- Leave blank or use `*` or `**` to match everything.
- Use `main` for one branch or `refs/tags/v*` for tags starting with `v`.
- Group alternatives in braces, as in `{main,release/*}`, `{main,feature/*}` or `{refs/heads/feature/*,refs/tags/release/*}`.

## Delivery

Gitea and Gogs webhooks send JSON over HTTP.

| Request | JSON payload |
| --- | --- |
| `POST` with `application/json` | Request body |
| `POST` with `application/x-www-form-urlencoded` | `payload` form field |
| `GET` | `payload` query parameter |

### Delivery headers

| Header | Description |
| --- | --- |
| `X-Gitea-Delivery` | UUID for this delivery attempt |
| `X-Gitea-Event` | Event group, such as `issues` |
| `X-Gitea-Event-Type` | Exact trigger, such as `issue_assign` |
| `X-Gitea-Signature` | HMAC-SHA256 of the JSON payload in lowercase hex, without a prefix |
| `X-Gitea-Hook-Installation-Target-Type` | Webhook scope (`repository`, `organization`, `user` or `system`) |
| `X-Gogs-Delivery`, `X-Gogs-Event`, `X-Gogs-Event-Type`, `X-Gogs-Signature` | Same values as the Gitea headers |
| `X-GitHub-Delivery`, `X-GitHub-Event`, `X-GitHub-Event-Type` | GitHub equivalents |
| `X-GitHub-Hook-Installation-Target-Type` | Webhook scope for GitHub integrations |
| `X-Hub-Signature` | HMAC-SHA1 as `sha1=<digest>` |
| `X-Hub-Signature-256` | HMAC-SHA256 as `sha256=<digest>` |

#### `Event` versus `Event-Type`

An issue assignment sends these headers.

```http
X-Gitea-Event: issues
X-Gitea-Event-Type: issue_assign
X-GitHub-Event: issues
X-GitHub-Event-Type: issue_assign
```

| `X-Gitea-Event-Type` | `X-Gitea-Event` |
| --- | --- |
| `pull_request_comment` | `issue_comment` |
| `pull_request_review_approved` | `pull_request_approved` |
| `pull_request_review_rejected` | `pull_request_rejected` |
| `pull_request_review_comment` | `pull_request_comment` |

#### Validating deliveries

1. Read the raw JSON body or decode `payload` for form and `GET` requests.
2. Compute the HMAC-SHA256 with the webhook secret before parsing or modifying the JSON.
3. Compare the lowercase hex digest with `X-Gitea-Signature` in constant time. For `X-Hub-Signature-256`, include `sha256=`.

##### PHP example for `application/json`

```php
<?php

$secret = '123';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Only POST is allowed');
}

$payload = file_get_contents('php://input');
$signature = $_SERVER['HTTP_X_GITEA_SIGNATURE'] ?? '';

if ($payload === false || $signature === '') {
    http_response_code(400);
    exit('Missing payload or signature');
}

$expected = hash_hmac('sha256', $payload, $secret);

if (!hash_equals($expected, $signature)) {
    http_response_code(401);
    exit('Invalid signature');
}

$event = $_SERVER['HTTP_X_GITEA_EVENT'] ?? '';
$eventType = $_SERVER['HTTP_X_GITEA_EVENT_TYPE'] ?? '';
$data = json_decode($payload, true);

if (!is_array($data)) {
    http_response_code(400);
    exit('Invalid JSON payload');
}

http_response_code(204);
```

## Events

All top-level fields are required unless marked optional.

### Repository Events

#### `create`

| Name | Type | Description |
| --- | --- | --- |
| `sha` | `string` | New ref's object ID |
| `ref` | `string` | New branch or tag name |
| `ref_type` | `string` | `branch` or `tag` |
| `repository` | `object` | Repository containing the ref |
| `sender` | `object` | User who created the ref |

#### `delete`

| Name | Type | Description |
| --- | --- | --- |
| `ref` | `string` | Deleted branch or tag name |
| `ref_type` | `string` | `branch` or `tag` |
| `pusher_type` | `string` | `user` |
| `repository` | `object` | Repository that held the ref |
| `sender` | `object` | User who deleted the ref |

#### `fork`

| Name | Type | Description |
| --- | --- | --- |
| `forkee` | `object` | Original repository |
| `repository` | `object` | New fork |
| `sender` | `object` | Fork creator |

#### `push`

| Name | Type | Description |
| --- | --- | --- |
| `ref` | `string` | Full ref, such as `refs/heads/main` |
| `before` | `string` | Commit SHA before the push |
| `after` | `string` | Commit SHA after the push |
| `compare_url` | `string` | Comparison of `before` and `after` |
| `commits` | `array` | Most recent commits |
| `total_commits` | `integer` | Commit count |
| `head_commit` | `object` (optional) | Latest commit |
| `repository` | `object` | Destination repository |
| `pusher` | `object` | User who pushed |
| `sender` | `object` | User who triggered the webhook |

#### `wiki`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `created`, `edited`, `deleted` |
| `repository` | `object` | Wiki repository |
| `sender` | `object` | User who changed the page |
| `page` | `string` | Wiki page name |
| `comment` | `string` (optional) | Wiki commit message or comment |

#### `repository`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `created`, `deleted`, `renamed`, `transferred` |
| `repository` | `object` | Affected repository |
| `organization` | `object` | Repository owner (user or organization) |
| `changes` | `object` (optional) | Previous name in `name.from` or owner in `owner.from` |
| `sender` | `object` | Acting user |

#### `release`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `published`, `updated`, `deleted` |
| `release` | `object` | Affected release |
| `changes` | `object` (optional) | Previous values in `name.from`, `body.from` or `tag_name.from` |
| `repository` | `object` | Release repository |
| `sender` | `object` | Acting user |

#### `package`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `created`, `deleted` |
| `repository` | `object` (optional) | Always `null` |
| `package` | `object` | Package with `package.repository` if accessible to the sender |
| `organization` | `object` (optional) | Organization that owns the package |
| `sender` | `object` | Acting user |

#### `status`

| Name | Type | Description |
| --- | --- | --- |
| `commit` | `object` (optional) | Commit with this status |
| `context` | `string` | Status context, such as `ci/build` |
| `created_at` | `string` | Creation time |
| `description` | `string` (optional) | Status description |
| `id` | `integer` | Status ID |
| `repository` | `object` | Commit repository |
| `sender` | `object` | Status creator |
| `sha` | `string` | Commit SHA |
| `state` | `string` | `pending`, `running`, `success`, `error`, `failure`, `warning`, `skipped` |
| `target_url` | `string` (optional) | Status target URL |
| `updated_at` | `string` (optional) | Last update time |

### Issue Events

#### `issues`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `opened`, `closed`, `reopened`, `edited`, `deleted` |
| `number` | `integer` | Issue number |
| `changes` | `object` (optional) | Previous title or body |
| `issue` | `object` | Affected issue |
| `repository` | `object` | Issue repository |
| `sender` | `object` | Acting user |
| `commit_id` | `string` (optional) | Commit SHA that closed or reopened the issue |

#### `issue_assign`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `assigned`, `unassigned` |
| `number` | `integer` | Issue number |
| `changes` | `object` (optional) | Affected user in `added_assignees` or `removed_assignees` |
| `issue` | `object` | Affected issue |
| `repository` | `object` | Issue repository |
| `sender` | `object` | Acting user |

#### `issue_label`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `label_updated`, `label_cleared` |
| `number` | `integer` | Issue number |
| `issue` | `object` | Affected issue |
| `repository` | `object` | Issue repository |
| `sender` | `object` | User who updated the labels |

#### `issue_milestone`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `milestoned`, `demilestoned` |
| `number` | `integer` | Issue number |
| `issue` | `object` | Affected issue |
| `repository` | `object` | Issue repository |
| `sender` | `object` | User who changed the milestone |

#### `issue_comment`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `created`, `edited`, `deleted` |
| `issue` | `object` | Issue with the comment |
| `pull_request` | `object` (optional) | Pull request for timeline comments only |
| `comment` | `object` | Affected comment |
| `changes` | `object` (optional) | Previous comment body |
| `repository` | `object` | Issue repository |
| `sender` | `object` | Acting user |
| `is_pull` | `boolean` | `true` for pull request timeline comments |

### Pull Request Events

#### `pull_request`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `opened`, `closed`, `reopened`, `edited`, `deleted`, `enqueued`, `dequeued` |
| `number` | `integer` | Pull request number |
| `changes` | `object` (optional) | Previous title, body or target branch |
| `pull_request` | `object` | For merges, see `pull_request.merge_commit_sha` |
| `repository` | `object` | Pull request repository |
| `sender` | `object` | Acting user |
| `commit_id` | `string` (optional) | Commit SHA that closed the pull request by reference |
| `reason` | `string` (optional) | Reason for `dequeued`, such as `MERGE` or `CI_FAILURE` |

#### `pull_request_assign`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `assigned`, `unassigned` |
| `number` | `integer` | Pull request number |
| `changes` | `object` (optional) | Affected user in `added_assignees` or `removed_assignees` |
| `pull_request` | `object` | Affected pull request |
| `repository` | `object` | Pull request repository |
| `sender` | `object` | Acting user |

#### `pull_request_label`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `label_updated`, `label_cleared` |
| `number` | `integer` | Pull request number |
| `pull_request` | `object` | Affected pull request |
| `repository` | `object` | Pull request repository |
| `sender` | `object` | User who updated the labels |

#### `pull_request_milestone`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `milestoned`, `demilestoned` |
| `number` | `integer` | Pull request number |
| `pull_request` | `object` | Affected pull request |
| `repository` | `object` | Pull request repository |
| `sender` | `object` | User who changed the milestone |

#### `pull_request_comment`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `created`, `edited`, `deleted` |
| `issue` | `object` | Related issue |
| `pull_request` | `object` | Pull request with the comment |
| `comment` | `object` | Affected comment |
| `changes` | `object` (optional) | Previous comment body |
| `repository` | `object` | Pull request repository |
| `sender` | `object` | Acting user |
| `is_pull` | `boolean` | Always `true` |

#### `pull_request_review`

Subscribe to receive `pull_request_review_approved`, `pull_request_review_rejected` and `pull_request_review_comment`.

#### `pull_request_review_approved`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `reviewed` |
| `number` | `integer` | Pull request number |
| `pull_request` | `object` | Reviewed pull request |
| `requested_reviewer` | `object` (optional) | Review author |
| `repository` | `object` | Pull request repository |
| `sender` | `object` | Review author |
| `review` | `object` | Approval (`review.type` = `pull_request_review_approved`) |

#### `pull_request_review_rejected`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `reviewed` |
| `number` | `integer` | Pull request number |
| `pull_request` | `object` | Reviewed pull request |
| `requested_reviewer` | `object` (optional) | Review author |
| `repository` | `object` | Pull request repository |
| `sender` | `object` | Review author |
| `review` | `object` | Request for changes (`review.type` = `pull_request_review_rejected`) |

#### `pull_request_review_comment`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `reviewed` |
| `number` | `integer` | Pull request number |
| `pull_request` | `object` | Reviewed pull request |
| `requested_reviewer` | `object` (optional) | Review author |
| `repository` | `object` | Pull request repository |
| `sender` | `object` | Review author |
| `review` | `object` | Comment (`review.type` = `pull_request_review_comment`) |

#### `pull_request_sync`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `synchronized` |
| `number` | `integer` | Pull request number |
| `before` | `string` (optional) | Head commit SHA before the push |
| `after` | `string` (optional) | Head commit SHA after the push |
| `pull_request` | `object` | Updated pull request |
| `repository` | `object` | Pull request repository |
| `sender` | `object` | User who synchronized the pull request |

#### `pull_request_review_request`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `review_requested`, `review_request_removed` |
| `number` | `integer` | Pull request number |
| `pull_request` | `object` | Affected pull request |
| `requested_reviewer` | `object` (optional) | Reviewer requested or removed |
| `repository` | `object` | Pull request repository |
| `sender` | `object` | Acting user |

#### `merge_group`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `checks_requested`, `destroyed` |
| `reason` | `string` (optional) | Reason for `destroyed` (`merged`, `invalidated` or `dequeued`) |
| `merge_group` | `object` | Group's `head_sha`, `head_ref`, `base_sha`, `base_ref` and `head_commit` |
| `repository` | `object` | Repository with the merge queue |
| `sender` | `object` | Acting user |

### Workflow Events

#### `workflow_run`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `requested`, `in_progress`, `completed` |
| `workflow` | `object` | Workflow definition |
| `workflow_run` | `object` | Run with linked pull requests in `workflow_run.pull_requests` |
| `organization` | `object` (optional) | Organization that owns the repository |
| `repository` | `object` | Workflow repository |
| `sender` | `object` | User who triggered the update |

#### `workflow_job`

| Name | Type | Description |
| --- | --- | --- |
| `action` | `string` | `queued`, `waiting`, `in_progress`, `completed` |
| `workflow_job` | `object` | Gitea Actions job |
| `organization` | `object` (optional) | Organization that owns the repository |
| `repository` | `object` | Workflow repository |
| `sender` | `object` | User who triggered the update |

## Test and replay deliveries

Activate the webhook before testing or replaying a delivery.

- Open **Recent Deliveries** to inspect a request and response or replay the delivery.
- For repository webhooks, select **Test Push Event** to send a simulated push.

See [webhook settings](../../administration/config-cheat-sheet.md#webhook-webhook) for instance-wide options.
