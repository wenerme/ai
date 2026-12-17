> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 3.7 Flash

> **Caution:**
>
>  **Deprecated:** Gemini 3.7 Flash
> (`gemini-3.7-flash`) is deprecated and has been replaced by
> [Gemini 3.8 Flash (`gemini-3.8-flash`)](/docs/latest-model). It is no longer
> available to select in Google AI Studio, and API requests to
> `gemini-3.7-flash` are automatically routed to `gemini-3.8-flash`.

Gemini 3.7 Flash is a previous-generation model in the Gemini 3 series of
natively multimodal reasoning models, now replaced by
[Gemini 3.8 Flash](/docs/latest-model).

## Documentation {#documentation}

Visit the [What's new in Gemini 3.7 Flash](/docs/whats-new-gemini-3.7) page for
reference coverage of features and capabilities, or the
[Latest model](/docs/latest-model) page for Gemini 3.8 Flash.

## gemini-3.7-flash {#gemini-37-flash}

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

`gemini-3.7-flash`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, Image, Video, Audio, and PDF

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

[**Computer use**](/docs/computer-use)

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

Supported (low, medium, high)

Note: `minimal` is not supported and returns an error.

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

*   Deprecated: `gemini-3.7-flash` (automatically routed to `gemini-3.8-flash`)

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

August 2026

</td>
</tr>
<tr>
<td>

Model card

</td>
<td>

[Model card](https://deepmind.google/models/model-cards/gemini-3-7-flash/)

</td>
</tr>
</tbody>
</table>
