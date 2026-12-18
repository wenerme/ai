# Policy store API

REST API to manage security policies stored in the policy store for organizations and groups.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Experiment

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/606971) in GitLab 19.3 [with a feature flag](../administration/feature_flags/_index.md) named `security_policies_v2`. Disabled by default. This feature is an [experiment](../policy/development_stages_support.md).
- Catalog endpoints:
  - [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/598030) to require authentication in GitLab 19.4.
  - `environment_advanced` and `deployment_promoted` triggers [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/252841) in GitLab 19.4.
  - `set_setting` action [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/630210) in GitLab 19.6.
  - `project.before_settings_update`, `project.after_create`, and `project.after_transfer` triggers and the `[].kind` trigger attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/634898) in GitLab 19.6.
  - `ai_agent.before_tool_call` trigger and `ask_user` action [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/643202) in GitLab 19.7.
  - `ai_agent.before_tool_call` trigger [changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/643207) in GitLab 19.7 to be listed only [with a feature flag](../administration/feature_flags/_index.md) named `ai_agent_tool_call_policies`. Disabled by default.
  - Support for fine-grained personal access tokens [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278573) in GitLab 19.7.
- Policy endpoints:
  - [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/604367) to persist policies to the database in GitLab 19.4.
  - `policy_rego` response attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/616505) in GitLab 19.4.
  - `scope_dimensions` response attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/623359) in GitLab 19.4.
  - `violation_details` response attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/634898) in GitLab 19.7.
- `policy_id` path attribute [changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/644744) from an integer to a string in GitLab 19.8.
- `lifecycle_state` filter [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253089) in GitLab 19.4.
- List policy endpoints [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277753) in GitLab 19.7 to paginate with the `page_token` parameter and the `x-next-page-token` response header instead of the `page` parameter, and to reject a `per_page` value outside the allowed range.
- Create and update policy endpoints:
  - Limits on `rules` and `actions` [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/612905) in GitLab 19.4.
  - Rego validation [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/618556) in GitLab 19.5.
  - Rule validation against the trigger's context [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/634898) in GitLab 19.7.
  - Policies on the `ai_agent.before_tool_call` trigger [changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/643207) in GitLab 19.7 to require [a feature flag](../administration/feature_flags/_index.md) named `ai_agent_tool_call_policies`. Disabled by default.
  - Support for `calendar` and `environment` rules [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277763) in GitLab 19.7.
  - Update endpoints [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277763) to reject an empty `rules` array in GitLab 19.7.
- Group endpoints [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254842) in GitLab 19.5.
- AI tool call policy snapshot endpoint [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/634678) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `ai_tool_call_policy_snapshot`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.
> This feature is available for testing, but not ready for production use.

Use this API to author [security policies](../user/application_security/policies/_index.md)
in the policy store.
A policy belongs to an organization, responds to a single trigger, and carries the rules and
actions that make up its behavior.

These endpoints are available only when all of the following are true:

- The `security_policies_v2` feature flag is enabled.
- An administrator has enabled the policy store experiment for the instance in
  **Admin** > **Settings** > **Security and compliance**.
- For the organization endpoints, the organization has opted in.
- For the group endpoints, the top-level group has opted in.

When the feature flag, the instance setting, or the organization opt-in is not true,
the endpoints return `404 Not Found`.
When the instance is not licensed for security orchestration policies, or a group has not
opted in, they return `403 Forbidden`.

## Catalogs

