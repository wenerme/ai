# Safety for agent workflows

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Agent Builder shut down on November 30, 2026. If you're moving a workflow, use the [Agent Builder migration guide](https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder.md) to choose a target and test its behavior.

To preserve the workflow's safeguards, [protect data across workflow steps](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals.md#protect-data-across-workflow-steps). Check how each handoff handles untrusted input, what data each tool receives, and where a reviewer approves sensitive actions. [Evaluate the rebuilt workflow](https://developers.openai.com/api/docs/guides/agent-evals.md) with cases that exercise those boundaries.