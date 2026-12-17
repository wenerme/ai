> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 4 Argon

> **Caution:**
>
> Gemini 4 Argon (`gemini-4-argon`) is
> [deprecated](/docs/deprecations#gemini-4-models) and is no longer available to
> select in Google AI Studio. Effective December 15, 2026, API requests to
> `gemini-4-argon` from existing projects automatically route to
> [Gemini 4 Carbon (`gemini-4-carbon`)](/docs/models/gemini-4-carbon) at
> [Gemini 4 Carbon rates](/docs/pricing#gemini-4-carbon). New projects cannot
> call `gemini-4-argon`.
>
> Both models share the same API schema, rate limits, and Standard, Batch, Flex,
> and Priority rates. `gemini-4-carbon` can spend more thinking tokens. Update
> your model string to `gemini-4-carbon`, or use
> [Gemini 4 Neon (`gemini-4-neon`)](/docs/models/gemini-4-neon) for faster
> responses. Review the
> [Gemini 4 Carbon migration guide](/docs/whats-new-gemini-4-carbon#migrate-from-gemini-4-argon)
> or the
> [Gemini 4 Neon migration guide](/docs/whats-new-gemini-4-neon#migrate-from-gemini-4).

Gemini 4 Argon (`gemini-4-argon`) is a deprecated Gemini 4 frontier reasoning model. API requests from existing projects automatically route to [Gemini 4 Carbon](/docs/models/gemini-4-carbon). New projects cannot call `gemini-4-argon`. Like Carbon, it supports a unified 1M-token context window and [long decode](/docs/long-decode) up to 1M tokens.

## Documentation {#documentation}

Visit [What's new in Gemini 4 Argon](/docs/whats-new-gemini-4-argon) for reference coverage of features and API details. For upgrade options, see the [Gemini 4 Carbon migration guide](/docs/whats-new-gemini-4-carbon#migrate-from-gemini-4-argon) or [Choosing a model](/docs/choosing-a-model).

## gemini-4-argon {#gemini-4-argon}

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

`gemini-4-argon`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, Image, Video, Audio, and [Documents](/docs/document-processing) (PDF, Office, OpenDocument)

**Output**
Text

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Context window (unified input and output token limit)**
1,048,576

**Max output**
65,536 (default synchronous) / up to 1,048,576 (with [long decode](/docs/long-decode))

</td>
</tr>
<tr>
<td>

Capabilities

</td>
<td>

[**Agentic video understanding**](/docs/video-understanding#agentic-video-understanding)

Supported (defaults to static)

[**Audio generation**](/docs/speech-generation)

not-supported

[**Code execution**](/docs/code-execution)

supported

[**Computer use**](/docs/computer-use)

supported

[**Context caching**](/docs/caching)

Supported (Implicit only)

Note: Explicit caching is not supported.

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

[**Tool retrieval**](/docs/tool-retrieval)

Supported (Preview)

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

*   Deprecated: `gemini-4-argon` (API requests from existing projects automatically route to `gemini-4-carbon`. New projects cannot call `gemini-4-argon`.)

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

October 2026

</td>
</tr>
<tr>
<td>

Model card

</td>
<td>

[Model card](https://deepmind.google/models/model-cards/gemini-4-argon/)

</td>
</tr>
</tbody>
</table>
