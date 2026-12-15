# Troubleshooting the GitLab Duo Agent Platform

Troubleshoot common issues with the GitLab Duo Agent Platform, including flows, permissions, and push rule configuration.

If you are working with the GitLab Duo Agent Platform,
you might encounter the following issues.

## View logs

After a flow is created, you can view the flow's session by going to **AI** > **Sessions**.

The **Details** tab shows a link to the CI/CD job logs.
These logs can contain troubleshooting information.

## Flows not visible in the UI

If you are trying to run a flow but it's not visible in the GitLab UI:

1. Ensure you have at least the Developer role in the project.
1. Ensure GitLab Duo is [turned on and flows are allowed to execute](../gitlab_duo/turn_on_off.md).
1. Ensure the group you are in has been given permission [to use flows](../../administration/gitlab_duo/configure/access_control.md).

1. If it still does not work:
   1. Disable the affected flow in the top-level group and save the configuration.
   1. Enable the affected flow in the top-level group and save the configuration.
   1. Wait a few minutes for the setting to propagate across your groups.

## Insufficient permissions to create a new pipeline for imported projects

If you are trying to run foundational flows in an imported project or a project created from a template,
you might get the error: `Error in creating workload: Insufficient permissions to create a new pipeline`.

To fix this issue:

1. Go to the GitLab Duo settings of the top-level group:
   - On GitLab.com, select  > , then select .
   - On GitLab Self-Managed, select  >  and expand .
1. Under , in the  list, clear the checkbox for each flow
   you want to turn on, and select .
1. Go back to the GitLab Duo settings, select the same checkboxes, and select .
1. Wait a few minutes for the setting to propagate across projects in the group.

## Error: `Your request was valid but Workflow failed to complete it`

Flows require the project repository to have at least one commit.
If you run a flow in a project with no commits, you get the error:
`Your request was valid but Workflow failed to complete it. Please try again.`

This error occurs because the flow cannot find the default branch
in a repository with no commits.

To fix this issue, push an initial commit to the project before you run a flow.
For example, add a `README.md` file.

## Error: `Workflow could not use your token to connect to your GitLab instance`

When you use the GitLab Duo Agent Platform in the GitLab Duo CLI or your IDE, you might get the error:
`Workflow could not use your token to connect to your GitLab instance.`

This issue can occur when:

- You are using a GitLab Duo Agent Platform trial.
- You selected a frontier model that is not included in trials.
- You are using an earlier version of the GitLab Duo CLI or your editor extension.

To resolve this issue, either:

