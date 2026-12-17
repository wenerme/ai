> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini Embedding 2 preview model

> **Caution:**
>
> Gemini Embedding 2 Preview (`gemini-embedding-2-preview`) is
> [deprecated](/docs/deprecations#embedding-deprecated-models). Effective
> November 6, 2026, API requests to `gemini-embedding-2-preview` route to
> [Gemini Embedding 2 (`gemini-embedding-2`)](/docs/models/gemini-embedding-2)
> at [Gemini Embedding 2 rates](/docs/pricing#gemini-embedding-2). Update your
> model string to `gemini-embedding-2`. `gemini-embedding-2` uses the same API
> schema, pricing, and embedding space, so no other code changes or vector
> re-indexing are needed.

Our first multimodal embedding model, providing efficient numerical mapping of
text, images, video, audio, and PDFs into a single unified embedding space. The
Gemini Embedding 2 model is best for cross-modal semantic search, document
retrieval, and recommendation systems that require fast, scalable similarity
calculations across large multimodal datasets.

## Documentation {#documentation}

Visit the [Embeddings](/docs/embeddings) page for full coverage
of features and capabilities.

## gemini-embedding-2-preview {#gemini-embedding-2-preview}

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

**Gemini API**
`gemini-embedding-2-preview`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Input**
Text, image, video, audio, PDF

**Output**
Text embeddings

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Input token limit**
8,192

**Output dimension size**
Flexible, supports: 128 - 3072, Recommended: 768, 1536, 3072

</td>
</tr>
<tr>
<td>

Versions

</td>
<td>

Read the [model version patterns](/docs/models#model-versions) for more details.

*   Deprecated: `gemini-embedding-2-preview` (effective November 6, 2026, routes to `gemini-embedding-2`)

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

March 2026

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-embedding-2-preview#pricing) below.

</td>
</tr>
</tbody>
</table>

## Pricing {#pricing}

Standard

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Text input price

</th>
<th>

Free of charge

</th>
<th>

$0.20

</th>
</tr>
<tr>
<td>

Image input price

</td>
<td>

Free of charge

</td>
<td>

$0.45 ($0.00012 per image)

</td>
</tr>
<tr>
<td>

Audio input price

</td>
<td>

Free of charge

</td>
<td>

$6.50 ($0.00016 per second)

</td>
</tr>
<tr>
<td>

Video input price

</td>
<td>

Free of charge

</td>
<td>

$12.00 ($0.00079 per frame)

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

[Yes](/docs/terms)

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

Batch

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Text input price

</th>
<th>

Not available

</th>
<th>

$0.10

</th>
</tr>
<tr>
<td>

Image input price

</td>
<td>

Not available

</td>
<td>

$0.225 ($0.00006 per image)

</td>
</tr>
<tr>
<td>

Audio input price

</td>
<td>

Not available

</td>
<td>

$3.25 ($0.00008 per second)

</td>
</tr>
<tr>
<td>

Video input price

</td>
<td>

Not available

</td>
<td>

$6.00 ($0.000395 per frame)

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

[Yes](/docs/terms)

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>
