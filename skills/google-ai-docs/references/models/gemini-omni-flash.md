> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini Omni Flash

Gemini Omni Flash is a high-performance model for fast, conversational video
generation and editing. It excels at turning text and images into video,
lets you refine and edit generated videos through natural language
conversations using the Interactions API, and supports video extension,
up to 4K output resolution, and advanced interpolation.

[Try in Google AI Studio](https://aistudio.google.com?model=gemini-omni-1.2-flash)

> **Info:**
>
> Use your coding agent to migrate to Gemini Omni 1.2 Flash:
>
> ```prompt
> Migrate this project's video generation code to gemini-omni-1.2-flash using https://aistudio.google.com/docs/models/gemini-omni-flash.md and https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md. Ask me to confirm which files or directories to edit first.
> ```

## Documentation {#documentation}

Visit the [Gemini Omni Flash](/docs/omni)
page for full coverage of features and capabilities.

## gemini-omni-1.2-flash {#gemini-omni-1.2-flash}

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
`gemini-omni-1.2-flash`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Input**
Text, Image, Video (up to 15s for editing and 10s lookback for extension)

**Output**
Video with native Audio, Text

</td>
</tr>
<tr>
<td>

Limits

</td>
<td>

**Input token limit**
131,072 tokens

**Output token limit**
65,536 tokens

**Output video**
3s-15s (360p/720p/1080p/4K, 24 FPS; 3s-10s for first and last frame interpolation and per-turn video extension up to 30s total)

</td>
</tr>
<tr>
<td>

Versions

</td>
<td>

Read the [model version patterns](/docs/models#model-versions) for more details.

*   Stable: `gemini-omni-1.2-flash`
*   Deprecated: `gemini-omni-1.1-flash` (routes to `gemini-omni-1.2-flash`)
*   Shut down: `gemini-omni-flash-preview`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

November 2026

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-omni-flash#pricing-gemini-omni-1.2-flash) below.

</td>
</tr>
</tbody>
</table>

### Pricing {#pricing-gemini-omni-1.2-flash}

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

Input price

</th>
<th>

Not available

</th>
<th>

$1.50 (text / image / video)

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Not available

</td>
<td>

$9.00 (text)    
$12.00 (video)*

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

* Billing is based on total output token consumption,
calculated at a rate of 5,792 tokens per second of 720p video. Under Standard
pricing ($12.00 per 1M tokens), this equates to an effective price of
approximately $0.07 per second (~$0.70 for a 10s clip, ~$1.04 for a 15s clip;
$0.023/s for 360p at 1,931 tokens/s; $0.104/s for 1080p with upsampling at 8,688
tokens/s; and $0.209/s for 4K with upsampling at 17,376 tokens/s).
