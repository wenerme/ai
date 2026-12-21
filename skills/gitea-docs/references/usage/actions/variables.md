---
date: "2024-04-10T22:21:00+08:00"
---

# Variables

## Environment variables

Use variables like `$CI` in scripts. Each `GITEA_*` and `GITHUB_*` pair has the same value.

| Name | Description | Example |
|---|---|---|
| `ACT` | `true` unless `runner.set_act_env: false` | `true` |
| `CI` | `true` by default | `true` |
| `GITEA_ACTION``GITHUB_ACTION` | Step `id` or index | `0` |
| `GITEA_ACTION_PATH``GITHUB_ACTION_PATH` | Composite action directory | `/var/run/act/actions/***` |
| `GITEA_ACTION_REF``GITHUB_ACTION_REF` | Action ref | `v4` |
| `GITEA_ACTION_REPOSITORY``GITHUB_ACTION_REPOSITORY` | Action owner and repository | `actions/checkout` |
| `GITEA_ACTIONS``GITHUB_ACTIONS` | Always `true` | `true` |
| `GITEA_ACTIONS_RUNNER_VERSION` | Runner version | `v5.2.4` |
| `GITEA_ACTOR``GITHUB_ACTOR` | Original actor's username | `alice` |
| `GITEA_ACTOR_ID``GITHUB_ACTOR_ID` | Original actor's ID | `1` |
| `GITEA_API_URL``GITHUB_API_URL` | REST API URL | `https://gitea.example.com/api/v1` |
| `GITEA_BASE_REF``GITHUB_BASE_REF` | Target branch for pull requests and reviews | `main` |
| `GITEA_DOCKER_WORKSPACE` | Docker workspace for bind mounts like `${GITEA_DOCKER_WORKSPACE:-.}/data:/app/data` | `/var/lib/docker/volumes/GITEA-ACTIONS-TASK-42-***/_data` |
| `GITEA_ENV``GITHUB_ENV` | Environment file for later steps | `/var/run/act/workflow/envs.txt` |
| `GITEA_EVENT_NAME``GITHUB_EVENT_NAME` | Trigger event | `push` |
| `GITEA_EVENT_PATH``GITHUB_EVENT_PATH` | Event payload JSON file | `/var/run/act/workflow/event.json` |
| `GITEA_GRAPHQL_URL``GITHUB_GRAPHQL_URL` | Empty | _(empty)_ |
| `GITEA_HEAD_REF``GITHUB_HEAD_REF` | Source branch for pull requests and reviews | `feature-branch` |
| `GITEA_JOB``GITHUB_JOB` | Current job ID | `build` |
| `GITEA_OUTPUT``GITHUB_OUTPUT` | Step output file | `/var/run/act/workflow/outputcmd.txt` |
| `GITEA_PATH``GITHUB_PATH` | File for extending `PATH` in later steps | `/var/run/act/workflow/pathcmd.txt` |
| `GITEA_REF``GITHUB_REF` | Full event ref | `refs/heads/main` |
| `GITEA_REF_NAME``GITHUB_REF_NAME` | Short ref name | `main` |
| `GITEA_REF_PROTECTED``GITHUB_REF_PROTECTED` | `true` for protected branches and tags | `true` |
| `GITEA_REF_TYPE``GITHUB_REF_TYPE` | `branch` (including pull request refs), `tag` or `commit` | `branch` |
| `GITEA_REPOSITORY``GITHUB_REPOSITORY` | Repository owner and name | `owner/repo` |
| `GITEA_REPOSITORY_ID``GITHUB_REPOSITORY_ID` | Repository ID | `123` |
| `GITEA_REPOSITORY_OWNER``GITHUB_REPOSITORY_OWNER` | Owner name | `owner` |
| `GITEA_REPOSITORY_OWNER_ID``GITHUB_REPOSITORY_OWNER_ID` | Owner ID | `45` |
| `GITEA_RETENTION_DAYS``GITHUB_RETENTION_DAYS` | Artifact retention in days (empty for unlimited) | `90` |
| `GITEA_RUN_ATTEMPT``GITHUB_RUN_ATTEMPT` | Run attempt, starting at 1 | `1` |
| `GITEA_RUN_ID``GITHUB_RUN_ID` | Instance-wide run ID | `1234` |
| `GITEA_RUN_NUMBER``GITHUB_RUN_NUMBER` | Repository-wide run number, starting at 1 | `42` |
| `GITEA_SERVER_URL``GITHUB_SERVER_URL` | Gitea instance URL | `https://gitea.example.com` |
| `GITEA_SHA``GITHUB_SHA` | Triggering commit SHA | `a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2` |
| `GITEA_STATE``GITHUB_STATE` | Step state file | `/var/run/act/workflow/statecmd.txt` |
| `GITEA_STEP_SUMMARY``GITHUB_STEP_SUMMARY` | Job summary file | `/var/run/act/workflow/step-summary-0.md` |
| `GITEA_TRIGGERING_ACTOR``GITHUB_TRIGGERING_ACTOR` | Username that started this attempt | `alice` |
| `GITEA_WORKFLOW``GITHUB_WORKFLOW` | Workflow `name`, empty if omitted | `CI` |
| `GITEA_WORKFLOW_SHA``GITHUB_WORKFLOW_SHA` | Workflow commit SHA | `a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2` |
| `GITEA_WORKSPACE``GITHUB_WORKSPACE` | Default working directory | `/workspace/owner/repo` |
| `TRACEPARENT` | W3C trace context for [traced jobs](/runner/monitoring/#opentelemetry) | `00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01` |
| `TRACESTATE` | Vendor data for `TRACEPARENT` | `rojo=00f067aa0ba902b7` |

### Runner environment variables

| Name | Description | Example |
|---|---|---|
| `ImageOS` | Job image OS and release | `ubuntu24` |
| `RUNNER_ARCH` | Runner architecture | `X64` |
| `RUNNER_DEBUG` | `1` for `ACTIONS_STEP_DEBUG=true` in `runner.envs`, a secret or, if no secret exists, a variable | `1` |
| `RUNNER_ENVIRONMENT` | Always `self-hosted` | `self-hosted` |
| `RUNNER_NAME` | Runner name | `my-runner` |
| `RUNNER_OS` | Runner operating system | `Linux` |
| `RUNNER_TEMP` | Runner temp directory | `/tmp` |
| `RUNNER_TOOL_CACHE` | Tool cache directory | `/opt/hostedtoolcache` |
| `RUNNER_WORKSPACE` | Parent of `GITEA_WORKSPACE` | `/workspace/owner` |

### Internal environment variables

| Name | Description | Example |
|---|---|---|
| `ACTIONS_CACHE_URL` | Actions cache URL | `http://192.168.1.10:8088/` |
| `ACTIONS_ID_TOKEN_REQUEST_TOKEN` | OIDC request token with `id-token: write` | `***` |
| `ACTIONS_ID_TOKEN_REQUEST_URL` | OIDC request URL with `id-token: write` | `https://gitea.example.com/api/actions/oidc/token?` |
| `ACTIONS_RESULTS_URL` | Artifact storage URL | `https://gitea.example.com` |
| `ACTIONS_RUNTIME_TOKEN` | Actions pipeline API token | `***` |
| `ACTIONS_RUNTIME_URL` | Actions pipeline API URL | `https://gitea.example.com/api/actions_pipeline/` |

## Context variables

Use `${{ gitea.<name> }}` or `${{ github.<name> }}` in expressions.

| Name | Description | Example |
|---|---|---|
| `gitea.action``github.action` | Step `id` or index | `0` |
| `gitea.action_path``github.action_path` | Composite action directory | `/var/run/act/actions/***` |
| `gitea.action_ref``github.action_ref` | Action ref | `v4` |
| `gitea.action_repository``github.action_repository` | Action owner and repository | `actions/checkout` |
| `gitea.action_status``github.action_status` | Empty | _(empty)_ |
| `gitea.actor``github.actor` | Original actor's username | `alice` |
| `gitea.actor_id``github.actor_id` | Original actor's ID | `1` |
| `gitea.api_url``github.api_url` | REST API URL | `https://gitea.example.com/api/v1` |
| `gitea.base_ref``github.base_ref` | Target branch for pull requests and reviews | `main` |
| `gitea.env``github.env` | Environment file for later steps | `/var/run/act/workflow/envs.txt` |
| `gitea.event``github.event` | [Event payload](#event-payload) | `{...}` |
| `gitea.event_name``github.event_name` | Trigger event | `push` |
| `gitea.event_path``github.event_path` | Event payload JSON file | `/var/run/act/workflow/event.json` |
| `gitea.head_ref``github.head_ref` | Source branch for pull requests and reviews | `feature-branch` |
| `gitea.job``github.job` | Current job ID | `build` |
| `gitea.ref``github.ref` | Full event ref | `refs/heads/main` |
| `gitea.ref_name``github.ref_name` | Short ref name | `main` |
| `gitea.ref_protected``github.ref_protected` | `true` for protected branches and tags | `true` |
| `gitea.ref_type``github.ref_type` | `branch` (including pull request refs), `tag` or `commit` | `branch` |
| `gitea.path``github.path` | File for extending `PATH` in later steps | `/var/run/act/workflow/pathcmd.txt` |
| `gitea.repository``github.repository` | Repository owner and name | `owner/repo` |
| `gitea.repository_id``github.repository_id` | Repository ID | `123` |
| `gitea.repository_owner``github.repository_owner` | Owner name | `owner` |
| `gitea.repository_owner_id``github.repository_owner_id` | Owner ID | `45` |
| `gitea.repositoryUrl``github.repositoryUrl` | Repository web URL | `https://gitea.example.com/owner/repo` |
| `gitea.retention_days``github.retention_days` | Artifact retention in days (empty for unlimited) | `90` |
| `gitea.run_id``github.run_id` | Instance-wide run ID | `1234` |
| `gitea.run_number``github.run_number` | Repository-wide run number, starting at 1 | `42` |
| `gitea.run_attempt``github.run_attempt` | Run attempt, starting at 1 | `1` |
| `gitea.secret_source``github.secret_source` | Always `Actions` | `Actions` |
| `gitea.server_url``github.server_url` | Gitea instance URL | `https://gitea.example.com` |
| `gitea.sha``github.sha` | Triggering commit SHA | `a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2` |
| `gitea.token``github.token` | [Job token](token-permissions.md) (`secrets.GITEA_TOKEN`) | `***` |
| `gitea.triggering_actor``github.triggering_actor` | Username that started this attempt | `alice` |
| `gitea.workflow``github.workflow` | Workflow `name` in steps, filename in `run-name`, `concurrency` and `jobs.<job_id>.if` | `CI` |
| `gitea.workflow_sha``github.workflow_sha` | Workflow commit SHA | `a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2` |
| `gitea.workspace``github.workspace` | Default working directory and `checkout` destination | `/workspace/owner/repo` |
| `gitea.gitea_default_actions_url` | Default action download URL | `https://github.com` |

### Event payload

Read the webhook payload in `gitea.event` or as JSON at `gitea.event_path`.
Fields depend on `gitea.event_name`. Missing fields return an empty value, as in `${{ gitea.event.pull_request.number }}` on `push`.

#### Common fields

| Name | Description | Example |
|---|---|---|
| `gitea.event.action` | [Event activity type](faq.md#what-workflow-trigger-events-does-gitea-support) | `opened` |
| `gitea.event.repository.full_name` | Repository owner and name | `owner/repo` |
| `gitea.event.repository.default_branch` | Default branch | `main` |
| `gitea.event.repository.private` | `true` for private repositories | `false` |
| `gitea.event.repository.html_url` | Repository web URL | `https://gitea.example.com/owner/repo` |
| `gitea.event.sender.login` | Sender's username (`sender.username`) | `alice` |

#### Event-specific fields

| Name | Events | Description | Example |
|---|---|---|---|
| `gitea.event.schedule` | `schedule` | Cron expression | `*/5 * * * *` |
| `gitea.event.inputs.<name>` | `workflow_dispatch`, `workflow_call` | Raw input (use `${{ inputs.<name> }}` for defaults) | `true` |
| `gitea.event.workflow` | `workflow_dispatch` | Dispatched workflow filename | `ci.yaml` |
| `gitea.event.ref` | `push`, `create`, `delete`, `workflow_dispatch` | Event ref (full ref for `create` and `delete`) | `refs/heads/main` |
| `gitea.event.ref_type` | `create`, `delete` | `branch` or `tag` | `tag` |
| `gitea.event.before``gitea.event.after` | `push` | Commit SHAs before and after the push | `a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2` |
| `gitea.event.commits` | `push` | Pushed commits with `id`, `message`, `url`, `author`, `added`, `removed` and `modified` | `[{...}]` |
| `gitea.event.head_commit.message` | `push` | Latest commit message | `fix: broken link` |
| `gitea.event.total_commits` | `push` | Pushed commit count | `3` |
| `gitea.event.compare_url` | `push` | Comparison URL for `before` and `after` | `https://gitea.example.com/owner/repo/compare/a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2...f6e5d4c3b2a1f6e5d4c3b2a1f6e5d4c3b2a1f6e5` |
| `gitea.event.pusher.login` | `push` | Pusher's username | `alice` |
| `gitea.event.forkee.full_name` | `fork` | Original repository's owner and name | `alice/repo` |
| `gitea.event.page` | `gollum` | Wiki page name | `Home` |
| `gitea.event.number` | `issues`, `pull_request`, `pull_request_target`, `pull_request_review`, `pull_request_review_comment` | Issue or pull request number | `386` |
| `gitea.event.issue.number``gitea.event.issue.title``gitea.event.issue.body``gitea.event.issue.state``gitea.event.issue.labels``gitea.event.issue.user.login` | `issues`, `issue_comment` | Issue details | `Fix typo in README` |
| `gitea.event.comment.body` | `issue_comment` | Comment text | `LGTM` |
| `gitea.event.is_pull` | `issue_comment` | `true` for pull request comments | `true` |
| `gitea.event.pull_request.number``gitea.event.pull_request.title``gitea.event.pull_request.body``gitea.event.pull_request.draft``gitea.event.pull_request.merged``gitea.event.pull_request.state``gitea.event.pull_request.labels``gitea.event.pull_request.user.login` | `pull_request`, `pull_request_target`, `pull_request_review`, `pull_request_review_comment` | Pull request details | `Add caching to CI` |
| `gitea.event.pull_request.head.ref``gitea.event.pull_request.head.sha``gitea.event.pull_request.head.repo.full_name` | `pull_request`, `pull_request_target`, `pull_request_review`, `pull_request_review_comment` | Source branch, commit and repository | `feature-branch` |
| `gitea.event.pull_request.base.ref``gitea.event.pull_request.base.sha` | `pull_request`, `pull_request_target`, `pull_request_review`, `pull_request_review_comment` | Target branch and commit | `main` |
| `gitea.event.review.type` | `pull_request_review`, `pull_request_review_comment` | `pull_request_review_approved`, `pull_request_review_rejected` or `pull_request_review_comment` | `pull_request_review_approved` |
| `gitea.event.review.content` | `pull_request_review`, `pull_request_review_comment` | Review text | `Ship it` |
| `gitea.event.changes.title.from``gitea.event.changes.body.from` | `issues`, `issue_comment`, `pull_request` | Value before the edit | `Old title` |
| `gitea.event.release.tag_name``gitea.event.release.name``gitea.event.release.body``gitea.event.release.draft``gitea.event.release.prerelease` | `release` | Release details | `v1.2.3` |
| `gitea.event.package.name``gitea.event.package.type``gitea.event.package.version` | `registry_package` | Package details | `gitea` |
| `gitea.event.workflow_run.id``gitea.event.workflow_run.event``gitea.event.workflow_run.status``gitea.event.workflow_run.conclusion``gitea.event.workflow_run.head_branch``gitea.event.workflow_run.head_sha` | `workflow_run` | Workflow run details | `success` |

## User-defined variables

Create variables in instance, user, organization or repository settings. Follow the [secret naming rules](secrets.md#naming-your-secrets).
Use `${{ vars.VARIABLE_NAME }}` in workflows. Gitea stores names in uppercase.

Repository variables override user or organization variables, which override instance variables.
