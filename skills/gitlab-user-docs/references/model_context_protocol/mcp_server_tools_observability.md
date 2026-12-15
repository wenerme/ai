# GitLab MCP server Observability tools

Reference for the GitLab MCP server Observability tools.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed
- Status: Beta

These tools are part of the `observability` [toolset](mcp_server.md#select-tool-groups-toolsets).
Use them to list the fields and values in [Observability](../../operations/observability/observability.md) logs, traces, and metrics.

GitLab Observability also has its own [Observability MCP server](../../operations/observability/mcp_server.md),
which uses an Observability API key and has more tools.
The `observability` toolset uses your existing GitLab MCP server connection instead.

For a list of all tools, see [GitLab MCP server tools](mcp_server_tools.md).

> [!note]
> To provide feedback on this feature, leave a comment on [issue 630189](https://gitlab.com/gitlab-org/gitlab/-/issues/630189).

## `list_observability_fields`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/640996) as a [beta](../../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `mcp_observability_tools`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

Lists the field names that Observability logs, traces, or metrics can be filtered or grouped by.
Set `field_key` to list the values recorded for one field instead.
To list metric names, set `signal` to `metrics` and `field_key` to `metric_name`.

The tool reads from the Observability instance of the first group that has Observability set up,
starting from the group you specify, or the project's group, and moving up through its parent groups.
Results cover that whole group, even when you specify a project.
The `metadata.group` field of the response contains the full path of that group.
You must have at least the Developer role for that group.
The tool is read-only, whatever your role.
[Tool rules](mcp_server.md#apply-tool-rules-from-a-group-or-project) for that group and every project in it apply,
so a rule that denies the tool for any project in the group also denies it for the rest of the group.

| Parameter     | Type    | Required | Description |
|---------------|---------|----------|-------------|
| `url`         | string  | No       | GitLab URL of the project or group (for example, `https://gitlab.com/gitlab-org/gitlab`). |
| `project_id`  | string  | No       | Full path or numeric ID of the project (for example, `gitlab-org/gitlab` or `278964`). |
| `group_id`    | string  | No       | Full path or numeric ID of the group (for example, `gitlab-org` or `9970`). |
| `signal`      | string  | Yes      | Telemetry signal whose fields to list. One of `logs`, `traces`, or `metrics`. |
| `field_key`   | string  | No       | Field name, for example `service.name`. When set, lists the values recorded for this field instead of field names. |
| `search`      | string  | No       | Only return field names, or values when `field_key` is set, that contain this text. |
| `metric_name` | string  | No       | Only applies when `signal` is `metrics`. Limits results to the fields or values of this one metric. To list metric names, set `field_key` to `metric_name` instead. |
| `limit`       | integer | No       | Maximum number of field names or values to return. Maximum is `200`. Returns up to `50` when omitted. |

Provide exactly one of `url`, `project_id`, or `group_id`.

When the response has `complete` set to `false`, more matches exist than were returned.
Use `search` to narrow the results.

Calls to the Observability tools are limited to 60 each minute for each user, across all projects and groups.
For more information, see [non-configurable rate limits](../../rate_limits/non_configurable.md).

Example:

> Which services send logs to Observability for `gitlab-org/gitlab`?
