# Orbit API

REST API to run queries, search entities, and retrieve context and skills for Orbit.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/groups/gitlab-org/-/epics/19744) as an [experiment](../policy/development_stages_support.md) in GitLab 18.10 [with a feature flag](../administration/feature_flags/_index.md) named `knowledge_graph`. Disabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/237959) from experiment to beta in GitLab 19.1.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/245620) in GitLab 19.3.
- GQL mode [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256465) in GitLab 19.5 [with a feature flag](../administration/feature_flags/_index.md) named `orbit_gql_queries`. Disabled by default.
- Feature flag `knowledge_graph` [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259054) in GitLab 19.5.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259054) in GitLab 19.5.
- GQL mode [enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/265010) in GitLab 19.6.
- Feature flag `orbit_gql_queries` [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261947) in GitLab 19.6. GQL is the only query language.
- `get_orbit_context` tool on `POST /orbit/mcp` [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280436) in GitLab 19.8 [with a feature flag](../administration/feature_flags/_index.md) named `orbit_mcp_direct_tools`. Disabled by default.

Use this API to run queries and named queries, search for entities, and retrieve
entity context and skills for [Orbit](https://docs.gitlab.com/orbit/).

## Endpoint reference

For the paths, parameters, and responses of Orbit endpoints, see the
[interactive API reference](https://api.gitlab.com/rest/#tag/orbit).
The interactive reference does not include `GET /orbit/grep`.

## Rate limits

The Orbit query rate limit allows 60 requests per minute for each user by default.
Administrators can [change the limit and exclude users](../integration/orbit.md#configure-orbit-rate-limits).

These requests count toward the limit:

- `GET /orbit/grep`
- `POST /orbit/context`
- `POST /orbit/query`
- `POST /orbit/query/:name`
- `GET /orbit/skills`, `GET /orbit/skills/:name`, and `GET /orbit/skills/:name/*path`, including `HEAD` requests
- The `query_graph` and `get_orbit_context` tools on the MCP endpoint `POST /orbit/mcp`

When you exceed the limit, REST endpoints and `query_graph` on `POST /orbit/mcp` return `429 Too Many Requests` with a `Retry-After` header.
`get_orbit_context` on `POST /orbit/mcp` returns an MCP tool error with `rate_limited` and `retry_after_seconds`.

## Endpoint status

Each endpoint has its own status. [Experiment](../policy/development_stages_support.md#experiment)
endpoints can change or be removed without notice.

| Endpoint | Status |
|----------|--------|
| `POST /orbit/query` | Generally available |
| `POST /orbit/query/:name` | Generally available |
| `GET /orbit/skills` | Generally available |
| `GET /orbit/skills/:name` | Generally available |
| `GET /orbit/skills/:name/*path` | Generally available |
| `GET /orbit/grep` | Experiment |
| `POST /orbit/context` | Experiment |

## List all graph entities that match a search

- Status: Experiment

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256404) as an [experiment](../policy/development_stages_support.md) in GitLab 19.6.

Lists all graph entities that match a search.
The endpoint searches for readable entities in a project or group and returns Orbit entity tokens.
Results use GitLab search, and might be available before the graph indexes the entities.
The endpoint selects Zoekt, Advanced Search, or Basic search independently for each scope.
Every selected scope appears in `scopes` with a `status`, so you can tell an empty scope from one that was skipped, unavailable, or failed.

You need at least the Reporter role in a group under the target's top-level group, and Orbit must be turned on for that top-level group.
Without a Reporter membership in any Orbit-enabled top-level group, such as a project-only member, the endpoint returns `403 Forbidden`.
Otherwise, a target outside your Orbit-enabled top-level groups returns `404 Not Found`.
Where the instance license covers Orbit, administrators in Admin Mode and auditors only need Orbit turned on for the target's top-level group.
On GitLab.com, they still need the usual Orbit entitlement, like the other Orbit endpoints: a Reporter membership in an entitled top-level group.
With a [fine-grained personal access token](../auth/tokens/fine_grained_access_tokens_rest.md), the token needs the
`read_orbit` and `use_global_search` permissions.
The endpoint returns `400 Bad Request` when:

- GitLab search treats the search as abusive, for example a stop word or a term that is too short or too long.
- `per_scope` is greater than `limit`.
- `scopes` is empty or contains an unknown scope.

The endpoint counts toward the [Orbit query rate limit](#rate-limits).
It also counts toward the [search rate limit](../administration/instance_limits.md#search-rate-limit) at 1 unit per 3 requested scopes (rounded up, from 1 unit for up to 3 scopes to 3 units for 7 or more scopes).
Requests that search only `blobs` use the `blobs` search rate-limit bucket, which is shared with web code search and separate from other `/orbit/grep` and API searches.
If you exceed either rate limit, the endpoint returns `429 Too Many Requests`.

```plaintext
GET /orbit/grep
```

Supported attributes:

| Attribute | Type | Required | Description |
|-----------|------|----------|-------------|
| `search` | string | Yes | Search terms. Must contain between 2 and 256 bytes after leading and trailing whitespace is removed. |
| `full_path` | string | Conditional | Full path of a project or group. Maximum 255 characters. Required if `namespace_id` and `project_id` are omitted. |
| `limit` | integer | No | Maximum total results. From 1 to 50. Default is 20. |
| `namespace_id` | integer | Conditional | ID of a group. Required if `full_path` and `project_id` are omitted. |
| `per_scope` | integer | No | Maximum results per scope. From 1 to 10 and no greater than `limit`. Default is 5. |
| `project_id` | integer | Conditional | ID of a project. Required if `full_path` and `namespace_id` are omitted. |
| `response_format` | string | No | Response format. One of `raw` or `llm`. Default is `raw`. |
| `scopes` | string array | No | Scopes to search, as a comma-separated list or repeated `scopes[]` parameters. Valid values: `work_items`, `merge_requests`, `blobs`, `commits`, `notes`, `milestones`, `users`, `projects`, `groups`, and `branches`, or a node type, singular, or alias such as `MergeRequest`, `mr`, `issue`, or `comment`. Defaults to all scopes except `branches`. |

Provide exactly one of `full_path`, `namespace_id`, or `project_id`.
Scopes are searched in a fixed order: work items, merge requests, blobs, commits, notes,
milestones, users, projects, groups, and branches. The total `limit` applies only to the selected scopes.
`branches` matches branch names in a project. It needs permission to read the code, and `read_branch` for a fine-grained
token. Otherwise, it returns `not_available_for_target`.

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following
response attributes for `response_format=raw`:

| Attribute | Type | Description |
|-----------|------|-------------|
| `request` | object | Effective request values: `search`, `limit`, and `per_scope`. |
| `result_count` | integer | Number of returned results. |
| `results` | object array | Results from all scopes, in scope order. |
| `results[].id` | integer or string | Entity ID. The commit SHA for commits, and `null` for files and branches. |
| `results[].matches` | object array | Matched lines for a file, when the search type returns them. Each entry has `start_line`, `end_line`, and `text`. Basic search keeps the first match for each file. |
| `results[].reference` | object | Structured entity reference. |
| `results[].scope` | string | Scope that returned the result. |
| `results[].state` | string | State of a work item (`opened` or `closed`), merge request (`opened`, `closed`, `locked`, or `merged`), or milestone (`active` or `closed`). |
| `results[].text` | string | One-line result text, truncated to 200 characters. |
| `results[].token` | string | Entity token in the form `Type[id]`, or `path@ref` for commits and branches. `null` for files. |
| `results[].type` | string | Orbit entity type. |
| `scopes` | object array | One entry for every selected scope. |
| `scopes[].backend` | string | Search type used for the scope: `basic`, `advanced`, or `zoekt`. Present when `status` is `ok`. |
| `scopes[].name` | string | Search scope name. |
| `scopes[].pagination` | object | Present when `status` is `ok`. `has_more` is `true` when the scope has more results than were returned. |
| `scopes[].reason` | object | Present when `status` is not `ok`. `code` is one of `not_available_for_search_type`, `not_available_for_target`, `search_type_error`, `invalid_search`, `search_failed`, `timeout`, or `limit_reached`. |
| `scopes[].result_count` | integer | Number of results from the scope. Present when `status` is `ok`. |
| `scopes[].status` | string | One of `ok`, `unavailable`, `skipped`, or `error`. `unavailable` means one of three things. The search type or target does not support the scope. The search backend rejected the request, for example a Zoekt project limit. You do not have access to the scope. `skipped` means the total `limit` was reached first. `error` means the search failed (`search_failed`), was not valid (`invalid_search`), or timed out (`timeout`). Other scopes keep their results. |
| `target` | object | Search target. |
| `target.full_path` | string | Full path of the target. |
| `target.id` | integer | Target ID. |
| `target.token` | string | Entity token of the target. |
| `target.type` | string | `Project` or `Group`. |
| `truncated` | boolean | Whether the total limit was reached before all scopes were exhausted, or a scope has more results than `per_scope`. |
| `version` | string | Grep response contract version. |

Files use a `reference` with `project_id`, `project_path`, `path`, `branch`, and `commit_sha`.
`branch` is the default branch for Advanced Search and Zoekt results.
`commit_sha` is the indexed commit for Advanced Search results, and `null` otherwise.
Commits use a `reference` with `project_id`, `project_path`, and `sha`.
Merge requests use a `reference` with the global database `id`, the `iid`, and `project_path`.
Work items use a `reference` with the global database `id`, the `iid`, and `project_path`.
Group-level work items have `namespace_path` instead of `project_path`.
Notes use a `reference` with the global database `id` and a `noteable_reference` to what they belong to,
for example `example-group/example-project!42` for a merge request, `example-group/example-project#7` for a work item,
or `example-group/example-project@e79b2dc8c2cca1ed93c8c760dfa89b8e47ed1720` for a commit.
Notes on merge requests and work items also have the `noteable` token, for example `MergeRequest[42]`.
Notes on other noteables, such as snippets and designs, have only the `id`.
Branches use a `reference` with `project_id`, `project_path`, and `name`.
Other entities use a reference with the global database `id`.

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/orbit/grep?search=search%20term&project_id=1&scopes=merge_requests,blobs,notes&limit=2&per_scope=2"
```

Example response:

```json
{
  "version": "1.2.0",
  "request": {"search": "search term", "limit": 2, "per_scope": 2},
  "target": {"type": "Project", "id": 1, "token": "Project[1]", "full_path": "example-group/example-project"},
  "scopes": [
    {"name": "merge_requests", "status": "ok", "backend": "advanced", "result_count": 1, "pagination": {"has_more": false}},
    {"name": "blobs", "status": "ok", "backend": "advanced", "result_count": 1, "pagination": {"has_more": true}},
    {"name": "notes", "status": "skipped", "reason": {"code": "limit_reached"}}
  ],
  "results": [
    {
      "scope": "merge_requests",
      "type": "MergeRequest",
      "id": 42,
      "token": "MergeRequest[42]",
      "reference": {"id": 42, "iid": 7, "project_path": "example-group/example-project"},
      "text": "Add scoped search",
      "state": "opened"
    },
    {
      "scope": "blobs",
      "type": "File",
      "id": null,
      "token": null,
      "reference": {"project_id": 1, "project_path": "example-group/example-project", "path": "README.md", "branch": "main", "commit_sha": "e79b2dc8c2cca1ed93c8c760dfa89b8e47ed1720"},
      "text": "README.md",
      "matches": [{"start_line": 3, "end_line": 5, "text": "A search term in context"}]
    }
  ],
  "result_count": 2,
  "truncated": true
}
```

For `response_format=llm`, the endpoint returns compact `text/plain` output:

```plaintext
orbit_grep version=1.2.0 target=Project[1] search="search term" scopes="merge_requests,blobs,notes" results=2 truncated=true
- MergeRequest[42] type=MergeRequest iid="7" project_path="example-group/example-project" state="opened" text="Add scoped search"
- File project_id="1" project_path="example-group/example-project" path="README.md" branch="main" commit_sha="e79b2dc8c2cca1ed93c8c760dfa89b8e47ed1720" type=File text="README.md"
! skipped scope=notes reason=limit_reached
```

## Retrieve entity context

- Status: Experiment

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262223) as an [experiment](../policy/development_stages_support.md) in GitLab 19.6.

> [!warning]
> This endpoint is an experiment. The request and response shape can change without notice.

Resolves one token to a summary of a merge request, work item, CI/CD job, CI/CD pipeline, branch, or commit.
Optionally, it attaches the graph neighborhood of the entity.

Every request that reaches token resolution counts once against the [`orbit_query` rate limit](#rate-limits).
This includes summary-only requests, `not_found` results, expansion errors, and `403` responses for users
without an Orbit-enabled group. Requests rejected with `400` do not count.

With a [fine-grained personal access token](../auth/tokens/fine_grained_access_tokens_rest.md), the
`read_orbit` permission is not enough. The token also needs these permissions:

- `read_merge_request` or `read_work_item` on the project or group of the entity.
- `read_job` on the project, for a job and for job logs.
- `read_pipeline` for pipelines.
- `read_pipeline_test_report` for failed tests.
- `read_pipeline_job` for pipeline jobs.
- `read_branch` or `read_commit` for a branch or commit.
- `read_commit_diff` and `read_commit_merge_request` for the changed files and merge requests of a commit.
- `download_code` for the changed files of a merge request.

Without them, the entity is returned as `not_found`. The pipeline status is `null`, and linked items you cannot read are left out of the summary.
Discussions need `read_merge_request_discussion` for a merge request, `read_epic_discussion` for an epic,
and `read_issue_discussion` for other work items. Without them, `discussions` is `null`.
The token's project scope applies to the entity summary only. The graph expansion is filtered by your own access, the same as for named queries.

```plaintext
POST /orbit/context
```

Supported attributes:

| Attribute         | Type         | Required | Description |
|-------------------|--------------|----------|-------------|
| `tokens`          | string array | Yes      | Exactly one token. See [token forms](#token-forms). |
| `expand`          | boolean      | No       | If `true`, attaches the graph neighborhood of the entity. Default is `false`. |
| `response_format` | string       | No       | One of `raw` or `llm`. Default is `raw`. |

A `tokens` array that does not hold exactly one string, or a value for `expand` that is not the JSON
boolean `true` or `false`, returns `400 Bad Request`.
The endpoint requires a JSON request body.

Other failures:

- `403 Forbidden`: Orbit is not available for you, or you have no Orbit-enabled group.
- `404 Not Found`: Orbit is not configured on the instance.
- `429 Too Many Requests`: You exceeded the `orbit_query` rate limit.

### Token forms

- `Type[id]`, for example `MergeRequest[123]`. `id` is the global database ID.
- `gid://gitlab/<Type>/<id>`.
- A merge request, issue, work item, job, pipeline, or commit URL on this instance, including group work item URLs under `/groups/`.
- `path!iid` for a merge request, for example `gitlab-org/gitlab!42`.
- `path#iid` for a work item, for example `gitlab-org/gitlab#7`. The path can also be a group.
- `Epic[id]`, `gid://gitlab/Epic/<id>`, an epic URL such as `/groups/gitlab-org/-/epics/5`,
  or `group&iid`, for example `gitlab-org&5`. `id` is the epic ID.
- `path@ref` for a branch of the project at `path`, or for a commit SHA when no branch has that name, for example
  `gitlab-org/gitlab@main`.

The supported types are `MergeRequest`, `WorkItem`, `Job`, `Pipeline`, `Branch`, and `Commit`. `Issue` is an alias for `WorkItem`,
and the response reports `WorkItem`. An epic resolves to its work item in the same way:
the response reports `WorkItem`, the ID of the work item, and `work_item_type` `epic`,
and the expansion runs for the work item. Other types return `unsupported_type`.

### Response

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following
response attributes for `response_format=raw`:

| Attribute                           | Type         | Description |
|-------------------------------------|--------------|-------------|
| `entities`                          | object array | One entry for the one token. |
| `entities[].error.code`             | string       | `invalid_token`, `unsupported_type`, or `not_found`. Present when `found` is `false`. |
| `entities[].expansion`              | object       | `null` when `expand` is `false` or the token was not found. Otherwise, `{"result": ...}` or `{"error": {"code": ...}}`, plus `query`. |
| `entities[].expansion.query`        | object       | The named query that ran or would have run: `name` and `parameters` (`node_ids` and `limit`). Absent for `expansion_unsupported_type`. |
| `entities[].found`                  | boolean      | Whether the entity exists and you can read it. |
| `entities[].id`                     | string       | Global database ID, in the same form as the node IDs in the graph result, or the branch name or commit SHA. For `iid` and `path@ref` forms, `null` when `found` is `false`. For `Type[id]` and GID tokens, the ID that was sent. |
| `entities[].resolved_token`         | string       | Token in `Type[id]` form, or `path@ref` for a branch or commit. Only present when `found` is `true`. |
| `entities[].summary`                | object       | Summary of a found entity. Contains `namespace_path` and `project_path`. `project_path` is `null` for group work items. Other fields can be added. |
| `entities[].token`                  | string       | Token as sent. |
| `entities[].type`                   | string       | `MergeRequest`, `WorkItem`, `Job`, `Pipeline`, `Branch`, or `Commit`. `null` when `found` is `false`. |
| `version`                           | string       | Response contract version, `1.4.0`. |

Summaries include these fields:

- For a merge request: title, state, author, branches, head pipeline status, merge commit, reviewers,
  linked issues, description, changed files with their diffs, failed jobs, and discussions.
- For a work item: title, state, labels, assignees, milestone, linked merge requests, description, and discussions.
- For a job: name, status, stage, failure reason, ref, commit, pipeline, merge request, failed tests, and log.
- For a pipeline: status, ref, commit, source, merge request, jobs, and failed jobs. Jobs come from the pipeline
  itself, not from its child pipelines.
- For a branch: head commit, its open or latest merge request, and its latest pipeline with failed jobs.
- For a commit: title, description, author, its latest pipeline, the merge requests that contain it, and changed files.

Failed tests come from the job's [unit test report](../ci/testing/unit_test_reports.md). A job's log is its job script
output, followed by its `after_script` output, with lines longer than 500 characters cut. The log has a size limit
of 40 KB for a requested job and 6 KB for each failed job of a merge request, pipeline, or branch, and
`after_script` output gets at most a quarter of it. When a part does not fit, runs of five or more lines that
differ only in numbers or hashes, such as progress output, are folded into their first and last line, and only the
end of that part that fits is kept. `...` marks where lines were left out, and for a requested job
`summary.truncated` then includes `log`.
Changed line ranges use new-file line numbers, so a deletion is reported at the line after it, which can be
one past the end of the file. A changed file has no `lines` when it was deleted or its diff could not be read,
and empty `lines` when its diff has no text lines, such as for a binary or very large file.
A changed file's `diff` has its first 40 diff lines, with 200 lines shared across the merge request in file
order. It is absent for deleted, generated, binary, and very large files, and for files after the budget ran out.
A cut diff ends with `... N more diff lines`, and `summary.truncated` then includes `diffs`.

Lists are limited and contain only records you can read. `summary.truncated` is an array with the names of
the lists that were cut, for example `["reviewers"]`. It is empty when no list was cut.
A failed job of a merge request whose failed tests were cut has `truncated: ["failed_tests"]`.
Entries in `linked_issues` and `linked_merge_requests` are ordered by ID and have `type`, `id`
(a string), `token`, `relation` (`CLOSES`), `iid`, `project_path`, and `title`.
Every failure after a lookup starts returns the same `not_found` error,
whether the record is missing or you cannot read it.

### Expansion

With `expand`, the request runs at most one graph query, using the `context_for_review`,
`context_for_issue`, or `context_for_job` named query. Other types return `expansion_unsupported_type`.
A request that runs one query is billed as one query.
A failure of the expansion never fails the summary.

`expansion.query` has the `name` and `parameters` of the query. It is present on a result and on every error
except `expansion_unsupported_type`, including when no query ran. After `outside_graph_scope`,
a rerun is billed and returns nothing.

`expansion.error.code` is one of:

- `expansion_unsupported_type`: The type has no expansion query.
- `outside_graph_scope`: The entity is outside the part of the graph you can query. This is a group where
  you are not at least a Reporter, or a group where Orbit is not turned on. No query runs and nothing is billed.
- `billing_namespace_required`: The error also has `message`, `deep_link` to your preferences,
  and `candidates`, the groups you can select. This matches the `422` response of `POST /api/v4/orbit/query/:name`.
- `quota_exhausted`, `timeout`, or `execution_error`.

If `pagination.truncated` in the graph result is `false`, a missing center node means the entity
has no readable neighbors. Otherwise, treat it as unknown.

Example request:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{"tokens": ["example-group/example-project#42"], "expand": true}' \
  --url "https://gitlab.example.com/api/v4/orbit/context"
```

Example response:

```json
{
  "version": "1.4.0",
  "entities": [
    {
      "token": "example-group/example-project#42",
      "resolved_token": "WorkItem[1042]",
      "type": "WorkItem",
      "id": "1042",
      "found": true,
      "summary": {
        "namespace_path": "example-group",
        "project_path": "example-group/example-project",
        "title": "Add search filters",
        "state": "opened",
        "iid": 42,
        "work_item_type": "issue",
        "web_url": "https://gitlab.example.com/example-group/example-project/-/work_items/42",
        "labels": ["backend"],
        "assignees": [{"id": 7, "username": "alex_smith", "name": "Alex Smith"}],
        "milestone": null,
        "linked_merge_requests": [
          {
            "type": "MergeRequest",
            "id": "2051",
            "token": "MergeRequest[2051]",
            "relation": "CLOSES",
            "iid": 17,
            "project_path": "example-group/example-project",
            "title": "Add filter options to search"
          }
        ],
        "description": "Add filters for labels and milestones to the search page.",
        "discussions": [],
        "truncated": []
      },
      "expansion": {
        "query": {
          "name": "context_for_issue",
          "parameters": {"node_ids": [1042], "limit": 100}
        },
        "result": {
          "format_version": "6.0.0",
          "query_type": "neighbors",
          "nodes": [
            {"type": "WorkItem", "id": "1042", "title": "Add search filters"},
            {"type": "MergeRequest", "id": "2051", "iid": 17}
          ],
          "edges": [
            {"from": "MergeRequest", "from_id": "2051", "to": "WorkItem", "to_id": "1042", "type": "CLOSES"}
          ],
          "pagination": {"has_more": false, "truncated": false}
        }
      }
    }
  ]
}
```

With `response_format=llm`, the response is `text/plain`. Each entity starts with its scalar fields,
then its graph in TOON format under an indented `graph:` label, before longer blocks such as the description.
A graph with no nodes is left out, and a failed expansion is a single `graph_error=<code>` line.
When a list in an entity is cut, the entity includes a `truncated=` line right after its scalar
fields that names the incomplete lists, for example `truncated=reviewers,changed_files`.
A failed job whose failed tests were cut has its own `truncated=failed_tests` line.

## Run a query

Runs a GQL query against Orbit.

```plaintext
POST /orbit/query
```

Supported attributes:

| Attribute         | Type   | Required | Description |
|-------------------|--------|----------|-------------|
| `query`           | string | Yes      | GQL query text. See the [Orbit query language](https://docs.gitlab.com/orbit/queries/query-language/). |
| `response_format` | string | No       | One of `raw`, `llm`, or `gql`. Default is `raw`. |
| `source_type`     | string | No       | Subtype of a request from the GitLab UI. Only `code_intelligence` has an effect. The API ignores the attribute for requests that do not come from a GitLab UI session. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes).
For `response_format=raw`, the response is a JSON object with `result`, `query_type`, and `row_count`.
It also has `raw_query_strings` when Orbit returns them.
For `llm` and `gql`, the response is `text/plain`.
For example queries, see [Orbit queries](https://docs.gitlab.com/orbit/queries/).

### Query errors

`POST /orbit/query` and `POST /orbit/query/:name` can return these errors.
When Orbit reports a query error, the body is JSON with `code` and `message`.

| Status                     | Cause |
|----------------------------|-------|
| `400 Bad Request`          | The request is not valid, or the query does not compile or fails validation. For a query error, `code` is `compile_error`, `validation_error`, or `invalid_request`. |
| `401 Unauthorized`         | The request has no valid token. |
| `402 Payment Required`     | Your Orbit credits are used up. The JSON body has `code` `quota_exhausted`, `message`, and `reason` `GITLAB_CREDITS_EXHAUSTED`. |
| `403 Forbidden`            | Orbit is not available for you, or you have no Orbit-enabled group. |
| `404 Not Found`            | Orbit is not configured on the instance. |
| `422 Unprocessable Entity` | On GitLab.com, you must select a default group for Orbit billing. The JSON body has `code` `billing_namespace_required`, `message`, `deep_link` to your preferences, and `candidates`, the groups you can select. |
| `429 Too Many Requests`    | You exceeded the [Orbit query rate limit](#rate-limits). |
| `502 Bad Gateway`          | Orbit could not run the query, or the connection to Orbit failed. The body is JSON with `code` `execution_error` or `internal_error`, or plain text when the connection failed. |
| `504 Gateway Timeout`      | The query did not finish in time. `code` is `timeout` when Orbit reports it. |

## Run a named query

Runs a named query. Orbit defines its named queries on the server, so they stay in step with the
query language and the schema. For programmatic use, use this endpoint instead of `POST /orbit/query`.

To list the named queries, use the GraphQL field [`Query.orbit.queryTemplates`](graphql/reference/objects.md#orbit).
Each query template has a `name`, a `description`, and the GQL `query` it runs.
Pass the `name` of a query template as `:name` in the path.

```plaintext
POST /orbit/query/:name
```

Supported attributes:

| Attribute         | Type   | Required | Description |
|-------------------|--------|----------|-------------|
| `name`            | string | Yes      | Name of the named query. |
| `parameters`      | hash   | No       | Parameters of the named query. Default is `{}`. |
| `response_format` | string | No       | One of `raw`, `llm`, or `gql`. Default is `raw`. |
| `source_type`     | string | No       | Subtype of a request from the GitLab UI. Only `code_intelligence` has an effect. The API ignores the attribute for requests that do not come from a GitLab UI session. |

Send the request body as JSON, with the `Content-Type: application/json` header.
Other request bodies return `400 Bad Request`.

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the same response as `POST /orbit/query`.
This endpoint can return the same [errors](#query-errors) as `POST /orbit/query`.

Example request:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{"parameters": {"entity": "User", "node_ids": [1], "limit": 50}}' \
  --url "https://gitlab.example.com/api/v4/orbit/query/expand_neighbors"
```

## Skills

- [Introduced](https://gitlab.com/gitlab-org/orbit/knowledge-graph/-/work_items/1063) in GitLab 19.5.

Skill endpoints require authentication with the `read_api` or `ai_workflows` scope.
They do not check the Orbit license, so unavailable skills return `404 Not Found` instead of `403 Forbidden`.
The response is `404 Not Found` with the message `Skills are not available` when:

- The Orbit service is an older version without skill RPCs.
- The Orbit service is not configured on the instance. On GitLab Self-Managed, this is
  controlled by `orbit.enabled` in `gitlab.yml`.
- The current user does not have at least the Reporter role in a group whose top-level group has Orbit
  turned on. Administrators in Admin Mode and auditors are exempt from this role requirement.

In these cases, the Orbit CLI uses its embedded local skill.

A skill name must start with a lowercase letter or digit, and contain only lowercase letters, digits, and hyphens.
Other values return `400 Bad Request`.

### List all deployed skills

Lists the Orbit skills deployed with the connected Orbit service.

```plaintext
GET /orbit/skills
```

This request takes no attributes.

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following response attributes:

| Attribute | Type | Description |
| --------- | ---- | ----------- |
| `server_version` | string | Version of the deployed Orbit service. |
| `skills` | object array | Deployed skills. |
| `skills[].compatibility` | string | Environment requirements from the skill manifest. |
| `skills[].description` | string | Description from the skill manifest. |
| `skills[].name` | string | Skill name. |
| `skills[].version` | string | Skill version from the manifest. |

The response includes an `ETag` header derived from the sorted skill names and versions,
and a `Cache-Control` header set to `private, max-age=0, must-revalidate`.
Send the `ETag` value in the `If-None-Match` request header to revalidate the list.
A matching value returns `304 Not Modified` with no response body.

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/orbit/skills"
```

Example response:

```json
{
  "skills": [
    {
      "name": "orbit",
      "version": "0.29.0",
      "description": "Use Orbit to search code and query GitLab data.",
      "compatibility": "Requires Orbit CLI"
    }
  ],
  "server_version": "0.31.0"
}
```

### Retrieve a deployed skill

Retrieves a complete deployed Orbit skill tree.

```plaintext
GET /orbit/skills/:name
```

Supported attributes:

| Attribute | Type | Required | Description |
| --------- | ---- | -------- | ----------- |
| `name` | string | Yes | Skill name. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following response attributes:

| Attribute | Type | Description |
| --------- | ---- | ----------- |
| `compatibility` | string | Environment requirements from the skill manifest. |
| `files` | object array | Files in the skill tree. |
| `files[].content` | string | UTF-8 file content. |
| `files[].path` | string | Normalized path relative to the skill root. |
| `files[].sha256` | string | SHA-256 hash of the file content. |
| `name` | string | Skill name. |
| `server_version` | string | Version of the deployed Orbit service. |
| `version` | string | Skill version. |

The response includes these headers:

| Header | Description |
| ------ | ----------- |
| `Cache-Control` | Set to `private, max-age=0, must-revalidate`. |
| `ETag` | Set to `"<version>"`. |

Send the current `ETag` value in the `If-None-Match` request header to revalidate a cached skill tree.
A matching value returns `304 Not Modified` with no response body.

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/orbit/skills/orbit"
```

Example response:

```json
{
  "name": "orbit",
  "version": "0.29.0",
  "compatibility": "Requires Orbit CLI",
  "server_version": "0.31.0",
  "files": [
    {
      "path": "SKILL.md",
      "sha256": "93f2655e8772217e4aa8c8fbe3ad0c1f36b2bdf4a63f9f6e2f6d89a3b01da9f8",
      "content": "# Orbit skill\n"
    }
  ]
}
```

If the skill does not exist, returns `404 Not Found` with the known skill names in the error message.

### Check deployed skill metadata

Checks the identity and cache headers of a deployed skill without retrieving its files.

```plaintext
HEAD /orbit/skills/:name
```

Supported attributes:

| Attribute | Type | Required | Description |
| --------- | ---- | -------- | ----------- |
| `name` | string | Yes | Skill name. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes), the same `ETag` and `Cache-Control`
headers as `GET /orbit/skills/:name`, and no response body.

Example request:

```shell
curl --head \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/orbit/skills/orbit"
```

### Retrieve a deployed skill file

Retrieves one file from a deployed skill as raw UTF-8 text. Use this route to fetch
`SKILL.md` directly or follow relative links to files in the same skill tree.

```plaintext
GET /orbit/skills/:name/*path
```

Supported attributes:

| Attribute | Type | Required | Description |
| --------- | ---- | -------- | ----------- |
| `name` | string | Yes | Skill name. |
| `path` | string | Yes | File path relative to the skill root, for example `references/usage.md`. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) with the file content,
not a JSON object. Markdown files (`.md`) have the content type `text/markdown; charset=utf-8`.
Other files have the content type `text/plain; charset=utf-8`. The endpoint never returns a skill file as HTML.
Only exact paths listed in the skill manifest are available. Unknown paths return `404 Not Found`.
A path with a `.` segment returns `404 Not Found`. A path with a `..` segment returns `400 Bad Request`.
Malformed paths can return `400 Bad Request`. API error responses are JSON, rather than raw file content.
Requests blocked by path traversal middleware can return a plain-text error.

The response includes a strong `ETag` from the file's SHA-256 and a `Cache-Control` header
set to `private, max-age=0, must-revalidate`. Send the `ETag` in `If-None-Match` to receive
`304 Not Modified` when the file is unchanged. `HEAD` returns the same headers without a body.

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/orbit/skills/orbit/SKILL.md"
```

Example response:

```markdown
# Orbit skill
```
