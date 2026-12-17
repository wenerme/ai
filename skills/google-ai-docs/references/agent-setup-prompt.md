> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Setup instructions for coding agents

Follow these steps to set up this workspace for the Gemini API. Complete each step in order.

> **Note:**
>
> If you are running in **Antigravity**, install the **Gemini API** plugin to install the skills and MCP server together and keep them up to date, then skip Steps 1 and 2:
>
> ```bash
> agy plugin install https://github.com/google-gemini/gemini-skills
> ```
>
> You can also open **Settings > Customizations > Build with Google Plugins** and install **Gemini API**.

## 1. Connect the Gemini Docs MCP server

Connect the official Gemini Docs MCP server (`https://gemini-api-docs-mcp.dev`) to search (`gemini_search_docs`) and read (`gemini_get_doc`) live Gemini API documentation:

```bash
npx add-mcp "https://gemini-api-docs-mcp.dev"
```

If your environment uses its own CLI or configuration file, register the HTTP server directly:

- **Claude Code:**
  ```bash
  claude mcp add --transport http geminiDocs https://gemini-api-docs-mcp.dev
  ```

- **OpenAI Codex:**
  ```bash
  codex mcp add geminiDocs --url https://gemini-api-docs-mcp.dev
  ```

  Or add to `~/.codex/config.toml`:
  ```toml
  [mcp_servers.geminiDocs]
  url = "https://gemini-api-docs-mcp.dev"
  ```

- **Cursor (`.cursor/mcp.json` or `~/.cursor/mcp.json`):**
  ```json
  {
    "mcpServers": {
      "geminiDocs": {
        "url": "https://gemini-api-docs-mcp.dev"
      }
    }
  }
  ```

- **VS Code (`.vscode/mcp.json`):**
  ```json
  {
    "servers": {
      "geminiDocs": {
        "type": "http",
        "url": "https://gemini-api-docs-mcp.dev"
      }
    }
  }
  ```


## 2. Install Gemini agent skills

Install the official `gemini-api-dev` skill to load current API rules, model names, and SDK patterns:

```bash
npx skills add google-gemini/gemini-skills --skill gemini-api-dev
```

## 3. Use machine-readable documentation (`llms.txt` and `.md` URLs)

When looking up Gemini API documentation without the MCP server (or when referencing specific URLs):

- Use `https://aistudio.google.com/llms.txt` as the documentation reference index to find pages (or `https://aistudio.google.com/llms-full.txt` for the full documentation text).
- Append `.md` to any documentation URL (for example, `https://aistudio.google.com/docs/models.md` or `https://aistudio.google.com/docs/interactions-overview.md`) or send `Accept: text/markdown` to fetch clean Markdown instead of HTML.

## 4. Install the Gemini API SDK

Check the project language and install the current official Google GenAI SDK.

For Python projects:

```bash
pip install google-genai
```

For TypeScript or JavaScript projects:

```bash
npm install @google/genai
```

> **Caution:**
>
> Never install or import legacy libraries such as `google-generativeai` or `@google/generative-ai`.

## 5. Check API key configuration

Check whether `GEMINI_API_KEY` is configured without printing the key value:

```bash
if [ -n "$GEMINI_API_KEY" ]; then echo "GEMINI_API_KEY is set"; else echo "GEMINI_API_KEY is not set"; fi
```

If `GEMINI_API_KEY` is not set in the shell or a `.env` file, ask the developer:

> "Please create a Gemini API key at https://aistudio.google.com/apikey and set it in your environment (`export GEMINI_API_KEY="your-key"`) or in a `.env` file."

## 6. Project rules (`AGENTS.md`)

Ask the developer for confirmation before you create or modify any project rules file:

> "Would you like me to add Gemini API coding guidelines to your `AGENTS.md` (or `.cursorrules` / `CLAUDE.md`) file?"

Only add the rules below after the developer confirms:

```markdown
# Gemini API Guidelines

- Before writing Gemini API code, check the `geminiDocs` MCP server (`gemini_search_docs` / `gemini_get_doc`).
- For direct documentation lookups, use https://aistudio.google.com/llms.txt as a documentation reference index, or append `.md` to any doc page URL (for example, https://aistudio.google.com/docs/models.md).
- Always use the current Google GenAI SDK (`google-genai` for Python, `@google/genai` for TypeScript/JavaScript). Never use legacy SDKs (`google-generativeai` or `@google/generative-ai`).
- Use the Interactions API (`client.interactions.create`) for new applications unless a specific feature requires `generateContent`.
- Use current recommended models (https://aistudio.google.com/docs/models.md) and avoid deprecated models.
```

## What's next

- [Coding agent setup & developer resources](/docs/coding-agents)
- [Get started with the Gemini API](/docs/get-started)
- [Interactions API overview](/docs/interactions-overview)
- [Available models](/docs/models)