- Select another available model. For more information, see
  [model selection](model_selection.md#select-a-model-for-a-feature).
- [Buy GitLab Credits](../../subscriptions/gitlab_credits.md#buy-gitlab-credits).

To get a more detailed error message, update the GitLab Duo CLI or your editor extension to the latest version.

For more information, see [GitLab Duo Agent Platform trials](../../subscriptions/free_trials.md#gitlab-duo-agent-platform-trials).

## Session is stuck in created state

If a session for your flow does not start:

- Ensure push rules are configured.

### Configure push rules to allow a service account

In the GitLab UI, foundational flows use a service account that:

- Creates commits with its own email address.
- Creates a [workload pipeline](../../ci/pipelines/pipeline_types.md#workload-pipeline).

Prerequisites:

- Administrator access.

To configure push rules for a project:

1. Find the email address associated with the service account:
   1. In the upper-right corner, select **Admin**.
   1. In the left sidebar, select **Instance overview** > **Users** and search for the account associated with the flow.
      The account follows the pattern `duo-[flow-name]-[top-level-group-name]`.
   1. Locate the service account user and copy the email address.

1. Allow the email address to push to the project:
   1. In the top bar, select **Search or go to** and find your project.
   1. Select **Settings** > **Repository**.
   1. Expand **Push rules**.
   1. In **Commit author's email**, add a regular expression that allows the email address you just copied.
   1. Select **Save push rules**.

1. Allow the `duo/` and `duo-developer-backup/` branch prefixes:
   1. In the **Push rules** section, find **Branch name**.
   1. Add a regular expression that allows branches starting with `duo/fix/`, `duo/feature/`,
      `duo/update/`, `duo/refactor/`, or `duo/docs/`.
      The Developer Flow also pushes a `duo-developer-backup/` branch before it force-pushes,
      so allow that prefix too.
      For example: `^(duo/(fix|feature|update|refactor|docs)/.*|duo-developer-backup/.*)`
   1. Select **Save push rules**.

To create push rules for the instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Push rules**.
1. Follow the previous steps to allow **Commit author's email** and **Branch name**.
1. Select **Save push rules**.

## A flow's job or session fails to start

If a job for a flow never starts, or the job is stuck at `Starting job`, no runner is available to
pick up the job. While the job waits for a runner, the session page (**AI** > **Sessions**) shows
`Starting job` and no alert. The session fails when the job fails. GitLab fails the job when it
drops a job that no runner picks up (`stuck_or_timeout_failure`), or when a project or subgroup
runner with the `gitlab--duo` tag takes the job (`Duo Workflow cannot run on this runner`).
In both cases, the `Session failed to start` alert appears.

If the job fails right away with no job log, check the runner scope requirement in the following list.

Flows run on runners that meet the following requirements:

- The runner has the `gitlab--duo` tag.
- The runner uses an executor that supports Docker images, like `docker`,
  `docker-autoscaler`, or `kubernetes`. The `shell` executor is not supported.
- The runner is an instance runner or a group runner assigned to the top-level group.

The `duo_runner_restrictions` feature flag is on by default.
With the flag on, a project or subgroup runner that has the `gitlab--duo` tag
can take the flow job.
GitLab then fails the job with the status `Duo Workflow cannot run on this runner`,
shows `Duo Agent Platform cannot run on this runner` on the job page, and writes no job log.
GitLab does not offer the job to another runner.

To resolve this issue:

1. On GitLab.com, confirm that [hosted runners](../../ci/runners/hosted_runners/_index.md)
   are turned on for the project. Hosted runners meet all of the requirements by default.
1. If you use your own runners, confirm that at least one runner meets the requirements:
   1. In the top bar, select **Search or go to** and find your project or top-level group.
   1. In the left sidebar:
      - For a group, select **Build** > **Runners**.
      - For a project, select **Settings** > **CI/CD**, then expand **Runners**.
   1. Confirm that a runner with the `gitlab--duo` tag is online.
1. Optional. [Verify the runner configuration](flows/execution/_index.md#verify-the-runner-configuration)
   from project settings, which checks the tag, executor, and scope together.
1. If a project runner or a subgroup runner has the `gitlab--duo` tag, remove the tag.
   On GitLab Self-Managed, you can also turn off the `duo_runner_restrictions` feature flag.
   A job that already failed stays failed, so run the flow again.
1. If no runner meets the requirements, [configure a runner to execute flows](flows/execution/_index.md#configure-runners-to-execute-flows).

If a runner meets all of the requirements but jobs still do not start, check the following:

- The namespace has used all of its [compute minutes](../../ci/pipelines/instance_runner_compute_minutes.md#enforcement),
  which also removes access to hosted runners. A used-up quota can therefore look like a runner
  availability problem.
- The top-level group [restricts access by IP address](../group/access_and_permissions.md#restrict-group-access-by-ip-address).
  Hosted runners use dynamic IP addresses that cannot be added to an allowlist, so they cannot run
  flows for that group. Instead, configure your own runner at the top-level group.

## Error: `Something went wrong while requesting a review from GitLab Duo`

In GitLab 18.8 and earlier, this error message appears for Code Review Flow failures.
The following are the common root causes:

- The foundational flow service account was not created.
- The group membership lock is preventing the service account from being added to projects.
- You belong to multiple GitLab Duo namespaces and no default namespace is set.

In GitLab 18.9 and later, more specific error messages appear instead.
For more information, see [troubleshooting Code Review Flow](flows/foundational_flows/code_review/troubleshooting.md).

### Foundational flow service account not created

If a foundational flow is turned on but not working, the service account for the
top-level group might not have been created successfully.

To check whether the service account exists:

1. In the top bar, select **Search or go to** and find your top-level group.
1. In the left sidebar, select **Settings** > **Service Accounts**.
1. Look for an account named `duo-[flow-name]-[top-level-group-name]`.

If the account is missing, `CascadeSyncFoundationalFlowsWorker` might have failed to create it.
To verify the account is missing, check the Sidekiq logs for the following error:

```json
{
  "severity": "ERROR",
  "meta.caller_id": "Ai::Catalog::Flows::CascadeSyncFoundationalFlowsWorker",
  "message": "Cannot obtain an exclusive lease. There must be another instance already in execution.",
  "lease_key": "sidekiq:concurrency_limit:{ai/catalog/flows/cascade_sync_foundational_flows_worker}",
  "lease_timeout": 600
}
```

To resolve this issue, [turn off foundational flows](flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off) and turn them back on after 10 minutes.

### Group membership locked

If [membership is locked](../group/access_and_permissions.md#prevent-members-from-being-added-to-projects-in-a-group) for the top-level group, foundational flows silently fail because the service account cannot be
added to the required projects.

To resolve this issue:

1. In the top bar, select **Search or go to** and find your top-level group.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Permissions and group features**.
1. Clear the **Users cannot be added to projects in this group** checkbox, then select **Save changes**.
1. [Turn off foundational flows](flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off), then select **Save changes**.
1. Turn the foundational flows back on, then select **Save changes**.
1. Select the **Users cannot be added to projects in this group** checkbox, then select
   **Save changes**.

### Default GitLab Duo namespace not set

In GitLab 18.3 and later, when you belong to multiple GitLab Duo namespaces and
no default namespace is set, the GitLab Duo Agent Platform is turned off.

In GitLab 18.8 and earlier, you might see the following error message:

```plaintext
Something went wrong while requesting a review from GitLab Duo.
```

In GitLab 18.9 and later, you might get a namespace-related error.

To resolve this issue, [set a default GitLab Duo namespace](../profile/preferences.md#set-a-default-gitlab-duo-namespace).

## Service account remains a project member after foundational flows are turned off

After you turn off foundational flows, the service account for a flow might remain a member of projects in the group.

In GitLab 19.5.10, 19.6.3, and 19.7, GitLab removes the service account from projects
when you turn off foundational flows.
In earlier versions, the service account remains a member of the projects.

In some cases, the service account remains a member of a project in these versions too.
For example, GitLab cannot remove the service account if the flow was turned off
for the top-level group in an earlier version.

A remaining membership does not show that the service account accessed the project.
To check for activity, see [investigate activity by a service account](composite_identity.md#investigate-activity-by-a-service-account).

To check whether the service account is a member of a project:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Manage** > **Members**.
1. Search for the service account username, similar to `duo-<flow_name>-<top_level_group_name>`.
1. In the **Source** column, check where the membership comes from.

GitLab adds foundational flow service accounts as direct members of each project.
If the **Source** column shows a parent group, someone added the service account to that group.
Remove the service account from that group.

To remove the service account, [remove the member from each project](../project/members/_index.md#remove-a-member-from-a-project).
GitLab adds the service account to the project again when you turn on the flow again or when the flow runs in the project.

You can also [delete the service account](../profile/service_accounts.md#delete-a-service-account) from the top-level group.
Before you delete the service account, collect any data you need.

## Error: `SSL certificate OpenSSL verify result: unable to get local issuer certificate (20)`

On GitLab Self-Managed instances that use custom or self-signed CA certificates, this message might display
when a `git` command in a CI/CD job script runs without your CA, because the job image does not trust the CA
and `GIT_SSL_CAINFO` is not set.

If the runner trusts your CA through its `tls-ca-file` setting or its host certificate store,
`get_sources` succeeds.
In a flow, the job script hides this message,
and GitLab Duo CLI reports `UNABLE_TO_VERIFY_LEAF_SIGNATURE` instead.

To resolve this issue when the
[sandbox is not applied](environment_sandbox.md#when-the-sandbox-is-applied),
set the `GIT_SSL_CAINFO` environment variable at the runner level
in the [`config.toml`](https://docs.gitlab.com/runner/configuration/advanced-configuration/) file.
Then mount the CA certificate into the container:

```toml
[[runners]]
  environment = ["GIT_SSL_CAINFO=/etc/gitlab-runner/certs/ca.crt"]
  [runners.docker]
    volumes = ["/path/to/your/ca-bundle.crt:/etc/gitlab-runner/certs/ca.crt:ro"]
```

Replace `/path/to/your/ca-bundle.crt` with the path to your CA certificate bundle on the runner host.
The file must be a PEM-formatted CA bundle that contains your root CA and any intermediate certificates.

You might expect to set this as a CI/CD variable, but custom CI/CD variables are
[not available](flows/execution/execution-variables.md#custom-cicd-variables) in GitLab Duo Agent Platform jobs.
You also cannot set it as a [flow variable](flows/custom.md#manage-flow-variables),
because keys that start with `GIT_` or `NODE_` are reserved.
You must use the runner's `config.toml` `environment` directive instead.

To connect GitLab Duo CLI to your GitLab instance over a custom CA, add `NODE_EXTRA_CA_CERTS`
to the same `environment` line:

```toml
[[runners]]
  environment = [
    "GIT_SSL_CAINFO=/etc/gitlab-runner/certs/ca.crt",
    "NODE_EXTRA_CA_CERTS=/etc/gitlab-runner/certs/ca.crt"
  ]
  [runners.docker]
    volumes = ["/path/to/your/ca-bundle.crt:/etc/gitlab-runner/certs/ca.crt:ro"]
```

The GitLab Duo CLI runs inside the Anthropic Sandbox Runtime (SRT), which starts with an
empty environment. When the following certificate, proxy, and locale variables are set in the job,
they are forwarded into the sandbox:

- `NODE_EXTRA_CA_CERTS`
- `HTTP_PROXY`, `HTTPS_PROXY`, and `NO_PROXY`
- The lowercase equivalents `http_proxy`, `https_proxy`, and `no_proxy`
- `LANG` and `LC_ALL`, so the sandbox keeps the locale of the image

Set these variables in the runner's `environment` directive, or export them in the
`setup_script` of your `agent-config.yml` file. Other variables are not forwarded.

In GitLab 19.4 and earlier, the sandbox does not forward these variables, so neither route reaches it.
In GitLab 19.5 and later, the sandbox forwards them.

These variables apply to all Node.js network traffic in the sandbox, not only to
connections to your GitLab instance. `NODE_EXTRA_CA_CERTS` points to a file, so mount the
CA certificate into the container as shown earlier.

`NODE_TLS_REJECT_UNAUTHORIZED` is not forwarded, because setting it to `0` turns off TLS
verification. Use `NODE_EXTRA_CA_CERTS` instead.

When the sandbox is not applied, the runner's `environment` also reaches the tools the flow runs:

- `git` reads `GIT_SSL_CAINFO`.
- `glab` reads `SSL_CERT_FILE` or `CA_CERT`.
- `curl` reads `SSL_CERT_FILE` or `CURL_CA_BUNDLE`.

When the sandbox is applied, the job log shows `SRT sandbox test successful`.
`GIT_SSL_CAINFO` and `SSL_CERT_FILE` are not forwarded into it, so `git`, `glab`, and `curl`
fail with certificate errors even when GitLab Duo CLI connects.

To fix these errors, add your CA to the image's system trust store:

- Mount a read-only PEM bundle with the image's root certificates and your CA at the image's
  bundle path. The default image uses `/etc/pki/ca-trust/extracted/pem/tls-ca-bundle.pem`.
- Build an image with your CA in its trust store.
- If the job runs as root, as the default image does, mount your CA file into the container.
  Then, in the `setup_script` of your `agent-config.yml` file, copy it to
  `/etc/pki/ca-trust/source/anchors/` and run `update-ca-trust`.

With the sandbox applied, also use a DNS name for the GitLab `external_url`, not an IP address.
With an IP address, GitLab Duo CLI fails to connect over WebSocket with a hostname mismatch error,
even when the certificate's subject alternative name covers the IP address.

For GitLab Duo CLI certificate configuration,
see [certificate errors](../gitlab_duo_cli/use.md#certificate-errors).

## Connection fails with WebSocket error `1006` or `404`

The GitLab Duo CLI, the GitLab Language Server, and IDE clients (GitLab for VS Code, the GitLab Duo plugin for JetBrains IDEs, and GitLab for Visual Studio)
connect to the GitLab Duo Agent Platform over a WebSocket connection.
When this connection fails, the client logs one of the following errors:

- `1006`: The WebSocket closed abnormally, without a close handshake.
- `404`: The client cannot reach the following WebSocket endpoints:
  - For GitLab Duo Non-Agentic: `/-/cable`.
  - For GitLab Duo Agent Platform: `wss://\<instance\>/api/v4/ai/duo_workflows/ws`.

These errors usually occur when a custom Certificate Authority (CA), an HTTP proxy, a TLS-inspection proxy,
or a mutual TLS (mTLS) proxy on your network interferes with the connection.
To resolve this issue, work through the following causes.

### Custom CA certificate

If your network uses a custom or self-signed CA certificate, the client cannot verify the connection to your GitLab instance.
Configure the certificate for your client:

- For the GitLab Duo CLI, set the `NODE_EXTRA_CA_CERTS` environment variable to the path of your CA certificate.
- For IDE clients, the GitLab Language Server manages the certificate.
  For JetBrains IDEs, see [certificate errors](../../editor_extensions/jetbrains_ide/jetbrains_troubleshooting.md#certificate-errors).
  For VS Code, see [errors with custom certificates](../../editor_extensions/visual_studio_code/troubleshooting.md#errors-with-custom-certificates).

### HTTP proxy

If your network requires an HTTP proxy, configure the proxy for your client:

- For the GitLab Duo CLI, set the `HTTP_PROXY`, `HTTPS_PROXY`, and `NO_PROXY` environment variables.
- For IDE clients, [configure the Language Server to use a proxy](../../editor_extensions/language_server/_index.md#configure-the-language-server-to-use-a-proxy).

### WebSocket traffic blocked

If you see a `404` error, or `HTTP/1.1` responses instead of `/-/cable` WebSocket endpoints in your logs,
your GitLab instance might block inbound WebSocket connections.
Ask your administrator to [allow WebSocket traffic to your GitLab instance](../../administration/gitlab_duo/configure/_index.md#allow-inbound-connections-from-clients-to-the-gitlab-instance).

### mTLS or TLS-inspection proxy

If your network routes traffic through a TLS-inspection (SSL-interception) proxy,
configure both of the following:

- Set the `HTTPS_PROXY` environment variable to your proxy URL.
- Add the proxy's [CA certificate](#custom-ca-certificate).

The GitLab Duo CLI, the GitLab Duo plugin for JetBrains IDEs, and GitLab for Visual Studio
have one known issue. If the proxy URL uses `https://`, the WebSocket connection fails.
Use an `http://` proxy URL if possible.

GitLab for VS Code is not affected.

## Troubleshooting in your IDE

If you encounter an issue while working with the GitLab Duo Agent Platform in your IDE, start by
ensuring that GitLab Duo is on and that you are properly connected.

- You meet the GitLab Duo Agent Platform [prerequisites](_index.md#prerequisites).
- Admin mode is [disabled](../../administration/settings/sign_in_restrictions.md#turn-off-admin-mode-for-your-session).
- Your project is in a [group namespace](../namespace/_index.md).
- You have a [default GitLab Duo namespace](../profile/preferences.md#namespace-resolution-in-your-local-environment)
  set or have a project open that has GitLab Duo access.

For further support, see the troubleshooting page for your extension and IDE:

- [GitLab for VS Code](../../editor_extensions/visual_studio_code/troubleshooting.md#gitlab-duo)
- [GitLab Duo plugin for JetBrains IDEs](../../editor_extensions/jetbrains_ide/jetbrains_troubleshooting.md)
- [GitLab for Visual Studio](../../editor_extensions/visual_studio/visual_studio_troubleshooting.md)

## Run the configuration diagnostic script

If you cannot identify the cause of a GitLab Duo Agent Platform issue from the related
feature documentation, run the diagnostic script to check your configuration.

The script checks the full configuration chain required for GitLab Duo Agent Platform features:

- License validity and plan.
- Instance-level GitLab Duo settings.
- CI/CD runners with the `gitlab--duo` tag.
- Namespace and project GitLab Duo settings.
- Foundational flows and their service accounts.
- Feature availability, such as Code Review Flow availability and automatic review settings.

> [!warning]
> This script reads configuration data only and does not modify any settings.
> The output may contain internal configuration details.
> Sanitize the output before sharing it with support.

Prerequisites:

- GitLab 18.8 or later

To run the diagnostic script in GitLab 19.0 or later:

- Run the built-in `gitlab:duo:verify_setup` [Rake task](../../administration/raketasks/_index.md).
  Replace `<group/project>` with the full path to the project, for example `gitlab-org/gitlab`.

  For example:

  ```shell
  sudo gitlab-rake "gitlab:duo:verify_setup[<group/project>]"
  ```

To run the diagnostic script in GitLab 18.8 to GitLab 18.11:

### Linux package (Omnibus)

1. Download [`verify_setup.rb`](https://gitlab.com/gitlab-org/gitlab/-/raw/master/ee/lib/gitlab/duo/administration/verify_setup.rb).
1. Copy the `verify_setup.rb` file to your GitLab server.
1. Run the script.
   Replace `<group/project>` with the full path to the project, for example `gitlab-org/gitlab`.

   ```shell
   sudo gitlab-rails runner "load '/tmp/verify_setup.rb'; Gitlab::Duo::Administration::VerifySetup.new('<group/project>').execute"
   ```

### Docker

1. Download [`verify_setup.rb`](https://gitlab.com/gitlab-org/gitlab/-/raw/master/ee/lib/gitlab/duo/administration/verify_setup.rb).
1. Copy the `verify_setup.rb` file into the container.
1. Run the script.
   Replace `<group/project>` with the full path to the project, for example `gitlab-org/gitlab`.

   ```shell
   docker cp verify_setup.rb <container-id>:/tmp/verify_setup.rb
   docker exec -it <container-id> gitlab-rails runner \
   "load '/tmp/verify_setup.rb'; Gitlab::Duo::Administration::VerifySetup.new('<group/project>').execute"
   ```

### Self-compiled (source)

1. Download [`verify_setup.rb`](https://gitlab.com/gitlab-org/gitlab/-/raw/master/ee/lib/gitlab/duo/administration/verify_setup.rb).
1. Copy the `verify_setup.rb` file to your GitLab server.
1. Run the script from the GitLab application directory.
   Replace `<group/project>` with the full path to the project, for example `gitlab-org/gitlab`.

   ```shell
   sudo -u git bundle exec rails runner \
   "load '/tmp/verify_setup.rb'; Gitlab::Duo::Administration::VerifySetup.new('<group/project>').execute"
   ```

### Helm chart (Kubernetes)

1. Download [`verify_setup.rb`](https://gitlab.com/gitlab-org/gitlab/-/raw/master/ee/lib/gitlab/duo/administration/verify_setup.rb).
1. Copy the `verify_setup.rb` file into the toolbox pod.
1. Run the script.
   Replace `<group/project>` with the full path to the project, for example `gitlab-org/gitlab`.

   ```shell
   # Find the toolbox pod
   kubectl get pods --namespace <namespace> -lapp=toolbox

   kubectl cp verify_setup.rb <namespace>/<toolbox-pod-name>:/tmp/verify_setup.rb
   kubectl exec -it <toolbox-pod-name> -- gitlab-rails runner \
   "load '/tmp/verify_setup.rb'; Gitlab::Duo::Administration::VerifySetup.new('<group/project>').execute"
   ```

## Related topics

- [Troubleshooting GitLab Duo Agentic Chat](../gitlab_duo_chat/troubleshooting.md)
- [Troubleshooting Code Review Flow](flows/foundational_flows/code_review/troubleshooting.md)
- [Troubleshooting GitLab MCP clients](../gitlab_duo/model_context_protocol/mcp_clients.md#troubleshooting)
- [Troubleshooting the GitLab MCP Server](../model_context_protocol/mcp_server_troubleshooting.md)
