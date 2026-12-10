# IP egress ranges

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Some OpenAI products make outbound requests to services you control. If your network requires an IP allowlist, follow the guidance for the product making the request.

An IP allowlist identifies traffic from an OpenAI-operated network, not a specific user or workspace, and does not replace request authentication or authorization when your integration requires them. For plugins, use [mutual TLS](https://developers.openai.com/plugins/build/auth#mutual-tls-mtls) to authenticate ChatGPT as the MCP client. When your plugin requires user authentication, use OAuth 2.1 to authenticate and authorize the user.

## Outbound IP addresses

| Product                         | Used for                                                | Published ranges                     |
| ------------------------------- | ------------------------------------------------------- | ------------------------------------ |
| ChatGPT integrations            | Plugins, connectors, GPT Actions, and agentic commerce  | [ChatGPT connectors]                 |
| Private Safety Processing (PSP) | Writing to and reading from customer configured storage | [PSP connectors][ChatGPT connectors] |

Each JSON file includes a `creationTime` and a `prefixes` array. The ranges can change as OpenAI infrastructure changes. Fetch the relevant file regularly and update your allowlist automatically.

### Codex Cloud

For help with IP allowlists on services such as GitHub, contact your OpenAI account team. If you don't have an account team, contact [OpenAI Support](https://help.openai.com/en/articles/6614161-how-can-i-contact-support).

[ChatGPT connectors]: https://openai.com/chatgpt-connectors.json