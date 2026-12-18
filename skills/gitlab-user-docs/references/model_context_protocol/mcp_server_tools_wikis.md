# GitLab MCP server wiki tools

Reference for the GitLab MCP server wiki tools.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

> [!warning]
> To provide feedback on this feature, leave a comment on [issue 630189](https://gitlab.com/gitlab-org/gitlab/-/issues/630189).

These tools are part of the `wikis` [toolset](mcp_server.md#select-tool-groups-toolsets).
Use them to list and read wiki pages.

For a list of all tools, see [GitLab MCP server tools](mcp_server_tools.md).

## `list_wiki_pages`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/240973) in GitLab 19.3.

Lists the wiki pages in a GitLab project or group.

| Parameter    | Type    | Required | Description |
|--------------|---------|----------|-------------|
| `project_id` | string  | No       | Full path or numeric ID of the project (for example, `gitlab-org/gitlab` or `278964`). |
| `group_id`   | string  | No       | Full path or numeric ID of the group (for example, `gitlab-org` or `9970`). |
| `first`      | integer | No       | Number of wiki pages to return for forward pagination (maximum 100). |
| `after`      | string  | No       | Cursor for forward pagination. |

Provide only one `project_id` or `group_id`.
Each call returns a single page of results.
If more pages exist, the response includes an `end_cursor` you can pass as `after` to fetch the next page.

Example:

> List the wiki pages in `gitlab-org/gitlab`

## `get_wiki_page`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/586956) in GitLab 19.7.

Gets a wiki page, including its content, from a GitLab project or group.

| Parameter          | Type    | Required | Description |
|--------------------|---------|----------|-------------|
| `slug`             | string  | Yes      | URL slug of the wiki page. |
| `project_id`       | string  | No       | Full path or numeric ID of the project (for example, `gitlab-org/gitlab` or `278964`). |
| `group_id`         | string  | No       | Full path or numeric ID of the group (for example, `gitlab-org` or `9970`). |
| `offset`           | integer | No       | Zero-indexed line to start reading from. Default is `0`. |
| `limit`            | integer | No       | Maximum number of lines to return. Default is `500`. Maximum is `2000`. |
| `line_byte_offset` | integer | No       | Byte position in the line at `offset` where the response starts. Use the value from `system_instruction` after a long line is cut. |

Provide only one `project_id` or `group_id`.

The response contains a `metadata` object with `total_lines`, `returned_lines`, `truncated`, and `size_bytes`.
When the response covers only part of the page, `system_instruction` states the `offset` to use in the next call.

Each response returns at most 32 KiB of page content.
When a line is longer than 32 KiB, the response ends partway through the line,
and `system_instruction` states the `offset` and `line_byte_offset` to use for the rest of the line.

Example:

> Get the home wiki page in `gitlab-org/gitlab`

## `list_wiki_page_versions`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/646545) in GitLab 19.8.

Lists the revision history (most recent first) of a wiki page in a GitLab project or group.

| Parameter    | Type    | Required | Description |
|--------------|---------|----------|-------------|
| `slug`       | string  | Yes      | URL slug of the wiki page. |
| `project_id` | string  | No       | Full path or numeric ID of the project (for example, `gitlab-org/gitlab` or `278964`). |
| `group_id`   | string  | No       | Full path or numeric ID of the group (for example, `gitlab-org` or `9970`). |
| `first`      | integer | No       | Number of wiki page versions to return for forward pagination (maximum 100). |
| `after`      | string  | No       | Cursor for forward pagination from `metadata.end_cursor`. |

Provide only one `project_id` or `group_id`.
Each version includes `sha`, `authored_date`, `author_name`, `message`, and `author` (`username` when the commit email matches a GitLab user, or `null` otherwise).
If more versions exist, `metadata.end_cursor` contains a cursor you can pass as `after` to fetch the next page.

Example:

> List the revision history of the `home` wiki page in `gitlab-org/gitlab`
