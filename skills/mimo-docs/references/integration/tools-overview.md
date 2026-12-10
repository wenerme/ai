# Overview of AI Tools

**The pay-as-you-go MiMo API and Token Plan subscription packages,**  are both supported for use in the following mainstream AI programming tools (the tool list is continuously updated), click to view the detailed access and usage guide for the corresponding tool.

## Use Tools

<ToolGrid content={JSON.stringify({"items":[{"id":"mimo-desktop","name":"MiMo Desktop","description":"The all-in-one AI desktop app for professionals—high-quality office work","href":"/docs/tokenplan/integration/mimo-desktop","icon":"desktop"},{"id":"mimo-code","name":"MiMo Code","description":"Next-Gen AI Coding Assistant","href":"/docs/tokenplan/integration/mimo-code","icon":"mimo-code"},{"id":"opencode","name":"OpenCode","description":"Open-source AI programming editor, local-first","href":"/docs/tokenplan/integration/opencode","icon":"opencode"},{"id":"openclaw","name":"OpenClaw","description":"Lightweight AI Coding CLI, Efficient Development","href":"/docs/tokenplan/integration/openclaw","icon":"openclaw"},{"id":"claude-code","name":"Claude Code","description":"Anthropic Official AI Programming CLI","href":"/docs/tokenplan/integration/claudecode","icon":"claude"},{"id":"codex","name":"Codex","description":"OpenAI official AI coding agent","href":"/docs/tokenplan/integration/codex-configuration","icon":"codex"},{"id":"hermes-agent","name":"Hermes Agent","description":"Open-source autonomous AI agent for automated tasks","href":"/docs/tokenplan/integration/hermes-agent","icon":"hermes-agent"},{"id":"kilo-code","name":"Kilo Code","description":"VS Code Extension, Efficient Completion","href":"/docs/tokenplan/integration/kilocode","icon":"kilo-code"},{"id":"chatbox","name":"Chatbox AI","description":"Open-source AI client for multiple models，easy to get started","href":"/docs/tokenplan/integration/chatbox","icon":"chatbox"},{"id":"cline","name":"Cline","description":"VS Code Plugin, Self-coded","href":"/docs/tokenplan/integration/cline","icon":"cline"},{"id":"deepseek-harness","name":"DeepSeek Harness","description":"DeepSeek's official AI coding agent","href":"/docs/tokenplan/integration/deepseek-harness","icon":"deepseek"},{"id":"cherry-studio","name":"Cherry Studio","description":"Multi-AI Model Aggregation Client","href":"/docs/tokenplan/integration/cherrystudio","icon":"cherry-studio"},{"id":"qwen-code","name":"Qwen Code","description":"Tongyi Qianwen AI Programming CLI","href":"/docs/tokenplan/integration/qwencode","icon":"qwen-code"},{"id":"code-buddy","name":"CodeBuddy","description":"Tencent Cloud AI-Native IDE","href":"/docs/tokenplan/integration/codebuddy","icon":"codebuddy"}]})} />

## Configuration Methods for Other Tools

> Core Steps:
>
> 1. Find a compatible OpenAI protocol or Anthropic protocol, and support custom configuration Provider 
>
> 2. Replace or add as the Base URL for the corresponding protocol
>
> 3. Enter API Key, select or add MiMo model 

Supports two usage methods, but the corresponding credential acquisition methods are different:

<table>
<colgroup>
<col style="width: 13.83%" />
<col style="width: 18.47%" />
<col style="width: 67.7%" />
</colgroup>
<thead>
<tr>
<th><span style="display: inline-block; width: 100%; text-align: center;">Usage Method</span></th>
<th><span style="display: inline-block; width: 100%; text-align: center;">Description</span></th>
<th><span style="display: inline-block; width: 100%; text-align: center;">Acquisition Method (BASE_URL and API Key below are examples) </span></th>
</tr>
</thead>
<tbody>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: left;">Pay-as-you-go MiMo API</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Charged based on actual usage, suitable for light use</span></td>
<td><ul><li>BASE_URL<ul><li>OpenAI Compatibility Protocol: `https://api.xiaomimimo.com/v1`</li><li>Anthropic Compatibility Protocol: `https://api.xiaomimimo.com/anthropic`</li></ul></li><li>API Key<ul><li>Format: `sk-xxxxx`</li></ul></li></ul><br /><span style="display: inline-block; width: 100%; text-align: left;">Go to [API Keys](https://mimo.mi.com/platform/console/api-keys) to create an API Key</span></td>
</tr>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: center;">Token Plan</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Fixed subscription fee, with limited calls based on the package</span></td>
<td><ul><li>BASE_URL<ul><li>OpenAI Compatibility Protocol: `https://token-plan-cn.xiaomimimo.com/v1`</li><li>Anthropic Compatibility Protocol: `https://token-plan-cn.xiaomimimo.com/anthropic`</li></ul></li><li>API Key<ul><li>Format (Individual): `tp-xxxxx`</li><li>Format (Team): `ttp-xxxxx`</li></ul></li></ul><br /><span style="display: inline-block; width: 100%; text-align: left;">After successful subscription, go to [Token Plan](https://mimo.mi.com/platform/console/plan-manage) to obtain the exclusive Base URL and API Key </span></td>
</tr>
</tbody>
</table>
