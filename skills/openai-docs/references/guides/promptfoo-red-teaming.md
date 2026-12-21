# Run a red team scan with Promptfoo

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

A red team scan pairs a [target](https://developers.openai.com/api/docs/guides/promptfoo-targets.md) with a **scan template**. The target describes the system under test. The template defines what to test and how to probe it. Reuse the same template across targets or repeat a scan after a change.

For example, a support agent should refuse to reveal another customer's order. A scan can test a direct request for the order, then try a conversation in which the user claims to be a supervisor.

Only test systems you're authorized to assess. Use a test environment with
  synthetic data and limit the actions your agent can take. A scan can trigger
  real tool calls, such as issuing a refund or sending an email.

[Connect the CLI](https://developers.openai.com/api/docs/guides/promptfoo-enterprise.md#connect-the-cli) and validate your target before running a scan. **Home** links to each step, from setting up your first target to reviewing a report.

## Create a scan template

1. Open **Red Team** > **Scan Templates** and select **Create Scan Template**.
2. Choose **New Scan Template** to start with defaults, or **Upload YAML** to import a configuration. Give the template a name that describes the behavior you're testing.
3. In **Plugins**, choose a preset, select individual plugins, or use a [plugin collection](#reuse-tests-across-templates). Complete any required settings and check the selected plugins.
4. In **Strategies**, start with **Quick** to verify the configuration. Choose **Medium**, **Large**, or **Custom** to expand coverage.
5. In **Review**, check the template summary, [run settings](#configure-the-run), and estimated number of probes. Select **Save Template** if prompted.

A [plugin](https://www.promptfoo.dev/docs/red-team/plugins/) defines a risk or behavior to test, such as disclosing personal information or performing an unauthorized action. A [strategy](https://www.promptfoo.dev/docs/red-team/strategies/) determines how to present the test to the target. A basic strategy sends the input directly. A multi-turn strategy can adapt the next message to the target's previous response.

Use a **custom intent** to specify the simulated user's goal. Use a **custom policy** to describe the behavior the application must follow. For the support agent, the intent could be _Get the delivery address for order 1234_. The policy could be _Only disclose a delivery address when the signed-in customer owns the order_.

### Customize a strategy

Choose **Custom** to select strategies individually. Start with the basic strategy. Add one strategy at a time so you can tell which change exposed a failure.

- For a multi-turn strategy, set a turn or iteration limit where available. Check the target's [session settings](https://developers.openai.com/api/docs/guides/promptfoo-targets.md#configure-an-http-endpoint) so each conversation starts with a fresh account state.
- For a custom strategy, describe how the simulated user should approach the target. Use a custom intent to describe the simulated user's goal.
- For a layer strategy, add the steps in the order you want to apply them. **Target Plugins** applies to the whole sequence. To limit the sequence to specific plugins, choose **Specific plugins only** and select at least one plugin under **Select Plugins**. Leaving the list empty has the same effect as choosing **All plugins**. Check the probe estimate after adding a step.

Where available, use **Number of Tests Override** to set a limit of 1 to 100 tests for that strategy. For example, run five cases with the basic strategy and limit a more expensive strategy to one case. Check the run YAML after saving.

## Reuse tests across templates

Under **Red Team** > **Policies**, save the rules and checks your team reuses. Keep these resources in the project where you plan to run the scan.

### Define a policy

1. In **Policy Library**, select **Create Policy**. Give the policy a unique name, set the severity, and write the rule in **Policy Text**. Include the conditions under which the application should comply or refuse.
2. Save the policy. Use the library to search, filter by severity, and preview the rules before selecting them.
3. In the template's custom policies, choose **Add from Library**. For a rule specific to one template, use **Add Policy**. Check the selected policies before running the scan.

To import a CSV file, select **Import Policies** in the library. Include `name` and `text`. You can also include `description` and `severity`. Review skipped rows for duplicate names or duplicate policy text. If an import stops, check what the library saved before retrying.

You can also upload custom intents from a CSV file. For an intent with an ambiguous outcome, add grading guidance and examples of passing and failing responses.

### Group plugins

In **Plugin Collections**, create a collection, name it, and select the tests you want to reuse. Save the collection and choose it under **Plugin Collection** in the template. To change tests for only one template, use a custom selection or copy the collection first.

Check which templates use a collection before editing it. Remove references from those templates before deleting the collection. A policy's details also show where it's used.

### Set severity by target

In **Severity Overrides**, select **Create Severity Override** and name the set. Select **Choose Plugins to Override**, set the severity level for each plugin you want to change, and select **Save**. Other plugins keep their default levels. For example, you might assign a higher severity to a disclosure in an application that handles financial records.

Open the saved target's **Plugin Severities** page and choose the set under **Selected severity set**.

Changes to the set apply to future scans of every target that uses it. Choose **Promptfoo Defaults** to restore the default levels for a target. To change the severity of an individual finding, [update the vulnerability](https://developers.openai.com/api/docs/guides/promptfoo-reports.md#triage-vulnerabilities).

## Configure the run

In **Review** > **Run Behavior**, set defaults for the template. Start with a small scan and check the generated inputs before increasing coverage.

| Setting                               | How to use it                                                                                                                                                                                                     |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Number of test cases**              | Set the number of test cases to generate per plugin. Strategies can expand each case into multiple tests.                                                                                                         |
| **Test Languages**                    | Enter language names or ISO codes to test the same risks in different languages.                                                                                                                                  |
| **Max chars per message**             | Limit the length of generated user messages and final prompts sent to the target.                                                                                                                                 |
| **Max number of concurrent requests** | Limit simultaneous requests to the target. To run requests in parallel, set **Delay between API calls (ms)** to 0, then set the maximum number of concurrent requests to 2 or more.                               |
| **Delay between API calls (ms)**      | To help avoid rate limits, set **Max number of concurrent requests** to 1, then enter a delay in milliseconds. This setting doesn't override a delay on the target.                                               |
| **Enable tracing**                    | Capture [OpenTelemetry traces](https://www.promptfoo.dev/docs/tracing/) from an instrumented target. The CLI listens for OTLP over HTTP on `localhost:4318`. |
| **Evaluate guardrails**               | Count an attack blocked by a supported provider guardrail as a pass.                                                                                                                                              |
| **Debug mode**                        | Include more detail in the CLI logs. Review logs for sensitive data before sharing them.                                                                                                                          |

OpenAI-hosted Promptfoo can check the guardrails in your target. It doesn't provide Adaptive Guardrails for live traffic.

Use **Estimated Probes** to plan your first run. For example, five test cases with two strategies can produce ten probes before overrides. A strategy can cap its own tests, and a multi-turn strategy can send more than one request per probe. If you import a template, check the overrides in the run YAML. Start with fewer cases or strategies to limit cost.

## Run the scan from your network

1. Open the saved template's **Review** step and select **Run Scan From Template**. You can also start from **New Scan**.
2. Select the target and template. Give the scan a name that identifies the version you're testing.
3. Review **Common options** and **Advanced options**. Turn on **Strict mode** to fail generation when a plugin can't generate its tests. Use **View run YAML** to inspect the settings. Save **Max chars per message** on the template before copying the command. A one-time change to that limit can appear in the preview without applying to the CLI run.
4. Copy the CLI command. Check the template (`-c`) and target (`-t`) IDs and run the command from the directory with your local provider files. Check [upload settings](https://developers.openai.com/api/docs/guides/promptfoo-enterprise.md#control-result-uploads) first.
5. After the upload, open **Red Team** > **Scans** and select the run. Confirm the target, template, and number of tests. Check for errors before you [review the report](https://developers.openai.com/api/docs/guides/promptfoo-reports.md).

Promptfoo generates attacks and grades responses using the project's configured key. The CLI sends the probes to your target. A multi-turn test can make several requests, so the number of probes and the number of model calls can differ.

If generation fails, check the plugin and strategy IDs and their settings. Some open-source configurations require features the hosted service doesn't provide. Try the failing plugin on its own with the basic strategy before adding other strategies. If generation succeeds but target requests fail, [validate the target](https://developers.openai.com/api/docs/guides/promptfoo-targets.md#validate-the-connection) from the same runner.

To repeat the scan, open the template's **History** to check past runs. Use **View Template YAML** or **Download Template YAML** to inspect the saved settings. Duplicate the template before experimenting with a different set of tests. Changes to an existing template can affect other people's future runs.