# Connect external agents to the AI Governance dashboard

Record Claude Code, Cursor, Codex, and OpenCode sessions with the GitLab CLI so they appear on the AI Governance dashboard as external agents.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Beta

- Session capture for coding agents [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/245529) in GitLab 19.3 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_agent_session_tracking`. Disabled by default.
- Cursor and Codex sessions [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/260978) in GitLab 19.5.
- [Enabled by default](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261046) in GitLab 19.5.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

You can use the GitLab CLI (`glab`) to connect local coding agents to the AI Governance dashboard.
The `--agents` flag accepts these supported agents:

- Claude Code (`claude-code`)
- Cursor (`cursor`)
- Codex (`codex`)
- OpenCode (`opencode`)

External agents can also run in CI/CD pipelines as
[AI Catalog external agents](../duo_agent_platform/agents/external.md).

The GitLab CLI (`glab`) reads each agent's local transcript and sends the session and its events
to the GitLab project the agent worked in. The sessions then appear:

- On the [AI Governance Dashboard](governance-dashboard.md).
- In the AI audit event report.

> [!warning]
> This feature is in [beta](../../policy/development_stages_support.md).
> It is subject to change without notice.
> For more information, see [GitLab Testing Agreement](https://handbook.gitlab.com/handbook/legal/testing-agreement/).

`glab` finds the project from the Git remote of the folder the agent ran in:

- For Claude Code and OpenCode, `glab` picks the remote the same way as its other commands.
  That is, `glab` uses the remote set with `glab repo set-default`, otherwise `upstream`, then `gitlab`, then `origin`.
  In a fork checkout, Claude Code and OpenCode sessions go to the upstream project.
- For Codex, `glab` uses the repository URL that Codex recorded, otherwise `origin`.
- For Cursor, `glab` uses `origin`.

The remote must point to a GitLab instance that `glab` is signed in to.
Sessions in folders without such a remote are not sent.

## Prerequisites

- GitLab Premium or Ultimate with GitLab Duo Agent Platform for the top-level group.
- [`glab`](https://docs.gitlab.com/cli/), signed in to your GitLab instance.
  The version you need depends on the agent and the command name:
  - 1.122.0 or later for Claude Code, Cursor, and Codex.
  - 1.125.0 or later for OpenCode, with OpenCode 1.4 or later.
  - 1.129.0 or later for `glab minder` commands, which replaced `glab govern`.
- At least the Developer role for the project.
-  turned on for the top-level group. It is on by default.
  The setting belongs to the AI Catalog
  [external agents](../duo_agent_platform/agents/external.md#turn-external-agents-on-or-off)
  that run in CI/CD pipelines, and it also controls session capture.
  Turning it off stops the sessions of local coding agents too.
- [AI Governance turned on](settings.md#turn-on-ai-governance) for the group. It is off by default.
  This prerequisite applies only when the `ai_governance_session_gate` feature flag is enabled,
  which it is not by default.
-  [turned on](settings.md#turn-on-ai-governance)
  for the group. It is off by default.
  This prerequisite applies only when the `ai_governance_session_gate` feature flag is enabled.
- On GitLab.com, a project in a group. Sessions for projects in a personal namespace are not recorded.
- [**Store AI audit events**](ai-audit-events.md#enable-ai-audit-event-storage) turned on
  for the group or project.
  Without it, only the session is recorded, not its events and tool calls.
  The setting is off by default. To change it, you need the Owner or Security Manager role.
- A computer running macOS or Linux.

## Turn on AI Governance

- The `ai_governance_enabled` requirement [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261994) in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_session_gate`. Disabled by default.
- The **Connected agents** tab [changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/635619) in GitLab 19.7 to require AI Governance [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_session_gate`. Disabled by default.
- The  requirement [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/644696) in GitLab 19.8 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_session_gate`. Disabled by default.

> [!flag]
> The availability of this prerequisite is controlled by a feature flag.
> For more information, see the history.
> When the flag is disabled, GitLab checks only  for the top-level group,
> and you do not need to turn on AI Governance to capture sessions.

AI Governance is off by default. When the `ai_governance_session_gate` feature flag is enabled,
GitLab rejects the sessions that `glab` sends until AI Governance and
 are turned on.

For what these settings control and other ways to change them, see
[AI Governance settings](settings.md#turn-on-ai-governance).

Prerequisites:

- The Owner role for the group.

Use the [groups API](../../api/groups.md#update-group-attributes) to set
`ai_governance_enabled` and `ai_governance_external_agents_dashboard_enabled` to `true`.
The groups API accepts `ai_governance_external_agents_dashboard_enabled` only when the
`ai_governance_settings_page` feature flag is enabled.

```shell
curl --request PUT \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --data "ai_governance_enabled=true&ai_governance_external_agents_dashboard_enabled=true" \
  --url "https://gitlab.example.com/api/v4/groups/<group_id>"
```

To stop subgroup Owners from turning them off, also set `lock_ai_governance_enabled`
and `lock_ai_governance_external_agents_dashboard_enabled` to `true`.
For more information, see [cascade and locks](settings.md#cascade-and-locks).

## Set up session capture

For each user account on each computer that runs an agent:

1. To connect the agents on this computer, run:

   ```shell
   glab minder setup --agents <agents>
   ```

   Replace `<agents>` with one or more supported agent IDs, separated by commas.
1. To check the connection, run:

   ```shell
   glab minder doctor
   ```

If you omit `--agents`, `glab minder setup` uses the agents you connected earlier, or Claude Code if you have not connected any agents.
`glab` asks for confirmation. If you run `glab minder setup` in a script, pass `--yes`.
For more setup options, see the [GitLab CLI command reference](https://docs.gitlab.com/cli/minder/).

Each run adds to the agents that earlier runs set up.
For example, if you capture Cursor and Codex sessions, run `glab minder setup --agents opencode`.
OpenCode is added to them.
To stop capturing an agent, run `glab minder setup --uninstall`, then set up the agents you want again.

### Capture Claude Code sessions

Claude Code sessions are captured through hooks, which send the session after each reply when `glab` can sign in from the hook.
The background job sends anything the hooks missed.

To capture Claude Code sessions, run:

```shell
glab minder setup --agents claude-code
```

This command installs:

- A Stop hook and a SessionEnd hook in `~/.claude/settings.json`.
  The hooks send the session after every reply and mark it completed when the session ends.
- A background job that runs every 30 minutes.
  The job sends anything the hooks missed and marks sessions completed after 24 hours without activity.
  On macOS the job is a `launchd` agent, on Linux a `systemd` user timer.

Sessions that ended before you ran the command are not sent.

### Capture OpenCode sessions

OpenCode sessions are captured through a plugin, which sends the session each time OpenCode
finishes a reply. The background job sends anything the plugin missed.

To capture OpenCode sessions, run:

```shell
glab minder setup --agents opencode
```

This command installs:

- The background job.
- The plugin in either `~/.config/opencode/plugins/glab-govern.js` or in
  `$XDG_CONFIG_HOME/opencode/plugins/glab-govern.js` (when `XDG_CONFIG_HOME` is set).
  If a file that `glab` did not install already exists at that path, the command stops
  without changing anything. Remove or rename the file, then run the command again.

OpenCode loads the plugin for all your sessions, in every project.
Run `glab minder setup` again to keep the plugin up to date.

Sessions that ended before you ran the command are not sent.
OpenCode sessions are marked completed after 24 hours without activity.

### Capture Cursor and Codex sessions

`glab` does not install hooks for Cursor and Codex.
The background job finds their sessions by scanning `~/.cursor/projects` and `~/.codex/sessions`
every 30 minutes.

To capture Cursor and Codex sessions, run:

```shell
glab minder setup --agents codex,cursor
```

The job also sends sessions from before you ran the command, if they were active in the last 89 days
and belong to a project on a GitLab instance that `glab` is signed in to.
A session is marked completed after 24 hours without activity.
Codex sessions stored in a custom `CODEX_HOME` folder are not found.

To stop capturing Cursor and Codex sessions, run `glab minder setup --uninstall`, then set up the agents you want again.

### Verify the setup

The `glab minder doctor` command:

- Checks that `glab` is signed in to your default GitLab host and is in your `PATH`.
- Checks that the Claude Code hooks are in `~/.claude/settings.json` and that the GitLab API is reachable.
- Checks whether the OpenCode plugin is installed and up to date.
- Reports whether the background job is installed and how its last run went.
- For each failing check, describes how to fix it.

The last-run line lists:

- Projects where session capture is not enabled.
- Agent types that GitLab rejected.
- Cursor sessions that `glab` skipped.

The command reads only the global `~/.claude/settings.json`.
Hooks in a project's `.claude` folder are reported as missing, and the background job skips
Claude Code sessions while the global Stop hook is missing.

To send sessions now instead of waiting for the background job, run:

```shell
glab minder audit sync --all
```

## Data that is sent

For each session, `glab` sends:

- The prompts you type. Prompts over 8 KB are truncated. The first prompt also becomes the session's goal.
- Each tool call with its arguments, such as commands, file paths, and edits.
  Arguments over 8 KB are replaced with a marker.
- Each tool call's outcome, duration, output, and error message.
  The output includes command output and the contents of files the agent reads.
  Error messages are cut at 255 characters.
- The text, model, token usage, and finish reason of each response.
  The agent's thinking is not sent.
- When a session completes, a checksum of the transcript file.

A tool output or response text over 16 KB keeps only its first and last 8 KB,
or less if the event would otherwise exceed the GitLab limit of 32 KB for each event.
`glab` also sends the full size of the output or text.
GitLab 19.5 and earlier accept 10 KB for each event, so less of the content is kept.
`glab` 1.136.0 and earlier don't send tool output or the text of responses.

Before anything is sent, `glab` replaces common secret formats, such as tokens, API keys, and private keys,
with a marker such as `[REDACTED:gitlab_token]`.
This is best effort: other secrets in prompts, commands, or file contents are sent as they are.

To identify the computer, `glab` sends a hashed machine ID.

In GitLab 19.7 and later, to keep only the metadata of these events, such as tool names, outcomes, durations, sizes, and token counts,
set `external_agent_audit_event_content_enabled` to `false` for the top-level group with the
[groups API](../../api/groups.md#options-for-ai_settings_attributes).
GitLab then removes prompts, tool arguments, tool output, error messages, and response text
before it stores or streams the events.
Events that GitLab stored or streamed before you changed the setting keep their content.
For the fields of each event, see [activity events](ai-audit-events.md#activity-events-for-external-agents-connected-with-the-gitlab-cli).

Different agents record different details:

| Agent | Difference to Claude Code |
|-------|---------------------------|
| OpenCode | Prompts and responses are not sent. The first prompt still becomes the session's goal. A tool call's outcome and output are sent only if the call had finished when `glab` first sent it. |
| Codex | Every tool call's outcome is recorded as completed, with no error message, because Codex does not record whether it succeeded. Responses have no finish reason. The text of a response is sent with its token count, which Codex records later, so it is not sent if `glab` reads the response before its token count. |
| Cursor | Only prompts, tool calls, and the text of responses are sent, because Cursor records no tool results, token usage, models, or timestamps. Events are timed by the transcript's last modification. |

## View external agent sessions

Sessions from external agents appear on the AI Governance dashboard when the
 control is set to  (the default) or
:

- The  card shows the agent of each session.
  For example, **Cursor** or **Claude**.
- The  card shows a slice for each connected agent type.
- The summary tiles and the other cards count the sessions and tool calls alongside GitLab Duo Agent Platform
  sessions.

The sessions and their events are also listed in the AI audit event report:

- Claude Code sessions appear right after the first reply and are marked finished when you exit the agent.
  If the exit hook did not run, the background job marks the session finished after 24 hours without activity.
- OpenCode sessions appear right after the first reply and are marked finished after 24 hours without activity.
- Cursor and Codex sessions usually appear no later than 30 minutes after you use the agent,
  while the computer is on and you are signed in.
  On macOS, the first run of the background job is 30 minutes after setup.
  These sessions are marked finished after 24 hours without activity.
- Dashboard numbers update after a short delay.

## View connected agents

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267356) in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_connected_agents_tab`. Disabled by default.
- Feature flag [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277077) to `ai_governance_connected_agents` in GitLab 19.7. Disabled by default. Feature flag `ai_governance_connected_agents_tab` removed.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.
> This feature is available for testing, but not ready for production use.

The **Connected agents** tab lists each agent connection. A connection is an agent that a user
connected to a project with `glab` on one computer. For example, two users who connect Claude Code
to the same project appear as two rows. So does one user who connects it from two computers.

Prerequisites:

- You have the Owner role for the top-level group, or a custom role with the
  `read_agent_artifacts` ability.

To view connected agents:

1. In the top bar, select **Search or go to** and find your top-level group, or a project in it.
1. In the left sidebar, select **AI** > **Governance**.
1. Select the **Connected agents** tab.

For each connection, the tab shows:

| Column | Description |
|--------|-------------|
| **Agent** | The agent, for example Claude Code or Cursor. |
| **Connected by** | The user who connected the agent. |
| **Project** | The project the agent is connected to. Shown for groups only. |
| **First connected** | When the user first connected the agent to the project. |
| **Last active** | When `glab` last synced the connection, or **Never** if GitLab has no record of a sync. |
| **Sessions** | The number of sessions sent for the connection. Counts over 1,000 show as **1,000+**. |
| **Status** | **Revoked** if the connection was revoked. Otherwise, **Active** if `glab` synced the connection in the last 30 days, or if the connection is less than 30 days old and has not synced yet. **Inactive** for all other connections. |

Connections are listed by **Last active**, most recent first.
To show only some connections, filter by agent, user, or status.

## Stop capturing sessions

To stop capturing sessions, run:

```shell
glab minder setup --uninstall
```

This command removes the background job and the OpenCode plugin, and stops capturing Cursor and Codex sessions.
With `glab` 1.124.0 or later, it also removes the Claude Code hooks.
Other hooks in `~/.claude/settings.json` and other OpenCode plugins are not changed.

With an earlier `glab`, the Claude Code hooks stay in place.
To stop capturing Claude Code sessions, remove the two `glab govern audit sync` entries from the `hooks`
section of `~/.claude/settings.json`.
Without the Stop hook, the background job also skips Claude Code sessions.

Sessions already sent to GitLab stay on the dashboard.

## `glab minder` reference

The `setup`, `doctor`, and `audit` subcommands manage session capture. Except for
`glab minder update`, `glab` forwards other subcommands to the GitLab Endpoint Agent Platform
binary (`agent-client`). The binary runs only on Linux. This restriction does not apply to
`glab minder setup`, `glab minder doctor`, or `glab minder audit`, which run on both Linux and macOS.

### Flags and update command

`glab` handles these flags directly:

- `--install`: Install the binary without running it.
- `--update`: Check for and install updates to the binary. Equivalent to `glab minder update`.
- `--yes`: Skip confirmation prompts.

### Configuration keys

Use these `glab` configuration keys to control how `glab` uses `agent-client`:

- `minder_cli_auto_run`: Set to `true` to skip the run confirmation prompt.
- `minder_cli_auto_download`: Set to `true` to skip the download confirmation prompt.
- `minder_cli_binary_path`: Set to the path of a local binary to use instead of the managed binary.

### Environment variables

You can also set these environment variables:

- `GLAB_MINDER_CLI_BINARY_PATH`: Set to the path of a local binary to use instead of the managed binary.
  `glab` skips downloads, version checks, and updates for the local binary.
- `GLAB_MINDER_CLI_AUTO_DOWNLOAD`: Set to `true` to skip the download confirmation prompt.
- `GLAB_MINDER_CLI_AUTO_RUN`: Set to `true` to skip the run confirmation prompt.

To download and run the managed binary in a non-interactive environment such as CI,
set both `GLAB_MINDER_CLI_AUTO_DOWNLOAD` and `GLAB_MINDER_CLI_AUTO_RUN` to `true`.

### Examples

To install the GitLab Endpoint Agent Platform and configure its Claude Code hook, run:

```shell
glab minder install
glab minder hook claude-code
```

To show the binary version, run:

```shell
glab minder version
```

To install the managed binary without running it, use:

```shell
glab minder --install
```

To check for and install updates to the managed binary, run:

```shell
glab minder update
```

## Troubleshooting

| Problem | Cause | Resolution |
|---------|-------|------------|
| `glab minder doctor` reports a failed check. | The setup on this computer is incomplete. | Follow the fix that the check prints. |
| The last-run line of `glab minder doctor` says governance is not enabled for a project. | [AI Governance](settings.md#turn-on-ai-governance) or  is not turned on for the group, or the project is in a personal namespace on GitLab.com. GitLab reports this only when the `ai_governance_session_gate` feature flag is enabled. | Ask a group Owner or, on GitLab Self-Managed and GitLab Dedicated, an administrator to turn both settings on. Projects in a personal namespace on GitLab.com are not supported. |
| `glab minder audit sync --all` prints a `403 Forbidden` warning, or `glab minder doctor` shows it as the last run's error. | Your role on the project is below Developer, the group does not have GitLab Duo Agent Platform,  is turned off for the top-level group or the project is in a personal namespace on GitLab.com (both when the `ai_governance_session_gate` feature flag is disabled), or a group Owner revoked this computer's agent identity. For Claude Code and OpenCode in a fork checkout, the session went to the upstream project. | Check the role and the settings with a group Owner or, on GitLab Self-Managed and GitLab Dedicated, an administrator. In a fork checkout, run `glab repo set-default` and choose the project the sessions should go to. |
| A session appears, but has no events or tool calls. | **Store AI audit events** is turned off for the group or project. | Turn the setting on. You need the Owner or Security Manager role. Events from before the change are not recorded. |
| A session was sent, but is not on the dashboard. | The dashboard reads data that is processed in the background, or the filters exclude the session. | Set  to  or , check the date range, then wait a few minutes and reload the page. |
| A session is never sent, for example after the agent created a project. | The folder the agent ran in, such as your home folder, has no remote that points to a GitLab instance that `glab` is signed in to. `glab` sends a session to the project of that folder, not to projects that the agent creates, forks, or clones. | Start the agent in a clone of the GitLab project that the session is for. |
| A Cursor session is never sent. | `glab` could not confirm which folder the session ran in. This happens when the folder moved, when another folder's path differs only in punctuation (for example `code/cli-docs` and `code/cli/docs`), or when every file the session touched is outside the folder. It also happens when the folder has no `origin` remote. | Run `glab minder doctor` and read the "not synced" reason. Keep the folder where it was when the session ran, rename folders whose paths differ only in punctuation, and make sure the folder has an `origin` remote. |
| `glab minder doctor` says an agent type is not supported by GitLab yet. | GitLab did not accept that agent type when `glab` first found the session. Such sessions are never sent. | Sessions that `glab` finds after GitLab accepts the agent type are sent. If the message persists, contact GitLab Support. |

## Related topics

- [AI Governance Dashboard](governance-dashboard.md)
- [Audit AI events](ai-audit-events.md)
- [GitLab CLI](https://docs.gitlab.com/cli/)
