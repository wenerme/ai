> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Thought signatures

The Interactions API makes it easier to work with thought signatures because it
manages reasoning at the API level. To learn more about configuring model
thinking, managing stateless thought steps, and viewing summaries, see the
[Gemini thinking](/docs/thinking#signatures) guide.

When you use the Interactions API, you don't need to manually extract or pass
signatures on individual content parts. The API simplifies signature
management in two key ways:

* **Automatic state management:** In stateful mode (`store: true`), the server
  manages conversation context automatically. It stores and passes thought
  signatures between turns so you don't have to track them.
* **Dedicated thought steps:** In stateless mode, internal reasoning is
  isolated into dedicated `thought` steps in the `steps` array. Signatures stay
  cleanly inside these steps instead of attaching to user inputs, model text
  outputs, or function calls.
