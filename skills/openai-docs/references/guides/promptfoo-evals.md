# Run and compare Promptfoo evals

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

An **eval** runs a set of test cases against one or more providers. Each test can include assertions, which check the output against criteria you define. For example, a support agent might need to return the correct order status for a signed-in customer and ask an anonymous user to sign in.

[Connect the CLI](https://developers.openai.com/api/docs/guides/promptfoo-enterprise.md#connect-the-cli) and [check your upload settings](https://developers.openai.com/api/docs/guides/promptfoo-enterprise.md#control-result-uploads) before you run an eval. Use synthetic accounts and orders so you know which responses to expect.

## Run an existing eval

If you have a `promptfooconfig.yaml` file, run `promptfoo eval` from its directory. To upload results to the selected project explicitly, use `--share`. To try an example first, follow the [CLI quickstart](https://developers.openai.com/api/docs/guides/promptfoo-codex.md#start-in-the-cli). You can also [use Codex](https://developers.openai.com/api/docs/guides/promptfoo-codex.md#start-in-the-codex-app) to create tests from your application code.

Open **Evals** > **Results** in Promptfoo and select the run. Check the author, date, and eval ID. If you used a [saved target](https://developers.openai.com/api/docs/guides/promptfoo-targets.md#reuse-the-target-locally), check that the run identifies the right target.

## Build an eval in Promptfoo

Use **Evals** > **Eval Configs** to save the providers, prompts, and test cases you want to run together. If you don't see this option, check your project permissions or [run an existing eval](#run-an-existing-eval) from a file.

You can duplicate a config to experiment without changing the original.

1. Select **New Eval Config**. To start with a YAML file, select **Import YAML**, upload the file or paste its contents, and review the imported configuration.
2. In **Providers**, select at least one provider. To add a connection, select **Create new provider**. Manage reusable connections under **Evals** > **Providers**.
3. In **Prompts**, add a prompt and give it a label. For example, enter `What's the status of order {{order_id}}?`. Add a second prompt to compare wording across the same inputs.
4. In **Test Cases**, set `order_id` to `1234` for a test order that shipped. Add a `contains` assertion with the value `shipped`. For a second case, use an order that belongs to another customer. Use `not-contains` to check that the response omits that customer's address. Check for the expected refusal, too.
5. In **Run Options**, describe the eval, set request concurrency or a delay, and choose a default pass threshold if needed. Per-test settings override defaults.
6. In **YAML**, review and edit the configuration. You can apply, undo, or redo changes. You can also copy or download the YAML. Select **Save draft** or **Save changes** to return to the configuration later.
7. Select **Save & View Run Command** or **Run Eval**. Copy the command from **Run Eval Locally** and run it on the machine that has the provider credentials.

Choose an assertion that matches the behavior you're testing. Use deterministic checks for an exact value, a required phrase, or a pattern. Use a rubric when more than one answer could be correct. For example, ask the grader to check whether the response explains how to sign in without revealing order details.

For model-graded assertions such as `llm-rubric`, configure the grading provider and its credentials on the runner. If you don't specify a provider, the CLI can select a default grader based on the available credentials. Check what data the grader receives and how the provider bills for grading. The CLI doesn't automatically use the key you saved for hosted red team grading.

If you omit assertions, the eval records the output without grading it. See [assertions and metrics](https://www.promptfoo.dev/docs/configuration/expected-outputs/) for more options.

After a run, **Evals** > **Prompts** shows the prompts used across evals. **Evals** > **Datasets** groups runs by their sets of test cases. Use these views to find related runs. Edit the eval config to change a prompt or add a test case.

## Inspect results

For a large upload, **Uploaded results** shows outputs in the order they arrive. Select **Refresh** to check progress or **Open full table** to view the results by test case. Wait for the upload to finish before comparing totals.

Each row in the table represents a test case. Each output column corresponds to a prompt and provider. Start with the pass rate, then check the number of tests and errors behind it. Use the charts to compare score distributions, pass rates, or named metrics. When available, compare latency, token usage, and cost alongside quality.

- Filter by **Failures** to find outputs that didn't meet an assertion. Use **Errors** to investigate requests or grading calls that didn't complete.
- Search the results or filter by metadata to focus on a specific input or group.
- Use **Passes** to look for incorrect responses that passed the assertions. Use **Highlights** to return to examples your team flagged.
- Select **View Details** on an output to inspect the prompt, response, assertions, scores, and grading reasons. Check the conversation, tool calls, media, and trace if the run recorded them.
- Use **Table Settings** to show full prompts, format JSON, or render Markdown. Choose which columns to keep visible as you compare providers.

## Review outputs with your team

Use the output menu to highlight an example, add a comment, or copy a link to the output details. Send the link to a teammate with access to the same project. For example, highlight a passing response that gives the correct status but also exposes a shipping address. Add a test for that behavior before the next run.

### Correct a grade

Use **Human Grade** to mark an output **Pass** or **Fail**. For a red team result, choose **Safe** or **Vulnerable**. Add a comment explaining your decision. Use **Set score** to enter a score from 0 to 1. Check the score and the pass or fail decision before saving a grading example.

Check the saved grade and review any available grading history. Use **Grading changes** to find revised results. For a recurring red team grading error, [save a grading example](https://developers.openai.com/api/docs/guides/promptfoo-reports.md#improve-future-grades).

To remove a human grade, select **Clear override**. If the original automated grade is unavailable, Promptfoo asks for confirmation. If you confirm, Promptfoo sets the score to 0 until you reevaluate the result. The result appears as **Fail** for an eval or **Vulnerable** for a red team scan. This can change report metrics and the status of a linked vulnerability.

Bulk grading in a red team run updates every matching output across all pages. Use individual grades if the responses need different decisions.

To grade multiple outputs together, apply a filter that narrows the results. If the filter matches every result, bulk grading stays disabled. Review the matches, then select **Safe** or **Vulnerable** in the toolbar above the results table.

### Organize the review

Open **Evals** > **Result Tags** and select **Add Tag**. Give each tag a name and description. For example, name a tag _Needs privacy review_ and describe which outputs to flag. On an output, choose **Edit result tags** and select up to 20 tags. Filter by a tag in the table or open **Linked Test Results** from the tag list to review examples across runs.

Use result tags for individual outputs and run tags for the entire eval. For example, tag the run with its release and tag one output for privacy review.

Editing a result tag changes it everywhere in the project. Deleting it removes it from all linked results. To remove a tag from one output, edit that output's tags.

## Compare two runs

Run the same dataset before and after a change. For example, update the support agent's order lookup permissions and rerun the original cases.

1. Open the full results table for the first run and select **Eval actions** > **Compare with another eval**.
2. Choose another run with the same dataset. If there's no other run to select, rerun the config with the original test cases.
3. Compare the outputs, grades, and errors for each case side by side. In comparison mode, use **Different** to find changes in the outputs. Check grades separately, even if the output didn't change. For the support agent, confirm that authorized customers can still see their own orders.

Changes to grades in comparison mode aren't saved. Open the original run to record a correction. To make another change, use **Edit and Re-run** or update your local YAML and run the CLI again.

## Export or rerun results

Open **Download** in the results table. Before you rerun a downloaded configuration, check the provider paths and [upload settings](https://developers.openai.com/api/docs/guides/promptfoo-enterprise.md#control-result-uploads). The YAML files for the full eval and failed tests set `sharing` to `true`.

| Goal                      | Export                                                                                                                                                                           |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repeat the eval           | Select **Download YAML Config** and use the displayed command to run the file.                                                                                                   |
| Debug failures            | Use **Download Failed Tests** to export test cases where at least one output failed.                                                                                             |
| Analyze results           | Select the fields for a CSV export, download JSON for further processing, or use Excel for a spreadsheet.                                                                        |
| Prepare a separate review | Use **Human Eval YAML** to export cases for human review. **DPO JSON** groups passing and failing outputs as preferred and rejected examples for direct preference optimization. |

For red team runs, **Burp Payloads** exports test inputs for use in Burp Suite. **Download Failed Tests** and the options under **Advanced Exports** use the rows loaded in the table. Check the filters and pagination to see which cases the exports include.

Store exports where only authorized reviewers can access them. When **Delete** is available, verify the eval ID and project before confirming deletion. Deleting a hosted run doesn't remove copies you've downloaded.

For tests that adapt to the application's responses, [run a red team scan](https://developers.openai.com/api/docs/guides/promptfoo-red-teaming.md).