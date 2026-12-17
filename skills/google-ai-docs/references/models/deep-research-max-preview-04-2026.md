> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Deep Research Max preview

Maximum comprehensiveness for automated context gathering and synthesis. Deep
Research Max is optimized for long-running, accuracy-critical investigations
that synthesize complex information from hundreds of public web sources and
private workspace data into comprehensive, cited reports. It supports
collaborative planning, visualization, MCP servers, and File Search.

## Documentation {#documentation}

Visit the [Deep Research](/docs/deep-research) page for full coverage
of features and capabilities.

## deep-research-max-preview-04-2026 {#deep-research-max-preview-04-2026}

<table>
<thead>
<tr>
<th>

Property

</th>
<th>

Description

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Agent code

</th>
<th>

**Interactions API**
`deep-research-max-preview-04-2026`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Input**
Text, Image, PDF, Audio, Video
**Output**
Text (Cited Reports), Images

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Input context window**
1,048,576
**Output token limit**
65,536

</td>
</tr>
<tr>
<td>

Versions

</td>
<td>

Read the [model version patterns](/docs/models#model-versions) for more details.
Preview: `deep-research-max-preview-04-2026`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

April 2026

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/deep-research-max-preview-04-2026#pricing) below.

</td>
</tr>
</tbody>
</table>

## Pricing {#pricing}

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Model

</th>
<th>

Tools

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

[Gemini Deep Research agent](/docs/deep-research)

</th>
<th>

All model inference is charged at standard Gemini list rates, including
input,    
output, and intermediate input / reasoning tokens generated during agentic    
loops.

</th>
<th>

Tool usage fees apply per existing pricing structure, maintaining standard   
distinctions for Search Grounding (retrieved tokens excluded) versus    
Url_context / File Search (retrieved tokens included in all other tools).

</th>
</tr>
<tr>
<td>

[Managed agents in Gemini API](/docs/agents)

</td>
<td>

All model inference is charged at standard Gemini list rates, including
input,    
output, and intermediate input / reasoning tokens generated during agentic    
loops.

</td>
<td>

Environment compute (CPU, memory, sandbox execution) is not billed during
the preview period.

</td>
</tr>
<tr>
<td>

[Antigravity Agent](/docs/antigravity-agent)

</td>
<td>

All model inference is charged at standard Gemini list rates, including
input,    
output, and intermediate input / reasoning tokens generated during agentic    
loops.

</td>
<td>

Environment compute (CPU, memory, sandbox execution) is not billed during
the    
preview period.

</td>
</tr>
</tbody>
</table>
