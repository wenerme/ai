# GitLab MCP server

Connect AI tools to your GitLab instance with the GitLab MCP server.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Generally available

- Introduced as an [experiment](../../policy/development_stages_support.md#experiment) in GitLab 18.3 [with feature flags](../../administration/feature_flags/_index.md) named `mcp_server` and `oauth_dynamic_client_registration`. Disabled by default.
- Changed from experiment to [beta](../../policy/development_stages_support.md#beta) in GitLab 18.6. Feature flags [`mcp_server`](https://gitlab.com/gitlab-org/gitlab/-/issues/556448) and [`oauth_dynamic_client_registration`](https://gitlab.com/gitlab-org/gitlab/-/issues/555942) removed.
- Support for `2025-03-26` and `2025-06-18` MCP protocol specifications [added](https://gitlab.com/gitlab-org/gitlab/-/issues/581459) in GitLab 18.7.
- Support for the `2025-11-25` MCP protocol specification [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/216219) in GitLab 18.7.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/590729) to a separate setting and [moved](https://gitlab.com/groups/gitlab-org/-/work_items/21183) from GitLab Premium to GitLab Free in GitLab 19.2.
- Toolset selection [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/607755) in GitLab 19.5.
- `duo_agent_platform` toolset [included by default](https://gitlab.com/gitlab-org/gitlab/-/work_items/630992) in GitLab 19.5.
- Changed from [beta](../../policy/development_stages_support.md#beta) to [generally available](../../policy/development_stages_support.md#generally-available) in GitLab 19.5.
- `duo_agent_platform` toolset [listed only](https://gitlab.com/gitlab-org/gitlab/-/work_items/631747) when GitLab Duo Agent Platform is available for the user in GitLab 19.5.
- `code_security` tools [listed only](https://gitlab.com/gitlab-org/gitlab/-/work_items/629267) when the licensed feature behind each tool is available for the user in GitLab 19.5.
- `orbit` toolset [added](https://gitlab.com/gitlab-org/orbit/knowledge-graph/-/work_items/1294) in GitLab 19.6.
- Server instructions for GitLab Duo flows [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267999) in GitLab 19.6.
- `mcp` scope [restricted](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280435) to the GitLab MCP server in GitLab 19.7.
- `observability` toolset [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/640996) as a [beta](../../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `mcp_observability_tools`. Disabled by default.

> [!warning]
> To provide feedback on this feature, leave a comment on [issue 630189](https://gitlab.com/gitlab-org/gitlab/-/issues/630189).

With the GitLab [Model Context Protocol](https://modelcontextprotocol.io/) (MCP) server,
you can securely connect AI tools and applications to your GitLab instance.
AI assistants like Claude Desktop, Claude Code, Cursor, and other MCP-compatible tools
can then access your GitLab data and perform actions on your behalf.

The GitLab MCP server provides a standardized way for AI tools to:

- Access GitLab project information.
- Retrieve issue and merge request data.
- Interact with GitLab APIs securely.
- Perform GitLab-specific operations through AI assistants.

The GitLab MCP server supports [OAuth 2.0 Dynamic Client Registration](https://datatracker.ietf.org/doc/html/rfc7591),
which enables AI tools to register themselves with your GitLab instance. When an AI tool connects to
your GitLab MCP server for the first time, it:

1. Registers itself as an OAuth application.
1. Requests authorization to access your GitLab data.
1. Receives an access token for secure API access.

For a click-through demo, see [GitLab Duo Agent Platform - GitLab MCP server](https://click-through-demo-generator-v-2-d63870.gitlab.io/demos/gitlab-mcp-server-with-cursor/).

## Prerequisites

- Allow access to the MCP server:
  - On GitLab.com, [for the top-level group](../group/access_and_permissions.md#allow-access-to-the-mcp-server).
  - On GitLab Self-Managed and GitLab Dedicated, [for the instance](../../administration/settings/visibility_and_access_controls.md#allow-access-to-the-mcp-server).

## Authentication

The GitLab MCP server accepts the following tokens:

- An OAuth access token with the `mcp` scope. MCP clients get this token through the OAuth flow
  when they connect, either with dynamic client registration or with a
  [pre-registered OAuth application](#reuse-a-single-oauth-application).
- A [fine-grained personal access token](../../auth/tokens/fine_grained_access_tokens.md) with the
  [MCP tool resource and the Execute permission](../../auth/tokens/fine_grained_access_tokens_rest.md#mcp-tool).

The Execute permission on the MCP tool resource only grants access to the MCP server.
Each tool also checks the permission for each resource it reads or changes,
the same permission that the matching REST or GraphQL API requires.
For example, to create a merge request with `save_merge_request`, the token must also have the
[Merge Request resource and the Create permission](../../auth/tokens/fine_grained_access_tokens_rest.md#merge-request).
If a permission is missing, the tool usually fails with an `insufficient_granular_scope`
or `Access denied` error.
If only a read permission is missing, some tools complete the action but return `null` fields
or a message that lists the missing permission.
The GitLab MCP server does not check OAuth access tokens with the `mcp` scope
against these additional per-action permissions.

A token with only the `mcp` scope cannot call the REST API endpoints behind MCP tools directly.
Use these endpoints through the GitLab MCP server at `/api/v4/mcp` instead.
If you call one of these endpoints directly with a token that has only the `mcp` scope,
GitLab returns `403 Forbidden` with the `insufficient_scope` error.
The error description names the MCP tool to call instead.
To call the REST API directly, use a token with another scope that the endpoint accepts, such as `api`.

The GitLab MCP server does not accept the following tokens, even if their scope is set to `mcp` or `api`:

- Legacy personal access tokens
- Project access tokens
- Group access tokens

If you use one of these tokens, the GitLab MCP server returns `403 Forbidden` with the `insufficient_scope` error.
Support for these authentication methods is proposed in [issue 586184](https://gitlab.com/gitlab-org/gitlab/-/work_items/586184).

The GitLab MCP server does not validate the `Origin` header.
The MCP specification requires this check to prevent DNS rebinding attacks,
which let a website reach a local MCP server that does not require authentication.
The GitLab MCP server requires an access token on every request, so these attacks do not apply.

## Connect a client to the GitLab MCP server

The GitLab MCP server supports two transport types:

- HTTP transport (recommended): Direct connection without additional dependencies.
- stdio transport with `mcp-remote`: Connection through a proxy (requires Node.js).

Common AI tools support the JSON configuration format for the `mcpServers` key
and provide different methods to configure the GitLab MCP server settings.

To limit which tools the server returns, see [Select tool groups (toolsets)](#select-tool-groups-toolsets).

### HTTP transport (recommended)

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/577575) in GitLab 18.6.
- Tool prefixing [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/230406) in GitLab 18.11.

To configure the GitLab MCP server by using HTTP transport, use this format:

- Replace `<gitlab.example.com>` with:
  - On GitLab Self-Managed, your GitLab instance URL.
  - On GitLab.com, `gitlab.com`.

```json
{
  "mcpServers": {
    "GitLab": {
      "type": "http",
      "url": "https://<gitlab.example.com>/api/v4/mcp"
    }
  }
}
```

You can add a prefix to tool names by configuring an
`X-Gitlab-Mcp-Server-Tool-Name-Prefix` HTTP header.
Prefixing can help you avoid tool name conflicts with other MCP servers
or with multiple GitLab instances in your configuration.

The prefix is truncated to the first 32 characters if it exceeds this limit.

```json
{
  "mcpServers": {
    "GitLab": {
      "type": "http",
      "url": "https://<gitlab.example.com>/api/v4/mcp",
      "headers": {
        "X-Gitlab-Mcp-Server-Tool-Name-Prefix": "gitlab_"
      }
    }
  }
}
```

### Select tool groups (toolsets)

- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/633056) in GitLab 19.8 to ignore an unrecognized toolset name when the header also includes a recognized toolset or `all`.

To limit the tools returned by the GitLab MCP server to specific groups, configure the
`X-Gitlab-Enabled-Mcp-Server-Toolsets` HTTP header with a comma-separated list of toolset names.
For the full list of tools, see the [tools reference](mcp_server_tools.md).

Available toolsets:

| Toolset | Included by default |
|---------|----------------------|
| `meta` | Always |
| `core` | Yes |
| `merge_requests` | Yes |
| `work_items` | Yes |
| `repository` | Yes |
| `ci` | Yes |
| `duo_agent_platform` | Yes, if GitLab Duo Agent Platform is available |
| `wikis` | No (opt-in) |
| `code_security` | No (opt-in) |
| `orbit` | No (opt-in) |
| `observability` | No (opt-in) |

The `duo_agent_platform` tools are listed only when GitLab Duo Agent Platform is available for you.
This applies even when you request the toolset in the header or set the header to `all`.

On GitLab.com, both of the following must be true:

- You belong to a top-level group on the Premium or Ultimate plan that has GitLab Duo Agent Platform turned on,
  or you have GitLab Duo Agent Platform through GitLab credits.
- You are allowed to use GitLab Duo Agent Platform, for example, you have the required seat.

On GitLab Self-Managed and GitLab Dedicated, all of the following must be true:

- GitLab Duo is not set to **Always off** for the instance. With **Off by default**, the tools are listed
  so that groups that turn GitLab Duo on can use them.
- The instance has a license that includes GitLab Duo Agent Platform, or has GitLab credits.
- GitLab Duo Agent Platform is turned on for your organization.
- You are allowed to use GitLab Duo Agent Platform, for example, you have the required seat.

For more information, see the [GitLab Duo Agent Platform prerequisites](../duo_agent_platform/_index.md#prerequisites)
and [how to turn GitLab Duo Agent Platform on or off](../duo_agent_platform/turn_on_off.md).

When you have access to GitLab Duo Agent Platform, the GitLab MCP server also sends server
instructions when your client connects. The instructions tell your AI tool to propose a matching
GitLab Duo flow, and to confirm with you before it starts one. They also tell it to check that no
flow trigger already runs that flow. The server sends them even when
the header leaves out the `duo_agent_platform` toolset.

The `code_security` tools are listed only when the feature behind each tool is available for you.
This applies even when you request the toolset in the header or set the header to `all`.

- `list_vulnerabilities`, `get_vulnerability`, and `save_vulnerability` require the security dashboard.
- `attach_scan_profile` requires security scan profiles.

Both are Ultimate features. On GitLab.com, the tools are listed if you belong to at least one top-level group
on the Ultimate plan, including Ultimate trials. Access to a project in that group also counts.
On GitLab Self-Managed and GitLab Dedicated, the tools are listed if the instance license includes the feature.

The `orbit` toolset has one tool for each Orbit command, for example `query_graph`, and the `get_orbit_context` tool.
For more information, see [Orbit tools](mcp_server_tools_orbit.md).
The Orbit server sets the names, descriptions, and input schemas of the command tools.
The tools are listed and run only when you meet the [Orbit requirements](https://docs.gitlab.com/orbit/).

Orbit tools are listed only when you request the `orbit` toolset or set the header to `all`.
Naming an Orbit tool in `X-Gitlab-Enabled-Mcp-Server-Tools` does not list it.

The `observability` toolset is in [beta](../../policy/development_stages_support.md#beta).
Use its tools to list the fields and values in [Observability](../../operations/observability/observability.md) logs, traces, and metrics.
Each call checks that you have at least the Developer role for the group whose Observability instance it reads.
The tools are read-only, whatever your role.
For more information, see [Observability tools](mcp_server_tools_observability.md).

Listing a tool does not grant access. Each tool still checks your project and namespace permissions when called.

To include an opt-in toolset, add it to the header value explicitly. To request every toolset,
including all opt-in toolsets, set the header to `all`.

When you omit both headers, the server returns the default toolsets. If you omit the toolsets header
but set `X-Gitlab-Enabled-Mcp-Server-Tools`, the server returns only the tools you named, without any
default toolsets or `meta` tools.

Toolset names in the `X-Gitlab-Enabled-Mcp-Server-Toolsets` header are matched without regard to
case, so `ci`, `CI`, and `Ci` are all accepted.

GitLab ignores an unrecognized name when the header also includes a recognized toolset or `all`.
GitLab records the unrecognized names in the `mcp.log` file.
A header that contains only unrecognized names returns a `400` error that lists the valid toolsets.
GitLab records those names in `mcp.log` as well.
`tools/call` ignores this header.

If you also set `X-Gitlab-Enabled-Mcp-Server-Tools`, the server returns the union of both lists,
not the intersection. Setting both headers never returns fewer tools than either header alone.

```json
{
  "mcpServers": {
    "GitLab": {
      "type": "http",
      "url": "https://<gitlab.example.com>/api/v4/mcp",
      "headers": {
        "X-Gitlab-Enabled-Mcp-Server-Toolsets": "core,work_items"
      }
    }
  }
}
```

The way you set this header depends on how your client is configured. Check your client's
section on this page for its configuration format.

- Clients configured with a JSON object that accepts a `headers` key, including Cursor and
  Kiro: use the previous example.
- opencode uses a top-level `mcp` key and `"type": "remote"`, so add a `headers` key to the
  server definition in [Connect opencode to the GitLab MCP server](#connect-opencode-to-the-gitlab-mcp-server).
- Claude Code, which is configured from the command line: pass `--header`.

  ```shell
  claude mcp add -s user --transport http GitLab https://<gitlab.example.com>/api/v4/mcp \
    --header "X-Gitlab-Enabled-Mcp-Server-Toolsets: core,work_items"
  ```

- Clients that connect through `mcp-remote`, including Claude Desktop and Zed: pass `--header`
  as an argument.

  ```json
  {
    "mcpServers": {
      "GitLab": {
        "command": "npx",
        "args": [
          "-y", "mcp-remote", "https://<gitlab.example.com>/api/v4/mcp",
          "--header", "X-Gitlab-Enabled-Mcp-Server-Toolsets: core,work_items"
        ]
      }
    }
  }
  ```

  On Windows, spaces inside `args` are not escaped when `npx` is invoked, which corrupts the
  header value. Put the value in an environment variable and omit the space after the colon:

  ```json
  {
    "mcpServers": {
      "GitLab": {
        "command": "npx",
        "args": [
          "-y", "mcp-remote", "https://<gitlab.example.com>/api/v4/mcp",
          "--header", "X-Gitlab-Enabled-Mcp-Server-Toolsets:${GITLAB_TOOLSETS}"
        ],
        "env": {
          "GITLAB_TOOLSETS": "core,work_items"
        }
      }
    }
  }
  ```

Other clients, including Gemini Code Assist and Gemini CLI, GitHub Copilot in VS Code, and
OpenAI Codex, use their own configuration formats. Check your client's documentation for how
to send a custom HTTP header.

#### Restrict to read-only tools

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278207) in GitLab 19.7.

Set `X-Gitlab-Mcp-Server-Read-Only: true` (case-insensitive) to list and call only tools whose
`readOnlyHint` annotation is `true` and whose `destructiveHint` annotation is not `true`.
This also filters selected toolsets and individual tools.
Calls to other tools return an invalid parameters error without executing the tool.

The header accepts `true` or `false`, without regard to case or surrounding whitespace.
Omit the header or set it to `false` to keep the default behavior.
Other values, including an empty value, return HTTP `400` with JSON-RPC error code `-32602`
for `tools/list` and `tools/call` requests.

For a client configuration that accepts a `headers` object, add:

```json
{
  "headers": {
    "X-Gitlab-Mcp-Server-Read-Only": "true"
  }
}
```

### Apply tool rules from a group or project

- Tier: Premium, Ultimate

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/639265) in GitLab 19.7.

When [Deny enforcement](../ai-governance/tool-governance.md#deny-enforcement) is on,
the tool list leaves out denied tools and annotates tools set to .
By default, the list uses the rules of your default GitLab Duo namespace.

To use the rules of the group or project you work in, set the optional `X-Gitlab-Namespace-Id`
HTTP header to its full path. You can also use a group ID.
A number is read as a namespace ID, not a project ID, so use the full path for a project.
The rules of the group or project replace the rules of your default GitLab Duo namespace in the list.
For a project, the list uses the rules of the project and its top-level group.
For a subgroup, the list uses the rules of its top-level group.
Your client sets this header the same way as the header in [select tool groups](#select-tool-groups-toolsets).

```json
{
  "mcpServers": {
    "GitLab": {
      "type": "http",
      "url": "https://<gitlab.example.com>/api/v4/mcp",
      "headers": {
        "X-Gitlab-Namespace-Id": "my-group/my-project"
      }
    }
  }
}
```

If the group or project does not exist or you cannot access it, the list uses your default GitLab Duo namespace.

The header changes only the tool list.
When you call a tool, the server checks the rules of the project or group named in the call.

### stdio transport with `mcp-remote`

Prerequisites:

- Install Node.js version 20 or later.

To configure the GitLab MCP server by using stdio transport, use this format:

- For the `"command":` parameter, if `npx` is installed locally instead of globally, provide the full path to `npx`.
- Replace `<gitlab.example.com>` with:
  - On GitLab Self-Managed, your GitLab instance URL.
  - On GitLab.com, `gitlab.com`.

```json
{
  "mcpServers": {
    "GitLab": {
      "command": "npx",
      "args": [
        "mcp-remote",
        "https://<gitlab.example.com>/api/v4/mcp"
      ]
    }
  }
}
```

## Connect Cursor to the GitLab MCP server

Cursor uses HTTP transport for direct connection without additional dependencies.
To configure the GitLab MCP server in Cursor:

1. In Cursor, go to **Settings** > **Cursor Settings** > **Tools & MCP**.
1. Under **Installed MCP Servers**, select **New MCP Server**.
1. Add this definition to the `mcpServers` key in the opened `mcp.json` file:
   - Replace `<gitlab.example.com>` with:
     - On GitLab Self-Managed, your GitLab instance URL.
     - On GitLab.com, `gitlab.com`.

   ```json
   {
     "mcpServers": {
       "GitLab": {
          "type": "http",
          "url": "https://<gitlab.example.com>/api/v4/mcp"
       }
     }
   }
   ```

1. Save the file, and wait for your browser to open the OAuth authorization page.

   If this does not happen, close and restart Cursor.
1. In your browser, review and approve the authorization request.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

## Connect Amazon Q Developer to the GitLab MCP server

Amazon Q Developer uses stdio transport through the `mcp-remote` proxy.
You configure the server in a form rather than in a JSON file.

Prerequisites:

- Install Node.js version 20 or later.

To configure the GitLab MCP server in Amazon Q Developer:

1. In the Amazon Q panel, go to the MCP server settings and add a server.
1. Complete the form:
   - For **Scope**, select **Global** to use the server everywhere, or
     **This workspace** to limit it to one workspace.
   - For **Name**, enter `gitlab`.
   - For **Transport**, select `stdio`.
   - For **Command**, enter `npx`. If `npx` is installed locally instead of globally,
     provide the full path to `npx`.
   - For **Arguments**, add three separate arguments: `-y`, `mcp-remote`, and
     `https://<gitlab.example.com>/api/v4/mcp`. Replace `<gitlab.example.com>` with:
     - On GitLab Self-Managed, your GitLab instance URL.
     - On GitLab.com, `gitlab.com`.
   - For **Timeout**, enter `60`.
1. Save the configuration.
1. In your browser, review and approve the authorization request.

Do not pin `mcp-remote` to a specific version. Pinning was a workaround for how the
OAuth scope was requested, and the server now defaults that scope during dynamic client
registration. A pinned proxy also misses upstream fixes.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

## Connect Claude Code to the GitLab MCP server

Claude Code uses HTTP transport for direct connection without additional dependencies.
To configure the GitLab MCP server in Claude Code:

1. In your terminal, add the GitLab MCP server with the CLI:
   - Replace `<gitlab.example.com>` with:
     - On GitLab Self-Managed, your GitLab instance URL.
     - On GitLab.com, `gitlab.com`.

   ```shell
   claude mcp add -s user --transport http GitLab https://<gitlab.example.com>/api/v4/mcp
   ```

   The `-s user` scope makes the server available in every project. Without it, the server
   is added at `local` scope and is available only in the directory where you ran the command.

   If you have already configured a GitLab MCP server, `claude mcp add` does not overwrite it.
   List your existing servers and check which scope the GitLab entry uses:

   ```shell
   claude mcp list
   ```

   Remove the existing entry at that scope, then add it again. Entries added by following
   earlier versions of these instructions are at `local` scope, because no `-s` flag was
   given, and a `local` entry takes precedence over a `user` entry with the same name.

   ```shell
   claude mcp remove GitLab -s local
   ```

1. Start Claude Code:

   ```shell
   claude
   ```

1. Authenticate with the GitLab MCP server:
   - In the chat, type `/mcp`.
   - From the list, select your GitLab server.
   - In your browser, review and approve the authorization request.

1. Optional. To verify the connection, type `/mcp` again.
   Your GitLab server should appear as connected.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

## Connect Claude Desktop to the GitLab MCP server

Prerequisites:

- Install Node.js version 20 or later.
- Have Node.js available globally in the `PATH` environment variable (`which -a node`).

To configure the GitLab MCP server in Claude Desktop:

1. Open Claude Desktop.
1. Edit the configuration file. You can do either of the following:
   - In Claude Desktop, go to **Settings** > **Developer** > **Edit Config**.
   - On macOS, open the `~/Library/Application Support/Claude/claude_desktop_config.json` file.
1. Add this entry for the GitLab MCP server, editing as needed:
   - For the `"command":` parameter, if `npx` is installed locally instead of globally, provide the full path to `npx`.
   - Replace `<gitlab.example.com>` with:
     - On GitLab Self-Managed, your GitLab instance URL.
     - On GitLab.com, `GitLab.com`.

   ```json
   {
     "mcpServers": {
       "GitLab": {
         "command": "npx",
         "args": [
           "-y",
           "mcp-remote",
           "https://<gitlab.example.com>/api/v4/mcp"
         ]
       }
     }
   }
   ```

1. Save the configuration and restart Claude Desktop.
1. On first connect, Claude Desktop opens a browser window for OAuth. Review and approve the request.
1. Go to **Settings** > **Developer** and verify the new GitLab MCP configuration.
1. Go to **Settings** > **Connectors** and inspect the connected GitLab MCP server.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

## Connect a Claude organization to the GitLab MCP server

If you are an owner of a Claude Team or Claude Enterprise organization,
you can add the GitLab MCP server as a custom connector for your organization.
Members then connect to GitLab from Claude without editing configuration files.

When you add the connector, the GitLab MCP server is available immediately to the members of your
Claude organization in Claude Desktop and Claude on the web.
The connector does not connect members automatically.
Each member signs in to GitLab once and gets their own token that is limited to their own permissions.

The connector is not a central configuration for Claude Code.
Members who sign in to Claude Code with their Claude account can use the connector
after they connect it in Claude.
Members who sign in to Claude Code another way, for example with an API key, must
[connect Claude Code to the GitLab MCP server](#connect-claude-code-to-the-gitlab-mcp-server) themselves.

Prerequisites:

- The owner role for the Claude organization.
- Access to the MCP server must be allowed. For more information, see [Prerequisites](#prerequisites).
- The Owner role for the GitLab group, if you create a group-owned OAuth application.
- On GitLab Self-Managed and GitLab Dedicated, your instance must be reachable from the internet,
  or allow the Anthropic IP addresses.
  Claude connects to the GitLab MCP server from the Anthropic cloud.
  If your instance is not reachable, each user must set up the GitLab MCP server locally.

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

To connect a Claude organization to the GitLab MCP server:

1. Create a group-owned OAuth application if either of the following applies:
   - An administrator has [turned off OAuth dynamic client registration](../../administration/settings/account_and_limit_settings.md#turn-off-oauth-dynamic-client-registration).
     In this case, the application is required.
   - Many members share an IP address and might exceed the registration rate limit.

   Otherwise, skip this step.
   For more information, see [reuse a single OAuth application](#reuse-a-single-oauth-application).
   To create the application:
   1. In the top bar, select  and find your group.
   1. In the left sidebar, select  > .
   1. Create the application with these values:
      - Name: A name for the application, for example `Claude`.
      - Redirect URI: `https://claude.ai/api/mcp/auth_callback`
      - Scopes: Select **mcp**.
      - : Clear the checkbox for a non-confidential application,
        or keep it selected for a confidential application.
   1. Save the application, and then copy the application ID.
      For a confidential application, also copy the secret.
1. In Claude, add the custom connector:
   1. Go to  > .
   1. Select  >  > .
   1. For the name, enter `GitLab`.
   1. For the URL, enter `https://<gitlab.example.com>/api/v4/mcp`.
      Replace `<gitlab.example.com>` with:
      - On GitLab.com, `gitlab.com`.
      - On GitLab Self-Managed and GitLab Dedicated, your GitLab instance URL.
   1. If you created an OAuth application, expand the advanced settings and enter the application ID
      as the OAuth client ID.
      For a confidential application, enter the secret as the OAuth client secret.
      For a non-confidential application, leave the client secret blank.
1. Ask each member of your Claude organization to connect to GitLab.
   In Claude, each member goes to
    >  > ,
   selects , and signs in to GitLab.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

## Connect Gemini Code Assist and Gemini CLI to the GitLab MCP server

Gemini Code Assist and Gemini CLI use HTTP transport
for direct connection without additional dependencies.
To configure the GitLab MCP server in Gemini Code Assist or Gemini CLI:

1. Edit `~/.gemini/settings.json` and add the GitLab MCP server.
   - Replace `<gitlab.example.com>` with:
     - On GitLab Self-Managed, your GitLab instance URL.
     - On GitLab.com, `gitlab.com`.

   ```json
   {
     "mcpServers": {
       "GitLab": {
         "httpUrl": "https://<gitlab.example.com>/api/v4/mcp"
       }
     }
   }
   ```

1. In Gemini Code Assist or Gemini CLI, run the `/mcp auth GitLab` command.

   The OAuth authorization page should appear.
   Otherwise, restart Gemini Code Assist or Gemini CLI.

1. In your browser, review and approve the authorization request.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

## Connect GitHub Copilot in VS Code to the GitLab MCP server

GitHub Copilot uses HTTP transport for direct connection without additional dependencies.
To configure the GitLab MCP server in GitHub Copilot in VS Code:

1. In VS Code, open the Command Palette:
   - On macOS, press <kbd>Command</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.
   - On Windows or Linux, press <kbd>Control</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.
1. Type `MCP: Add Server` and press <kbd>Enter</kbd>.
1. For the server type, select **HTTP**.
1. For the server URL, enter `https://<gitlab.example.com>/api/v4/mcp`.
   - Replace `<gitlab.example.com>` with:
     - On GitLab Self-Managed, your GitLab instance URL.
     - On GitLab.com, `gitlab.com`.
1. For the server ID, enter `GitLab`.
1. Save the configuration globally or in the `.vscode/mcp.json` workspace.

   The OAuth authorization page should appear.
   Otherwise, open the Command Palette and search for **MCP: List Servers**
   to check the status or restart the server.

1. In your browser, review and approve the authorization request.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

## Connect Kiro IDE and CLI to the GitLab MCP server

Kiro IDE and CLI use HTTP transport for direct connection without additional dependencies.
To configure the GitLab MCP server in Kiro IDE or CLI:

1. Edit `~/.kiro/settings/mcp.json` and add the GitLab MCP server.
   - Replace `<gitlab.example.com>` with:
     - On GitLab Self-Managed, your GitLab instance URL.
     - On GitLab.com, `gitlab.com`.

   ```json
   {
     "mcpServers": {
       "GitLab": {
         "type": "http",
         "url": "https://<gitlab.example.com>/api/v4/mcp"
       }
     }
   }
   ```

1. Save the configuration.

   The OAuth authorization page should appear.
   Otherwise, open Kiro CLI and run the `/mcp` command.

1. In your browser, review and approve the authorization request.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

## Connect OpenCode to the GitLab MCP server

OpenCode uses HTTP transport for direct connection without additional dependencies.
To configure the GitLab MCP server in OpenCode:

1. Add this definition to the `mcp` key in your `~/.config/opencode/opencode.json` file:
   - Replace `<gitlab.example.com>` with:
     - On GitLab Self-Managed, your GitLab instance URL.
     - On GitLab.com, `gitlab.com`.

   ```json
   {
     "mcp": {
       "gitlab-mcp": {
         "type": "remote",
         "url": "https://<gitlab.example.com>/api/v4/mcp",
         "enabled": true
       }
     }
   }
   ```

1. Save the file.
1. Authenticate with the GitLab MCP server:

   ```shell
   opencode mcp auth gitlab-mcp
   ```

1. In your browser, review and approve the authorization request.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

## Connect OpenAI Codex to the GitLab MCP server

OpenAI Codex uses HTTP transport for direct connection without additional dependencies.
To configure the GitLab MCP server in OpenAI Codex:

1. In your terminal, add the GitLab MCP server with the CLI:
   - Replace `<gitlab.example.com>` with:
     - On GitLab Self-Managed, your GitLab instance URL.
     - On GitLab.com, `gitlab.com`.

   ```shell
   codex mcp add GitLab --url "https://<gitlab.example.com>/api/v4/mcp"
   ```

1. Optional. Verify that `codex mcp add` added the GitLab MCP server to `~/.codex/config.toml`:

   ```toml
   [mcp_servers.GitLab]
   url = "https://<gitlab.example.com>/api/v4/mcp"
   ```

   If the file has more than one `[mcp_servers.GitLab]` table, remove the extra one.
   Codex cannot load a `config.toml` file with duplicate tables.

1. Run the login flow and authenticate with the GitLab instance.

   ```shell
   codex mcp login GitLab
   ```

1. In your browser, review and approve the authorization request.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

## Connect Zed to the GitLab MCP server

Prerequisites:

- Install Node.js version 20 or later.
- Have Node.js available globally in the `PATH` environment variable (`which -a node`).

To configure the GitLab MCP server in Zed:

1. In Zed, open the Command Palette:
   - On macOS, press <kbd>Command</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.
   - On Windows or Linux, press <kbd>Control</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.
1. Type `agent: open settings` and press <kbd>Enter</kbd>.
1. In the **Model Context Protocol (MCP) Servers** section, select **Add Server**.
1. For the server URL in `args`, use `https://<gitlab.example.com>/api/v4/mcp`.
   - Replace `<gitlab.example.com>` with:
     - On GitLab Self-Managed, your GitLab instance URL.
     - On GitLab.com, `gitlab.com`.

   ```json
   {
     /// The name of your MCP server
     "GitLab": {
       /// The command which runs the MCP server
       "command": "npx",
       /// The arguments to pass to the MCP server
       "args": ["-y","mcp-remote@latest","https://<gitlab.example.com>/api/v4/mcp"],
       /// The environment variables to set
       "env": {}
     }
   }
   ```

1. Save the configuration.

   The OAuth authorization page should appear.
   If not, turn the **GitLab** toggle off and on again.

1. In your browser, review and approve the authorization request.

You can now start a new chat and ask a question depending on the [available tools](mcp_server_tools.md).

> [!warning]
> You're responsible for guarding against prompt injection when you use these tools.
> Exercise extreme caution or use MCP tools only on GitLab objects you trust.

## Set up the GitLab MCP server for your organization

Instance administrators on GitLab Self-Managed and GitLab Dedicated, and users with the Owner role
for a top-level group on GitLab.com, control whether MCP clients can connect,
how clients register with OAuth, which users and tools are allowed, and how to monitor use.

### Availability

- Tool rules from a group or project require Premium or Ultimate.
- The `code_security` tools require Ultimate.
- The `duo_agent_platform` tools have additional requirements.
  For more information, see [select tool groups](#select-tool-groups-toolsets).
- Some capabilities depend on feature flags or are in beta:
  - Hourly rate limits on GitLab.com and security tool limits are controlled by feature flags.
  - Fine-grained permissions for OAuth applications are controlled by the `granular_oauth_tokens`
    feature flag, which is disabled by default.
    The feature is not ready for production use and is not available on GitLab Dedicated.
  - Audit events for the GitLab MCP server are in beta and require Premium or Ultimate
    with AI Governance turned on.

### Turn MCP client access on or off

Access to the MCP server is on by default.

#### For an instance

- Offering: GitLab Self-Managed, GitLab Dedicated

An administrator can turn MCP client access on or off in the
 settings.
When you turn off this setting, the MCP API rejects all requests.
For the steps, see
[allow access to the MCP server](../../administration/settings/visibility_and_access_controls.md#allow-access-to-the-mcp-server).

#### For a top-level group

- Offering: GitLab.com

A user with the Owner role for a top-level group can turn MCP client access on or off in the
 settings.
A user can connect to the GitLab MCP server if at least one top-level group they belong to
has this setting turned on.
GitLab caches the result of this check for up to one hour.
When you change the setting, a background job refreshes the cache for members of the group,
usually in a few minutes.
A user who joins a group after a failed attempt might wait up to one hour to connect.
For the steps, see
[allow access to the MCP server](../group/access_and_permissions.md#allow-access-to-the-mcp-server).

### Configure OAuth for MCP clients

By default, MCP clients register themselves through OAuth dynamic client registration (DCR)
with `POST /oauth/register`.
GitLab limits registrations to 10 each hour for each IP address.

To require pre-registered applications on GitLab Self-Managed and GitLab Dedicated,
[turn off OAuth dynamic client registration](../../administration/settings/account_and_limit_settings.md#turn-off-oauth-dynamic-client-registration).
When you turn off DCR, GitLab deletes dynamically registered OAuth applications
and revokes their access tokens and grants.
Before you turn off DCR, create an instance, group, or user OAuth application
with the `mcp` scope and the  checkbox cleared.
For the steps, see [reuse a single OAuth application](#reuse-a-single-oauth-application).

To add the GitLab MCP server as a custom connector for your Claude organization, see
[connect a Claude organization to the GitLab MCP server](#connect-a-claude-organization-to-the-gitlab-mcp-server).

### Control what users and tools can do

- [Authentication](#authentication): The GitLab MCP server accepts an OAuth token with the `mcp` scope
  or a fine-grained personal access token.
  It rejects legacy personal access tokens, project access tokens, and group access tokens.
- [Fine-grained permissions for OAuth applications](../../integration/oauth_provider.md#fine-grained-permissions-for-oauth-applications):
  Limit the permissions of tokens from an OAuth application.
- [Tool groups](#select-tool-groups-toolsets): Limit the tool groups that the server returns.
- [Tool rules](#apply-tool-rules-from-a-group-or-project):
  Apply the rules of a group or project to the tool list.

### Security considerations for administrators

- Each request runs with the permissions of the user who owns the token.
- With a shared OAuth application, GitLab does not verify which MCP client presents the `clientId`,
  and GitLab does not enforce PKCE for applications created with the REST API.
  For more information, see [security considerations](#security-considerations).
- Tool output can contain untrusted content, which can include prompt injection.
  Use tool rules to limit write tools.

### Monitor usage

- Rate limits: On GitLab.com, limits depend on the plan.
  On GitLab Self-Managed and GitLab Dedicated, the instance limit is off by default.
  For more information, see [rate limits](#rate-limits).
- Logs: The [`mcp.log`](../../administration/logs/_index.md#mcplog) file records
  `denial_reason` values `instance_setting_disabled` and `no_enabled_namespace`.
  For related requests, see the [Workhorse logs](../../administration/logs/_index.md#workhorse-logs)
  and the [`api_json.log`](../../administration/logs/_index.md#api_jsonlog) file.
- Audit events: For more information, see
  [audit events for the GitLab MCP server](../ai-governance/ai-audit-events.md#audit-events-for-the-gitlab-mcp-server).

### Troubleshoot setup

| Symptom | Cause | More information |
|---------|-------|------------------|
| `403 Forbidden` with `MCP server disabled for this instance` | An administrator turned off MCP client access for the instance. | [Error: `403 Forbidden`](mcp_server_troubleshooting.md#error-403-forbidden) |
| `403 Forbidden` with `MCP server not enabled for any of your groups` | On GitLab.com, no top-level group has MCP client access turned on, or the cached result is out of date. | [Error: `MCP server not enabled for any of your groups`](../group/access_and_permissions.md#error-mcp-server-not-enabled-for-any-of-your-groups) |
| `403 Forbidden` with `insufficient_scope` | The token type is not supported, or the token does not have the `mcp` scope. | [Authentication](#authentication) |
| `429 Too Many Requests` | The client reached a rate limit. | [Error: `429 Too Many Requests`](mcp_server_troubleshooting.md#error-429-too-many-requests) |
| Client registration fails | The client reached the DCR limit, or an administrator turned off DCR. | [Configure OAuth for MCP clients](#configure-oauth-for-mcp-clients) |

## Reuse a single OAuth application

- OAuth application creation through the Admin UI [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/245979) in GitLab 19.3.
- OAuth application creation through the group and user UI [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/247698) in GitLab 19.3.

When an MCP client connects to the GitLab MCP server,
it uses DCR
to create a new OAuth application on your GitLab instance.

Whether you must reuse a single pre-registered OAuth application depends on the instance:

- On instances where an administrator turns off DCR, you must reuse a pre-registered OAuth
  application, because MCP clients cannot register applications automatically. For more information,
  see [Turn off OAuth dynamic client registration](../../administration/settings/account_and_limit_settings.md#turn-off-oauth-dynamic-client-registration).
- On all other instances, reusing a pre-registered OAuth application is optional. Reuse one to
  avoid the following issues with DCR:
  - On GitLab Self-Managed and GitLab Dedicated, many users, or clients that connect repeatedly,
    can create a large number of OAuth applications on the instance.
  - IP addresses rate-limit DCR requests to 10 registrations per hour. Users who share an
    egress IP address, such as a corporate network or VPN, can exceed this limit and
    fail to authenticate to the MCP server.

Every user still authorizes with OAuth and receives their own access token. A shared application
is the OAuth client identity, not a shared credential.

Create the OAuth application for one of the following scopes, depending on who reuses it:

- Instance: Shared by all users on the instance.
- Group: Shared by members of a group.
- User: For a user's own account.

Prerequisites:

- An MCP client that supports the following:
  - Pre-configured OAuth credentials
  - The `clientId` field in its configuration
- Have administrator access, if you create the application for the instance.
- Have the Owner role for the group, if you create the application for a group.

To create the OAuth application:

1. Create an OAuth application for an
   [instance](../../integration/oauth_provider.md#create-an-instance-wide-application),
   [group](../../integration/oauth_provider.md#create-a-group-owned-application), or
   [user](../../integration/oauth_provider.md#create-a-user-owned-application).
1. For the scopes, select **mcp** and clear the **Confidential** checkbox.
1. Save the application.
1. Configure your MCP client with the application ID, or give the application ID to the users who
   reuse the application. The application ID is the `clientId`. The configuration key varies by
   client, but is typically named `clientId` or `client_id` in the OAuth configuration of the
   GitLab MCP server, usually in an `mcp.json` file.

For instance and user applications, you can also use the
[REST API](../../api/applications.md#create-an-application) to create the application.
No REST API exists for group-owned applications, so you must use the group UI.

To limit the tokens of a group-owned or instance-wide application to specific permissions,
[declare fine-grained permissions](../../integration/oauth_provider.md#fine-grained-permissions-for-oauth-applications)
when you create the application.
Tokens from the application can use the GitLab MCP server only when the user permissions
include the **MCP tool** resource with the **Execute** permission.

> [!note]
> The redirect URI registered on the OAuth application must exactly match the redirect URI
> your MCP client sends during the OAuth flow.
> Check your client's documentation for the redirect URI it uses.
> A single shared OAuth application cannot serve MCP clients that use different redirect URIs.
> If your users use MCP clients with different redirect URIs, create a separate shared OAuth application for each client type.

### Security considerations

Users who authenticate with the client ID must still complete the OAuth authorization
with their own GitLab credentials. They can access only the data they are permitted to.

GitLab does not verify which MCP client application presents the `clientId`.
If you create an OAuth application for a specific MCP client,
any other MCP client that supports pre-registration could use the same `clientId` to authenticate.
The `clientId` controls which OAuth application is used, not which client software is allowed.

Pre-registered applications created with the REST API do not enforce Proof Key for Code Exchange (PKCE).
PKCE defends against authorization code interception for public clients.

To enforce PKCE, verify that your MCP client sends `code_challenge` and `code_challenge_method` parameters during the OAuth flow.
GitLab accepts PKCE parameters for pre-registered applications, but does not require them.

## Rate limits

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/629883) in GitLab 19.5 [with feature flags](../../administration/feature_flags/_index.md) named `rate_limiter_mcp_limits_free_info`, `rate_limiter_mcp_limits_free_enforce`, `rate_limiter_mcp_limits_premium_info`, `rate_limiter_mcp_limits_premium_enforce`, `rate_limiter_mcp_limits_ultimate_info`, and `rate_limiter_mcp_limits_ultimate_enforce`. Disabled by default.
- Hourly limits [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264022) in GitLab 19.6 [with feature flags](../../administration/feature_flags/_index.md) named `rate_limiter_mcp_sustained_limits_free_info`, `rate_limiter_mcp_sustained_limits_free_enforce`, `rate_limiter_mcp_sustained_limits_premium_info`, `rate_limiter_mcp_sustained_limits_premium_enforce`, `rate_limiter_mcp_sustained_limits_ultimate_info`, and `rate_limiter_mcp_sustained_limits_ultimate_enforce`. Disabled by default.
- Limits each minute [generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/633216) in GitLab 19.6. Feature flags `rate_limiter_mcp_limits_free_info`, `rate_limiter_mcp_limits_free_enforce`, `rate_limiter_mcp_limits_premium_info`, `rate_limiter_mcp_limits_premium_enforce`, `rate_limiter_mcp_limits_ultimate_info`, and `rate_limiter_mcp_limits_ultimate_enforce` removed.

> [!flag]
> The availability of the limits each hour is controlled by feature flags. For more information, see the history.

Requests to the MCP server endpoint, `POST /api/v4/mcp`, are limited for each user by the plan of
their namespace:

| Plan     | Limit each minute | Limit each hour |
| -------- | ----------------- | --------------- |
| Free     | 60                | 3,600           |
| Premium  | 600               | 5,000           |
| Ultimate | 600               | 5,000           |

These limits apply for each user, not for each client or token. A user who connects several MCP
clients shares one allowance across all of them.

MCP server requests also count toward the
[GitLab.com rate limits](../gitlab_com/rate_limits.md) that apply to all traffic, so a request can
reach either limit. The MCP server limit is the lower of the two for every plan.

When you exceed the limit, GitLab returns `429 Too Many Requests` with the
[standard rate limit headers](../../administration/settings/user_and_ip_rate_limits.md#response-headers),
including `Retry-After` and `RateLimit-Reset`. `RateLimit-Name` identifies which limit you reached.

A request rejected by the limit each minute still counts toward the limit each hour.
If a client retries without waiting after a `429` response, the client can reach the limit each
hour, and GitLab rejects its requests until that limit resets.

A rate limit on the GitLab API endpoint behind a tool is reported differently. For that case, see
[the `rate_limited` tool result](mcp_server_troubleshooting.md#error-rate_limited-tool-result).

On GitLab Self-Managed and GitLab Dedicated, an administrator sets a single MCP server limit for
the instance. For more information, see
[authenticated MCP server request rate limit](../../administration/settings/user_and_ip_rate_limits.md#enable-authenticated-mcp-server-request-rate-limit).

### Security tool limits

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267785) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `mcp_security_rate_limits`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag. For more information, see the history.

Calls to the tools in the [`code_security`](mcp_server_tools.md#tools-by-toolset) toolset are
limited for each user:

| Tools                                          | Limit each minute |
| ---------------------------------------------- | ----------------- |
| `list_vulnerabilities` and `get_vulnerability` | 60                |
| `save_vulnerability` and `attach_scan_profile` | 20                |

Each limit is one allowance for each user across all projects and groups.
For example, calls to `list_vulnerabilities` for two different projects count toward the same limit.
Calls to `save_vulnerability` through its aliases, such as `dismiss_vulnerability`, count toward
the limit for `save_vulnerability`.
Calls to `attach_scan_profile` through its alias, `attach_security_scan_profile`, count toward
the limit for `attach_scan_profile`.

These limits apply in addition to the MCP server limits, and you cannot configure them.
When you exceed a limit, the tool returns a `rate_limited` tool result, not an HTTP `429` response.
The result names the limit you reached, `mcp_security_read` or `mcp_security_write`.

Users in the [throttle user allowlist](../../administration/settings/user_and_ip_rate_limits.md#allow-specific-users-to-bypass-authenticated-request-rate-limiting)
are not limited.

## Supported MCP protocol versions

The GitLab MCP server negotiates the protocol version in the `initialize` request.
If the client requests a version that the server does not support, the server returns
a JSON-RPC error that lists the supported versions.

| Protocol version | Support |
|------------------|---------|
| `2025-11-25`     | Supported. The server also answers with this version when a client asks for a newer version. |
| `2025-06-18`     | Supported. |
| `2025-03-26`     | Supported. |
| `2026-07-28`     | Accepted in the `initialize` request only. The server answers with `2025-11-25`, because it does not implement the stateless features of this version yet. For progress, see [issue 627825](https://gitlab.com/gitlab-org/gitlab/-/work_items/627825). |

GitLab continues to support a protocol version after the MCP specification deprecates it.
The removal of a protocol version is a breaking change.
GitLab announces the removal in the [deprecations and removals](../../update/deprecations.md) page
before the version is removed.

## Audit events

GitLab can record an AI audit event for each tool call that a client makes to the GitLab MCP server.
For more information, see
[audit events for the GitLab MCP server](../ai-governance/ai-audit-events.md#audit-events-for-the-gitlab-mcp-server).

## Related topics

- [MCP servers in the AI Catalog](../gitlab_duo/model_context_protocol/ai_catalog_mcp_servers.md)
