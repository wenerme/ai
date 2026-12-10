# GitLab MCP server code security tools

Reference for the GitLab MCP server code security tools.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

> [!warning]
> To provide feedback on this feature, leave a comment on [issue 630189](https://gitlab.com/gitlab-org/gitlab/-/issues/630189).

These tools are part of the `code_security` [toolset](mcp_server.md#select-tool-groups-toolsets).
Use them to list, read, and update vulnerabilities, and attach security scan profiles to projects and groups.

For a list of all tools, see [GitLab MCP server tools](mcp_server_tools.md).

## `list_vulnerabilities`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/251243) in GitLab 19.4.

Lists security vulnerabilities in a GitLab project, with optional filters and cursor pagination.
Returns paginated vulnerability metadata. To get full details for a single vulnerability,
use [`get_vulnerability`](#get_vulnerability).

Requires the security dashboard feature to be enabled.

This tool is listed only when the licensed feature is available for you.
For more information, see [select tool groups](mcp_server.md#select-tool-groups-toolsets).

| Parameter            | Type             | Required | Description |
|----------------------|------------------|----------|-------------|
| `project_full_path`  | string           | Yes      | Full path of the project (for example, `namespace/project` or `group/subgroup/project`). |
| `severity`           | array of strings | No       | Filter by severity level. Omit to include vulnerabilities of any severity. One or more of `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, `INFO`, or `UNKNOWN`. |
| `report_type`        | array of strings | No       | Filter by security report type. Omit to include all report types. For example, `SAST`, `DAST`, or `DEPENDENCY_SCANNING`. |
| `state`              | array of strings | No       | Filter by vulnerability state. Omit to include vulnerabilities in any state. One or more of `CONFIRMED`, `DETECTED`, `DISMISSED`, or `RESOLVED`. |
| `first`              | integer          | No       | Number of vulnerabilities to return for forward pagination. Default is `20`, maximum is `100`. |
| `after`              | string           | No       | Cursor for forward pagination. Use `pageInfo.endCursor` from a previous response. |

Example:

> List critical and high severity vulnerabilities in project `gitlab-org/gitlab`

## `get_vulnerability`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/251243) in GitLab 19.4.
- Output fields `dismissalReason`, `stateComment`, `confirmedBy`, and `dismissedBy` [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/640194) in GitLab 19.7.
- `url` parameter and integer `vulnerability_id` values [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/633052) in GitLab 19.7.

Returns comprehensive details for a single vulnerability, including title, state, description,
severity, identifiers, and the context behind its state (dismissal reason, state comment,
and the users who confirmed or dismissed it).

This tool is listed only when the licensed feature is available for you.
For more information, see [select tool groups](mcp_server.md#select-tool-groups-toolsets).

With a [fine-grained personal access token](../../auth/tokens/fine_grained_access_tokens.md),
these nested objects need their own permission:

- `project`: the [Project resource and the Read permission](../../auth/tokens/fine_grained_access_tokens_rest.md#project).
- `confirmedBy` and `dismissedBy`: the [User resource and the Read permission](../../auth/tokens/fine_grained_access_tokens_rest.md#user).

Without these permissions, the tool still succeeds but returns `null` for those fields.

Provide `url` or `vulnerability_id`.

| Parameter          | Type              | Required | Description |
|--------------------|-------------------|----------|-------------|
| `vulnerability_id` | integer or string | No       | Numeric ID of the vulnerability (for example, `567`). |
| `url`              | string            | No       | URL of the vulnerability (for example, `https://gitlab.example.com/namespace/project/-/security/vulnerabilities/567`). |

Example:

> Get full details for vulnerability 567

## `save_vulnerability`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/613026) in GitLab 19.4.
- `url` parameter and integer `vulnerability_id` values [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/633052) in GitLab 19.7.

Performs write operations on a vulnerability in a GitLab project.

This tool is listed only when the licensed feature is available for you.
For more information, see [select tool groups](mcp_server.md#select-tool-groups-toolsets).

Provide `url` or `vulnerability_id`.

| Parameter            | Type              | Required | Description |
|----------------------|-------------------|----------|-------------|
| `action`             | string            | Yes      | Operation to perform. One of `dismiss`, `confirm`, `revert_to_detected`, `update_severity`, or `create_issue`. |
| `vulnerability_id`   | integer or string | No       | Numeric ID of the vulnerability (for example, `567`). |
| `url`                | string            | No       | URL of the vulnerability (for example, `https://gitlab.example.com/namespace/project/-/security/vulnerabilities/567`). |
| `comment`            | string            | No       | Explanation for the action. Required when `action` is `update_severity`. |
| `dismissal_reason`   | string            | No       | Reason for dismissal. One of `ACCEPTABLE_RISK`, `FALSE_POSITIVE`, `MITIGATING_CONTROL`, `USED_IN_TESTS`, or `NOT_APPLICABLE`. Use only when `action` is `dismiss`. |
| `severity`           | string            | No       | New severity level. One of `INFO`, `UNKNOWN`, `LOW`, `MEDIUM`, `HIGH`, or `CRITICAL`. Required when `action` is `update_severity`. |
| `project_full_path`  | string            | No       | Full path of the project (for example, `namespace/project`). Required when `action` is `create_issue`. |

Examples:

- Dismiss a vulnerability:

  > Dismiss vulnerability 123 with reason `FALSE_POSITIVE`

- Confirm a vulnerability:

  > Mark vulnerability 456 as confirmed

- Revert to detected:

  > Revert vulnerability 789 back to detected state

- Update severity:

  > Change severity of vulnerability 321 to `CRITICAL` with comment "Reassessed based on new intel"

- Create an issue:

  > Create an issue for vulnerability 654 in project `gitlab-org/gitlab`

## `attach_scan_profile`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/240685) in GitLab 19.2.
- `attach_security_scan_profile` [is also accepted as an alias](https://gitlab.com/gitlab-org/gitlab/-/work_items/644746) in GitLab 19.7.

Attaches the given security scan profile to the specified projects, or to all projects under the specified groups.

This tool is listed only when the licensed feature is available for you.
For more information, see [select tool groups](mcp_server.md#select-tool-groups-toolsets).

| Parameter                  | Type             | Required | Description |
|----------------------------|------------------|----------|-------------|
| `security_scan_profile_id` | string           | Yes      | Global ID of the security scan profile (for example, `gid://gitlab/Security::ScanProfile/1`). |
| `project_ids`              | array of strings | No       | Array of global IDs of projects (for example, `[gid://gitlab/Project/1]`). This is required unless `group_ids` is provided. |
| `group_ids`                | array of strings | No       | Array of global IDs of groups (for example, `[gid://gitlab/Group/1]`). This is required unless `project_ids` is provided. |

Example:

> Attach `gid://gitlab/Security::ScanProfile/1` to all projects under `gid://gitlab/Group/1`.
