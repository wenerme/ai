# Audit event schema and examples

## Audit event schema

Audit events have a predictable schema in the body of the response.

| Field            | Description                                                | Notes                                                                             | Streaming Only Field |
|------------------|------------------------------------------------------------|-----------------------------------------------------------------------------------|----------------------|
| `author_id`      | User ID of the user who triggered the event                |                                                                                   | No           |
| `author_name`    | Human-readable name of the author that triggered the event | Helpful when the author no longer exists                                          | Yes          |
| `created_at`     | Timestamp when event was triggered                         |                                                                                   | No           |
| `details`        | JSON object containing additional metadata                 | Has no defined schema but often contains additional information about an event    | No           |
| `entity_id`      | ID of the audit event's entity                             |                                                                                   | No           |
| `entity_path`    | Full path of the entity affected by the auditable event    |                                                                                   | Yes          |
| `entity_type`    | String representation of the type of entity                | Acceptable values include `User`, `Group`, and `Key`. This list is not exhaustive | No           |
| `event_type`     | String representation of the type of audit event           |                                                                                   | Yes          |
| `id`             | Unique identifier for the audit event                      | Can be used for deduplication if required                                         | No           |
| `ip_address`     | IP address of the host used to trigger the event           |                                                                                   | Yes          |
| `target_details` | Additional details about the target                        |                                                                                   | Yes          |
| `target_id`      | ID of the audit event's target                             |                                                                                   | Yes          |
| `target_type`    | String representation of the target's type                 |                                                                                   | Yes          |

### Audit event JSON schema

```json
{
  "properties": {
    "id": {
      "type": "string"
    },
    "author_id": {
      "type": "integer"
    },
    "author_name": {
      "type": "string"
    },
    "details": {},
    "ip_address": {
      "type": "string"
    },
    "entity_id": {
      "type": "integer"
    },
    "entity_path": {
      "type": "string"
    },
    "entity_type": {
      "type": "string"
    },
    "event_type": {
      "type": "string"
    },
    "target_id": {
      "type": "integer"
    },
    "target_type": {
      "type": "string"
    },
    "target_details": {
      "type": "string"
    }
  },
  "type": "object"
}
```

### GitLab Duo-related events

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/239648) in GitLab 19.3.

When an audit event is related to the GitLab Duo Agent Platform, the `details` object
includes a `duo_related` field set to `true`.

The following events can include this field:

| Event type                    | Description                                                                 |
|-------------------------------|-----------------------------------------------------------------------------|
| `application_setting_updated` | An application setting related to the GitLab Duo Agent Platform is updated. |
| `member_destroyed`            | The membership of a GitLab Duo Agent Platform service account is removed.   |

Use this field to identify GitLab Duo Agent Platform activity in your Security Information and
Event Management (SIEM) tool or other external tools, instead of service account naming patterns.

### Events created with a composite identity

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/240418) in GitLab 19.3.

When a service account performs an action on behalf of a human user with a
[composite identity](../duo_agent_platform/composite_identity.md), the audit event is attributed
to the service account:

- `author_id` contains the user ID of the service account.
- `author_name` contains `<service account name> on behalf of @<human username>`, truncated to
  255 characters. This value appears in the **Author** column on audit event pages and in CSV exports.

The `details` object records the human user who authorized the action:

| Field                   | Description                     |
|-------------------------|---------------------------------|
| `human_author_id`       | User ID of the human user       |
| `human_author_name`     | Name of the human user          |
| `human_author_username` | Username of the human user      |

These fields are included in streamed audit events and in the `details` object returned by the
[audit events API](../../api/audit_events.md).

For these events, the `author_class` field in the `details` object contains
`Gitlab::Audit::CompositeIdentityAuthor`. Use this value to identify composite identity events
in your SIEM or other external tools.

AI agent session events, such as `ai_agent_session_started` and `ai_tool_invoked`, also record
the `human_author_*` fields but do not use this `author_class` value. To match both kinds of
events, filter on the presence of `human_author_id` instead.

When a human user performs the action and a service account only participates in the action, for example
when the human user assigns a service account as a merge request reviewer, the audit event is
attributed to the human user and the `human_author_*` fields are not added.

### Events created with an access token

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/458125) in GitLab 19.8 [with a feature flag](../../administration/feature_flags/_index.md) named `audit_event_auth_token_details`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.
> This feature is available for testing, but not ready for production use.

