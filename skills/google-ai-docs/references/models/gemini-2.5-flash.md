> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 2.5 Flash

> **Caution:**
>
> Gemini 2.5 Flash (`gemini-2.5-flash`) is
> [deprecated](/docs/deprecations#gemini-2.5-flash-models) and is no longer
> available to select in Google AI Studio. API requests to `gemini-2.5-flash`
> automatically route to the replacement model,
> [Gemini 3.5 Flash-Lite (`gemini-3.5-flash-lite`)](/docs/models/gemini-3.5-flash-lite),
> at [Gemini 3.5 Flash-Lite rates](/docs/pricing#gemini-3.5-flash-lite).
>
> Update your model string to `gemini-3.5-flash-lite` and review the
> [Gemini 3.5 Flash-Lite migration guide](/docs/whats-new-gemini-3.6#migrate-to-gemini-3-5-flash-lite).
> Breaking API changes include function calling and `thought_signature`
> validation, `thinking_level` replacing `thinking_budget`, and removed sampling
> parameters and prefilled model turns.

Gemini 2.5 Flash is a deprecated earlier-generation Flash model that offered
well-rounded price-performance for large-scale processing, low-latency and
high-volume tasks with thinking, and agentic use cases.

## gemini-2.5-flash {#gemini-25-flash}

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

Model code

</th>
<th>

`gemini-2.5-flash`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, images, video, audio

**Output**
Text

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Input token limit**
1,048,576

**Output token limit**
65,536

</td>
</tr>
<tr>
<td>

Capabilities

</td>
<td>

[**Audio generation**](/docs/speech-generation)

not-supported

[**Code execution**](/docs/code-execution)

supported

[**Context caching**](/docs/caching)

supported

[**File search**](/docs/file-search)

supported

[**Function calling**](/docs/function-calling)

supported

[**Grounding with Google Maps**](/docs/maps-grounding)

supported

[**Grounding with Google Search**](/docs/google-search)

supported

[**Image generation**](/docs/image-generation)

not-supported

[**Live API**](/docs/live-api)

not-supported

[**Structured outputs**](/docs/structured-output)

supported

[**Thinking**](/docs/thinking)

supported

[**URL context**](/docs/url-context)

supported

</td>
</tr>
<tr>
<td>

Consumption options

</td>
<td>

[**Batch API**](/docs/batch-api)

supported

[**Flex inference**](/docs/flex-inference)

supported

[**Priority inference**](/docs/priority-inference)

supported

</td>
</tr>
<tr>
<td>

Versions

</td>
<td>

Read the [model version patterns](/docs/models#model-versions) for more details.

*   Deprecated: `gemini-2.5-flash` (automatically routed to `gemini-3.5-flash-lite`)
*   Shut down: [gemini-2.5-flash-preview-09-2025](/docs/models/gemini-2.5-flash-preview-09-2025)

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

June 2025

</td>
</tr>
<tr>
<td>

Knowledge cutoff

</td>
<td>

January 2025

</td>
</tr>
</tbody>
</table>
