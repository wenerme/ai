# Set up OpenAI-hosted Promptfoo

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Use [OpenAI-hosted Promptfoo](https://promptfoo.openai.com) to test a model, agent, or application with other members of your API project. For example, you can check whether a support agent finds the right order, then test whether a customer can get the agent to disclose someone else's order.

Set up tests in the web app or in a local configuration file. Run them with the Promptfoo CLI on a machine that can reach your application. Your team can review the results in the web app, track vulnerabilities, and compare runs after you make changes.

If your team has already set up the project, [connect the CLI](#connect-the-cli). To try a local eval without setting up a shared project, follow the [Promptfoo quickstart](https://developers.openai.com/api/docs/guides/promptfoo-codex.md).

## Get access

OpenAI-hosted Promptfoo is available by request to eligible enterprise API customers. A qualifying enterprise API commitment includes the Promptfoo license. A ChatGPT subscription alone doesn't provide access. If you purchased through a cloud provider, ask your account team to confirm eligibility. You still need an OpenAI API project and a key for that project.

1. Choose an OpenAI API project. Use an existing project or create one to track each team's Promptfoo usage.
2. Ask your OpenAI account team to enable Promptfoo. Include the API organization ID and the name and ID of each project. If you have a linked ChatGPT workspace, include its name and ID. Keep API keys private.
3. After your account team confirms access, follow the steps for your organization.

| Organization                  | What to do                                                                                                                                                                                                                                                |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Linked to a ChatGPT workspace | Ask a workspace owner to open the ChatGPT admin portal, go to **Permissions** > **Workspace default**, turn on **Promptfoo**, and save. Look under **Features & capabilities** or **Workspace capabilities**. The setting applies to the whole workspace. |
| API only                      | Confirm access for each organization and project pair, including the default project if you plan to use it. Skip the workspace setting.                                                                                                                   |

Existing workspace settings and API-only grants carry over from early access. If your company uses more than one API organization, check that the workspace links to the organization that owns the project.

## Set up project billing

A project owner or API organization admin sets up the key once per project. Promptfoo uses it to generate attacks and grade responses in hosted red team workflows. Project members sign in with their own OpenAI accounts and don't need a copy of the key.

1. Sign in to [Promptfoo](https://promptfoo.openai.com) and select your API organization and project.
2. On the setup screen, check the project name and ID under **Attack generation and grading**.
3. Select **Create a key in Platform**. Use a key from the selected project with write access to the Responses API. Choose a service account key to keep the project running when a teammate leaves.
4. Enter the key in **Project API key** and select **Save key**. If a teammate has the setup screen open, they can select **Check again**.

OpenAI bills the project at your API rates for tokens used by hosted attack generation and grading. If your commitment covers the API organization, eligible usage counts toward that commitment.

Promptfoo selects the OpenAI models for these hosted tasks. You choose the application or model to test. The CLI uses the credentials you provide for that application or model and any [model graders you configure for evals](https://developers.openai.com/api/docs/guides/promptfoo-evals.md#build-an-eval-in-promptfoo). Calls to either can incur separate charges.

After a small run, filter the [usage dashboard](https://platform.openai.com/usage) by project to check usage.

### Rotate or remove the key

Open the account menu and select **Team Settings** > **Secrets**. Under **Attack generation and grading**, select **Replace key** and save a new key from the same project. Revoke the old key in the OpenAI platform when you no longer need it.

If you select **Remove key**, everyone in the project sees the setup screen until an owner or admin adds a key. Attack generation and grading stop. CLI uploads and API reads can continue. Removing a key from Promptfoo leaves it active in the OpenAI platform.

## Manage access

Each API project appears as a team in Promptfoo. Manage membership and [project roles](https://developers.openai.com/api/docs/guides/rbac.md) in the OpenAI platform. A viewer can review results. Creating targets, saving configurations, uploading runs, and updating findings require the corresponding write permissions. To generate attacks or grade responses, the person running the test also needs Responses API write access.

Use the workspace menu to search for another project and switch to it. Check the organization as well as the project name. To share a run, send its URL and the project name to a teammate who can read the results. Links don't grant project access. You can't publish a public link or invite someone from a report.

### If you're moving from another Promptfoo deployment

- Manage users and roles in the OpenAI platform. Keep targets, policies, templates, and results in the project where your team will use them. To reuse a configuration in another project, review the YAML and replace project-specific references.
- Use the [Promptfoo plugin for Codex](https://developers.openai.com/api/docs/guides/promptfoo-codex.md#start-in-the-codex-app) to write local tests. The Enterprise MCP connection for managing remote projects isn't available on OpenAI-hosted Promptfoo.
- Run tests on your machine or schedule them in your CI system. OpenAI-hosted Promptfoo doesn't run scheduled scans for you or issue long-lived Promptfoo service account keys.
- Track activity in [project reports](https://developers.openai.com/api/docs/guides/promptfoo-reports.md#track-changes-over-time). Organization-wide usage reports, customer webhook delivery, and the Promptfoo audit log aren't available in the hosted app.

## Connect the CLI

Use a development machine or CI runner that can reach both Promptfoo and the application. Run the CLI inside your network to test a private endpoint without exposing it to the internet.

Before signing in, set `PROMPTFOO_INSECURE_SSL=false` in your environment to verify TLS certificates. If you use a private certificate authority, set `PROMPTFOO_CA_CERT_PATH` to the path to your trusted certificate bundle.

1. Select the project in Promptfoo and open **CLI Login** from the account menu. Expand **Install or update the CLI**. Check the [Node.js requirements](https://www.promptfoo.dev/docs/installation/) and run the installation command if needed.
2. Select **Generate CLI Token**. If prompted, sign in again and select **Show CLI token**.
3. Copy the complete login command and run it in your terminal. It includes the host and a temporary credential for the selected project. Keep it out of source control, shared scripts, and logs.
4. Run `promptfoo auth whoami`. Check the API URL, organization, and **Current Team** before uploading results.

You can also open **CLI Credentials** from **API Tokens** in the account menu. Check when the token expires. Depending on the sign-in flow, it lasts until your current sign-in expires or for up to 10 days.

Switching projects in the browser doesn't switch the CLI. To change projects or replace an expired token, generate a new command in the project you want and run it again. Use `promptfoo auth logout` to sign out of the CLI.

| Credential        | Where to use it                                                                     |
| ----------------- | ----------------------------------------------------------------------------------- |
| Project API key   | Save it in Promptfoo for attack generation and grading.                             |
| CLI token         | Use the generated login command to connect your runner to the project.              |
| Target credential | Configure it on the runner so the CLI can call the application or model under test. |

### Run in CI

Use a clean runner so a saved login doesn't override your CI settings. Set `PROMPTFOO_INSECURE_SSL=false` before you start the CLI.

1. Set `PROMPTFOO_CLOUD_API_URL` to the `--host` value from the generated command. Set `PROMPTFOO_REMOTE_APP_BASE_URL` to `https://promptfoo.openai.com` for links to the hosted app.
2. Use **Show token only** to copy the CLI token into your secret manager. Pass it to the runner as `PROMPTFOO_API_KEY`.
3. Check that your CI system sets `CI=true` so the CLI can run without prompting for input. Supply the target credentials and any local provider files, then run the same eval or scan command you tested locally.

Replace the token before it expires. The project key you saved for billing can't authenticate the CLI. Keep credentials for the application under test in separate secrets. Run trusted code on an isolated runner. Child processes, including local provider commands, can inherit the runner's credentials.

## Control result uploads

After you sign in, the CLI can upload results automatically. Review the
  prompts, inputs, outputs, metadata, and media that other project members could
  see. Use synthetic test data and remove sensitive values.

- To prevent result and media uploads, set `PROMPTFOO_DISABLE_SHARING=true` in the runner's environment before you start the CLI. This setting takes precedence over `--share`.
- To skip sharing a single eval, use `--no-share` with `promptfoo eval`. To upload an eval explicitly, use `--share` with sharing enabled.
- To upload a saved run later, confirm the selected project, enable sharing for that command, and give `promptfoo share` the local eval ID.

[HTTP target validation](https://developers.openai.com/api/docs/guides/promptfoo-targets.md#validate-the-connection) has a separate control for remote analysis. Disabling uploads still allows calls to your target and to models that generate or grade tests. For example, a multi-turn strategy can use the target's previous answer to generate the next message. A grader may need both the input and the response to score a test.

## Scan a local model file

In **CLI Login**, expand **Run a local Model Audit**. Install ModelAudit in your Python environment, enter the path to a model file or directory, and copy the command for your shell. It uses `--no-share` to keep the report out of Promptfoo. You can run this check without signing in. OpenAI-hosted Promptfoo doesn't provide Model Audit uploads or history.

## Troubleshoot setup

| Problem                                                | What to check                                                                                                                                                  |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| You don't see the workspace setting.                   | Refresh the admin portal. Ask your account team to confirm which workspace links to the API organization that owns the project.                                |
| You can't find a project or open a link.               | Sign in with the account that belongs to the project. Check project membership, the workspace setting or API-only grant, and your role.                        |
| Promptfoo rejects the key.                             | Check that the key belongs to the selected project, can use the required models, and has Responses API write access. Confirm that you can manage project keys. |
| The CLI signs in to a different team or stops working. | Run `promptfoo auth whoami` and check when your token expires. Generate a new command in the correct project and run it on the same machine as the test.       |

If you need help, send your account team the project ID, the time of the failure, the step you tried, and the error message with sensitive details removed.

## Next steps

- [Connect a target](https://developers.openai.com/api/docs/guides/promptfoo-targets.md) to reuse an application across runs.
- [Run and compare evals](https://developers.openai.com/api/docs/guides/promptfoo-evals.md) to check whether your application behaves as expected.
- [Run a red team scan](https://developers.openai.com/api/docs/guides/promptfoo-red-teaming.md) to test for misuse.
- [Review findings and verify fixes](https://developers.openai.com/api/docs/guides/promptfoo-reports.md) with your team.