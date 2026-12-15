# Evaluate agent workflows

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Use traces to diagnose failures in individual runs. Turn those failures into repeatable tests so you can detect regressions when you change a prompt, tool, or workflow.

## Inspect a trace

Use [tracing with the Agents SDK](https://developers.openai.com/api/docs/guides/agents/integrations-observability.md#tracing) to record model calls, tool calls, guardrails, and handoffs. When a run fails, check where the behavior diverged from what you expected. For example, check whether the agent called the right tool, passed the right arguments, or requested approval before taking an action.

## Build a repeatable evaluation

1. Select representative inputs and include cases where you observed failures.
1. Define checks for the final response and for important intermediate actions, such as a tool call or handoff.
1. Run each case before and after a change. For lookups, use the same saved test records for both runs and for grading. Compare traces to find which step regressed.

[Get started with Promptfoo](https://developers.openai.com/api/docs/guides/promptfoo-codex.md) to set up test cases and assertions. For more on designing evaluation criteria and test sets, see the [evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices.md).