The catalog endpoints describe what a policy can be built from.
They return the same content to every eligible caller, except that the triggers list depends on
a feature flag.
The caller must be an authenticated user whose organization has the `security_policies_v2`
feature flag enabled.
If you use a [fine-grained personal access token](../auth/tokens/fine_grained_access_tokens_rest.md#organization),
it must have the **Read** permission for the **Organization** resource.
When any of these conditions is not met, the endpoints return `404 Not Found`.

### List all triggers

Lists all triggers a policy can respond to.

The `ai_agent.before_tool_call` trigger is listed only when the `ai_agent_tool_call_policies`
feature flag is enabled for the whole instance.
Enabling the flag for the caller's organization, or for each top-level group, is not enough,
because an organization policy applies to every top-level group.

```plaintext
GET /security/policy_store/triggers
```

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following
response attributes:

| Attribute | Type   | Description |
| --------- | ------ | ----------- |
| `[].id`   | string | ID of the trigger, used as `trigger_type` when authoring a policy. |
| `[].name` | string | Display name of the trigger. |
| `[].kind` | string | Either `gate` or `event`. A `gate` trigger is evaluated before the change and can stop it. An `event` trigger is evaluated after the change and cannot. |

Example request:

```shell
curl --request GET --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/security/policy_store/triggers"
```

Example response:

```json
[
  { "id": "deployment_requested", "name": "Deployment requested", "kind": "gate" },
  { "id": "environment_advanced", "name": "Environment advanced", "kind": "gate" },
  { "id": "deployment_promoted", "name": "Deployment promoted", "kind": "gate" },
  { "id": "project.before_settings_update", "name": "Project settings change requested", "kind": "gate" },
  { "id": "project.after_create", "name": "Project created", "kind": "event" },
  { "id": "project.after_transfer", "name": "Project transferred", "kind": "event" },
  { "id": "ai_agent.before_tool_call", "name": "AI agent tool call requested", "kind": "gate" }
]
```

### List all actions

Lists all actions a policy can take.

```plaintext
GET /security/policy_store/actions
```

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following
response attributes:

| Attribute | Type   | Description |
| --------- | ------ | ----------- |
| `[].id`   | string | ID of the action. |
| `[].name` | string | Display name of the action. |

Example request:

```shell
curl --request GET --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/security/policy_store/actions"
```

Example response:

```json
[
  { "id": "block", "name": "Block" },
  { "id": "require_approval", "name": "Require approval" },
  { "id": "set_setting", "name": "Set project setting" },
  { "id": "log_audit_trail", "name": "Log audit trail" },
  { "id": "ask_user", "name": "Ask user" }
]
```

### List all rule kinds

Lists all rule kinds a policy can be built from.

```plaintext
GET /security/policy_store/rules
```

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following
response attributes:

| Attribute | Type   | Description |
| --------- | ------ | ----------- |
| `[].id`   | string | ID of the rule kind. |
| `[].name` | string | Display name of the rule kind. |

Example request:

```shell
curl --request GET --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/security/policy_store/rules"
```

Example response:

```json
[
  { "id": "custom", "name": "Custom" },
  { "id": "calendar", "name": "Calendar" },
  { "id": "environment", "name": "Environment" },
  { "id": "setting_validation", "name": "Project setting validation" },
  { "id": "ai_tool_call_control", "name": "AI tool call control" }
]
```

## Policy attributes

The organization and group policy endpoints use the same policy scope, rule, action, and response attributes.

### Policy scope attributes

`policy_scope` holds one or more criteria, and `match_mode` controls how they combine.
A criterion names IDs, either as integers or as objects with an `id` key.
GitLab deduplicates and sorts the IDs, so authoring order does not change the compiled program.

| Attribute | Type | Description |
| --------- | ---- | ----------- |
| `application` | object | `including` and `excluding` lists of application security attribute IDs. |
| `business_impact` | object | `including` and `excluding` lists of business impact security attribute IDs. |
| `business_unit` | object | `including` and `excluding` lists of business unit security attribute IDs. |
| `compliance_frameworks` | array | IDs of compliance frameworks the project must carry. Takes a list directly, rather than `including` and `excluding`. |
| `exposure` | object | `including` and `excluding` lists of exposure security attribute IDs. |
| `groups` | object | `including` and `excluding` lists of group IDs. |
| `match_mode` | string | Either `all` or `any`. With `all`, every criterion must match. With `any`, one match is enough. Any other value returns `400 Bad Request`. |
| `projects` | object | `including` and `excluding` lists of project IDs. `excluding` also accepts `{"type": "personal"}` and `{"type": "archived"}`, which exclude every project of that kind. |

For example:

```json
{
  "match_mode": "any",
  "compliance_frameworks": [{ "id": 5 }],
  "projects": { "including": [12, 34], "excluding": [{ "type": "archived" }] },
  "groups": { "including": [{ "id": 7 }] }
}
```

A value GitLab cannot read as an ID returns `400 Bad Request`.
That covers a value that is not a number, and a number outside the range 1 to 9223372036854775807.
Numeric strings such as `"42"` are coerced to integers before validation.
Each ID list accepts at most 100 entries.
A list that exceeds this limit returns `400 Bad Request`.

These edge cases are worth knowing, because each one scopes the policy differently
from what you might expect:

- An `including` list that names no IDs matches nothing for that criterion. Under
  `match_mode: all` the policy then applies to no project. Under `match_mode: any` another
  criterion can still match.
- An `excluding` list that names no IDs excludes nothing.
- An unrecognized criterion key returns `400 Bad Request`.
  Only the keys listed in the table above are accepted.

### Rule and action attributes

`rules` and `actions` are arrays.
Each entry has the following attributes:

| Attribute | Type           | Required | Description |
| --------- | -------------- | -------- | ----------- |
| `type`    | string         | Yes      | For a rule, one of `custom`, `setting_validation`, or `ai_tool_call_control`. The `calendar` and `environment` kinds returned by [List all rule kinds](#list-all-rule-kinds) are not accepted. To update a policy that already has one of these rules, omit `rules` from the request. For an action, one of the IDs returned by [List all actions](#list-all-actions). |
| `value`   | string or hash | No       | What the entry acts on. A `custom` rule takes Rego source as a string. Every other rule takes a hash, as does every action. For the `ai_tool_call_control` hash, see [AI tool call control rules](#ai-tool-call-control-rules). A `setting_validation` rule reports no violation on a project whose evaluation context does not carry the named setting. |

Each array accepts at most 5 entries, and each entry must serialize to at most 4096 bytes.
The error for an oversized entry names each position, for example
`rules has an entry exceeding maximum size of 4096 bytes at 0`.
An entry cannot be blank.
A blank entry returns `400 Bad Request`, and the error names each blank position,
for example `rules[0] is blank`.

A `custom` rule's Rego, and the `policy_rego` module all rules merge into, must parse.
A `custom` rule that does not returns `400 Bad Request`. The error names the rule's position
and includes the engine's message with a line and column in the Rego you sent in `value`,
for example ``rules[0] is invalid: error: expecting `}` while parsing object (at line:column)``.
The `policy_rego` module is parsed too, after all rules merge into it. Because every rule
already parsed on its own, a failure at this stage is treated as a fault in the
Policy Engine: the request returns `500 Internal Server Error`,
the policy is not stored, and the fault is reported to error tracking.

GitLab also checks each `custom` and `setting_validation` rule against the context of the
policy's `trigger_type`. A rule that constrains a path the context does not carry, or a value of
the wrong type for that path, returns `400 Bad Request`. The error names the rule's position,
for example `rules[0] is invalid: details path "project.settings.visibility" expected value ...`.
An update that changes only `trigger_type` checks the stored rules against the new trigger's
context, so it can be refused the same way.

A policy with a `set_setting` action writes the values its rules expect. Each `violation`
rule must state its `path` and `expected` value as constants, not computed at run time,
as described in [Violation details in custom rules](#violation-details-in-custom-rules).
The request returns `400 Bad Request` when a rule names no expected value for a path, or
when two rules expect different values for one path, for example
`rules name no expected value for project.settings.squash_option`.
An update that adds a `set_setting` action checks the stored rules the same way.

An `ask_user` action requires the `ai_agent.before_tool_call` trigger.
On any other trigger, the request returns `400 Bad Request`, for example
`action type ask_user requires trigger_type ai_agent.before_tool_call`.
The `ai_agent.before_tool_call` trigger accepts only `block` and `ask_user` actions.
Any other action returns `400 Bad Request`, for example
`action type set_setting cannot be used with trigger_type ai_agent.before_tool_call`.
A policy on the `ai_agent.before_tool_call` trigger must be in `enforce` mode,
because a tool call policy in any other mode neither blocks nor asks.
Because `mode` defaults to `warn`, set `mode` to `enforce` when you create one.
A policy in another mode, or an update that changes `mode` or moves a policy onto this trigger
in another mode, returns `400 Bad Request`,
for example `trigger_type ai_agent.before_tool_call requires mode enforce`.

An `ai_tool_call_control` rule requires the `ai_agent.before_tool_call` trigger.
On any other trigger, or on an update that moves the policy to another trigger,
the request returns `400 Bad Request`, for example
`rule type ai_tool_call_control requires trigger_type ai_agent.before_tool_call`.
The `ai_agent.before_tool_call` trigger accepts only `custom` and `ai_tool_call_control` rules,
because the other rule types read context that a tool call does not carry.
Any other rule type, on create or on an update that changes the rules or moves the policy
onto this trigger, returns `400 Bad Request`, for example
`rule type setting_validation cannot be used with trigger_type ai_agent.before_tool_call`.

A policy on the `ai_agent.before_tool_call` trigger requires the `ai_agent_tool_call_policies`
feature flag.
For an organization policy, the flag must be enabled for the whole instance.
For a group policy, the flag must be enabled for the top-level group.
When the flag is not enabled, a create or update on this trigger returns `400 Bad Request`
with `AI agent tool call policies are not available`.
While the flag is not enabled, an update is also refused when the stored policy already uses
this trigger.

Send `rules` and `actions` as JSON with a `Content-Type: application/json` header.
A form-encoded body can carry both arrays, but every value in one arrives as a string, so a
`value` that is not a string cannot be expressed that way.

#### AI tool call control rules

An `ai_tool_call_control` rule takes a hash in `value`.
Its `target` sets which other keys the rule reads:

| Key                | Applies to `target` | Description |
| ------------------ | ------------------- | ----------- |
| `target`           | All                 | Required. One of `command`, `file`, or `mcp`. |
| `blocked_patterns` | `command`           | Required. Array of patterns matched against the command. At least one is required. |
| `operations`       | `file`              | Required. Array of file operations the rule applies to, among `any`, `read`, `write`, `edit`, and `delete`. `any` matches every operation. |
| `path_patterns`    | `file`              | Required. Array of patterns matched against the file path. At least one is required. |
| `server_patterns`  | `mcp`               | Array of patterns matched against the MCP server name. |
| `tool_patterns`    | `mcp`               | Array of patterns matched against the MCP tool name. |
| `input_patterns`   | `mcp`               | Array of patterns matched against the MCP tool input. |
| `preset_id`        | All                 | Optional. ID of the built-in rule the policy editor saved this entry from. Policy matching ignores it. When it names a built-in rule, the policy editor replaces this entry's patterns with that rule's current patterns on the next save. |

Every pattern is an [RE2](https://github.com/google/re2/wiki/Syntax) regular expression.

A pattern matches anywhere in the value unless you anchor it with `^` or `$`.
Matching is case-sensitive unless the pattern starts with `(?i)`.
`input_patterns` match the MCP tool input serialized as a JSON string.
The policy engine limits each line of the compiled policy to 1024 characters.
Because of that limit, a pattern can be at most 1006 bytes after JSON escaping.
JSON escaping doubles each backslash.
A longer pattern returns `400 Bad Request`, for example
`rule 0: value is too long for the engine's line limit`.

The policy engine reads `\s`, `\w`, `\d`, and `\b` as Unicode classes, so they can match
non-ASCII whitespace, letters, and digits.
For example, `npm\spublish` matches `npm` and `publish` separated by a non-breaking space.
To match only ASCII characters, use an explicit class such as `[ \t]` or `[A-Za-z0-9_]`.
A Unicode class with a count, such as `\w{5}`, or repeated in one pattern, such as `\w+@\w+\.\w+`,
can make the compiled pattern larger than the policy engine allows, and the store refuses it.
An explicit ASCII class avoids the limit, for example `[A-Za-z0-9_]{5}`.

An `mcp` rule requires at least one of `server_patterns`, `tool_patterns`, or `input_patterns`.
When it sets more than one, the tool call must match a pattern from each.
Blank entries and entries that are not strings are ignored.
A rule that breaks any of these requirements returns `400 Bad Request`.
The error names the rule's position, for example
`rule 0: ai_tool_call_control rule requires at least one blocked pattern`
or `rule 0: pattern in blocked_patterns is not a valid RE2 regular expression: "(npm"`.
A pattern must also compile in the regular expression engines that evaluate the policy.
RE2 syntax that these engines do not support, such as `\Q...\E` or `\C`, returns
`400 Bad Request`, for example
`rule 0: pattern in blocked_patterns is not supported by the policy engine: "\\C"`.
A pattern whose compiled form is larger than the policy engine allows also returns
`400 Bad Request`, for example
`rule 0: pattern in blocked_patterns is over the policy engine's compiled regex size limit: "\\w{5}"`.

#### Violation details in custom rules

Each `violation` entry that a `custom` rule reports can carry a `details` object with these keys:

| Key        | Type   | Required | Description |
| ---------- | ------ | -------- | ----------- |
| `path`     | string | No       | Dotted context path the violation is about, for example `project.settings.visibility`. |
| `expected` | any    | No       | A compliant value for `path`. |
| `actual`   | any    | No       | Value of `path` when the policy was evaluated. |

For example:

```rego
package governance

violation contains {"msg": msg, "details": {"path": "project.settings.visibility", "expected": "private", "actual": actual}} if {
  actual := input.project.settings.visibility
  actual != "private"
  msg := "Project visibility must be private"
}
```

When you save the policy, GitLab reads `path` and `expected` from the Rego without evaluating it,
and returns them as `violation_details`.
GitLab reads a value only when the rule writes it as a literal, or as a variable the rule body
assigns a literal.
A rule that computes `path` adds no entry to `violation_details`.
A rule that computes `expected` adds an entry without `expected`.

A rule does not require `details`.
On the `project.before_settings_update` trigger, GitLab uses `details.path` to decide which settings a
violation is about.
A policy in `warn` or `enforce` mode that evaluates without error acts on a settings change only
when the change modifies a setting that a violation names:

- A violation whose `details.path` is `project.settings.<setting>` names that setting,
  whether the rule writes the path as a literal or computes it.
- A violation without such a path names every `project.settings.<setting>` path in the policy's
  `violation_details`.
  When `violation_details` is `null`, the violation names every setting the change modifies.

As a result, a policy never blocks or warns on a settings change when its violations report no
`project.settings` path and its `violation_details` is an array with no such path.

### Response attributes

The policy endpoints return the following attributes:

| Attribute           | Type            | Description |
| ------------------- | --------------- | ----------- |
| `actions`           | array           | Actions the policy takes. |
| `created_at`        | string          | Date and time the policy was created. |
| `description`       | string          | Description of the policy. |
| `id`                | integer         | ID of the policy. |
| `lifecycle_state`   | string          | Either `active` or `disabled`. |
| `mode`              | string          | One of `audit`, `warn`, or `enforce`. |
| `name`              | string          | Name of the policy. |
| `namespace_id`      | integer         | ID of the group that owns the policy. `null` for a policy created through an organization endpoint, because the organization owns that policy, or when you can't view the group. |
| `organization_id`   | integer         | ID of the organization the policy belongs to. |
| `policy_rego`       | string          | The policy's rules, compiled to a single Rego module. `null` for a policy with no rules. |
| `policy_scope`      | object          | Structured scope of the policy, or `null` when the Rego was authored directly. |
| `rules`             | array           | Rules of the policy. |
| `scope_dimensions`  | array           | Dotted context paths `scope_rego` reads to decide whether the policy applies. GitLab derives this value, so it ignores any value you send for it. `null` when `scope_rego` was authored directly, otherwise an array, empty when the policy is unscoped. |
| `scope_rego`        | string          | Scope of the policy, as a program in [Rego](https://www.openpolicyagent.org/docs/policy-language), the policy language of Open Policy Agent. Either written directly or compiled from `policy_scope`. Always present, because a policy with no scope compiles to a program that applies to every project. |
| `trigger_type`      | string          | Trigger the policy responds to. |
| `updated_at`        | string          | Date and time the policy was last changed. |
| `version`           | integer         | Revision of the policy. An update that changes at least one value raises it by one. |
| `violation_details` | array           | Context paths the policy's rules constrain, as `{ path, expected }` entries. `expected` is the compliant value, and is omitted when the rules name none. GitLab derives this value from `rules`, so it ignores any value you send for it. `null` when the details have not been derived yet, for example for a policy saved before GitLab 19.7. |

## Organization policies

Use the organization endpoints to manage the policies of an organization.

Prerequisites:

- You must be an owner of the organization or an administrator of the instance.

To opt in an organization, send the `organizationUpdate` GraphQL mutation with
`policyStoreExperimentEnabled` set to `true`.
The mutation returns an error if the experiment is not available to the organization.

Every call to a policy endpoint must be [authenticated](rest/authentication.md).
A caller who cannot administer the organization receives `403 Forbidden`, and one who cannot
see the organization at all receives `404 Not Found`.

A policy that belongs to another organization is indistinguishable from one that does not
exist.
An ID cannot be used to read or change a policy across organizations.

### List all organization policies

Lists all policies that belong to an organization.

```plaintext
GET /organizations/:id/security/policy_store
```

Supported attributes:

| Attribute         | Type    | Required | Description |
| ----------------- | ------- | -------- | ----------- |
| `id`              | integer | Yes      | ID of the organization. |
| `lifecycle_state` | string  | No       | Return only `active` policies, only `disabled` policies, or `all` policies. Defaults to `active`. |
| `namespace_ids`   | array   | No       | IDs of namespaces, usually a group and its ancestors. Returns only their policies and the organization-wide ones. Up to 21 unique IDs, and more return `400 Bad Request`. On GitLab.com, the default organization returns no organization-wide policies, and returns no policies without it. |
| `page_token`      | string  | No       | Token from the `x-next-page-token` header of the previous response. Omit it for the first page. Maximum of 1024 characters. |
| `per_page`        | integer | No       | Number of results per page, from `1` to `100`. Defaults to `20`. A value outside that range returns `400 Bad Request`. |
| `trigger_type`    | string  | No       | Return only the policies that respond to this trigger. One of the IDs returned by [List all triggers](#list-all-triggers). |

This endpoint returns paginated results. To get the next page, pass the value of the
`x-next-page-token` response header as `page_token`. The last page has no
`x-next-page-token` header.
A request with the `page` attribute returns `400 Bad Request`.
The `x-per-page` response header carries the page size.
Apart from `x-next-page`, no other offset pagination headers are returned.

For compatibility, the `x-next-page` response header carries the same token.
Do not use its value as a page number.

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and an array of
[policy attributes](#response-attributes).
On GitLab.com, a request to the default organization without `namespace_ids` returns
`400 Bad Request` when `trigger_type` is `project.before_settings_update`, `project.after_create`,
`project.after_transfer`, or `ai_agent.before_tool_call`, because these triggers carry the group hierarchy.

Example request:

```shell
curl --request GET --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/organizations/1/security/policy_store?per_page=20"
```

Example response:

```json
[
  {
    "id": 1,
    "organization_id": 1,
    "namespace_id": null,
    "name": "Block deployments on critical findings",
    "description": null,
    "version": 1,
    "trigger_type": "deployment_requested",
    "rules": [{ "type": "custom", "value": "package governance" }],
    "policy_rego": "package governance\n",
    "actions": [{ "type": "block" }],
    "policy_scope": null,
    "scope_dimensions": [],
    "violation_details": [],
    "scope_rego": "package gitlab.scope\n\napplicable := [result.policy | some result in results; result.applies]\n...",
    "mode": "enforce",
    "lifecycle_state": "active",
    "created_at": "2026-08-07T13:56:32.985Z",
    "updated_at": "2026-08-07T13:56:32.985Z"
  }
]
```

### Retrieve an organization policy

Retrieves a single policy from an organization.

```plaintext
GET /organizations/:id/security/policy_store/:policy_id
```

Supported attributes:

| Attribute   | Type    | Required | Description |
| ----------- | ------- | -------- | ----------- |
| `id`        | integer | Yes      | ID of the organization. |
| `policy_id` | string  | Yes      | ID of the policy. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the
[policy attributes](#response-attributes).
On GitLab.com, the default organization returns `404 Not Found` for every policy. Each customer
reaches its policies through its own group.

Example request:

```shell
curl --request GET --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/organizations/1/security/policy_store/1"
```

Example response:

```json
{
  "id": 1,
  "organization_id": 1,
  "namespace_id": null,
  "name": "Block deployments on critical findings",
  "description": null,
  "version": 1,
  "trigger_type": "deployment_requested",
  "rules": [{ "type": "custom", "value": "package governance" }],
  "policy_rego": "package governance\n",
  "actions": [{ "type": "block" }],
  "policy_scope": null,
  "scope_dimensions": [],
  "violation_details": [],
  "scope_rego": "package gitlab.scope\n\napplicable := [result.policy | some result in results; result.applies]\n...",
  "mode": "enforce",
  "lifecycle_state": "active",
  "created_at": "2026-08-07T13:56:32.985Z",
  "updated_at": "2026-08-07T13:56:32.985Z"
}
```

### Create an organization policy

Creates a policy in an organization.

```plaintext
POST /organizations/:id/security/policy_store
```

Supported attributes:

| Attribute         | Type    | Required | Description |
| ----------------- | ------- | -------- | ----------- |
| `id`              | integer | Yes      | ID of the organization. |
| `name`            | string  | Yes      | Name of the policy. Maximum 255 characters. Must be unique in the organization. |
| `rules`           | array   | Yes      | Rules of the policy. For the entry attributes, see [Rule and action attributes](#rule-and-action-attributes). At least one entry is required, up to 5. Each entry must serialize to at most 4096 bytes. Rejected when the entries compile to a Rego module larger than 65536 bytes. That module is returned as `policy_rego`. |
| `trigger_type`    | string  | Yes      | Trigger the policy responds to. One of the IDs returned by [List all triggers](#list-all-triggers). |
| `actions`         | array   | No       | Actions the policy takes. For the entry attributes, see [Rule and action attributes](#rule-and-action-attributes). Up to 5 entries. Each entry must serialize to at most 4096 bytes. |
| `description`     | string  | No       | Description of the policy. Maximum 4096 characters. |
| `lifecycle_state` | string  | No       | Either `active` or `disabled`. Defaults to `active`. |
| `mode`            | string  | No       | One of `audit`, `warn`, or `enforce`. Defaults to `warn`. Must be `enforce` for the `ai_agent.before_tool_call` trigger. |
| `policy_scope`    | object  | No       | Structured scope of the policy, which GitLab compiles into `scope_rego`. For its attributes, see [Policy scope attributes](#policy-scope-attributes). Cannot be combined with a non-empty `scope_rego`. Rejected when it compiles to more than 4096 characters of Rego. |
| `scope_rego`      | string  | No       | Scope of the policy, written directly as a Rego program. GitLab stores it as you wrote it. Maximum 4096 characters. A non-empty value cannot be combined with `policy_scope`. An empty value has the same effect as omitting it. A value that does not parse as Rego returns `400 Bad Request`. |

If successful, returns [`201 Created`](rest/troubleshooting.md#status-codes) and the
[policy attributes](#response-attributes).
The following conditions return `400 Bad Request`:

- An attribute is invalid.
- Both scope forms are supplied.
- The name is already taken in the organization.
- A compiled `scope_rego` exceeds 4096 characters.
- The `rules` compile to more than 65536 bytes of Rego.
- `rules` or `actions` carries more than 5 entries.
- An entry in `rules` or `actions` serializes to more than 4096 bytes.
- A rule constrains a path or value the context of `trigger_type` does not allow.
- `trigger_type` is `ai_agent.before_tool_call` and the `ai_agent_tool_call_policies` feature flag
  is not enabled.
  For details, see [rule and action attributes](#rule-and-action-attributes).
- The policy is active, and the organization already holds 100 active policies for `trigger_type`.

On GitLab.com, creating a policy in the default organization returns
[`422 Unprocessable Entity`](rest/troubleshooting.md#status-codes). Groups without their own
organization share the default one, so an organization-wide policy there would apply to all of them.
Create the policy in a group instead.

Example request:

```shell
curl --request POST --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{
    "name": "Block deployments on critical findings",
    "trigger_type": "deployment_requested",
    "rules": [{ "type": "custom", "value": "package governance" }],
    "actions": [{ "type": "block" }],
    "policy_scope": { "compliance_frameworks": [{ "id": 5 }] }
  }' \
  --url "https://gitlab.example.com/api/v4/organizations/1/security/policy_store"
```

Example response:

```json
{
  "id": 1,
  "organization_id": 1,
  "namespace_id": null,
  "name": "Block deployments on critical findings",
  "description": null,
  "version": 1,
  "trigger_type": "deployment_requested",
  "rules": [{ "type": "custom", "value": "package governance" }],
  "policy_rego": "package governance\n",
  "actions": [{ "type": "block" }],
  "policy_scope": { "compliance_frameworks": [{ "id": 5 }] },
  "scope_dimensions": ["compliance_frameworks"],
  "violation_details": [],
  "scope_rego": "package gitlab.scope\n\napplicable := [result.policy | some result in results; result.applies]\n...",
  "mode": "warn",
  "lifecycle_state": "active",
  "created_at": "2026-08-07T13:56:32.985Z",
  "updated_at": "2026-08-07T13:56:32.985Z"
}
```

### Update an organization policy

Updates a policy in an organization.
Every attribute other than the path parameters is optional, but a request must name at least one.
Attributes that are not sent are left as they are, and an update that changes at least one
value raises `version` by one.
A request that restates the stored values changes nothing, and leaves `version` as it is.

```plaintext
PATCH /organizations/:id/security/policy_store/:policy_id
```

Supported attributes:

| Attribute         | Type    | Required | Description |
| ----------------- | ------- | -------- | ----------- |
| `id`              | integer | Yes      | ID of the organization. |
| `policy_id`       | string  | Yes      | ID of the policy. |
| `actions`         | array   | No       | Actions the policy takes. For the entry attributes, see [Rule and action attributes](#rule-and-action-attributes). Replaces the stored actions, up to 5 entries. Each entry must serialize to at most 4096 bytes. |
| `description`     | string  | No       | Description of the policy. Maximum 4096 characters. |
| `lifecycle_state` | string  | No       | Either `active` or `disabled`. |
| `mode`            | string  | No       | One of `audit`, `warn`, or `enforce`. |
| `name`            | string  | No       | Name of the policy. Maximum 255 characters. Must be unique in the organization. |
| `policy_scope`    | object  | No       | Structured scope of the policy, which GitLab compiles into `scope_rego`. For its attributes, see [Policy scope attributes](#policy-scope-attributes). Cannot be combined with a non-empty `scope_rego`. Rejected when it compiles to more than 4096 characters of Rego. |
| `rules`           | array   | No       | Rules of the policy. For the entry attributes, see [Rule and action attributes](#rule-and-action-attributes). Replaces the stored rules, with at least one entry and up to 5. Each entry must serialize to at most 4096 bytes. Rejected when the entries compile to a Rego module larger than 65536 bytes. That module is returned as `policy_rego`. |
| `scope_rego`      | string  | No       | Scope of the policy, written directly as a Rego program. GitLab stores it as you wrote it. Maximum 4096 characters. Send an empty value to retire an authored program and recompile from `policy_scope`. A value that does not parse as Rego returns `400 Bad Request`. |
| `trigger_type`    | string  | No       | Trigger the policy responds to. One of the IDs returned by [List all triggers](#list-all-triggers). For a policy that belongs to a group, must be `project.before_settings_update`, `project.after_create`, `project.after_transfer`, or `ai_agent.before_tool_call`, because only these triggers carry the group hierarchy. |

When you rename a policy, GitLab must recompile a generated `scope_rego`, because the policy
name appears in the generated program.
A `scope_rego` that was authored directly is left as it is.

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the
[policy attributes](#response-attributes).
On GitLab.com, the default organization returns `404 Not Found` for every policy when the request
is valid. Each customer reaches its policies through its own group.
The following conditions return `400 Bad Request`:

- No attribute to change is supplied.
- An attribute is invalid.
- Both scope forms are supplied.
- The new name is already taken in the organization.
- A recompiled `scope_rego` exceeds 4096 characters.
- The replacement `rules` compile to more than 65536 bytes of Rego.
- The replacement `rules` or `actions` carries more than 5 entries.
- An entry in the replacement `rules` or `actions` serializes to more than 4096 bytes.
- The replacement `rules`, or the stored rules under a new `trigger_type`, constrain a path or
  value the trigger's context does not allow.
- The new or stored `trigger_type` is `ai_agent.before_tool_call` and the
  `ai_agent_tool_call_policies` feature flag is not enabled.
  For details, see [rule and action attributes](#rule-and-action-attributes).
- The policy belongs to a group, and the new `trigger_type` is not one a group policy can use.
- The change activates the policy, or moves an active policy to a new `trigger_type`, while the
  organization already holds 100 active policies for that trigger.

Example request:

```shell
curl --request PATCH --header "PRIVATE-TOKEN: <your_access_token>" \
  --data-urlencode "name=Renamed policy" \
  --url "https://gitlab.example.com/api/v4/organizations/1/security/policy_store/1"
```

Example response:

```json
{
  "id": 1,
  "organization_id": 1,
  "namespace_id": null,
  "name": "Renamed policy",
  "description": null,
  "version": 2,
  "trigger_type": "deployment_requested",
  "rules": [{ "type": "custom", "value": "package governance" }],
  "policy_rego": "package governance\n",
  "actions": [{ "type": "block" }],
  "policy_scope": null,
  "scope_dimensions": [],
  "violation_details": [],
  "scope_rego": "package gitlab.scope\n\napplicable := [result.policy | some result in results; result.applies]\n...",
  "mode": "enforce",
  "lifecycle_state": "active",
  "created_at": "2026-08-07T13:56:32.985Z",
  "updated_at": "2026-08-07T14:02:47.198Z"
}
```

### Delete an organization policy

Deletes a policy from an organization.

```plaintext
DELETE /organizations/:id/security/policy_store/:policy_id
```

Supported attributes:

| Attribute   | Type    | Required | Description |
| ----------- | ------- | -------- | ----------- |
| `id`        | integer | Yes      | ID of the organization. |
| `policy_id` | string  | Yes      | ID of the policy. |

If successful, returns [`204 No Content`](rest/troubleshooting.md#status-codes).
On GitLab.com, the default organization returns `404 Not Found` for every policy. Each customer
reaches its policies through its own group.

Example request:

```shell
curl --request DELETE --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/organizations/1/security/policy_store/1"
```

## Group policies

Use the group endpoints to manage the policies of a group.
In these endpoints, `id` is the ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group.

Prerequisites:

- The group must have opted in to the policy store experiment. A subgroup follows its top-level group's opt-in.
- To list or retrieve policies, you must have the Owner role for the group, be an auditor, or be an administrator of the instance.
- To create, update, or delete policies, you must have the Owner role for the group or be an administrator of the instance.

A group opts in through its `policy_store_experiment_enabled` setting.
A group that already has security policies configured through a security policy project cannot opt in.

### List all group policies

Lists all policies that belong to a group.

```plaintext
GET /groups/:id/security/policy_store
```

Supported attributes:

| Attribute         | Type              | Required | Description |
| ----------------- | ----------------- | -------- | ----------- |
| `id`              | integer or string | Yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `lifecycle_state` | string            | No       | Return only `active` policies, only `disabled` policies, or `all` policies. Defaults to `active`. |
| `page_token`      | string            | No       | Token from the `x-next-page-token` header of the previous response. Omit it for the first page. Maximum of 1024 characters. |
| `per_page`        | integer           | No       | Number of results per page, from `1` to `100`. Defaults to `20`. A value outside that range returns `400 Bad Request`. |
| `trigger_type`    | string            | No       | Return only the policies that respond to this trigger. One of the IDs returned by [List all triggers](#list-all-triggers). |

This endpoint returns paginated results. To get the next page, pass the value of the
`x-next-page-token` response header as `page_token`. The last page has no
`x-next-page-token` header.
A request with the `page` attribute returns `400 Bad Request`.
The `x-per-page` response header carries the page size.
Apart from `x-next-page`, no other offset pagination headers are returned.

For compatibility, the `x-next-page` response header carries the same token.
Do not use its value as a page number.

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and an array of
[policy attributes](#response-attributes).

Example request:

```shell
curl --request GET --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/groups/5/security/policy_store?per_page=20"
```

Example response:

```json
[
  {
    "id": 1,
    "organization_id": 1,
    "namespace_id": 5,
    "name": "Block settings changes on critical findings",
    "description": null,
    "version": 1,
    "trigger_type": "project.before_settings_update",
    "rules": [{ "type": "custom", "value": "package governance" }],
    "policy_rego": "package governance\n",
    "actions": [{ "type": "block" }],
    "policy_scope": null,
    "scope_dimensions": [],
    "violation_details": [],
    "scope_rego": "package gitlab.scope\n\napplicable := [result.policy | some result in results; result.applies]\n...",
    "mode": "enforce",
    "lifecycle_state": "active",
    "created_at": "2026-08-07T13:56:32.985Z",
    "updated_at": "2026-08-07T13:56:32.985Z"
  }
]
```

### Retrieve a group policy

Retrieves a single policy from a group.

```plaintext
GET /groups/:id/security/policy_store/:policy_id
```

Supported attributes:

| Attribute   | Type              | Required | Description |
| ----------- | ----------------- | -------- | ----------- |
| `id`        | integer or string | Yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `policy_id` | string            | Yes      | ID of the policy. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the
[policy attributes](#response-attributes).

Example request:

```shell
curl --request GET --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/groups/5/security/policy_store/1"
```

Example response:

```json
{
  "id": 1,
  "organization_id": 1,
  "namespace_id": 5,
  "name": "Block settings changes on critical findings",
  "description": null,
  "version": 1,
  "trigger_type": "project.before_settings_update",
  "rules": [{ "type": "custom", "value": "package governance" }],
  "policy_rego": "package governance\n",
  "actions": [{ "type": "block" }],
  "policy_scope": null,
  "scope_dimensions": [],
  "violation_details": [],
  "scope_rego": "package gitlab.scope\n\napplicable := [result.policy | some result in results; result.applies]\n...",
  "mode": "enforce",
  "lifecycle_state": "active",
  "created_at": "2026-08-07T13:56:32.985Z",
  "updated_at": "2026-08-07T13:56:32.985Z"
}
```

### Create a group policy

Creates a policy in a group.

```plaintext
POST /groups/:id/security/policy_store
```

Supported attributes:

| Attribute         | Type              | Required | Description |
| ----------------- | ----------------- | -------- | ----------- |
| `id`              | integer or string | Yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `name`            | string            | Yes      | Name of the policy. Maximum 255 characters. Must be unique in the organization. |
| `rules`           | array             | Yes      | Rules of the policy. For the entry attributes, see [Rule and action attributes](#rule-and-action-attributes). At least one entry is required, up to 5. Each entry must serialize to at most 4096 bytes. Rejected when the entries compile to a Rego module larger than 65536 bytes. That module is returned as `policy_rego`. |
| `trigger_type`    | string            | Yes      | Trigger the policy responds to. One of the IDs returned by [List all triggers](#list-all-triggers). Must be `project.before_settings_update`, `project.after_create`, `project.after_transfer`, or `ai_agent.before_tool_call`, because only these triggers carry the group hierarchy. |
| `actions`         | array             | No       | Actions the policy takes. For the entry attributes, see [Rule and action attributes](#rule-and-action-attributes). Up to 5 entries. Each entry must serialize to at most 4096 bytes. |
| `description`     | string            | No       | Description of the policy. Maximum 4096 characters. |
| `lifecycle_state` | string            | No       | Either `active` or `disabled`. Defaults to `active`. |
| `mode`            | string            | No       | One of `audit`, `warn`, or `enforce`. Defaults to `warn`. Must be `enforce` for the `ai_agent.before_tool_call` trigger. |
| `policy_scope`    | object            | No       | Structured scope of the policy, which GitLab compiles into `scope_rego`. For its attributes, see [Policy scope attributes](#policy-scope-attributes). Cannot be combined with a non-empty `scope_rego`. Rejected when it compiles to more than 4096 characters of Rego. |
| `scope_rego`      | string            | No       | Scope of the policy, written directly as a Rego program. GitLab stores it as you wrote it. Maximum 4096 characters. A non-empty value cannot be combined with `policy_scope`. An empty value has the same effect as omitting it. A value that does not parse as Rego returns `400 Bad Request`. |

If successful, returns [`201 Created`](rest/troubleshooting.md#status-codes) and the
[policy attributes](#response-attributes).
The following conditions return `400 Bad Request`:

- An attribute is invalid.
- Both scope forms are supplied.
- The name is already taken in the organization.
- A compiled `scope_rego` exceeds 4096 characters.
- The `rules` compile to more than 65536 bytes of Rego.
- `rules` or `actions` carries more than 5 entries.
- An entry in `rules` or `actions` serializes to more than 4096 bytes.
- A rule constrains a path or value the context of `trigger_type` does not allow.
- `trigger_type` is `ai_agent.before_tool_call` and the `ai_agent_tool_call_policies` feature flag
  is not enabled.
  For details, see [rule and action attributes](#rule-and-action-attributes).
- The `trigger_type` is not one a group policy can use.
- The policy is active, and 100 active policies for `trigger_type` already belong to the group,
  its ancestors, its subgroups, and the organization.

Example request:

```shell
curl --request POST --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{
    "name": "Block settings changes on critical findings",
    "trigger_type": "project.before_settings_update",
    "rules": [{ "type": "custom", "value": "package governance" }],
    "actions": [{ "type": "block" }],
    "policy_scope": { "compliance_frameworks": [{ "id": 5 }] }
  }' \
  --url "https://gitlab.example.com/api/v4/groups/5/security/policy_store"
```

Example response:

```json
{
  "id": 1,
  "organization_id": 1,
  "namespace_id": 5,
  "name": "Block settings changes on critical findings",
  "description": null,
  "version": 1,
  "trigger_type": "project.before_settings_update",
  "rules": [{ "type": "custom", "value": "package governance" }],
  "policy_rego": "package governance\n",
  "actions": [{ "type": "block" }],
  "policy_scope": { "compliance_frameworks": [{ "id": 5 }] },
  "scope_dimensions": ["compliance_frameworks"],
  "violation_details": [],
  "scope_rego": "package gitlab.scope\n\napplicable := [result.policy | some result in results; result.applies]\n...",
  "mode": "warn",
  "lifecycle_state": "active",
  "created_at": "2026-08-07T13:56:32.985Z",
  "updated_at": "2026-08-07T13:56:32.985Z"
}
```

### Update a group policy

Updates a policy in a group.
Every attribute other than the path parameters is optional, but a request must name at least one.
Attributes that are not sent are left as they are, and an update that changes at least one
value raises `version` by one.
A request that restates the stored values changes nothing, and leaves `version` as it is.

```plaintext
PATCH /groups/:id/security/policy_store/:policy_id
```

Supported attributes:

| Attribute         | Type              | Required | Description |
| ----------------- | ----------------- | -------- | ----------- |
| `id`              | integer or string | Yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `policy_id`       | string            | Yes      | ID of the policy. |
| `actions`         | array             | No       | Actions the policy takes. For the entry attributes, see [Rule and action attributes](#rule-and-action-attributes). Replaces the stored actions, up to 5 entries. Each entry must serialize to at most 4096 bytes. |
| `description`     | string            | No       | Description of the policy. Maximum 4096 characters. |
| `lifecycle_state` | string            | No       | Either `active` or `disabled`. |
| `mode`            | string            | No       | One of `audit`, `warn`, or `enforce`. |
| `name`            | string            | No       | Name of the policy. Maximum 255 characters. Must be unique in the organization. |
| `policy_scope`    | object            | No       | Structured scope of the policy, which GitLab compiles into `scope_rego`. For its attributes, see [Policy scope attributes](#policy-scope-attributes). Cannot be combined with a non-empty `scope_rego`. Rejected when it compiles to more than 4096 characters of Rego. |
| `rules`           | array             | No       | Rules of the policy. For the entry attributes, see [Rule and action attributes](#rule-and-action-attributes). Replaces the stored rules, with at least one entry and up to 5. Each entry must serialize to at most 4096 bytes. Rejected when the entries compile to a Rego module larger than 65536 bytes. That module is returned as `policy_rego`. |
| `scope_rego`      | string            | No       | Scope of the policy, written directly as a Rego program. GitLab stores it as you wrote it. Maximum 4096 characters. Send an empty value to retire an authored program and recompile from `policy_scope`. A value that does not parse as Rego returns `400 Bad Request`. |
| `trigger_type`    | string            | No       | Trigger the policy responds to. One of the IDs returned by [List all triggers](#list-all-triggers). Must be `project.before_settings_update`, `project.after_create`, `project.after_transfer`, or `ai_agent.before_tool_call`, because only these triggers carry the group hierarchy. |

When you rename a policy, GitLab must recompile a generated `scope_rego`, because the policy
name appears in the generated program.
A `scope_rego` that was authored directly is left as it is.

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the
[policy attributes](#response-attributes).
The following conditions return `400 Bad Request`:

- No attribute to change is supplied.
- An attribute is invalid.
- Both scope forms are supplied.
- The new name is already taken in the organization.
- A recompiled `scope_rego` exceeds 4096 characters.
- The replacement `rules` compile to more than 65536 bytes of Rego.
- The replacement `rules` or `actions` carries more than 5 entries.
- An entry in the replacement `rules` or `actions` serializes to more than 4096 bytes.
- The replacement `rules`, or the stored rules under a new `trigger_type`, constrain a path or
  value the trigger's context does not allow.
- The new or stored `trigger_type` is `ai_agent.before_tool_call` and the
  `ai_agent_tool_call_policies` feature flag is not enabled.
  For details, see [rule and action attributes](#rule-and-action-attributes).
- The new `trigger_type` is not one a group policy can use.
- The change activates the policy, or moves an active policy to a new `trigger_type`, while 100
  active policies for that trigger already belong to the group, its ancestors, its subgroups, and
  the organization.

Example request:

```shell
curl --request PATCH --header "PRIVATE-TOKEN: <your_access_token>" \
  --data-urlencode "name=Renamed policy" \
  --url "https://gitlab.example.com/api/v4/groups/5/security/policy_store/1"
```

Example response:

```json
{
  "id": 1,
  "organization_id": 1,
  "namespace_id": 5,
  "name": "Renamed policy",
  "description": null,
  "version": 2,
  "trigger_type": "project.before_settings_update",
  "rules": [{ "type": "custom", "value": "package governance" }],
  "policy_rego": "package governance\n",
  "actions": [{ "type": "block" }],
  "policy_scope": null,
  "scope_dimensions": [],
  "violation_details": [],
  "scope_rego": "package gitlab.scope\n\napplicable := [result.policy | some result in results; result.applies]\n...",
  "mode": "enforce",
  "lifecycle_state": "active",
  "created_at": "2026-08-07T13:56:32.985Z",
  "updated_at": "2026-08-07T14:02:47.198Z"
}
```

### Delete a group policy

Deletes a policy from a group.

```plaintext
DELETE /groups/:id/security/policy_store/:policy_id
```

Supported attributes:

| Attribute   | Type              | Required | Description |
| ----------- | ----------------- | -------- | ----------- |
| `id`        | integer or string | Yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the group. |
| `policy_id` | string            | Yes      | ID of the policy. |

If successful, returns [`204 No Content`](rest/troubleshooting.md#status-codes).

Example request:

```shell
curl --request DELETE --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/groups/5/security/policy_store/1"
```

## Project AI tool call policy snapshot

Use the project endpoint to retrieve the AI tool call policies that apply to a project,
compiled into patterns that a coding agent harness, such as the GitLab CLI, can match
against tool calls without a policy engine.
In this endpoint, `id` is the ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the project.

Prerequisites:

- The `ai_tool_call_policy_snapshot` feature flag must be enabled for the project.
- The project's top-level group must have opted in to the policy store experiment.
- You must have at least the Developer role for the project.

The endpoint returns `404 Not Found` when the feature flag is not enabled for the project,
or when you cannot access a private project.
It returns `403 Forbidden` when you do not have permission to read the project's policies,
or when the project's top-level group has not opted in.

### Retrieve the AI tool call policy snapshot of a project

Retrieves the `ai_agent.before_tool_call` policies that GitLab enforces on a project.
The snapshot includes the active policies of the project's organization and of the
project's ancestor groups, and leaves out a policy whose structured scope excludes the project.
On GitLab.com, for a project in the default organization, the snapshot does not include
organization-wide policies.
GitLab still enforces them.
A policy whose scope is written directly as Rego, or cannot be evaluated, is included.
The snapshot holds only policies in `enforce` mode with a `block` or `ask_user` action.

```plaintext
GET /projects/:id/security/policy_store/ai_tool_call_snapshot
```

Supported attributes:

| Attribute | Type              | Required | Description |
| --------- | ----------------- | -------- | ----------- |
| `id`      | integer or string | Yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of the project. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following
response attributes:

| Attribute                             | Type    | Description |
| ------------------------------------- | ------- | ----------- |
| `generated_at`                        | string  | When the snapshot was compiled, in ISO 8601 format. |
| `policies`                            | array   | Policies that apply to the project and have at least one rule a harness can match. |
| `policies[].action`                   | string  | Action that decides a matching tool call: `block` or `ask_user`. When a policy has both, `block`. |
| `policies[].id`                       | integer | ID of the policy. |
| `policies[].message`                  | string  | Message to show when the policy matches. The message of the deciding action, or a default message. |
| `policies[].mode`                     | string  | Enforcement mode of the policy. Always `enforce`. |
| `policies[].name`                     | string  | Name of the policy. |
| `policies[].rules`                    | array   | The `ai_tool_call_control` rules of the policy. |
| `policies[].rules[].blocked_patterns` | array   | For a `command` rule, the regular expressions matched against the command line. |
| `policies[].rules[].input_patterns`   | array   | For an `mcp` rule, the regular expressions matched against the MCP tool input. Omitted when empty. |
| `policies[].rules[].operations`       | array   | For a `file` rule, the file operations the rule applies to: `read`, `write`, `edit`, `delete`, or `any` for every operation. |
| `policies[].rules[].path_patterns`    | array   | For a `file` rule, the regular expressions matched against the file path. |
| `policies[].rules[].rule_index`       | integer | Position of the rule in the policy's `rules`. |
| `policies[].rules[].server_patterns`  | array   | For an `mcp` rule, the regular expressions matched against the MCP server name. Omitted when empty. |
| `policies[].rules[].target`           | string  | What the rule matches: `command`, `file`, or `mcp`. |
| `policies[].rules[].tool_patterns`    | array   | For an `mcp` rule, the regular expressions matched against the MCP tool name. Omitted when empty. |
| `policies[].version`                  | integer | Version of the policy. |
| `project`                             | object  | The project the snapshot is for. |
| `project.full_path`                   | string  | Full path of the project. |
| `project.id`                          | integer | ID of the project. |
| `schema_version`                      | integer | Version of the snapshot format: `2`. |
| `skipped_rules`                       | array   | Rules a harness cannot match, such as `custom` rules, so they are enforced only by GitLab. |
| `skipped_rules[].policy_id`           | integer | ID of the policy the rule belongs to. |
| `skipped_rules[].rule_index`          | integer | Position of the rule in the policy's `rules`. |
| `skipped_rules[].type`                | string  | Type of the rule, for example `custom`. |

The pattern lists are cleaned as GitLab reads them: blank and non-string entries are removed,
and the remaining entries are deduplicated and sorted.
GitLab cleans a file path before matching it, for example `a/../b/.env` becomes `b/.env`,
so a harness must clean the path the same way.

When no policy applies to the project, the endpoint still returns `200 OK`, with empty
`policies` and `skipped_rules` arrays.
It does the same while the `ai_agent_tool_call_policies` feature flag is disabled for the
project's top-level group, because GitLab then enforces no tool call policies.

If more policies apply than the endpoint can compile, returns `422 Unprocessable Entity`.

Example request:

```shell
curl --request GET --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/projects/7/security/policy_store/ai_tool_call_snapshot"
```

Example response:

```json
{
  "schema_version": 2,
  "generated_at": "2026-12-07T10:15:00Z",
  "project": { "id": 7, "full_path": "my-group/my-project" },
  "policies": [
    {
      "id": 12,
      "version": 1,
      "name": "Keep pipelines",
      "mode": "enforce",
      "action": "block",
      "message": "Pipelines are kept for audit.",
      "rules": [
        { "rule_index": 0, "target": "command", "blocked_patterns": ["(^|[;&|]\\s*)glab\\s+ci\\s+delete(\\s|$)"] }
      ]
    }
  ],
  "skipped_rules": [
    { "policy_id": 12, "rule_index": 1, "type": "custom" }
  ]
}
```
