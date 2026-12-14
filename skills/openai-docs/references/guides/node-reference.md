# Agent Builder node reference

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Agent Builder shut down on November 30, 2026. To recreate a workflow that used Agent Builder nodes, follow the [migration guide](https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder.md).

## Recreate nodes in application code

Use your export, notes, or test cases to identify the role of each node. Preserve the order of steps, branch conditions, and failure paths when you rebuild the workflow.

| Agent Builder node                         | Equivalent behavior in your application                                                                                                   |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| <a id="start"></a>Start                   | Accept the user's input, initialize workflow state, and pass the user message into the run.                                               |
| <a id="agent"></a>Agent                   | [Define an agent](https://developers.openai.com/api/docs/guides/agents/define-agents.md) with its instructions, model, and permitted tools.                               |
| <a id="note"></a>Note                     | Keep design notes as code comments or documentation. Notes had no runtime behavior.                                                       |
| <a id="file-search"></a>File search       | Configure the [file search tool](https://developers.openai.com/api/docs/guides/tools-file-search.md) with the vector stores the workflow needs.                           |
| <a id="guardrails"></a>Guardrails         | Validate the relevant input, output, or tool arguments and handle a failed check explicitly.                                              |
| <a id="mcp"></a>MCP                       | Reconnect the [MCP tools](https://developers.openai.com/api/docs/guides/tools-connectors-mcp.md) and configure credentials and permissions for the new runtime.           |
| <a id="ifelse"></a>If/else                | Translate each condition into a branch and preserve the fallback path.                                                                    |
| <a id="while"></a>While                   | Repeat the step while its condition holds. Test the exit condition and set a maximum iteration count.                                     |
| <a id="human-approval"></a>Human approval | [Pause before the tool call](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals.md#pause-for-human-review) and handle both approval and rejection. |
| <a id="transform"></a>Transform           | Convert the previous step's output into the input schema the next step expects.                                                           |
| <a id="set-state"></a>Set state           | Store the value in application state and pass it to the steps that read it.                                                               |

See [workflow patterns](https://developers.openai.com/api/docs/guides/agents/orchestration.md) for ways to coordinate agents, handoffs, and application logic.