If a request is authenticated with a personal access token or an OAuth access token, audit events
from that request identify the token in their `details` object. For example:

- REST API and GraphQL API requests.
- Web requests that accept an access token: repository archive downloads, release asset downloads,
  Atom and iCalendar feeds, and design images.

| Field             | Description |
|-------------------|-------------|
| `auth_token_id`   | ID of the access token that authenticated the request. |
| `auth_token_type` | Type of the access token. `PersonalAccessToken` for personal access tokens, project access tokens, group access tokens, and impersonation tokens. `OauthAccessToken` for OAuth access tokens. |

The value of the token is never recorded.

Use these fields to find every audit event created with a specific token, for example, to
investigate a token that might be compromised. For a `PersonalAccessToken`, `auth_token_id` is the
ID that the [personal access tokens API](../../api/personal_access_tokens.md) returns, and the ID
in the `custom_message` of audit events such as `personal_access_token_created`.

These fields are included in streamed audit events, in the `details` object returned by the
[audit events API](../../api/audit_events.md), and in [`audit_json.log`](../../administration/logs/_index.md#audit_jsonlog).

When an administrator makes a request with [sudo](../../api/rest/authentication.md#sudo), the fields
identify the token of the administrator, not a token of the user the request is made as.

The fields are not added when:

- The request is authenticated in another way, for example with a session in the GitLab UI,
  a feed token, a static object token, an IAM OAuth token, a GitLab stateless access token, a CI/CD job token, or a deploy token.
- The audit event is for a Git operation over SSH or HTTP(S).
- A background job creates the audit event after the request is complete.

Package registry events are an exception. The `package_registry_package_published` and
`package_registry_package_deleted` events include `auth_token_type` whether or not the feature flag
is enabled, including for requests authenticated with a deploy token or a CI/CD job token. On these
events, `auth_token_type` can have values that are not in the table, such as `DeployToken`,
`CiJobToken`, and `PersonalAccessToken or CiJobToken`. GitLab sets these values from the user or
the package creator when the request does not record a token type. These events include
`auth_token_id` only in the cases described in this section. To find the audit events created with
a specific token, filter on `auth_token_id`, not on `auth_token_type`.

### Headers

Headers are formatted as follows:

```plaintext
POST /logs HTTP/1.1
Host: <DESTINATION_HOST>
Content-Type: application/x-www-form-urlencoded
X-Gitlab-Event-Streaming-Token: <DESTINATION_TOKEN>
X-Gitlab-Audit-Event-Type: repository_git_operation
```

When [batched event delivery](audit_event_streaming.md#batched-event-delivery) is on,
the `X-Gitlab-Audit-Event-Type` header is not sent.
Use the `event_type` field of each event instead.

### Batched HTTP request body

When batched event delivery is on, the request body is a JSON array of audit events:

```json
[
  {
    "id": "1",
    "author_id": 1,
    "author_name": "Sidney Jones",
    "entity_id": 29,
    "entity_path": "example-group/example-project",
    "entity_type": "Project",
    "details": {
      "author_name": "Sidney Jones"
    },
    "ip_address": "127.0.0.1",
    "target_details": "example-project",
    "target_id": 29,
    "target_type": "Project",
    "created_at": "2022-07-26T05:43:53.662Z",
    "event_type": "repository_git_operation"
  },
  {
    "id": "2",
    "author_id": 5,
    "author_name": "Zhang Wei",
    "entity_id": 29,
    "entity_path": "example-group/example-project",
    "entity_type": "Project",
    "details": {
      "author_name": "Zhang Wei"
    },
    "ip_address": "127.0.0.1",
    "target_details": "example-project",
    "target_id": 29,
    "target_type": "Project",
    "created_at": "2022-07-26T05:43:54.118Z",
    "event_type": "user_authenticated_using_job_token"
  }
]
```

## Git operation events

Streaming audit events can be sent when authenticated users push, pull, or clone a project's remote Git repositories:

- [Using SSH](../ssh.md).
- Using HTTP or HTTPS.
- Using **Download** () in GitLab UI.

Audit events are not captured for users that are not signed in. For example, when downloading a public project.

### Git operation fields

- `gl_key_type` and `gl_key_id` fields in `custom_message` [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/244603) in GitLab 19.3.
- `ca_fingerprint`, `certificate_identity`, and `certificate_trust_source` fields in `custom_message` [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259751) in GitLab 19.6.

The `custom_message` object includes data transfer size fields for Git operations:

- `written_bytes`: Number of bytes sent to the client during the Git operation (for example, during a clone, fetch, or pull).
- `received_bytes`: Number of bytes received from the client during the Git operation (for example, during a push).

These fields are omitted when no bytes are transferred, such as when a request fails before any data is exchanged.

The `custom_message` object includes key information for Git operations authenticated with an SSH key or deploy key:

- `gl_key_type`: Type of the key used for authentication. Either `key` for user SSH keys, or `deploy_key` for deploy keys.
- `gl_key_id`: ID of the key used for authentication.

These fields are omitted when the operation is not authenticated with a key, for example HTTP(S) with a username and password, or a deploy token.

The `custom_message` object includes certificate information for Git operations authenticated with an SSH certificate through `gitlab-sshd`:

- `ca_fingerprint`: SHA256 fingerprint of the certificate authority (CA) that signed the certificate, including the `SHA256:` prefix.
- `certificate_identity`: The certificate `KeyId`.
  Values longer than 1024 characters are truncated to 1024 characters, ending in `...`.
  For `file` and `instance` trust, this value is the GitLab username.
  For `group` trust, this value can be the username or the user's primary email address.
  Several certificates can share the same `KeyId`, so this value does not identify a single certificate.
- `certificate_trust_source`: Where the CA is trusted. Possible values:
  - `file`: A CA key file in the [`gitlab-sshd` configuration](../../administration/operations/gitlab_sshd_ssh_certificates.md#configure-trusted-ca-keys).
  - `group`: A CA added to a [top-level group](../group/ssh_certificates.md).
  - `instance`: A CA added in the [**Admin** area](../../administration/operations/gitlab_sshd_ssh_certificates.md#manage-trusted-ca-keys-in-the-admin-area)
    or with the [instance SSH certificates API](../../api/instance_ssh_certificates.md).

These fields are omitted when the operation is not authenticated with an SSH certificate through `gitlab-sshd`.
For example, they are omitted for an SSH key, or for an SSH certificate through [OpenSSH](../../administration/operations/ssh_certificates.md).

### Example: Git over SSH with a deploy key

Fetch:

```json
{
  "id": "1",
  "author_id": -3,
  "entity_id": 29,
  "entity_type": "Project",
  "details": {
    "author_name": "deploy-key-name",
    "author_class": "DeployKey",
    "target_id": 29,
    "target_type": "Project",
    "target_details": "example-project",
    "custom_message": {
      "protocol": "ssh",
      "action": "git-upload-pack",
      "written_bytes": 1048576,
      "received_bytes": 2048,
      "gl_key_type": "deploy_key",
      "gl_key_id": 24
    },
    "ip_address": "127.0.0.1",
    "entity_path": "example-group/example-project"
  },
  "ip_address": "127.0.0.1",
  "author_name": "deploy-key-name",
  "entity_path": "example-group/example-project",
  "target_details": "example-project",
  "created_at": "2022-07-26T05:43:53.662Z",
  "target_type": "Project",
  "target_id": 29,
  "event_type": "repository_git_operation"
}
```

### Example: Git over SSH with an SSH certificate

Fetch:

```json
{
  "id": "1",
  "author_id": 1,
  "entity_id": 29,
  "entity_type": "Project",
  "details": {
    "author_name": "Sidney Jones",
    "author_class": "User",
    "target_id": 29,
    "target_type": "Project",
    "target_details": "example-project",
    "custom_message": {
      "protocol": "ssh",
      "action": "git-upload-pack",
      "written_bytes": 1048576,
      "received_bytes": 2048,
      "ca_fingerprint": "SHA256:2bXp0Hk2X0yL8wN1aRk6vY0oZ3cQ4mT5sU7eF9gH1jI",
      "certificate_identity": "sidney_jones@example.com",
      "certificate_trust_source": "group"
    },
    "ip_address": "127.0.0.1",
    "entity_path": "example-group/example-project"
  },
  "ip_address": "127.0.0.1",
  "author_name": "Sidney Jones",
  "entity_path": "example-group/example-project",
  "target_details": "example-project",
  "created_at": "2022-07-26T05:43:53.662Z",
  "target_type": "Project",
  "target_id": 29,
  "event_type": "repository_git_operation"
}
```
