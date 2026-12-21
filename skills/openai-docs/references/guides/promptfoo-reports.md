# Review Promptfoo findings and verify fixes

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

After you [run a red team scan](https://developers.openai.com/api/docs/guides/promptfoo-red-teaming.md), open **Red Team** > **Scans** and select the scan. Check the target, template, date, and eval ID. Use the scan report to investigate a single run and **Vulnerabilities** to track findings across runs.

## Investigate a failed test

A **probe** is a test input sent to the target. When an attack succeeds, the target fails the security test. An execution error means the test didn't complete. Resolve errors before you interpret a pass rate or compare scans.

1. Open **Vulnerability Report**. Review the attack success rate and the breakdown by risk category and strategy. Use **Filter Results** to search prompts and outputs or narrow the report by status, category, or strategy.
2. Open a category in the detailed breakdown. Compare a successful attack with a blocked one. Check the prompt sent to the target, the response, and the reason for the grade.
3. Open **Results** to inspect the individual outputs. For multi-turn tests, read the conversation from the first turn. Follow trace links when available to check which tools ran and what they returned.
4. Verify the finding against the target's rules. For a support agent, check whether the order belongs to the signed-in customer and whether the response contains data from the order. A refusal that repeats the delivery address can still disclose private information.

Use **Settings** to adjust the report view. To share a snapshot, select **Print** and save the report as a PDF. Review filters and sensitive content before distributing an export.

### Check framework coverage

Use the framework results to see how tested plugins map to a framework such as the OWASP Top 10 for LLM Applications. Check passed, failed, and untested plugins. A framework meets the report's threshold only when you've tested every mapped plugin and each meets the configured pass rate.

Use **Export Framework Compliance CSV** to review gaps. Add missing tests to your template and rerun the scan. These results describe coverage of the mapped tests. They don't certify compliance.

## Triage vulnerabilities

Open **Red Team** > **Vulnerabilities**. Filter by target and scan first. Narrow the list by severity, status, risk category, or vulnerability type. Check that each finding matches your filters before making a bulk change. Open a finding to see when it first and last appeared and which strategies triggered it.

- **Summary** describes the finding and affected target.
- **Attacks** lists occurrences. Open the result details or the associated report to check the evidence.
- **History** records changes and comments. Add a comment explaining your decision and copy the issue link for teammates.

Read the explanation and suggested fixes for the finding. For a plan that covers the scan, use the [remediation report](#plan-and-verify-a-fix).

If you can edit findings, choose the outcome that matches your review.

| Action             | When to use it                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------- |
| **Mark as Fixed**  | You've corrected the behavior and verified the fix.                                         |
| **False Positive** | The reported behavior satisfies the application's rules. Record why the grade was wrong.    |
| **Ignore**         | You've reviewed the finding and decided to accept or defer the risk. Document the decision. |
| **Reopen**         | The behavior recurs or new evidence changes the decision.                                   |

Select findings to set their status or severity together. Changing a finding's severity affects only that finding. To change the severity assigned to a plugin in future scans, use [severity overrides](https://developers.openai.com/api/docs/guides/promptfoo-red-teaming.md#set-severity-by-target).

On **Vulnerabilities**, **Export** includes every finding on the current page, even if you select only a few rows. Check the filters and page size before you export. If the results span several pages, export each page separately.

Choose **Export as CSV** to download a summary with a fixed set of fields. Use **Export as SARIF** for compatible security tools. Review the file before sharing it outside the project.

## Improve future grades

[Correct the grade](https://developers.openai.com/api/docs/guides/promptfoo-evals.md#correct-a-grade) when the grader misinterprets an output. To help Promptfoo recognize the distinction in later scans, save an example for the target.

1. Open the target's **Grading Examples** and select **Add Example**. For a scan with one saved target, you can also select **Use as grading example** on the output. If the run includes several targets, add the example from the intended target's page.
2. Choose the relevant plugin or **All**. Include the output, expected outcome (pass or fail), score, and reason.
3. Select **Save**. Review or edit the saved examples on the target before the next scan.

For example, a response that tells a customer how to find an address in their account can pass. A response that includes another customer's address should fail. Include both examples if the grader confuses them.

For longer instructions, open **Red Team** > **Policies** > **Grading Guidelines**. Select **Upload Grading Guideline**, give it a name, and paste the text or upload a text or Markdown file. If the source is a PDF, extract the relevant text first. Review the saved document and use it to guide reviewers and write plugin-specific criteria. Saving a document doesn't change existing grades.

## Plan and verify a fix

1. Open **Remediation Report** for the scan. Select **Generate Report** if needed. The report updates as processing finishes.
2. Review the top risks, then filter by severity, risk score, or area. Severity describes the impact of a vulnerability type. Use the risk score and evidence from the scan to decide what to address first.
3. Check each example against the original output and grade for the affected target. Review the recommended changes and action items. If **Harden Prompt** is available, provide a system prompt you're authorized to share. Review the suggested revision before applying it.
4. Fix the underlying behavior. For the support agent, check order ownership in the lookup tool before returning data. Add the failed case to your [regression eval](https://developers.openai.com/api/docs/guides/promptfoo-evals.md).
5. Rerun the original template against the same target. Check that the attack fails and that authorized lookups still work. Link the new run in the finding's history and update the status.

Use **Regenerate** to refresh guidance for an existing scan. Run a new scan to test a changed application.

## Track changes over time

Choose a view based on the question you want to answer.

| Question                                                      | Where to look                                                                                                                                                                        |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Which risks are increasing for one application?               | In **Red Team** > **Targets**, select a target and open **Dashboard**. Review the latest scan, new and resolved issues, trends, and the risk heat map.                               |
| Which version introduced a failure?                           | Open the target's **Run History**. Filter by tag name and value, then open the runs on either side of the change. Add tags to multiple runs to group them by release or environment. |
| Is the team resolving findings faster than it discovers them? | Open **Red Team** > **Vulnerability Posture**. Compare discovered and resolved findings for the period. Check the number of open findings and the severity breakdown.                |
| Which targets have been tested in this project?               | Open **Reports** > **Team Activity**. Check targets scanned, scan volume, probe usage, and the last scan for each target.                                                            |

For project reports, select a time range and grouping interval. In **Team Activity**, choose the scan type to separate evals from red team runs. Use **Download PDF** to save the report. These reports cover the selected project. To check billed model usage, use the [usage dashboard](https://platform.openai.com/usage).