> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Creating an interaction

> **Note:**
>
> You are viewing the beta version of the Interactions API. Endpoints are under `/v1beta/`. The stable [v1 version](/api-reference/interactions-api/create-interaction?api-version=v1) is also available.

`POST` `https://generativelanguage.googleapis.com/v1beta/interactions`

Creates a new interaction.

## Request Body {#request-body .hide-from-toc}

**model**: `ModelOption`

The name of the `Model` used for generating the interaction. **Required if `agent` is not provided.**

Possible values:

- `gemma-4-26b-a4b-it`: Gemma 4 26B A4B IT
- `gemma-4-31b-it`: Gemma 4 31B IT
- `gemini-flash-latest`: Latest release of Gemini Flash
- `gemini-flash-lite-latest`: Latest release of Gemini Flash-Lite
- `gemini-pro-latest`: Latest release of Gemini Pro
- `gemini-2.5-flash`: Our first hybrid reasoning model which supports a 1M token context window and has thinking budgets.
- `gemini-2.5-pro`: Our state-of-the-art multipurpose model, which excels at coding and complex reasoning tasks.
- `gemini-2.5-flash-lite`: Our smallest and most cost effective model, built for at scale usage.
- `gemini-3.5-flash-lite`: Gemini 3.5 Flash-Lite - Our fastest, most cost-effective 3.5 model for high-throughput execution.
- `gemini-2.5-flash-image`: Our native image generation model, optimized for speed, flexibility, and contextual understanding. Text input and output is priced the same as 2.5 Flash.
- `gemini-3-flash-preview`: Our most intelligent model built for speed, combining frontier intelligence with superior search and grounding.
- `gemini-3.1-pro-preview`: Our latest SOTA reasoning model with unprecedented depth and nuance, and powerful multimodal understanding and coding capabilities.
- `gemini-3.1-pro-preview-customtools`: Gemini 3.1 Pro Preview optimized for custom tool usage
- `gemini-3.1-flash-lite`: Our most cost-efficient model, optimized for high-volume agentic tasks, translation, and simple data processing.
- `gemini-3.1-flash-lite-image`: Gemini 3.1 Flash Lite Image.
- `gemini-3-pro-image`: Gemini 3 Pro Image
- `nano-banana-pro-preview`: Gemini 3 Pro Image Preview
- `gemini-3.1-flash-image`: Gemini 3.1 Flash Image.
- `gemini-nano-banana-2.1`: Gemini Nano Banana 2.1.
- `gemini-nano-banana-3`: Gemini Nano Banana 3.
- `gemini-3.1-flash-tts-preview`: Gemini 3.1 Flash TTS: Powerful, low-latency speech generation. Enjoy natural outputs, steerable prompts, and new expressive audio tags for precise narration control.
- `gemini-3.5-flash`: Gemini 3.5 Flash - Our earlier Flash model, built for speed and foundational performance across routine, high-throughput workloads.
- `gemini-3.6-flash`: Gemini 3.6 Flash - Our previous generation Flash model, balancing speed and multimodal capabilities across general agentic and everyday tasks.
- `gemini-3.7-flash`: Gemini 3.7 Flash - Our high-speed, efficient Flash model built for everyday coding, agentic tool use, and reliable multi-step execution.
- `gemini-3.8-flash`: Gemini 3.8 Flash - Our most intelligent Flash model, engineered for long-horizon software engineering, autonomous agents, and complex enterprise workflows.
- `gemini-4-argon`: Gemini 4 Argon - Our new frontier model, built to solve the hardest problems with depth and precision across real-world software engineering and knowledge work.
- `gemini-4-carbon`: Gemini 4 Carbon - Our most capable reasoning model, built for sustained agentic coding, multimodal knowledge work, scientific discovery, and cybersecurity defense.
- `gemini-4-hydrogen`: Gemini 4 Hydrogen - A model with frontier-level intelligence, built for fast, dependable execution across coding, agentic workflows, and multimodal knowledge work.
- `gemini-4-neon`: Gemini 4 Neon - Frontier-level intelligence with fast end-to-end task completion across complex software engineering, analytical, and science workflows.
- `gemini-3.8-flash-tts`: Gemini 3.8 Flash TTS - Flagship TTS model for Voice Design and dual-speaker screenplay control. Prompt custom vocal personas, direct line-by-line delivery, and add vocal bursts.
- `gemini-3.8-flash-lite-tts`: Gemini 3.8 Flash Lite TTS - High-speed and cost-efficient, ideal for rapid dubbing, media localization, and high-throughput voice agents. Direct replacement for gemini-3.1-flash-tts-preview.
- `gemini-3.5-transcribe`: Gemini 3.5 Transcribe - Low-latency speech-to-text model with utterance-based language detection, speaker diarization, word-level timestamps, and custom vocabulary biasing.
- `gemini-transcribe-1`: Gemini Transcribe 1 - Speech-to-text model for pre-recorded audio up to 8 hours with word-level timestamps, 8-speaker diarization, 1,000-term custom vocabulary, and Smart transcription.
- `lyria-3-clip-preview`: Our low-latency, music generation model optimized for high-fidelity audio clips and precise rhythmic control.
- `lyria-3-pro-preview`: Our advanced, full-song generative model with deep compositional understanding, optimized for precise structural control and complex transitions across diverse musical styles.
- `gemini-robotics-er-1.6-preview`: Gemini Robotics-ER 1.6 Preview
- `gemini-robotics-er-2-preview`: Gemini Robotics Embodied Reasoning 2 Preview
- `lyria-3.5`: Our previous-generation music generation model, optimized for full-length songs with complex structural coherence.
- `lyria-4`: Our next-generation music generation model for full-length songs with instrumental audio references and multi-turn editing.
- `gemini-omni-1.2-flash`: Gemini Omni 1.2 Flash - Our latest multimodal model for fast, conversational video generation, editing, and cinematic control.
- `gemini-omni-1.1-flash`: Our high-performance multimodal model designed for fast, conversational video generation, editing, and cinematic control.
- `gemini-omni-flash-preview`: Preview release of our multimodal model for conversational video generation, editing, and cinematic control.

**agent**: `AgentOption`

The name of the `Agent` used for generating the interaction. **Required if `model` is not provided.**

Possible values:

- `deep-research-preview-04-2026`: Gemini Deep Research Agent
- `deep-research-max-preview-04-2026`: Gemini Deep Research Max Agent
- `antigravity-preview-05-2026`: Use the Antigravity managed agent to perform multi-step tasks that require reasoning, file operations, and tool use.
- `antigravity-preview-09-2026`: Use the Antigravity managed agent to perform multi-step tasks that require reasoning, file operations, and tool use.

**input**: required [`Content`](/api-reference/interactions-api/create-interaction#Resource:Content) or [`Content`](/api-reference/interactions-api/create-interaction#Resource:Content) `array` or [`Step`](/api-reference/interactions-api/create-interaction#Resource:Step) `array` or `string`

The inputs for the interaction (common to both Model and Agent).

**generation_config**: `GenerationConfig`

**Model Configuration** Configuration parameters for the model interaction. *Alternative to `agent_config`. Only applicable when `model` is set.*

**seed**: `integer`

Seed used in decoding for reproducibility.

**stop_sequences**: `string array`

A list of character sequences that will stop output interaction.

**tool_choice**: [`ToolChoiceConfig`](/api-reference/interactions-api/create-interaction#Resource:ToolChoiceConfig) or `string enum`

The tool choice configuration.

**Possible Types:** {.api-ref-label}

**[ToolChoiceConfig](/api-reference/interactions-api/create-interaction#Resource:ToolChoiceConfig)**

The tool choice configuration containing allowed tools.

**allowed_tools**: `AllowedTools`

The allowed tools.

**mode**: `string enum`

The mode of the tool choice.

Possible values:

- `auto`: Auto tool choice.
- `any`: Any tool choice.
- `none`: No tool choice.
- `validated`: Validated tool choice.

**tools**: `string array`

The names of the allowed tools.

**string enum**

Possible values:

- `auto`: Auto tool choice.
- `any`: Any tool choice.
- `none`: No tool choice.
- `validated`: Validated tool choice.

**stream_function_call_arguments**: `boolean`

When true, the arguments of a single function call stream out in multiple `arguments_delta` pieces. Independent of the tool choice mode.

**thinking_level**: `ThinkingLevel`

The level of thought tokens that the model should generate.

Possible values:

- `minimal`: Little to no thinking.
- `low`: Low thinking level.
- `medium`: Medium thinking level.
- `high`: High thinking level.
- `xhigh`: Extra high thinking level, above `high`.

**thinking_summaries**: `ThinkingSummaries`

Whether to include thought summaries in the response.

Possible values:

- `auto`: Auto thinking summaries.
- `none`: No thinking summaries.

**max_output_tokens**: `integer`

The maximum number of tokens to include in the response.

**video_config**: `VideoConfig`

Configuration for video generation.

**task**: `string enum`

Optional task mode for video generation. If not specified, the model automatically determines the appropriate mode based on the provided text prompt and input media.

Possible values:

- `text_to_video`: Generates video solely from a text prompt.
- `image_to_video`: Generates video from one or two source images. The first image defines the starting frame, and the optional second image defines the ending frame.
- `reference_to_video`: Generates video using reference media (such as images, audio, or video).
- `edit`: Modifies an existing input video.
- `extend`: Extends an existing input video.

**transcription_config**: `TranscriptionConfig`

Optional. Configuration for speech recognition (transcription). If present, ASR is enabled.

**language_codes**: `string array`

Optional. BCP-47 language codes providing hints about the languages present in the audio. If omitted or empty, defaults to automatic language detection.

**custom_vocabulary**: `string array`

Optional. A list of custom vocabulary phrases to bias the speech recognition model toward recognizing specific terms.

**mode**: `TranscriptionMode` or `string enum`

Discriminated transcription mode options or enum.

**Possible Types:** {.api-ref-label}

**SmartTranscriptionMode**

Configuration for smart transcription mode.

**type**: required `object`

Value: `smart`

**source_text**: `string`

The source text to be edited or rewritten via voice instructions. When provided, the model performs voice-driven editing and outputs the finalized replacement text.

**VerbatimTranscriptionMode**

Configuration for verbatim transcription mode.

**type**: required `object`

Value: `verbatim`

**timestamp_granularities**: `string array`

Optional. The granularity of timestamps to include in the transcription output. Supported values: "word". If empty, no timestamps are generated.

**diarization_mode**: `string`

Optional. Configures speaker diarization. Supported values: "speaker".

**string enum**

Possible values:

- `verbatim`: Verbatim transcription mode.
- `smart`: Smart transcription mode.

**structured_speech_config**: `SpeakerConfig` or `SpeechConfig array`

Speech and multi-speaker configuration.

**Possible Types:** {.api-ref-label}

**SpeakerConfig**

Configuration for multi-speaker and speech generation.

**speakers**: `SpeechConfig array`

Individual speaker configurations.

**voice**: `string`

The voice of the speaker.

**language**: `string`

The language of the speech.

**speaker**: `string`

The speaker's name, it should match the speaker name given in the prompt.

**text_normalization**: `string enum`

Controls text normalization before speech synthesis.

Possible values:

- `auto`: Automatically determines whether to apply text normalization based on the model and speech mode.
- `enabled`: Enables text normalization for numbers, currencies, dates, and units.
- `disabled`: Disables text normalization for pre-normalized or phonetic inputs.

**SpeechConfig array**

The configuration for speech interaction.

**voice**: `string`

The voice of the speaker.

**language**: `string`

The language of the speech.

**speaker**: `string`

The speaker's name, it should match the speaker name given in the prompt.

**agent_config**: `AntigravityAgentConfig` or `DeepResearchAgentConfig` or `DynamicAgentConfig`

**Agent Configuration** Configuration for the agent. *Alternative to `generation_config`. Only applicable when `agent` is set.*

**Possible Types:** {.api-ref-label}

**AntigravityAgentConfig**

Configuration for the Antigravity agent runtime. Provides server-side control over the agent's execution environment and tool configuration.

**type**: required `object`

Value: `antigravity`

**model**: `string`

The model to use for agent reasoning.

**max_total_tokens**: `string`

Max total tokens for the agent run.

**DeepResearchAgentConfig**

Configuration for the Deep Research agent.

**type**: required `object`

Value: `deep-research`

**thinking_summaries**: `ThinkingSummaries`

Whether to include thought summaries in the response.

Possible values:

- `auto`: Auto thinking summaries.
- `none`: No thinking summaries.

**visualization**: `string enum`

Whether to include visualizations in the response.

Possible values:

- `off`: Do not include visualizations.
- `auto`: Automatically include visualizations.

**collaborative_planning**: `boolean`

Enables human-in-the-loop planning for the Deep Research agent. If set to true, the Deep Research agent will provide a research plan in its response. The agent will then proceed only if the user confirms the plan in the next turn.

**DynamicAgentConfig**

Configuration for dynamic agents.

**type**: required `object`

Value: `dynamic`

**cache_control**: `RequestCacheControl` or `string enum`

Input only. Request-level prefix caching controls for this turn. When omitted, the project or platform default applies. Not stored or inherited across `previous_interaction_id` turns.

**Possible Types:** {.api-ref-label}

**RequestCacheControl**

Request-level prefix caching controls.

**mode**: required `string enum`

Request-level prefix caching mode. Omitting `cache_control` applies the project or platform default.

Possible values:

- `off`: Disables all cache writes for this turn while still allowing cached-read lookups.

**string enum**

Possible values:

- `off`: Disables all cache writes for this turn while still allowing cached-read lookups.

**system_instruction**: `string`

System instruction for the interaction.

**tools**: [`Tool`](/api-reference/interactions-api/create-interaction#Resource:Tool) `array`

A list of tool declarations the model may call during interaction.

**response_format**: [`ResponseFormat`](/api-reference/interactions-api/create-interaction#Resource:ResponseFormat) or [`ResponseFormat`](/api-reference/interactions-api/create-interaction#Resource:ResponseFormat) `array`

Enforces that the generated response is a JSON object that complies with the JSON schema specified in this field.

**Possible Types:** {.api-ref-label}

**[ResponseFormat](/api-reference/interactions-api/create-interaction#Resource:ResponseFormat)**

**[ResponseFormat](/api-reference/interactions-api/create-interaction#Resource:ResponseFormat) array**

A list where each item is one of: `AudioResponseFormat`, `ImageResponseFormat`, `TextResponseFormat`, `VideoResponseFormat`.

**previous_interaction_id**: `string`

The ID of the previous interaction, if any.

**environment**: [`EnvironmentConfig`](/api-reference/interactions-api/create-interaction#Resource:EnvironmentConfig) or `string`

The environment configuration for the interaction. Can be an object specifying remote environment sources or a string referencing an existing environment ID.

**Possible Types:** {.api-ref-label}

**[EnvironmentConfig](/api-reference/interactions-api/create-interaction#Resource:EnvironmentConfig)**

Configuration for a custom environment.

**type**: required `object`

Value: `remote`

**sources**: `Source array`

**type**: `string enum`

Possible values:

- `gcs`: A Cloud Storage bucket.
- `inline`: Inline content.
- `repository`: A generic repository. The protocol prefix in the source URL identifies the provider (e.g., github://, gcs://).

**source**: `string`

The source of the environment. For Cloud Storage, this is the Cloud Storage path. For GitHub, this is the GitHub path.

**target**: `string`

Where the source should appear in the environment.

**content**: `string`

The inline content if `type` is `INLINE`.

**encoding**: `string`

Optional encoding for inline content (e.g. `base64`).

**network**: [`EnvironmentNetworkEgressAllowlist`](/api-reference/interactions-api/create-interaction#Resource:EnvironmentNetworkEgressAllowlist) or `string enum`

Network configuration for the environment.

**Possible Types:** {.api-ref-label}

**[EnvironmentNetworkEgressAllowlist](/api-reference/interactions-api/create-interaction#Resource:EnvironmentNetworkEgressAllowlist)**

Network egress configuration for the environment.

**allowlist**: `EgressRule array` or `string enum`

List of allowed domains and their configurations. Set to `"disabled"` to block all network egress.

**Possible Types:** {.api-ref-label}

**EgressRule array**

A single domain allowlist rule with optional header injection.

**domain**: required `string`

Domain to allow outbound requests to. Supports wildcards (e.g. '*.googleapis.com'). Use '*' to allow all domains.

**transform**: `object`

Headers to inject into requests matching this rule. Key: header name (e.g., "Authorization"). Value: header value (e.g., "Bearer your-token").

**credential**: `string`

Optional. Reference to a server-managed Credential resource by ID.

**string enum**

Possible values:

- `disabled`: All network egress is blocked.

**string enum**

Possible values:

- `disabled`: All network egress is blocked.

**environment_id**: `string`

Optional. The environment ID for the interaction. If specified, the request will update the existing environment instead of creating a new one; creation-only fields (`env` and `sources`) cannot be updated when resuming an existing environment.

**env**: `object` or `string`

Environment variables to set in the sandbox environment.

**Possible Types:** {.api-ref-label}

**string**

A direct string value.

**mode**: `string enum`

The compute lifecycle mode for this environment.

Possible values:

- `on_demand`: The compute lifecycle mode for this environment.
- `self_hosted`: The compute lifecycle mode for this environment.

**custom_config**: `object`

Optional. Arbitrary customer-defined JSON configuration passed through to the self-hosted environment poller. Only supported when `mode` is `SELF_HOSTED`.

**string**

A direct string value.

**service_tier**: `ServiceTier`

The service tier for the interaction.

Possible values:

- `flex`: Flex service tier.
- `standard`: Standard service tier.
- `priority`: Priority service tier.

**webhook_config**: `WebhookConfig`

Optional. Webhook configuration for receiving notifications when the interaction completes.

**uris**: `string array`

Optional. If set, these webhook URIs will be used for webhook events instead of the registered webhooks.

**user_metadata**: `object`

Optional. The user metadata that will be returned on each event emission to the webhooks.

**safety_settings**: `SafetySetting array`

Safety settings for the interaction.

**type**: required `HarmCategory`

The type of harm category to be blocked.

Possible values:

- `hate_speech`: Content that promotes violence or incites hatred against individuals or groups based on certain attributes.
- `dangerous_content`: Content that promotes, facilitates, or enables dangerous activities.
- `harassment`: Abusive, threatening, or content intended to bully, torment, or ridicule.
- `sexually_explicit`: Content that contains sexually explicit material.
- `jailbreak`: Prompts designed to bypass safety filters.

**threshold**: required `string enum`

The threshold for blocking content. If the harm probability exceeds this threshold, the content will be blocked.

Possible values:

- `block_low_and_above`: Block content with a low harm probability or higher.
- `block_medium_and_above`: Block content with a medium harm probability or higher.
- `block_only_high`: Block content with a high harm probability.
- `off`: Turn off the safety filter entirely.

**method**: `string enum`

Optional. The method for blocking content. If not specified, the default behavior is to use the probability score.

Possible values:

- `severity`: The harm block method uses both probability and severity scores.
- `probability`: The harm block method uses the probability score.

**labels**: `object`

The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints) and can only contain lowercase letters, numeric characters, underscores, and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.

**continuation_token**: `string`

Opaque token to resume a long decode. Output: set when status is REQUIRES_CONTINUATION and decoding can be resumed. Input: pass the latest token back unchanged when creating the next interaction to continue decoding.

**stream**: `boolean`

Input only. Whether the interaction will be streamed.

**store**: `boolean`

Input only. Whether to store the response and request for later retrieval.

**background**: `boolean`

Input only. Whether to run the model interaction in the background.

**Example request** {.example-heading}

Simple Request

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Hello, how are you?"
  }'
```

Python

```python
from google import genai

client = genai.Client()
interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Hello, how are you?",
)
print(interaction.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: 'Hello, how are you?',
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;

Client client = new Client();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.of("Hello, how are you?"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("Hello, how are you?")),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = "Hello, how are you?",
});
Console.WriteLine(response.Interaction?.OutputText);
```

Multi-turn

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": [
      { "type": "user_input", "content": [{ "type": "text", "text": "Hello!" }] },
      { "type": "model_output", "content": [{ "type": "text", "text": "Hi there! How can I help you today?" }] },
      { "type": "user_input", "content": [{ "type": "text", "text": "What is the capital of France?" }] }
    ]
  }'
```

Python

```python
from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    input=[
        {
            "type": "user_input",
            "content": [{"type": "text", "text": "Hello!"}],
        },
        {
            "type": "model_output",
            "content": [{
                "type": "text",
                "text": "Hi there! How can I help you today?",
            }],
        },
        {
            "type": "user_input",
            "content": [
                {"type": "text", "text": "What is the capital of France?"}
            ],
        },
    ],
)
print(response.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: [
    {type: 'user_input', content: [{type: 'text', text: 'Hello'}]},
    {
      type: 'model_output',
      content: [
        {type: 'text', text: 'Hi there! How can I help you today?'},
      ],
    },
    {
      type: 'user_input',
      content: [{type: 'text', text: 'What is the capital of France?'}],
    },
  ],
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.interactions.UserInputStep;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;

Client client = new Client();
List<Step> conversation =
    List.of(
        UserInputStep.builder()
            .content(List.of(TextContent.builder().text("Hello!").build()))
            .build(),
        ModelOutputStep.builder()
            .content(
                List.of(
                    TextContent.builder().text("Hi there! How can I help you today?").build()))
            .build(),
        UserInputStep.builder()
            .content(
                List.of(TextContent.builder().text("What is the capital of France?").build()))
            .build());
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.ofStep(conversation))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    history := []gaos_interactions.Step{
        gaos_interactions.NewStep(gaos_interactions.UserInputStep{
            Content: []gaos_interactions.Content{
                gaos_interactions.NewContent(gaos_interactions.TextContent{
                    Text: "Hello!",
                }),
            },
        }),
        gaos_interactions.NewStep(gaos_interactions.ModelOutputStep{
            Content: []gaos_interactions.Content{
                gaos_interactions.NewContent(gaos_interactions.TextContent{
                    Text: "Hi there! How can I help you today?",
                }),
            },
        }),
        gaos_interactions.NewStep(gaos_interactions.UserInputStep{
            Content: []gaos_interactions.Content{
                gaos_interactions.NewContent(gaos_interactions.TextContent{
                    Text: "What is the capital of France?",
                }),
            },
        }),
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput(history)),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
List<Step> history =
[
    new UserInputStep
    {
        Content = [new TextContent { Text = "Hello!" }],
    },
    new ModelOutputStep
    {
        Content = [new TextContent { Text = "Hi there! How can I help you today?" }],
    },
    new UserInputStep
    {
        Content = [new TextContent { Text = "What is the capital of France?" }],
    },
];

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = history,
});
Console.WriteLine(response.Interaction?.OutputText);
```

Image Input

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": [
      {
        "type": "text",
        "text": "What is in this picture?"
      },
      {
        "type": "image",
        "data": "BASE64_ENCODED_IMAGE",
        "mime_type": "image/png"
      }
    ]
  }'
```

Python

```python
from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    input=[
        {"type": "text", "text": "What is in this picture?"},
        {
            "type": "image",
            "data": "BASE64_ENCODED_IMAGE",
            "mime_type": "image/png",
        },
    ],
)
print(response.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: [
    {type: 'text', text: 'What is in this picture?'},
    {type: 'image', data: 'BASE64_ENCODED_IMAGE', mime_type: 'image/png'},
  ],
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;

Client client = new Client();
List<Content> content =
    List.of(
        TextContent.builder().text("What is in this picture?").build(),
        ImageContent.builder()
            .data("BASE64_ENCODED_IMAGE")
            .mimeType(ImageContentMimeType.IMAGE_PNG)
            .build());
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.ofContent(content))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    contents := []gaos_interactions.Content{
        gaos_interactions.NewContent(gaos_interactions.TextContent{
            Text: "What is in this picture?",
        }),
        gaos_interactions.NewContent(gaos_interactions.ImageContent{
            Data:     genai.Ptr("BASE64_ENCODED_IMAGE"),
            MimeType: gaos_interactions.ImageContentMimeTypeImagePng.ToPointer(),
        }),
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput(contents)),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var imageData = "BASE64_ENCODED_IMAGE";


List<Content> contents =
[
    new TextContent { Text = "What is in this picture?" },
    new ImageContent
    {
        Data = imageData,
        MimeType = ImageContentMimeType.ImagePng,
    },
];

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = contents,
});
Console.WriteLine(response.Interaction?.OutputText);
```

Function Calling

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "tools": [
      {
        "type": "function",
        "name": "get_weather",
        "description": "Get the current weather in a given location",
        "parameters": {
          "type": "object",
          "properties": {
            "location": {
              "type": "string",
              "description": "The city and state, e.g. San Francisco, CA"
            }
          },
          "required": [
            "location"
          ]
        }
      }
    ],
    "input": "What is the weather like in Boston, MA?"
  }'
```

Python

```python
from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    tools=[{
        "type": "function",
        "name": "get_weather",
        "description": "Get the current weather in a given location",
        "parameters": {
            "type": "object",
            "properties": {
                "location": {
                    "type": "string",
                    "description": (
                        "The city and state, e.g. San Francisco, CA"
                    ),
                }
            },
            "required": ["location"],
        },
    }],
    input="What is the weather like in Boston, MA?",
)
print(response.steps[-1])
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  tools: [
    {
      type: 'function',
      name: 'get_weather',
      description: 'Get the current weather in a given location',
      parameters: {
        type: 'object',
        properties: {
          location: {
            type: 'string',
            description: 'The city and state, e.g. San Francisco, CA',
          },
        },
        required: ['location'],
      },
    },
  ],
  input: 'What is the weather like in Boston, MA?',
});
console.log(interaction.steps.at(-1));
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Function;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;
import java.util.Map;

Client client = new Client();
Map<String, Object> parameters =
    Map.of(
        "type", "object",
        "properties",
            Map.of(
                "location",
                Map.of(
                    "type", "string",
                    "description", "The city and state, e.g. San Francisco, CA")),
        "required", List.of("location"));
Function functionTool =
    Function.builder()
        .name("get_weather")
        .description("Get the current weather in a given location")
        .parameters(parameters)
        .build();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .tools(List.of(functionTool))
        .input(InteractionsInput.of("What is the weather like in Boston, MA?"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
List<Step> steps = interaction.steps().orElse(List.of());
if (!steps.isEmpty()) {
  System.out.println(steps.get(steps.size() - 1));
}
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    function := gaos_interactions.Function{
        Name:        genai.Ptr("get_weather"),
        Description: genai.Ptr("Get the current weather in a given location"),
        Parameters: map[string]any{
            "type": "object",
            "properties": map[string]any{
                "location": map[string]any{
                    "type":        "string",
                    "description": "The city and state, e.g. San Francisco, CA",
                },
            },
            "required": []string{"location"},
        },
    }

    tool := gaos_interactions.NewTool(function)

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("What is the weather like in Boston, MA?")),
        Tools: []gaos_interactions.Tool{tool},
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil {
        for _, step := range res.Interaction.Steps {
            if step.FunctionCallStep != nil {
                fmt.Println("Function Call:", step.FunctionCallStep.Name)
                fmt.Println("Arguments:", step.FunctionCallStep.Arguments)
            }
        }
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using System.Text.Json;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var function = new Function
{
    Name = "get_weather",
    Description = "Get the current weather in a given location",
    Parameters = new Dictionary<string, object>
    {
        ["type"] = "object",
        ["properties"] = new Dictionary<string, object>
        {
            ["location"] = new Dictionary<string, object>
            {
                ["type"] = "string",
                ["description"] = "The city and state, e.g. San Francisco, CA",
            },
        },
        ["required"] = new[] { "location" },
    },
};

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = "What is the weather like in Boston, MA?",
    Tools = [function],
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.FunctionCallStep is { } call)
    {
        Console.WriteLine($"Function Call: {call.Name}");
        Console.WriteLine($"Arguments: {JsonSerializer.Serialize(call.Arguments)}");
    }
}
```

Deep Research

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "agent": "deep-research-preview-04-2026",
    "input": "Find a cure to cancer",
    "background": true
  }'
```

Python

```python
from google import genai

client = genai.Client()
interaction = client.interactions.create(
    agent="deep-research-preview-04-2026",
    input="find a cure to cancer",
    background=True,
)
print(interaction.status)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  agent: 'deep-research-preview-04-2026',
  input: 'find a cure to cancer',
  background: true,
});
console.log(interaction.status);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.AgentOption;
import com.google.genai.gaos.models.interactions.CreateAgentInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionStatus;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;

Client client = new Client();
CreateAgentInteraction params =
    CreateAgentInteraction.builder()
        .agent(AgentOption.of("deep-research-preview-04-2026"))
        .input(InteractionsInput.of("find a cure to cancer"))
        .background(true)
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.status().map(InteractionStatus::value).orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateAgentInteraction{
        Agent:      gaos_interactions.AgentOption("deep-research-preview-04-2026"),
        Input:      genai.Ptr(gaos_interactions.NewInteractionsInput("find a cure to cancer")),
        Background: genai.Ptr(true),
    })

    req := operations.CreateInteractionRequest{
        Body: body,
    }

    res, err := client.Interactions.Create(ctx, req)
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil {
        fmt.Println(res.Interaction.Status)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Agents;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var response = await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = "deep-research-preview-04-2026",
    Input = "find a cure to cancer",
    Background = true,
});
Console.WriteLine(response.Interaction?.Status.Value);
```

Antigravity Agent

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "agent": "antigravity-preview-09-2026",
    "input": "Read Hacker News, summarize the top 5 stories, and save results as a markdown file.",
    "environment": "remote"
  }'
```

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})
interaction = client.interactions.create(
    agent="antigravity-preview-09-2026",
    input=(
        "Read Hacker News, summarize the top 5 stories, and save results as"
        " a markdown file."
    ),
    environment="remote",
)
print(interaction.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({apiVersion: 'v1beta'});
const interaction = await ai.interactions.create({
  agent: 'antigravity-preview-09-2026',
  input:
    'Read Hacker News, summarize the top 5 stories, and save results as a markdown file.',
  environment: 'remote',
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.AgentOption;
import com.google.genai.gaos.models.interactions.CreateAgentInteraction;
import com.google.genai.gaos.models.interactions.CreateAgentInteractionEnvironment;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import com.google.genai.types.HttpOptions;

Client client =
    Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();
CreateAgentInteraction params =
    CreateAgentInteraction.builder()
        .agent(AgentOption.of("antigravity-preview-09-2026"))
        .input(
            InteractionsInput.of(
                "Read Hacker News, summarize the top 5 stories, and save results as a markdown"
                    + " file."))
        .environment(CreateAgentInteractionEnvironment.of("remote"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateAgentInteraction{
        Agent:       gaos_interactions.AgentOption("antigravity-preview-09-2026"),
        Input:       genai.Ptr(gaos_interactions.NewInteractionsInput("Read Hacker News, summarize the top 5 stories, and save results as a markdown file.")),
        Environment: genai.Ptr(gaos_interactions.NewCreateAgentInteractionEnvironment("remote")),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Agents;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var response = await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = "antigravity-preview-09-2026",
    Input = "Read Hacker News, summarize the top 5 stories, and save results as a markdown file.",
    Environment = "remote",
});
Console.WriteLine(response.Interaction?.OutputText);
```

Reuse Environment

REST

```sh
# Step 1: Create an interaction with a fresh remote environment.
RESPONSE=$(curl -s -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "agent": "antigravity-preview-09-2026",
    "input": "Write a hello world script at /workspace/hello.py.",
    "environment": "remote"
  }')
INTERACTION_ID=$(echo "$RESPONSE" | python3 -c "import sys,json; print(json.load(sys.stdin)['id'])")
ENV_ID=$(echo "$RESPONSE" | python3 -c "import sys,json; print(json.load(sys.stdin)['environment_id'])")

# Step 2: Reuse the same environment in a follow-up interaction.
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"agent\": \"antigravity-preview-09-2026\",
    \"input\": \"Modify the script to accept a name argument and greet the user.\",
    \"environment\": \"$ENV_ID\",
    \"previous_interaction_id\": \"$INTERACTION_ID\"
  }"
```

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

# Step 1: Create an interaction with a fresh remote environment.
interaction = client.interactions.create(
    agent="antigravity-preview-09-2026",
    input="Write a hello world script at /workspace/hello.py.",
    environment="remote",
)
print(f"Environment ID: {interaction.environment_id}")

# Step 2: Reuse the same environment in a follow-up interaction.
interaction_2 = client.interactions.create(
    agent="antigravity-preview-09-2026",
    input="Modify the script to accept a name argument and greet the user.",
    environment=interaction.environment_id,
    previous_interaction_id=interaction.id,
)
print(interaction_2.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({apiVersion: 'v1beta'});

// Step 1: Create an interaction with a fresh remote environment.
const interaction = await ai.interactions.create({
  agent: 'antigravity-preview-09-2026',
  input: 'Write a hello world script at /workspace/hello.py.',
  environment: 'remote',
});
console.log(`Environment ID: ${interaction.environment_id}`);

// Step 2: Reuse the same environment in a follow-up interaction.
const interaction2 = await ai.interactions.create({
  agent: 'antigravity-preview-09-2026',
  input: 'Modify the script to accept a name argument and greet the user.',
  environment: interaction.environment_id,
  previous_interaction_id: interaction.id,
});
console.log(interaction2.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.environments.Environment;
import com.google.genai.gaos.models.interactions.AgentOption;
import com.google.genai.gaos.models.interactions.CreateAgentInteraction;
import com.google.genai.gaos.models.interactions.CreateAgentInteractionEnvironment;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import com.google.genai.types.HttpOptions;

Client client =
    Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();

// Step 1: Create an interaction with a fresh remote environment.
CreateAgentInteraction params1 =
    CreateAgentInteraction.builder()
        .agent(AgentOption.of("antigravity-preview-09-2026"))
        .input(InteractionsInput.of("Write a hello world script at /workspace/hello.py."))
        .environment(CreateAgentInteractionEnvironment.of("remote"))
        .build();
CreateInteractionResponse response1 =
    client.interactions.create(CreateInteractionRequestBody.of(params1));
Interaction interaction1 =
    response1.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println("Environment ID: " + interaction1.environmentId().orElse(""));

// Step 2: Reuse the same environment in a follow-up interaction.
CreateAgentInteraction params2 =
    CreateAgentInteraction.builder()
        .agent(AgentOption.of("antigravity-preview-09-2026"))
        .input(
            InteractionsInput.of(
                "Modify the script to accept a name argument and greet the user."))
        .environment(
            CreateAgentInteractionEnvironment.of(interaction1.environmentId().orElse("")))
        .previousInteractionId(interaction1.id().orElse(null))
        .build();
CreateInteractionResponse response2 =
    client.interactions.create(CreateInteractionRequestBody.of(params2));
Interaction interaction2 =
    response2.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction2.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }

    // Step 1: Create an interaction with a fresh remote environment.
    body1 := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateAgentInteraction{
        Agent:       gaos_interactions.AgentOption("antigravity-preview-09-2026"),
        Input:       genai.Ptr(gaos_interactions.NewInteractionsInput("Write a hello world script at /workspace/hello.py.")),
        Environment: genai.Ptr(gaos_interactions.NewCreateAgentInteractionEnvironment("remote")),
    })

    res1, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body1})
    if err != nil {
        log.Fatal(err)
    }

    if res1.Interaction == nil || res1.Interaction.EnvironmentID == nil {
        log.Fatal("No environment ID returned")
    }
    fmt.Printf("Environment ID: %s\n", *res1.Interaction.EnvironmentID)

    // Step 2: Reuse the same environment in a follow-up interaction.
    body2 := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateAgentInteraction{
        Agent:                 gaos_interactions.AgentOption("antigravity-preview-09-2026"),
        Input:                 genai.Ptr(gaos_interactions.NewInteractionsInput("Modify the script to accept a name argument and greet the user.")),
        Environment:           genai.Ptr(gaos_interactions.NewCreateAgentInteractionEnvironment(*res1.Interaction.EnvironmentID)),
        PreviousInteractionID: res1.Interaction.ID,
    })

    res2, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body2})
    if err != nil {
        log.Fatal(err)
    }

    if res2.Interaction != nil && res2.Interaction.OutputText != nil {
        fmt.Println(*res2.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Agents;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });

// Step 1: Create an interaction with a fresh remote environment.
var interaction1 = await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = "antigravity-preview-09-2026",
    Input = "Write a hello world script at /workspace/hello.py.",
    Environment = "remote",
});
var envId = interaction1.Interaction?.EnvironmentId
    ?? throw new InvalidOperationException("No environment ID returned.");
Console.WriteLine($"Environment ID: {envId}");

// Step 2: Reuse the same environment in a follow-up interaction.
var interaction2 = await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = "antigravity-preview-09-2026",
    Input = "Modify the script to accept a name argument and greet the user.",
    Environment = envId,
    PreviousInteractionId = interaction1.Interaction?.Id,
});
Console.WriteLine(interaction2.Interaction?.OutputText);
```

With Sources

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "agent": "antigravity-preview-09-2026",
    "input": "List all files under /workspace and summarize what you find.",
    "environment": {
      "type": "remote",
      "sources": [
        {
          "type": "repository",
          "source": "https://github.com/octocat/Spoon-Knife",
          "target": "/workspace/repo"
        },
        {
          "type": "inline",
          "content": "Focus on Python files only.",
          "target": "/workspace/notes.txt"
        }
      ]
    }
  }'
```

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})
interaction = client.interactions.create(
    agent="antigravity-preview-09-2026",
    input="List all files under /workspace and summarize what you find.",
    environment={
        "type": "remote",
        "sources": [
            {
                "type": "repository",
                "source": "https://github.com/octocat/Spoon-Knife",
                "target": "/workspace/repo",
            },
            {
                "type": "inline",
                "content": "Focus on Python files only.",
                "target": "/workspace/notes.txt",
            },
        ],
    },
)
print(interaction.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({apiVersion: 'v1beta'});
const interaction = await ai.interactions.create({
  agent: 'antigravity-preview-09-2026',
  input: 'List all files under /workspace and summarize what you find.',
  environment: {
    type: 'remote',
    sources: [
      {
        type: 'repository',
        source: 'https://github.com/octocat/Spoon-Knife',
        target: '/workspace/repo',
      },
      {
        type: 'inline',
        content: 'Focus on Python files only.',
        target: '/workspace/notes.txt',
      },
    ],
  },
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.environments.Environment;
import com.google.genai.gaos.models.interactions.AgentOption;
import com.google.genai.gaos.models.interactions.CreateAgentInteraction;
import com.google.genai.gaos.models.interactions.CreateAgentInteractionEnvironment;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Source;
import com.google.genai.gaos.models.interactions.SourceType;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import com.google.genai.types.HttpOptions;
import java.util.List;

Client client =
    Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();
com.google.genai.gaos.models.interactions.Environment env =
    com.google.genai.gaos.models.interactions.Environment.builder()
        .sources(
            List.of(
                Source.builder()
                    .type(SourceType.REPOSITORY)
                    .source("https://github.com/octocat/Spoon-Knife")
                    .target("/workspace/repo")
                    .build(),
                Source.builder()
                    .type(SourceType.INLINE)
                    .content("Focus on Python files only.")
                    .target("/workspace/notes.txt")
                    .build()))
        .build();
CreateAgentInteraction params =
    CreateAgentInteraction.builder()
        .agent(AgentOption.of("antigravity-preview-09-2026"))
        .input(
            InteractionsInput.of(
                "List all files under /workspace and summarize what you find."))
        .environment(CreateAgentInteractionEnvironment.of(env))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }

    env := gaos_interactions.Environment{
        Sources: []gaos_interactions.Source{
            {
                Type:   genai.Ptr(gaos_interactions.SourceTypeRepository),
                Source: genai.Ptr("https://github.com/octocat/Spoon-Knife"),
                Target: genai.Ptr("/workspace/repo"),
            },
            {
                Type:    genai.Ptr(gaos_interactions.SourceTypeInline),
                Content: genai.Ptr("Focus on Python files only."),
                Target:  genai.Ptr("/workspace/notes.txt"),
            },
        },
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateAgentInteraction{
        Agent:       gaos_interactions.AgentOption("antigravity-preview-09-2026"),
        Input:       genai.Ptr(gaos_interactions.NewInteractionsInput("List all files under /workspace and summarize what you find.")),
        Environment: genai.Ptr(gaos_interactions.NewCreateAgentInteractionEnvironment(env)),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Agents;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var response = await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = "antigravity-preview-09-2026",
    Input = "List all files under /workspace and summarize what you find.",
    Environment = new EnvironmentConfig
    {
        Sources =
        [
            new Source
            {
                Type = SourceType.Repository,
                SourceValue = "https://github.com/octocat/Spoon-Knife",
                Target = "/workspace/repo",
            },
            new Source
            {
                Type = SourceType.Inline,
                Content = "Focus on Python files only.",
                Target = "/workspace/notes.txt",
            },
        ],
    },
});
Console.WriteLine(response.Interaction?.OutputText);
```

Custom Agent

REST

```sh
# Step 1: Create a custom agent.
curl -X POST https://generativelanguage.googleapis.com/v1beta/agents \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "code-reviewer",
    "base_agent": "antigravity-preview-09-2026",
    "system_instruction": "You are a senior code reviewer. Check every file for bugs, style issues, and security vulnerabilities.",
    "base_environment": {
      "type": "remote",
      "sources": [{
        "type": "repository",
        "source": "https://github.com/octocat/Spoon-Knife",
        "target": "/workspace/repo"
      }]
    }
  }'

# Step 2: Use the custom agent.
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "agent": "code-reviewer",
    "input": "Review the latest changes in /workspace/repo/src and file a summary.",
    "environment": "remote"
  }'
```

Python

```python
import uuid
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

# Step 1: Create a custom agent.
agent_id = f"code-reviewer-{uuid.uuid4().hex[:8]}"
client.agents.create(
    id=agent_id,
    base_agent="antigravity-preview-09-2026",
    system_instruction=(
        "You are a senior code reviewer. Check every file for bugs, style"
        " issues, and security vulnerabilities."
    ),
    base_environment={
        "type": "remote",
        "sources": [{
            "type": "repository",
            "source": "https://github.com/octocat/Spoon-Knife",
            "target": "/workspace/repo",
        }],
    },
)

# Step 2: Use the custom agent.
result = client.interactions.create(
    agent=agent_id,
    input=(
        "Review the latest changes in /workspace/repo/src and file a"
        " summary."
    ),
    environment="remote",
)
print(result.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({apiVersion: 'v1beta'});

// Step 1: Create a custom agent.
const agentId = `code-reviewer-${crypto.randomUUID().slice(0, 8)}`;
await ai.agents.create({
  id: agentId,
  base_agent: 'antigravity-preview-09-2026',
  system_instruction:
    'You are a senior code reviewer. Check every file for bugs, style issues, and security vulnerabilities.',
  base_environment: {
    type: 'remote',
    sources: [
      {
        type: 'repository',
        source: 'https://github.com/octocat/Spoon-Knife',
        target: '/workspace/repo',
      },
    ],
  },
});

// Step 2: Use the custom agent.
const result = await ai.interactions.create({
  agent: agentId,
  input:
    'Review the latest changes in /workspace/repo/src and file a summary.',
  environment: 'remote',
});
console.log(result.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.agents.Agent;
import com.google.genai.gaos.models.agents.BaseEnvironment;
import com.google.genai.gaos.models.environments.Environment;
import com.google.genai.gaos.models.interactions.AgentOption;
import com.google.genai.gaos.models.interactions.CreateAgentInteraction;
import com.google.genai.gaos.models.interactions.CreateAgentInteractionEnvironment;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Source;
import com.google.genai.gaos.models.interactions.SourceType;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import com.google.genai.types.HttpOptions;
import java.util.List;

Client client =
    Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();

// Step 1: Create a custom agent.
String agentId = "code-reviewer-" + UUID.randomUUID().toString().substring(0, 8);
com.google.genai.gaos.models.interactions.Environment baseEnv =
    com.google.genai.gaos.models.interactions.Environment.builder()
        .sources(
            List.of(
                Source.builder()
                    .type(SourceType.REPOSITORY)
                    .source("https://github.com/octocat/Spoon-Knife")
                    .target("/workspace/repo")
                    .build()))
        .build();
Agent customAgent =
    Agent.builder()
        .id(agentId)
        .baseAgent("antigravity-preview-09-2026")
        .systemInstruction(
            "You are a senior code reviewer. Check every file for bugs, style issues, and"
                + " security vulnerabilities.")
        .baseEnvironment(BaseEnvironment.of(baseEnv))
        .build();
client.agents.create(customAgent);

// Step 2: Use the custom agent.
CreateAgentInteraction params =
    CreateAgentInteraction.builder()
        .agent(AgentOption.of(agentId))
        .input(
            InteractionsInput.of(
                "Review the latest changes in /workspace/repo/src and file a summary."))
        .environment(CreateAgentInteractionEnvironment.of("remote"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "time"
    "google.golang.org/genai"
    gaos_agents "google.golang.org/genai/interactions/models/agents"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }

    // Step 1: Create a custom agent.
    agentID := fmt.Sprintf("code-reviewer-%d", time.Now().UnixNano())
    baseEnv := gaos_interactions.Environment{
        Sources: []gaos_interactions.Source{
            {
                Type:   genai.Ptr(gaos_interactions.SourceTypeRepository),
                Source: genai.Ptr("https://github.com/octocat/Spoon-Knife"),
                Target: genai.Ptr("/workspace/repo"),
            },
        },
    }

    _, err = client.Agents.Create(ctx, operations.CreateAgentRequest{
        Body: gaos_agents.Agent{
            ID:                genai.Ptr(agentID),
            BaseAgent:         genai.Ptr("antigravity-preview-09-2026"),
            SystemInstruction: genai.Ptr("You are a senior code reviewer. Check every file for bugs, style issues, and security vulnerabilities."),
            BaseEnvironment:   genai.Ptr(gaos_agents.NewBaseEnvironment(baseEnv)),
        },
    })
    if err != nil {
        log.Fatal(err)
    }

    // Step 2: Use the custom agent.
    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateAgentInteraction{
        Agent:       gaos_interactions.AgentOption(agentID),
        Input:       genai.Ptr(gaos_interactions.NewInteractionsInput("Review the latest changes in /workspace/repo/src and file a summary.")),
        Environment: genai.Ptr(gaos_interactions.NewCreateAgentInteractionEnvironment("remote")),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Agents;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });

// Step 1: Create a custom agent.
var agentId = $"code-reviewer-{Guid.NewGuid().ToString("N")[..8]}";
await client.Agents.CreateAsync(new Agent
{
    Id = agentId,
    BaseAgent = "antigravity-preview-09-2026",
    SystemInstruction = "You are a senior code reviewer. Check every file for bugs, style issues, and security vulnerabilities.",
    BaseEnvironment = new EnvironmentConfig
    {
        Sources =
        [
            new Source
            {
                Type = SourceType.Repository,
                SourceValue = "https://github.com/octocat/Spoon-Knife",
                Target = "/workspace/repo",
            },
        ],
    },
});

// Step 2: Use the custom agent.
var response = await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = agentId,
    Input = "Review the latest changes in /workspace/repo/src and file a summary.",
    Environment = "remote",
});
Console.WriteLine(response.Interaction?.OutputText);
```

Document

REST

```sh
# Write the request to a file: inline base64 data can exceed the shell's
# argument size limit.
cat > request.json <<EOF
{
  "model": "gemini-4-hydrogen",
  "input": [
    {"type": "text", "text": "Summarize this document."},
    {
      "type": "document",
      "mime_type": "application/pdf",
      "data": "$(base64 -w0 report.pdf)"
    }
  ]
}
EOF

curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d @request.json
```

Python

```python
import pathlib
from google import genai


client = genai.Client()
interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input=[
        {"type": "text", "text": "Summarize this document."},
        {
            "type": "document",
            "data": pathlib.Path("report.pdf"),
            "mime_type": "application/pdf",
        },
    ],
)
print(interaction.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';
import * as fs from 'fs';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: [
    {type: 'text', text: 'Summarize this document.'},
    {
      type: 'document',
      data: fs.readFileSync('report.pdf', 'base64'),
      mime_type: 'application/pdf',
    },
  ],
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.DocumentContent;
import com.google.genai.gaos.models.interactions.DocumentContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Base64;
import java.util.List;

Client client = new Client();
Path path = Path.of("report.pdf");


String data = Base64.getEncoder().encodeToString(Files.readAllBytes(path));
List<Content> content =
    List.of(
        TextContent.builder().text("Summarize this document.").build(),
        DocumentContent.builder()
            .data(data)
            .mimeType(DocumentContentMimeType.APPLICATION_PDF)
            .build());
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.ofContent(content))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }


    data, err := os.ReadFile("report.pdf")
    if err != nil {
        log.Fatal(err)
    }

    contents := []gaos_interactions.Content{
        gaos_interactions.NewContent(gaos_interactions.TextContent{
            Text: "Summarize this document.",
        }),
        gaos_interactions.NewContent(gaos_interactions.DocumentContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(data)),
            MimeType: gaos_interactions.DocumentContentMimeTypeApplicationPdf.ToPointer(),
        }),
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput(contents)),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var path = "report.pdf";


var data = Convert.ToBase64String(await File.ReadAllBytesAsync(path));
List<Content> contents =
[
    new TextContent { Text = "Summarize this document." },
    new DocumentContent
    {
        Data = data,
        MimeType = DocumentContentMimeType.ApplicationPdf,
    },
];

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = contents,
});
Console.WriteLine(response.Interaction?.OutputText);
```

Document Page Range

REST

```sh
# Only send pages 2 through 3 (1-indexed, inclusive).
cat > request.json <<EOF
{
  "model": "gemini-4-hydrogen",
  "input": [
    {"type": "text", "text": "Summarize these pages."},
    {
      "type": "document",
      "mime_type": "application/pdf",
      "data": "$(base64 -w0 report.pdf)",
      "processing": {
        "type": "static",
        "page_options": {"start_page": 2, "end_page": 3}
      }
    }
  ]
}
EOF

curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d @request.json
```

Python

```python
import pathlib
from google import genai


client = genai.Client(http_options={"api_version": "v1beta"})
interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input=[
        {"type": "text", "text": "Summarize these pages."},
        {
            "type": "document",
            "data": pathlib.Path("report.pdf"),
            "mime_type": "application/pdf",
            # Only send pages 2 through 3 (1-indexed, inclusive).
            "processing": {
                "type": "static",
                "page_options": {"start_page": 2, "end_page": 3},
            },
        },
    ],
)
print(interaction.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';
import * as fs from 'fs';

const ai = new GoogleGenAI({apiVersion: 'v1beta'});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: [
    {type: 'text', text: 'Summarize these pages.'},
    {
      type: 'document',
      data: fs.readFileSync('report.pdf', 'base64'),
      mime_type: 'application/pdf',
      // Only send pages 2 through 3 (1-indexed, inclusive).
      processing: {
        type: 'static',
        page_options: {start_page: 2, end_page: 3},
      },
    },
  ],
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.DocumentContent;
import com.google.genai.gaos.models.interactions.DocumentContentMimeType;
import com.google.genai.gaos.models.interactions.DocumentMediaProcessing;
import com.google.genai.gaos.models.interactions.DocumentProcessing;
import com.google.genai.gaos.models.interactions.DocumentStaticMediaProcessing;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.PageProcessingOptions;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import com.google.genai.types.HttpOptions;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Base64;
import java.util.List;

Client client =
    Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();
Path path = Path.of("report.pdf");


String data = Base64.getEncoder().encodeToString(Files.readAllBytes(path));
List<Content> content =
    List.of(
        TextContent.builder().text("Summarize these pages.").build(),
        DocumentContent.builder()
            .data(data)
            .mimeType(DocumentContentMimeType.APPLICATION_PDF)
            // Only send pages 2 through 3 (1-indexed, inclusive).
            .processing(
                DocumentProcessing.of(
                    DocumentMediaProcessing.of(
                        DocumentStaticMediaProcessing.builder()
                            .pageOptions(
                                PageProcessingOptions.builder().startPage(2).endPage(3).build())
                            .build())))
            .build());
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.ofContent(content))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }


    data, err := os.ReadFile("report.pdf")
    if err != nil {
        log.Fatal(err)
    }

    contents := []gaos_interactions.Content{
        gaos_interactions.NewContent(gaos_interactions.TextContent{
            Text: "Summarize these pages.",
        }),
        gaos_interactions.NewContent(gaos_interactions.DocumentContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(data)),
            MimeType: gaos_interactions.DocumentContentMimeTypeApplicationPdf.ToPointer(),
            // Only send pages 2 through 3 (1-indexed, inclusive).
            Processing: genai.Ptr(gaos_interactions.NewDocumentProcessing(
                gaos_interactions.NewDocumentMediaProcessing(gaos_interactions.DocumentStaticMediaProcessing{
                    PageOptions: &gaos_interactions.PageProcessingOptions{
                        StartPage: genai.Ptr(2),
                        EndPage:   genai.Ptr(3),
                    },
                }),
            )),
        }),
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput(contents)),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var path = "report.pdf";


var data = Convert.ToBase64String(await File.ReadAllBytesAsync(path));
List<Content> contents =
[
    new TextContent { Text = "Summarize these pages." },
    new DocumentContent
    {
        Data = data,
        MimeType = DocumentContentMimeType.ApplicationPdf,
        // Only send pages 2 through 3 (1-indexed, inclusive).
        Processing = new DocumentStaticMediaProcessing
        {
            PageOptions = new PageProcessingOptions
            {
                StartPage = 2,
                EndPage = 3,
            },
        },
    },
];

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = contents,
});
Console.WriteLine(response.Interaction?.OutputText);
```

Document Text Only

REST

```sh
# Send the extracted page text, without page images.
cat > request.json <<EOF
{
  "model": "gemini-4-hydrogen",
  "input": [
    {"type": "text", "text": "List the section headings."},
    {
      "type": "document",
      "mime_type": "application/pdf",
      "data": "$(base64 -w0 report.pdf)",
      "processing": {
        "type": "static",
        "page_options": {"content_layers": ["page_text"]}
      }
    }
  ]
}
EOF

curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d @request.json
```

Python

```python
import pathlib
from google import genai


client = genai.Client(http_options={"api_version": "v1beta"})
interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input=[
        {"type": "text", "text": "List the section headings."},
        {
            "type": "document",
            "data": pathlib.Path("report.pdf"),
            "mime_type": "application/pdf",
            # Send the extracted page text, without page images.
            "processing": {
                "type": "static",
                "page_options": {"content_layers": ["page_text"]},
            },
        },
    ],
)
print(interaction.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';
import * as fs from 'fs';

const ai = new GoogleGenAI({apiVersion: 'v1beta'});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: [
    {type: 'text', text: 'List the section headings.'},
    {
      type: 'document',
      data: fs.readFileSync('report.pdf', 'base64'),
      mime_type: 'application/pdf',
      // Send the extracted page text, without page images.
      processing: {
        type: 'static',
        page_options: {content_layers: ['page_text']},
      },
    },
  ],
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.DocumentContent;
import com.google.genai.gaos.models.interactions.DocumentContentMimeType;
import com.google.genai.gaos.models.interactions.DocumentMediaProcessing;
import com.google.genai.gaos.models.interactions.DocumentProcessing;
import com.google.genai.gaos.models.interactions.DocumentStaticMediaProcessing;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.PageProcessingOptions;
import com.google.genai.gaos.models.interactions.PageProcessingOptionsContentLayer;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import com.google.genai.types.HttpOptions;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Base64;
import java.util.List;

Client client =
    Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();
Path path = Path.of("report.pdf");


String data = Base64.getEncoder().encodeToString(Files.readAllBytes(path));
List<Content> content =
    List.of(
        TextContent.builder().text("List the section headings.").build(),
        DocumentContent.builder()
            .data(data)
            .mimeType(DocumentContentMimeType.APPLICATION_PDF)
            // Send the extracted page text, without page images.
            .processing(
                DocumentProcessing.of(
                    DocumentMediaProcessing.of(
                        DocumentStaticMediaProcessing.builder()
                            .pageOptions(
                                PageProcessingOptions.builder()
                                    .contentLayers(
                                        List.of(PageProcessingOptionsContentLayer.PAGE_TEXT))
                                    .build())
                            .build())))
            .build());
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.ofContent(content))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }


    data, err := os.ReadFile("report.pdf")
    if err != nil {
        log.Fatal(err)
    }

    contents := []gaos_interactions.Content{
        gaos_interactions.NewContent(gaos_interactions.TextContent{
            Text: "List the section headings.",
        }),
        gaos_interactions.NewContent(gaos_interactions.DocumentContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(data)),
            MimeType: gaos_interactions.DocumentContentMimeTypeApplicationPdf.ToPointer(),
            // Send the extracted page text, without page images.
            Processing: genai.Ptr(gaos_interactions.NewDocumentProcessing(
                gaos_interactions.NewDocumentMediaProcessing(gaos_interactions.DocumentStaticMediaProcessing{
                    PageOptions: &gaos_interactions.PageProcessingOptions{
                        ContentLayers: []gaos_interactions.PageProcessingOptionsContentLayer{
                            gaos_interactions.PageProcessingOptionsContentLayerPageText,
                        },
                    },
                }),
            )),
        }),
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput(contents)),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var path = "report.pdf";


var data = Convert.ToBase64String(await File.ReadAllBytesAsync(path));
List<Content> contents =
[
    new TextContent { Text = "List the section headings." },
    new DocumentContent
    {
        Data = data,
        MimeType = DocumentContentMimeType.ApplicationPdf,
        // Send the extracted page text, without page images.
        Processing = new DocumentStaticMediaProcessing
        {
            PageOptions = new PageProcessingOptions
            {
                ContentLayers = [PageProcessingOptionsContentLayer.PageText],
            },
        },
    },
];

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = contents,
});
Console.WriteLine(response.Interaction?.OutputText);
```

Document Resolution

REST

```sh
# Skim the page images at low resolution.
cat > request.json <<EOF
{
  "model": "gemini-4-hydrogen",
  "input": [
    {"type": "text", "text": "Which pages contain tables?"},
    {
      "type": "document",
      "mime_type": "application/pdf",
      "data": "$(base64 -w0 report.pdf)",
      "resolution": "low",
      "processing": {
        "type": "static",
        "page_options": {"content_layers": ["page_image"]}
      }
    }
  ]
}
EOF

curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d @request.json
```

Python

```python
import pathlib
from google import genai


client = genai.Client(http_options={"api_version": "v1beta"})
interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input=[
        {"type": "text", "text": "Which pages contain tables?"},
        {
            "type": "document",
            "data": pathlib.Path("report.pdf"),
            "mime_type": "application/pdf",
            # Skim the page images at low resolution.
            "resolution": "low",
            "processing": {
                "type": "static",
                "page_options": {"content_layers": ["page_image"]},
            },
        },
    ],
)
print(interaction.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';
import * as fs from 'fs';

const ai = new GoogleGenAI({apiVersion: 'v1beta'});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: [
    {type: 'text', text: 'Which pages contain tables?'},
    {
      type: 'document',
      data: fs.readFileSync('report.pdf', 'base64'),
      mime_type: 'application/pdf',
      // Skim the page images at low resolution.
      resolution: 'low',
      processing: {
        type: 'static',
        page_options: {content_layers: ['page_image']},
      },
    },
  ],
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.DocumentContent;
import com.google.genai.gaos.models.interactions.DocumentContentMimeType;
import com.google.genai.gaos.models.interactions.DocumentMediaProcessing;
import com.google.genai.gaos.models.interactions.DocumentProcessing;
import com.google.genai.gaos.models.interactions.DocumentStaticMediaProcessing;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.MediaResolution;
import com.google.genai.gaos.models.interactions.PageProcessingOptions;
import com.google.genai.gaos.models.interactions.PageProcessingOptionsContentLayer;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import com.google.genai.types.HttpOptions;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Base64;
import java.util.List;

Client client =
    Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();
Path path = Path.of("report.pdf");


String data = Base64.getEncoder().encodeToString(Files.readAllBytes(path));
List<Content> content =
    List.of(
        TextContent.builder().text("Which pages contain tables?").build(),
        DocumentContent.builder()
            .data(data)
            .mimeType(DocumentContentMimeType.APPLICATION_PDF)
            // Skim the page images at low resolution.
            .resolution(MediaResolution.LOW)
            .processing(
                DocumentProcessing.of(
                    DocumentMediaProcessing.of(
                        DocumentStaticMediaProcessing.builder()
                            .pageOptions(
                                PageProcessingOptions.builder()
                                    .contentLayers(
                                        List.of(PageProcessingOptionsContentLayer.PAGE_IMAGE))
                                    .build())
                            .build())))
            .build());
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.ofContent(content))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }


    data, err := os.ReadFile("report.pdf")
    if err != nil {
        log.Fatal(err)
    }

    contents := []gaos_interactions.Content{
        gaos_interactions.NewContent(gaos_interactions.TextContent{
            Text: "Which pages contain tables?",
        }),
        gaos_interactions.NewContent(gaos_interactions.DocumentContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(data)),
            MimeType: gaos_interactions.DocumentContentMimeTypeApplicationPdf.ToPointer(),
            // Skim the page images at low resolution.
            Resolution: gaos_interactions.MediaResolutionLow.ToPointer(),
            Processing: genai.Ptr(gaos_interactions.NewDocumentProcessing(
                gaos_interactions.NewDocumentMediaProcessing(gaos_interactions.DocumentStaticMediaProcessing{
                    PageOptions: &gaos_interactions.PageProcessingOptions{
                        ContentLayers: []gaos_interactions.PageProcessingOptionsContentLayer{
                            gaos_interactions.PageProcessingOptionsContentLayerPageImage,
                        },
                    },
                }),
            )),
        }),
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput(contents)),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var path = "report.pdf";


var data = Convert.ToBase64String(await File.ReadAllBytesAsync(path));
List<Content> contents =
[
    new TextContent { Text = "Which pages contain tables?" },
    new DocumentContent
    {
        Data = data,
        MimeType = DocumentContentMimeType.ApplicationPdf,
        // Skim the page images at low resolution.
        Resolution = MediaResolution.Low,
        Processing = new DocumentStaticMediaProcessing
        {
            PageOptions = new PageProcessingOptions
            {
                ContentLayers = [PageProcessingOptionsContentLayer.PageImage],
            },
        },
    },
];

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = contents,
});
Console.WriteLine(response.Interaction?.OutputText);
```

Document Office

REST

```sh
cat > request.json <<EOF
{
  "model": "gemini-4-hydrogen",
  "input": [
    {"type": "text", "text": "Summarize the first page."},
    {
      "type": "document",
      "mime_type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "data": "$(base64 -w0 demo.docx)",
      "processing": {
        "type": "static",
        "page_options": {"start_page": 1, "end_page": 1}
      }
    }
  ]
}
EOF

curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d @request.json
```

Python

```python
import pathlib
from google import genai


client = genai.Client(http_options={"api_version": "v1beta"})
interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input=[
        {"type": "text", "text": "Summarize the first page."},
        {
            "type": "document",
            "data": pathlib.Path("demo.docx"),
            "mime_type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "processing": {
                "type": "static",
                "page_options": {"start_page": 1, "end_page": 1},
            },
        },
    ],
)
print(interaction.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';
import * as fs from 'fs';

const ai = new GoogleGenAI({apiVersion: 'v1beta'});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: [
    {type: 'text', text: 'Summarize the first page.'},
    {
      type: 'document',
      data: fs.readFileSync('demo.docx', 'base64'),
      mime_type:
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      processing: {
        type: 'static',
        page_options: {start_page: 1, end_page: 1},
      },
    },
  ],
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.DocumentContent;
import com.google.genai.gaos.models.interactions.DocumentContentMimeType;
import com.google.genai.gaos.models.interactions.DocumentMediaProcessing;
import com.google.genai.gaos.models.interactions.DocumentProcessing;
import com.google.genai.gaos.models.interactions.DocumentStaticMediaProcessing;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.PageProcessingOptions;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import com.google.genai.types.HttpOptions;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Base64;
import java.util.List;

Client client =
    Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();
Path path = Path.of("demo.docx");


String data = Base64.getEncoder().encodeToString(Files.readAllBytes(path));
List<Content> content =
    List.of(
        TextContent.builder().text("Summarize the first page.").build(),
        DocumentContent.builder()
            .data(data)
            .mimeType(
                DocumentContentMimeType
                    .APPLICATION_VND_OPENXMLFORMATS_OFFICEDOCUMENT_WORDPROCESSINGML_DOCUMENT)
            .processing(
                DocumentProcessing.of(
                    DocumentMediaProcessing.of(
                        DocumentStaticMediaProcessing.builder()
                            .pageOptions(
                                PageProcessingOptions.builder().startPage(1).endPage(1).build())
                            .build())))
            .build());
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.ofContent(content))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }


    data, err := os.ReadFile("demo.docx")
    if err != nil {
        log.Fatal(err)
    }

    contents := []gaos_interactions.Content{
        gaos_interactions.NewContent(gaos_interactions.TextContent{
            Text: "Summarize the first page.",
        }),
        gaos_interactions.NewContent(gaos_interactions.DocumentContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(data)),
            MimeType: gaos_interactions.DocumentContentMimeTypeApplicationVndOpenxmlformatsOfficedocumentWordprocessingmlDocument.ToPointer(),
            Processing: genai.Ptr(gaos_interactions.NewDocumentProcessing(
                gaos_interactions.NewDocumentMediaProcessing(gaos_interactions.DocumentStaticMediaProcessing{
                    PageOptions: &gaos_interactions.PageProcessingOptions{
                        StartPage: genai.Ptr(1),
                        EndPage:   genai.Ptr(1),
                    },
                }),
            )),
        }),
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput(contents)),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var path = "demo.docx";


var data = Convert.ToBase64String(await File.ReadAllBytesAsync(path));
List<Content> contents =
[
    new TextContent { Text = "Summarize the first page." },
    new DocumentContent
    {
        Data = data,
        MimeType = DocumentContentMimeType.ApplicationVndOpenxmlformatsOfficedocumentWordprocessingmlDocument,
        Processing = new DocumentStaticMediaProcessing
        {
            PageOptions = new PageProcessingOptions
            {
                StartPage = 1,
                EndPage = 1,
            },
        },
    },
];

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = contents,
});
Console.WriteLine(response.Interaction?.OutputText);
```

Document Spreadsheet

REST

```sh
cat > request.json <<EOF
{
  "model": "gemini-4-hydrogen",
  "input": [
    {"type": "text", "text": "Which country has the highest sales?"},
    {
      "type": "document",
      "mime_type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "data": "$(base64 -w0 financials.xlsx)",
      "processing": {
        "type": "static",
        "spreadsheet_options": {
          "sheet_index": 1,
          "visible_cells": "A1:P50",
          "content_layers": ["data", "formulas"]
        }
      }
    }
  ]
}
EOF

curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d @request.json
```

Python

```python
import pathlib
from google import genai


client = genai.Client(http_options={"api_version": "v1beta"})
interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input=[
        {"type": "text", "text": "Which country has the highest sales?"},
        {
            "type": "document",
            "data": pathlib.Path("financials.xlsx"),
            "mime_type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "processing": {
                "type": "static",
                "spreadsheet_options": {
                    "sheet_index": 1,
                    "visible_cells": "A1:P50",
                    "content_layers": ["data", "formulas"],
                },
            },
        },
    ],
)
print(interaction.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';
import * as fs from 'fs';

const ai = new GoogleGenAI({apiVersion: 'v1beta'});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: [
    {type: 'text', text: 'Which country has the highest sales?'},
    {
      type: 'document',
      data: fs.readFileSync('financials.xlsx', 'base64'),
      mime_type:
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      processing: {
        type: 'static',
        spreadsheet_options: {
          sheet_index: 1,
          visible_cells: 'A1:P50',
          content_layers: ['data', 'formulas'],
        },
      },
    },
  ],
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.DocumentContent;
import com.google.genai.gaos.models.interactions.DocumentContentMimeType;
import com.google.genai.gaos.models.interactions.DocumentMediaProcessing;
import com.google.genai.gaos.models.interactions.DocumentProcessing;
import com.google.genai.gaos.models.interactions.DocumentStaticMediaProcessing;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.SpreadsheetProcessingOptions;
import com.google.genai.gaos.models.interactions.SpreadsheetProcessingOptionsContentLayer;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import com.google.genai.types.HttpOptions;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Base64;
import java.util.List;

Client client =
    Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();
Path path = Path.of("financials.xlsx");


String data = Base64.getEncoder().encodeToString(Files.readAllBytes(path));
List<Content> content =
    List.of(
        TextContent.builder().text("Which country has the highest sales?").build(),
        DocumentContent.builder()
            .data(data)
            .mimeType(
                DocumentContentMimeType
                    .APPLICATION_VND_OPENXMLFORMATS_OFFICEDOCUMENT_SPREADSHEETML_SHEET)
            .processing(
                DocumentProcessing.of(
                    DocumentMediaProcessing.of(
                        DocumentStaticMediaProcessing.builder()
                            .spreadsheetOptions(
                                SpreadsheetProcessingOptions.builder()
                                    .sheetIndex(1)
                                    .visibleCells("A1:P50")
                                    .contentLayers(
                                        List.of(
                                            SpreadsheetProcessingOptionsContentLayer.DATA,
                                            SpreadsheetProcessingOptionsContentLayer.FORMULAS))
                                    .build())
                            .build())))
            .build());
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.ofContent(content))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }


    data, err := os.ReadFile("financials.xlsx")
    if err != nil {
        log.Fatal(err)
    }

    contents := []gaos_interactions.Content{
        gaos_interactions.NewContent(gaos_interactions.TextContent{
            Text: "Which country has the highest sales?",
        }),
        gaos_interactions.NewContent(gaos_interactions.DocumentContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(data)),
            MimeType: gaos_interactions.DocumentContentMimeTypeApplicationVndOpenxmlformatsOfficedocumentSpreadsheetmlSheet.ToPointer(),
            Processing: genai.Ptr(gaos_interactions.NewDocumentProcessing(
                gaos_interactions.NewDocumentMediaProcessing(gaos_interactions.DocumentStaticMediaProcessing{
                    SpreadsheetOptions: &gaos_interactions.SpreadsheetProcessingOptions{
                        SheetIndex:   genai.Ptr(1),
                        VisibleCells: genai.Ptr("A1:P50"),
                        ContentLayers: []gaos_interactions.SpreadsheetProcessingOptionsContentLayer{
                            gaos_interactions.SpreadsheetProcessingOptionsContentLayerData,
                            gaos_interactions.SpreadsheetProcessingOptionsContentLayerFormulas,
                        },
                    },
                }),
            )),
        }),
    }

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput(contents)),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{Body: body})
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var path = "financials.xlsx";


var data = Convert.ToBase64String(await File.ReadAllBytesAsync(path));
List<Content> contents =
[
    new TextContent { Text = "Which country has the highest sales?" },
    new DocumentContent
    {
        Data = data,
        MimeType = DocumentContentMimeType.ApplicationVndOpenxmlformatsOfficedocumentSpreadsheetmlSheet,
        Processing = new DocumentStaticMediaProcessing
        {
            SpreadsheetOptions = new SpreadsheetProcessingOptions
            {
                SheetIndex = 1,
                VisibleCells = "A1:P50",
                ContentLayers =
                [
                    SpreadsheetProcessingOptionsContentLayer.Data,
                    SpreadsheetProcessingOptionsContentLayer.Formulas,
                ],
            },
        },
    },
];

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = contents,
});
Console.WriteLine(response.Interaction?.OutputText);
```

## Response {#response .hide-from-toc}

Returns [`Interaction`](/api-reference/interactions-api/create-interaction#Resource:Interaction) resources.

When streaming, returns a stream of [server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) (`text/event-stream`) instead, each with an [`InteractionSseEvent`](/api-reference/interactions-api/create-interaction#Resource:InteractionSseEvent) as its `data`.

**Example response** {.example-heading}

Simple Request

```json
{
  "created": "2025-11-26T12:25:15Z",
  "id": "v1_ChdPU0F4YWFtNkFwS2kxZThQZ05lbXdROBIXT1NBeGFhbTZBcEtpMWU4UGdOZW13UTg",
  "model": "gemini-4-hydrogen",
  "object": "interaction",
  "status": "completed",
  "steps": [
    {
      "type": "model_output",
      "content": [
        {
          "type": "text",
          "text": "Hello! I'm functioning perfectly and ready to assist you.\n\nHow are you doing today?"
        }
      ]
    }
  ],
  "updated": "2025-11-26T12:25:15Z",
  "usage": {
    "input_tokens_by_modality": [
      {
        "modality": "text",
        "tokens": 7
      }
    ],
    "total_cached_tokens": 0,
    "total_input_tokens": 7,
    "total_output_tokens": 20,
    "total_thought_tokens": 22,
    "total_tokens": 49,
    "total_tool_use_tokens": 0
  }
}
```

Multi-turn

```json
{
  "created": "2025-11-26T12:22:47Z",
  "id": "v1_ChdPU0F4YWFtNkFwS2kxZThQZ05lbXdROBIXT1NBeGFhbTZBcEtpMWU4UGdOZW13UTg",
  "model": "gemini-4-hydrogen",
  "object": "interaction",
  "status": "completed",
  "steps": [
    {
      "type": "model_output",
      "content": [
        {
          "type": "text",
          "text": "The capital of France is Paris."
        }
      ]
    }
  ],
  "updated": "2025-11-26T12:22:47Z",
  "usage": {
    "input_tokens_by_modality": [
      {
        "modality": "text",
        "tokens": 50
      }
    ],
    "total_cached_tokens": 0,
    "total_input_tokens": 50,
    "total_output_tokens": 10,
    "total_thought_tokens": 0,
    "total_tokens": 60,
    "total_tool_use_tokens": 0
  }
}
```

Image Input

```json
{
  "created": "2025-11-26T12:22:47Z",
  "id": "v1_ChdPU0F4YWFtNkFwS2kxZThQZ05lbXdROBIXT1NBeGFhbTZBcEtpMWU4UGdOZW13UTg",
  "model": "gemini-4-hydrogen",
  "object": "interaction",
  "status": "completed",
  "steps": [
    {
      "type": "model_output",
      "content": [
        {
          "type": "text",
          "text": "A white humanoid robot with glowing blue eyes stands holding a red skateboard."
        }
      ]
    }
  ],
  "updated": "2025-11-26T12:22:47Z",
  "usage": {
    "input_tokens_by_modality": [
      {
        "modality": "text",
        "tokens": 10
      },
      {
        "modality": "image",
        "tokens": 258
      }
    ],
    "total_cached_tokens": 0,
    "total_input_tokens": 268,
    "total_output_tokens": 20,
    "total_thought_tokens": 0,
    "total_tokens": 288,
    "total_tool_use_tokens": 0
  }
}
```

Function Calling

```json
{
  "created": "2025-11-26T12:22:47Z",
  "id": "v1_ChdPU0F4YWFtNkFwS2kxZThQZ05lbXdROBIXT1NBeGFhbTZBcEtpMWU4UGdOZW13UTg",
  "model": "gemini-4-hydrogen",
  "object": "interaction",
  "status": "requires_action",
  "steps": [
    {
      "name": "get_weather",
      "type": "function_call",
      "arguments": {
        "location": "Boston, MA"
      },
      "id": "gth23981"
    }
  ],
  "updated": "2025-11-26T12:22:47Z",
  "usage": {
    "input_tokens_by_modality": [
      {
        "modality": "text",
        "tokens": 100
      }
    ],
    "total_cached_tokens": 0,
    "total_input_tokens": 100,
    "total_output_tokens": 25,
    "total_thought_tokens": 0,
    "total_tokens": 125,
    "total_tool_use_tokens": 50
  }
}
```

Deep Research

```json
{
  "agent": "deep-research-preview-04-2026",
  "created": "2025-11-26T12:22:47Z",
  "id": "v1_ChdPU0F4YWFtNkFwS2kxZThQZ05lbXdROBIXT1NBeGFhbTZBcEtpMWU4UGdOZW13UTg",
  "object": "interaction",
  "status": "completed",
  "steps": [
    {
      "type": "model_output",
      "content": [
        {
          "type": "text",
          "text": "Here is a comprehensive research report on the current state of cancer research..."
        }
      ]
    }
  ],
  "updated": "2025-11-26T12:22:47Z",
  "usage": {
    "input_tokens_by_modality": [
      {
        "modality": "text",
        "tokens": 20
      }
    ],
    "total_cached_tokens": 0,
    "total_input_tokens": 20,
    "total_output_tokens": 1000,
    "total_thought_tokens": 500,
    "total_tokens": 1520,
    "total_tool_use_tokens": 0
  }
}
```

Antigravity Agent

```json
{
  "agent": "antigravity-preview-09-2026",
  "created": "2025-11-26T12:22:47Z",
  "environment_id": "env_abc123",
  "id": "v1_ChdPU0F4YWFtNkFwS2kxZThQZ05lbXdROBIXT1NBeGFhbTZBcEtpMWU4UGdOZW13UTg",
  "object": "interaction",
  "status": "completed",
  "steps": [
    {
      "type": "model_output",
      "content": [
        {
          "type": "text",
          "text": "I've summarized the top 5 Hacker News stories and saved the results to /workspace/summary.md."
        }
      ]
    }
  ],
  "updated": "2025-11-26T12:22:47Z",
  "usage": {
    "input_tokens_by_modality": [
      {
        "modality": "text",
        "tokens": 50
      }
    ],
    "total_cached_tokens": 0,
    "total_input_tokens": 50,
    "total_output_tokens": 500,
    "total_thought_tokens": 200,
    "total_tokens": 750,
    "total_tool_use_tokens": 0
  }
}
```

Reuse Environment

```json
{
  "agent": "antigravity-preview-09-2026",
  "created": "2025-11-26T12:23:00Z",
  "environment_id": "env_abc123",
  "id": "v1_Chd2ZTJhYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ejAxMjM0NTY3ODkwMTIzNDU2Nzg",
  "object": "interaction",
  "status": "completed",
  "steps": [
    {
      "type": "model_output",
      "content": [
        {
          "type": "text",
          "text": "I've updated /workspace/hello.py to accept a name argument and greet the user."
        }
      ]
    }
  ],
  "updated": "2025-11-26T12:23:00Z",
  "usage": {
    "input_tokens_by_modality": [
      {
        "modality": "text",
        "tokens": 80
      }
    ],
    "total_cached_tokens": 0,
    "total_input_tokens": 80,
    "total_output_tokens": 200,
    "total_thought_tokens": 100,
    "total_tokens": 380,
    "total_tool_use_tokens": 0
  }
}
```

## Resources {#resources .hide-from-toc}

### Interaction {#Resource:Interaction .hide-from-toc}

The Interaction resource.

**Properties:**

**id**: required `string`

Output only. A unique identifier for the interaction completion.

**status**: required `string enum`

Output only. The status of the interaction.

Possible values:

- `in_progress`: The interaction is in progress.
- `requires_action`: The interaction requires action/input from the user.
- `completed`: The interaction is completed.
- `failed`: The interaction failed.
- `cancelled`: The interaction was cancelled.
- `incomplete`: The interaction is completed, but contains incomplete results (e.g. hitting max_tokens).
- `requires_continuation`: The interaction requires at least one more request for it to be completed. The next request should set the continuation_token to the one returned by this request.

**created**: required `string`

Output only. The time at which the response was created in ISO 8601 format (YYYY-MM-DDThh:mm:ssZ).

**updated**: required `string`

Output only. The time at which the response was last updated in ISO 8601 format (YYYY-MM-DDThh:mm:ssZ).

**steps**: required [`Step`](/api-reference/interactions-api/create-interaction#Resource:Step) `array`

Output only. The steps that make up the interaction, when included in the response.

**model**: `ModelOption`

The name of the `Model` used for generating the interaction.

Possible values:

- `gemma-4-26b-a4b-it`: Gemma 4 26B A4B IT
- `gemma-4-31b-it`: Gemma 4 31B IT
- `gemini-flash-latest`: Latest release of Gemini Flash
- `gemini-flash-lite-latest`: Latest release of Gemini Flash-Lite
- `gemini-pro-latest`: Latest release of Gemini Pro
- `gemini-2.5-flash`: Our first hybrid reasoning model which supports a 1M token context window and has thinking budgets.
- `gemini-2.5-pro`: Our state-of-the-art multipurpose model, which excels at coding and complex reasoning tasks.
- `gemini-2.5-flash-lite`: Our smallest and most cost effective model, built for at scale usage.
- `gemini-3.5-flash-lite`: Gemini 3.5 Flash-Lite - Our fastest, most cost-effective 3.5 model for high-throughput execution.
- `gemini-2.5-flash-image`: Our native image generation model, optimized for speed, flexibility, and contextual understanding. Text input and output is priced the same as 2.5 Flash.
- `gemini-3-flash-preview`: Our most intelligent model built for speed, combining frontier intelligence with superior search and grounding.
- `gemini-3.1-pro-preview`: Our latest SOTA reasoning model with unprecedented depth and nuance, and powerful multimodal understanding and coding capabilities.
- `gemini-3.1-pro-preview-customtools`: Gemini 3.1 Pro Preview optimized for custom tool usage
- `gemini-3.1-flash-lite`: Our most cost-efficient model, optimized for high-volume agentic tasks, translation, and simple data processing.
- `gemini-3.1-flash-lite-image`: Gemini 3.1 Flash Lite Image.
- `gemini-3-pro-image`: Gemini 3 Pro Image
- `nano-banana-pro-preview`: Gemini 3 Pro Image Preview
- `gemini-3.1-flash-image`: Gemini 3.1 Flash Image.
- `gemini-nano-banana-2.1`: Gemini Nano Banana 2.1.
- `gemini-nano-banana-3`: Gemini Nano Banana 3.
- `gemini-3.1-flash-tts-preview`: Gemini 3.1 Flash TTS: Powerful, low-latency speech generation. Enjoy natural outputs, steerable prompts, and new expressive audio tags for precise narration control.
- `gemini-3.5-flash`: Gemini 3.5 Flash - Our earlier Flash model, built for speed and foundational performance across routine, high-throughput workloads.
- `gemini-3.6-flash`: Gemini 3.6 Flash - Our previous generation Flash model, balancing speed and multimodal capabilities across general agentic and everyday tasks.
- `gemini-3.7-flash`: Gemini 3.7 Flash - Our high-speed, efficient Flash model built for everyday coding, agentic tool use, and reliable multi-step execution.
- `gemini-3.8-flash`: Gemini 3.8 Flash - Our most intelligent Flash model, engineered for long-horizon software engineering, autonomous agents, and complex enterprise workflows.
- `gemini-4-argon`: Gemini 4 Argon - Our new frontier model, built to solve the hardest problems with depth and precision across real-world software engineering and knowledge work.
- `gemini-4-carbon`: Gemini 4 Carbon - Our most capable reasoning model, built for sustained agentic coding, multimodal knowledge work, scientific discovery, and cybersecurity defense.
- `gemini-4-hydrogen`: Gemini 4 Hydrogen - A model with frontier-level intelligence, built for fast, dependable execution across coding, agentic workflows, and multimodal knowledge work.
- `gemini-4-neon`: Gemini 4 Neon - Frontier-level intelligence with fast end-to-end task completion across complex software engineering, analytical, and science workflows.
- `gemini-3.8-flash-tts`: Gemini 3.8 Flash TTS - Flagship TTS model for Voice Design and dual-speaker screenplay control. Prompt custom vocal personas, direct line-by-line delivery, and add vocal bursts.
- `gemini-3.8-flash-lite-tts`: Gemini 3.8 Flash Lite TTS - High-speed and cost-efficient, ideal for rapid dubbing, media localization, and high-throughput voice agents. Direct replacement for gemini-3.1-flash-tts-preview.
- `gemini-3.5-transcribe`: Gemini 3.5 Transcribe - Low-latency speech-to-text model with utterance-based language detection, speaker diarization, word-level timestamps, and custom vocabulary biasing.
- `gemini-transcribe-1`: Gemini Transcribe 1 - Speech-to-text model for pre-recorded audio up to 8 hours with word-level timestamps, 8-speaker diarization, 1,000-term custom vocabulary, and Smart transcription.
- `lyria-3-clip-preview`: Our low-latency, music generation model optimized for high-fidelity audio clips and precise rhythmic control.
- `lyria-3-pro-preview`: Our advanced, full-song generative model with deep compositional understanding, optimized for precise structural control and complex transitions across diverse musical styles.
- `gemini-robotics-er-1.6-preview`: Gemini Robotics-ER 1.6 Preview
- `gemini-robotics-er-2-preview`: Gemini Robotics Embodied Reasoning 2 Preview
- `lyria-3.5`: Our previous-generation music generation model, optimized for full-length songs with complex structural coherence.
- `lyria-4`: Our next-generation music generation model for full-length songs with instrumental audio references and multi-turn editing.
- `gemini-omni-1.2-flash`: Gemini Omni 1.2 Flash - Our latest multimodal model for fast, conversational video generation, editing, and cinematic control.
- `gemini-omni-1.1-flash`: Our high-performance multimodal model designed for fast, conversational video generation, editing, and cinematic control.
- `gemini-omni-flash-preview`: Preview release of our multimodal model for conversational video generation, editing, and cinematic control.

**generation_config**: `GenerationConfig`

Input only. Configuration parameters for the model interaction.

**seed**: `integer`

Seed used in decoding for reproducibility.

**stop_sequences**: `string array`

A list of character sequences that will stop output interaction.

**tool_choice**: [`ToolChoiceConfig`](/api-reference/interactions-api/create-interaction#Resource:ToolChoiceConfig) or `string enum`

The tool choice configuration.

**Possible Types:** {.api-ref-label}

**[ToolChoiceConfig](/api-reference/interactions-api/create-interaction#Resource:ToolChoiceConfig)**

The tool choice configuration containing allowed tools.

**allowed_tools**: `AllowedTools`

The allowed tools.

**mode**: `string enum`

The mode of the tool choice.

Possible values:

- `auto`: Auto tool choice.
- `any`: Any tool choice.
- `none`: No tool choice.
- `validated`: Validated tool choice.

**tools**: `string array`

The names of the allowed tools.

**string enum**

Possible values:

- `auto`: Auto tool choice.
- `any`: Any tool choice.
- `none`: No tool choice.
- `validated`: Validated tool choice.

**stream_function_call_arguments**: `boolean`

When true, the arguments of a single function call stream out in multiple `arguments_delta` pieces. Independent of the tool choice mode.

**thinking_level**: `ThinkingLevel`

The level of thought tokens that the model should generate.

Possible values:

- `minimal`: Little to no thinking.
- `low`: Low thinking level.
- `medium`: Medium thinking level.
- `high`: High thinking level.
- `xhigh`: Extra high thinking level, above `high`.

**thinking_summaries**: `ThinkingSummaries`

Whether to include thought summaries in the response.

Possible values:

- `auto`: Auto thinking summaries.
- `none`: No thinking summaries.

**max_output_tokens**: `integer`

The maximum number of tokens to include in the response.

**video_config**: `VideoConfig`

Configuration for video generation.

**task**: `string enum`

Optional task mode for video generation. If not specified, the model automatically determines the appropriate mode based on the provided text prompt and input media.

Possible values:

- `text_to_video`: Generates video solely from a text prompt.
- `image_to_video`: Generates video from one or two source images. The first image defines the starting frame, and the optional second image defines the ending frame.
- `reference_to_video`: Generates video using reference media (such as images, audio, or video).
- `edit`: Modifies an existing input video.
- `extend`: Extends an existing input video.

**transcription_config**: `TranscriptionConfig`

Optional. Configuration for speech recognition (transcription). If present, ASR is enabled.

**language_codes**: `string array`

Optional. BCP-47 language codes providing hints about the languages present in the audio. If omitted or empty, defaults to automatic language detection.

**custom_vocabulary**: `string array`

Optional. A list of custom vocabulary phrases to bias the speech recognition model toward recognizing specific terms.

**mode**: `TranscriptionMode` or `string enum`

Discriminated transcription mode options or enum.

**Possible Types:** {.api-ref-label}

**SmartTranscriptionMode**

Configuration for smart transcription mode.

**type**: required `object`

Value: `smart`

**source_text**: `string`

The source text to be edited or rewritten via voice instructions. When provided, the model performs voice-driven editing and outputs the finalized replacement text.

**VerbatimTranscriptionMode**

Configuration for verbatim transcription mode.

**type**: required `object`

Value: `verbatim`

**timestamp_granularities**: `string array`

Optional. The granularity of timestamps to include in the transcription output. Supported values: "word". If empty, no timestamps are generated.

**diarization_mode**: `string`

Optional. Configures speaker diarization. Supported values: "speaker".

**string enum**

Possible values:

- `verbatim`: Verbatim transcription mode.
- `smart`: Smart transcription mode.

**structured_speech_config**: `SpeakerConfig` or `SpeechConfig array`

Speech and multi-speaker configuration.

**Possible Types:** {.api-ref-label}

**SpeakerConfig**

Configuration for multi-speaker and speech generation.

**speakers**: `SpeechConfig array`

Individual speaker configurations.

**voice**: `string`

The voice of the speaker.

**language**: `string`

The language of the speech.

**speaker**: `string`

The speaker's name, it should match the speaker name given in the prompt.

**text_normalization**: `string enum`

Controls text normalization before speech synthesis.

Possible values:

- `auto`: Automatically determines whether to apply text normalization based on the model and speech mode.
- `enabled`: Enables text normalization for numbers, currencies, dates, and units.
- `disabled`: Disables text normalization for pre-normalized or phonetic inputs.

**SpeechConfig array**

The configuration for speech interaction.

**voice**: `string`

The voice of the speaker.

**language**: `string`

The language of the speech.

**speaker**: `string`

The speaker's name, it should match the speaker name given in the prompt.

**cache_control**: `RequestCacheControl` or `string enum`

Input only. Request-level prefix caching controls for this turn. When omitted, the project or platform default applies. Not stored or inherited across `previous_interaction_id` turns.

**Possible Types:** {.api-ref-label}

**RequestCacheControl**

Request-level prefix caching controls.

**mode**: required `string enum`

Request-level prefix caching mode. Omitting `cache_control` applies the project or platform default.

Possible values:

- `off`: Disables all cache writes for this turn while still allowing cached-read lookups.

**string enum**

Possible values:

- `off`: Disables all cache writes for this turn while still allowing cached-read lookups.

**system_instruction**: `string`

System instruction for the interaction.

**tools**: [`Tool`](/api-reference/interactions-api/create-interaction#Resource:Tool) `array`

A list of tool declarations the model may call during interaction.

**input**: [`Content`](/api-reference/interactions-api/create-interaction#Resource:Content) or [`Content`](/api-reference/interactions-api/create-interaction#Resource:Content) `array` or [`Step`](/api-reference/interactions-api/create-interaction#Resource:Step) `array` or `string`

The input for the interaction.

**usage**: `Usage`

Output only. Statistics on the interaction request's token usage.

**total_input_tokens**: `integer`

Number of tokens in the prompt (context).

**initial_input_tokens**: `integer`

Number of input tokens used in the first turn of this interaction.

**input_tokens_by_modality**: `ModalityTokens array`

A breakdown of input token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_cached_tokens**: `integer`

Number of tokens in the cached part of the prompt (the cached content).

**cached_tokens_by_modality**: `ModalityTokens array`

A breakdown of cached token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_output_tokens**: `integer`

Total number of tokens across all the generated responses.

**output_tokens_by_modality**: `ModalityTokens array`

A breakdown of output token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_tool_use_tokens**: `integer`

Number of tokens present in tool-use prompt(s).

**tool_use_tokens_by_modality**: `ModalityTokens array`

A breakdown of tool-use token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_thought_tokens**: `integer`

Number of tokens of thoughts for thinking models.

**total_tokens**: `integer`

Total token count for the interaction request (prompt + responses + other internal tokens).

**grounding_tool_count**: `GroundingToolCount array`

Grounding tool count.

**type**: `string enum`

The grounding tool type associated with the count.

Possible values:

- `google_search`: Grounding with Google Web Search and Image Search, & Web Grounding for Enterprise.
- `google_maps`: Grounding with Google Maps.

**count**: `integer`

The number of grounding tool counts.

**response_format**: [`ResponseFormat`](/api-reference/interactions-api/create-interaction#Resource:ResponseFormat) or [`ResponseFormat`](/api-reference/interactions-api/create-interaction#Resource:ResponseFormat) `array`

Enforces that the generated response is a JSON object that complies with the JSON schema specified in this field.

**Possible Types:** {.api-ref-label}

**[ResponseFormat](/api-reference/interactions-api/create-interaction#Resource:ResponseFormat)**

**[ResponseFormat](/api-reference/interactions-api/create-interaction#Resource:ResponseFormat) array**

A list where each item is one of: `AudioResponseFormat`, `ImageResponseFormat`, `TextResponseFormat`, `VideoResponseFormat`.

**previous_interaction_id**: `string`

The ID of the previous interaction, if any.

**environment**: [`EnvironmentConfig`](/api-reference/interactions-api/create-interaction#Resource:EnvironmentConfig) or `string`

The environment configuration for the interaction. Can be an object specifying remote environment sources or a string referencing an existing environment ID.

**Possible Types:** {.api-ref-label}

**[EnvironmentConfig](/api-reference/interactions-api/create-interaction#Resource:EnvironmentConfig)**

Configuration for a custom environment.

**type**: required `object`

Value: `remote`

**sources**: `Source array`

**type**: `string enum`

Possible values:

- `gcs`: A Cloud Storage bucket.
- `inline`: Inline content.
- `repository`: A generic repository. The protocol prefix in the source URL identifies the provider (e.g., github://, gcs://).

**source**: `string`

The source of the environment. For Cloud Storage, this is the Cloud Storage path. For GitHub, this is the GitHub path.

**target**: `string`

Where the source should appear in the environment.

**content**: `string`

The inline content if `type` is `INLINE`.

**encoding**: `string`

Optional encoding for inline content (e.g. `base64`).

**network**: [`EnvironmentNetworkEgressAllowlist`](/api-reference/interactions-api/create-interaction#Resource:EnvironmentNetworkEgressAllowlist) or `string enum`

Network configuration for the environment.

**Possible Types:** {.api-ref-label}

**[EnvironmentNetworkEgressAllowlist](/api-reference/interactions-api/create-interaction#Resource:EnvironmentNetworkEgressAllowlist)**

Network egress configuration for the environment.

**allowlist**: `EgressRule array` or `string enum`

List of allowed domains and their configurations. Set to `"disabled"` to block all network egress.

**Possible Types:** {.api-ref-label}

**EgressRule array**

A single domain allowlist rule with optional header injection.

**domain**: required `string`

Domain to allow outbound requests to. Supports wildcards (e.g. '*.googleapis.com'). Use '*' to allow all domains.

**transform**: `object`

Headers to inject into requests matching this rule. Key: header name (e.g., "Authorization"). Value: header value (e.g., "Bearer your-token").

**credential**: `string`

Optional. Reference to a server-managed Credential resource by ID.

**string enum**

Possible values:

- `disabled`: All network egress is blocked.

**string enum**

Possible values:

- `disabled`: All network egress is blocked.

**environment_id**: `string`

Optional. The environment ID for the interaction. If specified, the request will update the existing environment instead of creating a new one; creation-only fields (`env` and `sources`) cannot be updated when resuming an existing environment.

**env**: `object` or `string`

Environment variables to set in the sandbox environment.

**Possible Types:** {.api-ref-label}

**string**

A direct string value.

**mode**: `string enum`

The compute lifecycle mode for this environment.

Possible values:

- `on_demand`: The compute lifecycle mode for this environment.
- `self_hosted`: The compute lifecycle mode for this environment.

**custom_config**: `object`

Optional. Arbitrary customer-defined JSON configuration passed through to the self-hosted environment poller. Only supported when `mode` is `SELF_HOSTED`.

**string**

A direct string value.

**environment_id**: `string`

Output only. The environment ID for the interaction. Only populated if environment config is set in the request.

**service_tier**: `ServiceTier`

The service tier for the interaction.

Possible values:

- `flex`: Flex service tier.
- `standard`: Standard service tier.
- `priority`: Priority service tier.

**webhook_config**: `WebhookConfig`

Optional. Webhook configuration for receiving notifications when the interaction completes.

**uris**: `string array`

Optional. If set, these webhook URIs will be used for webhook events instead of the registered webhooks.

**user_metadata**: `object`

Optional. The user metadata that will be returned on each event emission to the webhooks.

**safety_settings**: `SafetySetting array`

Safety settings for the interaction.

**type**: required `HarmCategory`

The type of harm category to be blocked.

Possible values:

- `hate_speech`: Content that promotes violence or incites hatred against individuals or groups based on certain attributes.
- `dangerous_content`: Content that promotes, facilitates, or enables dangerous activities.
- `harassment`: Abusive, threatening, or content intended to bully, torment, or ridicule.
- `sexually_explicit`: Content that contains sexually explicit material.
- `jailbreak`: Prompts designed to bypass safety filters.

**threshold**: required `string enum`

The threshold for blocking content. If the harm probability exceeds this threshold, the content will be blocked.

Possible values:

- `block_low_and_above`: Block content with a low harm probability or higher.
- `block_medium_and_above`: Block content with a medium harm probability or higher.
- `block_only_high`: Block content with a high harm probability.
- `off`: Turn off the safety filter entirely.

**method**: `string enum`

Optional. The method for blocking content. If not specified, the default behavior is to use the probability score.

Possible values:

- `severity`: The harm block method uses both probability and severity scores.
- `probability`: The harm block method uses the probability score.

**labels**: `object`

The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints) and can only contain lowercase letters, numeric characters, underscores, and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.

**errors**: `Error array`

Output only. Diagnostic faults / platform errors recorded on the interaction.

**code**: `string`

A URI that identifies the error type.

**message**: `string`

A human-readable error message.

**continuation_token**: `string`

Opaque token to resume a long decode. Output: set when status is REQUIRES_CONTINUATION and decoding can be resumed. Input: pass the latest token back unchanged when creating the next interaction to continue decoding.

**stream**: `boolean`

Input only. Whether the interaction will be streamed.

**store**: `boolean`

Input only. Whether to store the response and request for later retrieval.

**background**: `boolean`

Input only. Whether to run the model interaction in the background.

**agent**: `AgentOption`

The name of the `Agent` used for generating the interaction.

Possible values:

- `deep-research-preview-04-2026`: Gemini Deep Research Agent
- `deep-research-max-preview-04-2026`: Gemini Deep Research Max Agent
- `antigravity-preview-05-2026`: Use the Antigravity managed agent to perform multi-step tasks that require reasoning, file operations, and tool use.
- `antigravity-preview-09-2026`: Use the Antigravity managed agent to perform multi-step tasks that require reasoning, file operations, and tool use.

**agent_config**: `AntigravityAgentConfig` or `DeepResearchAgentConfig` or `DynamicAgentConfig`

Configuration parameters for the agent interaction.

**Possible Types:** {.api-ref-label}

**AntigravityAgentConfig**

Configuration for the Antigravity agent runtime. Provides server-side control over the agent's execution environment and tool configuration.

**type**: required `object`

Value: `antigravity`

**model**: `string`

The model to use for agent reasoning.

**max_total_tokens**: `string`

Max total tokens for the agent run.

**DeepResearchAgentConfig**

Configuration for the Deep Research agent.

**type**: required `object`

Value: `deep-research`

**thinking_summaries**: `ThinkingSummaries`

Whether to include thought summaries in the response.

Possible values:

- `auto`: Auto thinking summaries.
- `none`: No thinking summaries.

**visualization**: `string enum`

Whether to include visualizations in the response.

Possible values:

- `off`: Do not include visualizations.
- `auto`: Automatically include visualizations.

**collaborative_planning**: `boolean`

Enables human-in-the-loop planning for the Deep Research agent. If set to true, the Deep Research agent will provide a research plan in its response. The agent will then proceed only if the user confirms the plan in the next turn.

**DynamicAgentConfig**

Configuration for dynamic agents.

**type**: required `object`

Value: `dynamic`

**max_total_tokens**: `string`

Max total tokens for the agent run.

**Example**

```json
{
  "created": "2025-12-04T15:01:45Z",
  "id": "v1_ChdXS0l4YWZXTk9xbk0xZThQczhEcmlROBIXV0tJeGFmV05PcW5NMWU4UHM4RHJpUTg",
  "model": "gemini-4-hydrogen",
  "object": "interaction",
  "status": "completed",
  "steps": [
    {
      "type": "model_output",
      "content": [
        {
          "type": "text",
          "text": "Hello! I'm doing well, functioning as expected. Thank you for asking! How are you doing today?"
        }
      ]
    }
  ],
  "updated": "2025-12-04T15:01:45Z",
  "usage": {
    "input_tokens_by_modality": [
      {
        "modality": "text",
        "tokens": 7
      }
    ],
    "total_cached_tokens": 0,
    "total_input_tokens": 7,
    "total_output_tokens": 23,
    "total_thought_tokens": 49,
    "total_tokens": 79,
    "total_tool_use_tokens": 0
  }
}
```

## Data Models {#data-models .hide-from-toc}

### Content {#Resource:Content .hide-from-toc}

The content of the response.

**Polymorphic Types:**

**[AudioContent](/api-reference/interactions-api/create-interaction#Resource:AudioContent)**

An audio content block.

**type**: required `object`

Value: `audio`

**data**: `string`

The audio content.

**uri**: `string`

The URI of the audio.

**channels**: `integer`

The number of audio channels.

**sample_rate**: `integer`

The sample rate of the audio.

**processing**: `AudioMediaProcessing` or `string enum`

How the model processes this audio for understanding.

**Possible Types:** {.api-ref-label}

**AudioMediaProcessing**

**type**: required `object`

Value: `static`

**start_offset**: `string`

Optional. Segment start time, relative to the start of the audio stream. Specified as a decimal number of seconds followed by an 's' suffix, e.g., "10.5s". Must be non-negative.

**end_offset**: `string`

Optional. Segment end time, relative to the start of the audio stream. Specified as a decimal number of seconds followed by an 's' suffix, e.g., "30s". Must be positive and greater than `start_offset` if `start_offset` is set.

**string enum**

Possible values:

- `static`: All audio placed in context.

**mime_type**: `string enum`

The mime type of the audio.

Possible values:

- `audio/wav`: WAV audio format
- `audio/mp3`: MP3 audio format
- `audio/aiff`: AIFF audio format
- `audio/aac`: AAC audio format
- `audio/ogg`: OGG audio format
- `audio/flac`: FLAC audio format
- `audio/mpeg`: MPEG audio format
- `audio/m4a`: M4A audio format
- `audio/l16`: L16 audio format
- `audio/opus`: OPUS audio format
- `audio/alaw`: ALAW audio format
- `audio/mulaw`: MULAW audio format
- `audio/webm`: WEBM audio format

**Example**

**Audio**

```json
{
  "type": "audio",
  "data": "BASE64_ENCODED_AUDIO",
  "mime_type": "audio/wav"
}
```

**[DocumentContent](/api-reference/interactions-api/create-interaction#Resource:DocumentContent)**

A document content block.

**type**: required `object`

Value: `document`

**data**: `string`

The document content.

**uri**: `string`

The URI of the document.

**resolution**: `MediaResolution`

The resolution of the media. Applicable when PAGE_IMAGE is selected in content_layers.

Possible values:

- `low`: Low resolution.
- `medium`: Medium resolution.
- `high`: High resolution.
- `ultra_high`: Ultra high resolution.

**processing**: `DocumentMediaProcessing` or `string enum`

How the model processes this document for understanding.

**Possible Types:** {.api-ref-label}

**DocumentMediaProcessing**

**type**: required `object`

Value: `static`

**page_options**: `PageProcessingOptions`

Options for paginated documents. Only valid for paginated document MIME types (e.g. PDF, Office documents, and presentations).

**start_page**: `integer`

Optional. 1-indexed start page, inclusive.

**end_page**: `integer`

Optional. 1-indexed end page, inclusive. Must be >= `start_page` if `start_page` is set.

**content_layers**: `string enum array`

Optional. Content layers to extract from a paginated document.

Possible values:

- `page_image`: A rendered image of the page.
- `page_text`: The text of the page.

**spreadsheet_options**: `SpreadsheetProcessingOptions`

Options for spreadsheets. Only valid for spreadsheet MIME types (.xlsx, .xls, .ods).

**visible_cells**: `string`

Optional. The range of cells to extract, in A1 notation (e.g. "A1:D10"). If not set, the full occupied area of the sheet is used.

**sheet_index**: `integer`

Optional. The 1-indexed index of the sheet to extract, in workbook order. If not set, all sheets are extracted.

**content_layers**: `string enum array`

Optional. Content layers to extract from a spreadsheet.

Possible values:

- `visual`: A rendered image of the sheet.
- `data`: Cell values, merges, and formats.
- `formulas`: Formula expressions and their computed results.

**string enum**

Possible values:

- `static`: All extracted pages placed in context.

**mime_type**: `string enum`

The mime type of the document.

Possible values:

- `application/pdf`: PDF document format
- `text/csv`: CSV document format
- `application/vnd.openxmlformats-officedocument.presentationml.presentation`: PPTX presentation format
- `application/vnd.ms-powerpoint`: PPT presentation format
- `application/vnd.oasis.opendocument.presentation`: ODP presentation format
- `application/vnd.openxmlformats-officedocument.wordprocessingml.document`: DOCX document format
- `application/msword`: DOC document format
- `application/vnd.openxmlformats-officedocument.wordprocessingml.template`: DOTX document template format
- `application/vnd.oasis.opendocument.text`: ODT document format
- `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`: XLSX spreadsheet format
- `application/vnd.ms-excel`: XLS spreadsheet format
- `application/vnd.oasis.opendocument.spreadsheet`: ODS spreadsheet format

**Example**

**Document**

```json
{
  "type": "document",
  "data": "BASE64_ENCODED_DOCUMENT",
  "mime_type": "application/pdf"
}
```

**[ImageContent](/api-reference/interactions-api/create-interaction#Resource:ImageContent)**

An image content block.

**type**: required `object`

Value: `image`

**data**: `string`

The image content.

**uri**: `string`

The URI of the image.

**resolution**: `MediaResolution`

The resolution of the media.

Possible values:

- `low`: Low resolution.
- `medium`: Medium resolution.
- `high`: High resolution.
- `ultra_high`: Ultra high resolution.

**annotations**: `ImageAnnotation array`

Metadata and annotations for this image.

**Possible Types:** {.api-ref-label}

**ImageMetadata**

Metadata describing how the model uses an input image.

**type**: required `object`

Value: `image_metadata`

**reference_type**: `string enum`

How the model uses this image.

Possible values:

- `base_image`: The image to edit; the mask is applied to it. At most one per turn. If no image is marked, the model selects the image to edit.
- `mask`: A mask over the base image. White pixels mark the area to edit. Exactly one per masked edit; must match the base image's size.

**ImageUrlCitation**

A URL citation annotation.

**type**: required `object`

Value: `url_citation`

**url**: `string`

The URL.

**title**: `string`

The title of the URL.

**image_url**: `string`

The URL of the image from the source used for grounding.

**mime_type**: `string enum`

The mime type of the image.

Possible values:

- `image/png`: PNG image format
- `image/jpeg`: JPEG image format
- `image/webp`: WebP image format
- `image/heic`: HEIC image format
- `image/heif`: HEIF image format
- `image/gif`: GIF image format
- `image/bmp`: BMP image format
- `image/tiff`: TIFF image format

**Example**

**Image**

```json
{
  "type": "image",
  "data": "BASE64_ENCODED_IMAGE",
  "mime_type": "image/png"
}
```

**[TextContent](/api-reference/interactions-api/create-interaction#Resource:TextContent)**

A text content block.

**text**: required `string`

The text content.

**type**: required `object`

Value: `text`

**annotations**: `Annotation array`

Citation information for model-generated content.

**Possible Types:** {.api-ref-label}

**FileCitation**

A file citation annotation.

**type**: required `object`

Value: `file_citation`

**document_uri**: `string`

The URI of the file.

**file_name**: `string`

The name of the file.

**source**: `string`

Source attributed for a portion of the text.

**custom_metadata**: `object`

User provided metadata about the retrieved context.

**page_number**: `integer`

Page number of the cited document, if applicable.

**media_id**: `string`

Media ID in-case of image citations, if applicable.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**PlaceCitation**

A place citation annotation.

**type**: required `object`

Value: `place_citation`

**place_id**: `string`

The ID of the place, in `places/{place_id}` format.

**name**: `string`

Title of the place.

**url**: `string`

URI reference of the place.

**review_snippets**: `ReviewSnippet array`

Snippets of reviews that are used to generate answers about the features of a given place in Google Maps.

**title**: `string`

Title of the review.

**url**: `string`

A link that corresponds to the user review on Google Maps.

**review_id**: `string`

The ID of the review snippet.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**SpeechAnnotation**

Speech annotation for text content.

**type**: required `object`

Value: `speech_metadata`

**speaker**: `string`

The speaker to associate with this turn.

**style**: `string`

Style instruction for the speech synthesis.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**UrlCitation**

A URL citation annotation.

**type**: required `object`

Value: `url_citation`

**url**: `string`

The URL.

**title**: `string`

The title of the URL.

**image_url**: `string`

The URL of the image from the source used for grounding.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**WordInfo**

Word-level ASR annotation for transcription output. Carries the word text, optional timing, and optional speaker attribution.

**type**: required `object`

Value: `word_info`

**text**: `string`

The transcribed word.

**start_offset**: `string`

Start offset in time of the word relative to the start of the audio. Present when timestamp_granularities contains "word".

**end_offset**: `string`

End offset in time of the word relative to the start of the audio. Present when timestamp_granularities contains "word".

**speaker**: `string`

Optional. Speaker label for this word (e.g. "spk_1", "spk_2"). Present when diarization_mode is set in TranscriptionConfig.

**language_code**: `string`

Optional. Represents the [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code of the detected language for this word or segment (e.g. "en", "es"). Populated automatically in `verbatim` transcription mode.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**Example**

**Text**

```json
{
  "type": "text",
  "text": "Hello, how are you?"
}
```

**[VideoContent](/api-reference/interactions-api/create-interaction#Resource:VideoContent)**

A video content block.

**type**: required `object`

Value: `video`

**data**: `string`

The video content.

**uri**: `string`

The URI of the video.

**resolution**: `MediaResolution`

The resolution of the media.

Possible values:

- `low`: Low resolution.
- `medium`: Medium resolution.
- `high`: High resolution.
- `ultra_high`: Ultra high resolution.

**processing**: `MediaProcessing` or `string enum`

How the model processes this video for understanding.

**Possible Types:** {.api-ref-label}

**MediaProcessing**

**type**: required `object`

Value: `static`

**start_offset**: `string`

Optional. Segment start time. Specified as a decimal number of seconds followed by an 's' suffix, e.g., "10.5s". Must be non-negative.

**end_offset**: `string`

Optional. Segment end time. Specified as a decimal number of seconds followed by an 's' suffix, e.g., "30s". Must be non-negative and greater than `start_offset` if `start_offset` is set.

**fps**: `number`

Optional. Video frame-rate sampling density.

**content_layers**: `string enum array`

Optional. Content layers to extract from the video.

Possible values:

- `frames`: Frames of the video.
- `audio`: Audio of the video.
- `transcript`: Transcript of the audio track.

**string enum**

Possible values:

- `static`: Fixed-rate frame extraction. All frames placed in context.
- `agentic`: Model-driven dynamic navigation.
- `auto`: The server picks STATIC or AGENTIC for each video based on its duration. Short videos are processed statically and long videos agentically.

**name**: `string`

A user-defined name for this content block. Can be referenced by the model in the final response.

**mime_type**: `string enum`

The mime type of the video.

Possible values:

- `video/mp4`: MP4 video format
- `video/mpeg`: MPEG video format
- `video/mpg`: MPG video format
- `video/mov`: MOV video format
- `video/avi`: AVI video format
- `video/x-flv`: FLV video format
- `video/webm`: WebM video format
- `video/wmv`: WMV video format
- `video/3gpp`: 3GPP video format

**Example**

**Video**

```json
{
  "type": "video",
  "uri": "https://www.youtube.com/watch?v=9hE5-98ZeCg"
}
```

### Tool {#Resource:Tool .hide-from-toc}

A tool that can be used by the model.

**Polymorphic Types:**

**CodeExecution**

A tool that can be used by the model to execute code.

**type**: required `object`

Value: `code_execution`

**Example**

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "tools": [{
      "type": "code_execution"
    }],
    "input": "Calculate the first 10 Fibonacci numbers"
  }'
```

Python

```python
from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    tools=[{"type": "code_execution"}],
    input="Calculate the first 10 Fibonacci numbers",
)
print(response.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  tools: [{type: 'code_execution'}],
  input: 'Calculate the first 10 Fibonacci numbers',
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CodeExecution;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;

Client client = new Client();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .tools(List.of(new CodeExecution()))
        .input(InteractionsInput.of("Calculate the first 10 Fibonacci numbers"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    tool := gaos_interactions.NewTool(gaos_interactions.CodeExecution{})

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("Calculate the first 10 Fibonacci numbers")),
        Tools: []gaos_interactions.Tool{tool},
    })

    req := operations.CreateInteractionRequest{
        Body: body,
    }

    res, err := client.Interactions.Create(ctx, req)
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Tools = [new CodeExecution()],
    Input = "Calculate the first 10 Fibonacci numbers",
});
Console.WriteLine(response.Interaction?.OutputText);
```

**ComputerUse**

A tool that can be used by the model to interact with the computer.

**type**: required `object`

Value: `computer_use`

**environment**: `string enum`

The environment being operated.

Possible values:

- `browser`: Operates in a web browser.
- `mobile`: Operates in a mobile environment.
- `desktop`: Operates in a desktop environment.

**excluded_predefined_functions**: `string array`

The list of predefined functions that are excluded from the model call.

**enable_prompt_injection_detection**: `boolean`

Whether enable the prompt injection detection check on computer-use request.

**disabled_safety_policies**: `string enum array`

Optional. Disabled safety policies for computer use.

Possible values:

- `financial_transactions`: Safety policy for financial transactions.
- `sensitive_data_modification`: Safety policy for sensitive data modification.
- `communication_tool`: Safety policy for communication tools (e.g. Gmail, Chat, Meet).
- `account_creation`: Safety policy for account creation.
- `data_modification`: Safety policy for data modification.
- `user_consent_management`: Safety policy for user consent management.
- `legal_terms_and_agreements`: Safety policy for legal terms and agreements.

**Example**

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "tools": [{
      "type": "computer_use"
    }],
    "input": "Find a flight to Tokyo"
  }'
```

Python

```python
from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    tools=[{"type": "computer_use"}],
    input="Find a flight to Tokyo",
)
print(response.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  tools: [{type: 'computer_use'}],
  input: 'Find a flight to Tokyo',
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.ComputerUse;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;

Client client = new Client();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .tools(List.of(new ComputerUse()))
        .input(InteractionsInput.of("Find a flight to Tokyo"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    tool := gaos_interactions.NewTool(gaos_interactions.ComputerUse{})

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("Find a flight to Tokyo")),
        Tools: []gaos_interactions.Tool{tool},
    })

    req := operations.CreateInteractionRequest{
        Body: body,
    }

    res, err := client.Interactions.Create(ctx, req)
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Tools = [new ComputerUse()],
    Input = "Find a flight to Tokyo",
});
Console.WriteLine(response.Interaction?.OutputText);
```

**FileSearch**

A tool that can be used by the model to search files.

**type**: required `object`

Value: `file_search`

**file_search_store_names**: `string array`

The file search store names to search.

**top_k**: `integer`

The number of semantic retrieval chunks to retrieve.

**metadata_filter**: `string`

Metadata filter to apply to the semantic retrieval documents and chunks.

**Example**

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "tools": [{
      "type": "file_search",
      "file_search_store_names": ["fileSearchStores/m64d1sevsr4y-xfyawui3fxqg"]
    }],
    "input": "Who is the author of the book?"
  }'
```

Python

```python
from google import genai

client = genai.Client()

# Create a file search store so we have a valid one to use.
store = client.file_search_stores.create()

response = client.interactions.create(
    model="gemini-4-hydrogen",
    tools=[
        {"type": "file_search", "file_search_store_names": [store.name]}
    ],
    input="What documents are available?",
)
print(response.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});

// Create a file search store so we have a valid one to use.
const store = await ai.fileSearchStores.create({});
if (!store.name) {
  throw new Error('Store creation failed: Name is undefined');
}

const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  tools: [
    {
      type: 'file_search',
      file_search_store_names: [store.name],
    },
  ],
  input: 'What documents are available?',
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.FileSearch;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import com.google.genai.types.CreateFileSearchStoreConfig;
import com.google.genai.types.FileSearchStore;
import java.util.List;

Client client = new Client();

// Create a file search store so we have a valid one to use.
FileSearchStore store =
    client.fileSearchStores.create(CreateFileSearchStoreConfig.builder().build());
String storeName = store.name().orElseThrow();

FileSearch tool = FileSearch.builder().fileSearchStoreNames(List.of(storeName)).build();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .tools(List.of(tool))
        .input(InteractionsInput.of("What documents are available?"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }


    tool := gaos_interactions.NewTool(gaos_interactions.FileSearch{
        FileSearchStoreNames: []string{store.Name},
    })

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("What documents are available?")),
        Tools: []gaos_interactions.Tool{tool},
    })

    req := operations.CreateInteractionRequest{
        Body: body,
    }

    res, err := client.Interactions.Create(ctx, req)
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var storeName = "fileSearchStores/my-file-search-store";


var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Tools = [new FileSearch { FileSearchStoreNames = [storeName] }],
    Input = "What documents are available?",
});
Console.WriteLine(response.Interaction?.OutputText);
```

**[Function](/api-reference/interactions-api/create-interaction#Resource:Function)**

A tool that can be used by the model.

**type**: required `object`

Value: `function`

**name**: `string`

The name of the function.

**description**: `string`

A description of the function.

**parameters**: `object`

The JSON Schema for the function's parameters. Supports a subset of JSON Schema. `minLength`, `maxLength`, `minProperties`, `maxProperties`, `uniqueItems`, `contains`, `minContains`, and `maxContains` are ignored and not enforced.

**defer_loading**: `boolean`

If true, the function's loading is deferred.

**short_description**: `string`

A brief description of the function, shown to the model as a short summary of functions with `defer_loading` set to true.

**Example**

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "tools": [{
      "type": "function",
      "name": "get_weather",
      "description": "Get the current weather in a given location",
      "parameters": {
        "type": "object",
        "properties": {
          "location": {
            "type": "string",
            "description": "The city and state, e.g. San Francisco, CA"
          }
        },
        "required": ["location"]
      }
    }],
    "input": "What is the weather like in Boston, MA?"
  }'
```

Python

```python
from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    tools=[{
        "type": "function",
        "name": "get_weather",
        "description": "Get the current weather in a given location",
        "parameters": {
            "type": "object",
            "properties": {
                "location": {
                    "type": "string",
                    "description": (
                        "The city and state, e.g. San Francisco, CA"
                    ),
                }
            },
            "required": ["location"],
        },
    }],
    input="What is the weather like in Boston?",
)
print(response.steps[-1])
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  tools: [
    {
      type: 'function',
      name: 'get_weather',
      description: 'Get the current weather in a given location',
      parameters: {
        type: 'object',
        properties: {
          location: {
            type: 'string',
            description: 'The city and state, e.g. San Francisco, CA',
          },
        },
        required: ['location'],
      },
    },
  ],
  input: 'What is the weather like in Boston?',
});
console.log(interaction.steps.at(-1));
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Function;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;
import java.util.Map;

Client client = new Client();
Map<String, Object> parameters =
    Map.of(
        "type", "object",
        "properties",
            Map.of(
                "location",
                Map.of(
                    "type", "string",
                    "description", "The city and state, e.g. San Francisco, CA")),
        "required", List.of("location"));
Function functionTool =
    Function.builder()
        .name("get_weather")
        .description("Get the current weather in a given location")
        .parameters(parameters)
        .build();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .tools(List.of(functionTool))
        .input(InteractionsInput.of("What is the weather like in Boston?"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
List<Step> steps = interaction.steps().orElse(List.of());
if (!steps.isEmpty()) {
  System.out.println(steps.get(steps.size() - 1));
}
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    function := gaos_interactions.Function{
        Name:        genai.Ptr("get_weather"),
        Description: genai.Ptr("Get the current weather in a given location"),
        Parameters: map[string]any{
            "type": "object",
            "properties": map[string]any{
                "location": map[string]any{
                    "type":        "string",
                    "description": "The city and state, e.g. San Francisco, CA",
                },
            },
            "required": []string{"location"},
        },
    }

    tool := gaos_interactions.NewTool(function)

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("What is the weather like in Boston, MA?")),
        Tools: []gaos_interactions.Tool{tool},
    })

    req := operations.CreateInteractionRequest{
        Body: body,
    }

    res, err := client.Interactions.Create(ctx, req)
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil {
        for _, step := range res.Interaction.Steps {
            if step.FunctionCallStep != nil {
                fmt.Println("Function Call:", step.FunctionCallStep.Name)
                fmt.Println("Arguments:", step.FunctionCallStep.Arguments)
            }
        }
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using System.Text.Json;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var function = new Function
{
    Name = "get_weather",
    Description = "Get the current weather in a given location",
    Parameters = new Dictionary<string, object>
    {
        ["type"] = "object",
        ["properties"] = new Dictionary<string, object>
        {
            ["location"] = new Dictionary<string, object>
            {
                ["type"] = "string",
                ["description"] = "The city and state, e.g. San Francisco, CA",
            },
        },
        ["required"] = new[] { "location" },
    },
};

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Tools = [function],
    Input = "What is the weather like in Boston?",
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.FunctionCallStep is { } call)
    {
        Console.WriteLine($"Function Call: {call.Name}");
        Console.WriteLine($"Arguments: {JsonSerializer.Serialize(call.Arguments)}");
    }
}
```

**GoogleMaps**

A tool that can be used by the model to call Google Maps.

**type**: required `object`

Value: `google_maps`

**enable_widget**: `boolean`

Whether to return a widget context token in the tool call result of the response.

**latitude**: `number`

The latitude of the user's location.

**longitude**: `number`

The longitude of the user's location.

**Example**

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "tools": [{
      "type": "google_maps",
      "latitude": 37.7749,
      "longitude": -122.4194
    }],
    "input": "What is the best food near me?"
  }'
```

Python

```python
from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    tools=[
        {"type": "google_maps", "latitude": 37.7749, "longitude": -122.4194}
    ],
    input="What is the best food near me?",
)
print(response.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  tools: [
    {
      type: 'google_maps',
      latitude: 37.7749,
      longitude: -122.4194,
    },
  ],
  input: 'What is the best food near me?',
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.GoogleMaps;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;

Client client = new Client();
GoogleMaps tool = GoogleMaps.builder().latitude(37.7749).longitude(-122.4194).build();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .tools(List.of(tool))
        .input(InteractionsInput.of("What is the best food near me?"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    tool := gaos_interactions.NewTool(gaos_interactions.GoogleMaps{
        Latitude:  genai.Ptr(37.7749),
        Longitude: genai.Ptr(-122.4194),
    })

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("What is the best food near me?")),
        Tools: []gaos_interactions.Tool{tool},
    })

    req := operations.CreateInteractionRequest{
        Body: body,
    }

    res, err := client.Interactions.Create(ctx, req)
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Tools = [new GoogleMaps { Latitude = 37.7749, Longitude = -122.4194 }],
    Input = "What is the best food near me?",
});
Console.WriteLine(response.Interaction?.OutputText);
```

**GoogleSearch**

A tool that can be used by the model to search Google.

**type**: required `object`

Value: `google_search`

**search_types**: `string enum array`

The types of search grounding to enable.

Possible values:

- `web_search`: Setting this field enables web search. Only text results are returned.
- `image_search`: Setting this field enables image search. Image bytes are returned.

**Example**

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "tools": [{
      "type": "google_search"
    }],
    "input": "Who is the current president of France?"
  }'
```

Python

```python
from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    tools=[{"type": "google_search"}],
    input="Who is the current president of France?",
)
print(response.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  tools: [{type: 'google_search'}],
  input: 'Who is the current president of France?',
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.GoogleSearch;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;

Client client = new Client();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .tools(List.of(new GoogleSearch()))
        .input(InteractionsInput.of("Who is the current president of France?"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    tool := gaos_interactions.NewTool(gaos_interactions.GoogleSearch{})

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("Who is the current president of France?")),
        Tools: []gaos_interactions.Tool{tool},
    })

    req := operations.CreateInteractionRequest{
        Body: body,
    }

    res, err := client.Interactions.Create(ctx, req)
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Tools = [new GoogleSearch()],
    Input = "Who is the current president of France?",
});
Console.WriteLine(response.Interaction?.OutputText);
```

**McpServer**

A MCPServer is a server that can be called by the model to perform actions.

**type**: required `object`

Value: `mcp_server`

**name**: `string`

The name of the MCPServer.

**url**: `string`

The full URL for the MCPServer endpoint. Example: "https://api.example.com/mcp"

**headers**: `object`

Optional: Fields for authentication headers, timeouts, etc., if needed.

**allowed_tools**: `AllowedTools array`

The allowed tools.

**mode**: `string enum`

The mode of the tool choice.

Possible values:

- `auto`: Auto tool choice.
- `any`: Any tool choice.
- `none`: No tool choice.
- `validated`: Validated tool choice.

**tools**: `string array`

The names of the allowed tools.

**defer_loading**: `boolean`

If true, loading of tools on this MCP server is deferred.

**credential**: `string`

Optional reference to a server-managed Credential resource by ID.

**Example**

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "tools": [{
      "type": "mcp_server",
      "name": "weather_service",
      "url": "https://gemini-api-demos.uc.r.appspot.com/mcp"
    }],
    "input": "Today is 12-05-2025, what is the temperature today in London?"
  }'
```

Python

```python
import os

from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    tools=[{
        "type": "mcp_server",
        "name": "weather_service",
        "url": "https://gemini-api-demos.uc.r.appspot.com/mcp",
    }],
    input="Today is 12-05-2025, what is the temperature today in London?",
)
print(response.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  tools: [
    {
      type: 'mcp_server',
      name: 'weather_service',
      url: 'https://gemini-api-demos.uc.r.appspot.com/mcp',
    },
  ],
  input: 'Today is 12-05-2025, what is the temperature today in London?',
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.MCPServer;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;

Client client = new Client();
MCPServer mcpTool =
    MCPServer.builder()
        .name("weather_service")
        .url("https://gemini-api-demos.uc.r.appspot.com/mcp")
        .build();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .tools(List.of(mcpTool))
        .input(
            InteractionsInput.of(
                "Today is 12-05-2025, what is the temperature today in London?"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "os"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    mcpServer := gaos_interactions.MCPServer{
        Name: genai.Ptr("weather_service"),
        URL:  genai.Ptr("https://gemini-api-demos.uc.r.appspot.com/mcp"),
    }
    tool := gaos_interactions.NewTool(mcpServer)

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("Today is 12-05-2025, what is the temperature today in London?")),
        Tools: []gaos_interactions.Tool{tool},
    })

    req := operations.CreateInteractionRequest{
        Body: body,
    }

    res, err := client.Interactions.Create(ctx, req)
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Tools =
    [
        new MCPServer
        {
            Name = "weather_service",
            Url = "https://gemini-api-demos.uc.r.appspot.com/mcp",
        },
    ],
    Input = "Today is 12-05-2025, what is the temperature today in London?",
});
Console.WriteLine(response.Interaction?.OutputText);
```

**ToolSearch**

A tool that allows the model to dynamically search for and load tools into
the model’s context on demand. This allows clients to avoid loading all tool
definitions up front and may help reduce overall token usage and cost.

**type**: required `object`

Value: `tool_search`

**name**: `string`

The name of the function. To be set only for client-side execution.

**description**: `string`

A description of the function. To be set only for client-side execution.

**parameters**: `object`

The JSON Schema for the function's parameters. To be set only for client-side execution.

**execution**: `string enum`

The execution mode of the tool search.

Possible values:

- `server`: Server-side execution mode. Default.
- `client`: Client-side execution mode.

**UrlContext**

A tool that can be used by the model to fetch URL context.

**type**: required `object`

Value: `url_context`

**Example**

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "tools": [{
      "type": "url_context"
    }],
    "input": "Summarize https://www.example.com"
  }'
```

Python

```python
from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    tools=[{"type": "url_context"}],
    input="Summarize https://www.example.com",
)
print(response.output_text)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  tools: [{type: 'url_context'}],
  input: 'Summarize https://www.example.com',
});
console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.URLContext;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;

Client client = new Client();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .tools(List.of(new URLContext()))
        .input(InteractionsInput.of("Summarize https://www.example.com"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    tool := gaos_interactions.NewTool(gaos_interactions.URLContext{})

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("Summarize https://www.example.com")),
        Tools: []gaos_interactions.Tool{tool},
    })

    req := operations.CreateInteractionRequest{
        Body: body,
    }

    res, err := client.Interactions.Create(ctx, req)
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil && res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using System;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Tools = [new URLContext()],
    Input = "Summarize https://www.example.com",
});
Console.WriteLine(response.Interaction?.OutputText);
```

### InteractionSseEvent {#Resource:InteractionSseEvent .hide-from-toc}

**Polymorphic Types:**

**ErrorEvent**

**event_type**: required `object`

Value: `error`

**error**: `Error`

**code**: `string`

A URI that identifies the error type.

**message**: `string`

A human-readable error message.

**event_id**: `string`

The event_id token to be used to resume the interaction stream, from this event.

**Example**

**Error Event**

```json
{
  "error": {
    "code": "not_found",
    "message": "Failed to get completed interaction: Result not found."
  },
  "event_type": "error"
}
```

**InteractionCompletedEvent**

Signals that the Interaction completed. Sent when the Interaction receives
Complete/Cancel or naturally terminates. No more input can be sent to the
Interaction after this.

**interaction**: required `InteractionSseEventInteraction`

Partial completed interaction resource emitted at the end of the stream.

**id**: required `string`

Output only. A unique identifier for the interaction completion.

**status**: required `string enum`

Output only. The status of the interaction.

Possible values:

- `in_progress`: The interaction is in progress.
- `requires_action`: The interaction requires action/input from the user.
- `completed`: The interaction is completed.
- `failed`: The interaction failed.
- `cancelled`: The interaction was cancelled.
- `incomplete`: The interaction is completed, but contains incomplete results (e.g. hitting max_tokens).

**model**: `string`

The model that will complete your prompt.

**created**: `string`

Output only. The time at which the response was created in ISO 8601 format.

**updated**: `string`

Output only. The time at which the response was last updated in ISO 8601 format.

**usage**: `Usage`

Output only. Statistics on the interaction request's token usage.

**total_input_tokens**: `integer`

Number of tokens in the prompt (context).

**initial_input_tokens**: `integer`

Number of input tokens used in the first turn of this interaction.

**input_tokens_by_modality**: `ModalityTokens array`

A breakdown of input token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_cached_tokens**: `integer`

Number of tokens in the cached part of the prompt (the cached content).

**cached_tokens_by_modality**: `ModalityTokens array`

A breakdown of cached token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_output_tokens**: `integer`

Total number of tokens across all the generated responses.

**output_tokens_by_modality**: `ModalityTokens array`

A breakdown of output token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_tool_use_tokens**: `integer`

Number of tokens present in tool-use prompt(s).

**tool_use_tokens_by_modality**: `ModalityTokens array`

A breakdown of tool-use token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_thought_tokens**: `integer`

Number of tokens of thoughts for thinking models.

**total_tokens**: `integer`

Total token count for the interaction request (prompt + responses + other internal tokens).

**grounding_tool_count**: `GroundingToolCount array`

Grounding tool count.

**type**: `string enum`

The grounding tool type associated with the count.

Possible values:

- `google_search`: Grounding with Google Web Search and Image Search, & Web Grounding for Enterprise.
- `google_maps`: Grounding with Google Maps.

**count**: `integer`

The number of grounding tool counts.

**service_tier**: `ServiceTier`

The service tier for the interaction.

Possible values:

- `flex`: Flex service tier.
- `standard`: Standard service tier.
- `priority`: Priority service tier.

**steps**: [`Step`](/api-reference/interactions-api/create-interaction#Resource:Step) `array`

Output only. The steps that make up the interaction, if included in this event.

**continuation_token**: `string`

Opaque token to resume a long decode. Output: set when status is INCOMPLETE and decoding can be resumed. Input: pass the latest token back unchanged when creating the next interaction to continue decoding.

**agent**: `string`

The agent to interact with.

**object**: `string`

Output only. The resource type.

**event_type**: required `object`

Value: `interaction.completed`

**event_id**: `string`

The event_id token to be used to resume the interaction stream, from this event.

**Example**

**Interaction Completed**

```json
{
  "event_id": "evt_123",
  "event_type": "interaction.completed",
  "interaction": {
    "created": "2025-12-04T15:01:45Z",
    "id": "v1_ChdXS0l4YWZXTk9xbk0xZThQczhEcmlROBIXV0tJeGFmV05PcW5NMWU4UHM4RHJpUTg",
    "model": "gemini-4-hydrogen",
    "status": "completed",
    "updated": "2025-12-04T15:01:45Z"
  }
}
```

**InteractionCreatedEvent**

Server response confirming that a new interaction was created.

**interaction**: required `InteractionSseEventInteraction`

Partial interaction resource emitted when the stream is created.

**id**: required `string`

Output only. A unique identifier for the interaction completion.

**status**: required `string enum`

Output only. The status of the interaction.

Possible values:

- `in_progress`: The interaction is in progress.
- `requires_action`: The interaction requires action/input from the user.
- `completed`: The interaction is completed.
- `failed`: The interaction failed.
- `cancelled`: The interaction was cancelled.
- `incomplete`: The interaction is completed, but contains incomplete results (e.g. hitting max_tokens).

**model**: `string`

The model that will complete your prompt.

**created**: `string`

Output only. The time at which the response was created in ISO 8601 format.

**updated**: `string`

Output only. The time at which the response was last updated in ISO 8601 format.

**usage**: `Usage`

Output only. Statistics on the interaction request's token usage.

**total_input_tokens**: `integer`

Number of tokens in the prompt (context).

**initial_input_tokens**: `integer`

Number of input tokens used in the first turn of this interaction.

**input_tokens_by_modality**: `ModalityTokens array`

A breakdown of input token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_cached_tokens**: `integer`

Number of tokens in the cached part of the prompt (the cached content).

**cached_tokens_by_modality**: `ModalityTokens array`

A breakdown of cached token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_output_tokens**: `integer`

Total number of tokens across all the generated responses.

**output_tokens_by_modality**: `ModalityTokens array`

A breakdown of output token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_tool_use_tokens**: `integer`

Number of tokens present in tool-use prompt(s).

**tool_use_tokens_by_modality**: `ModalityTokens array`

A breakdown of tool-use token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_thought_tokens**: `integer`

Number of tokens of thoughts for thinking models.

**total_tokens**: `integer`

Total token count for the interaction request (prompt + responses + other internal tokens).

**grounding_tool_count**: `GroundingToolCount array`

Grounding tool count.

**type**: `string enum`

The grounding tool type associated with the count.

Possible values:

- `google_search`: Grounding with Google Web Search and Image Search, & Web Grounding for Enterprise.
- `google_maps`: Grounding with Google Maps.

**count**: `integer`

The number of grounding tool counts.

**service_tier**: `ServiceTier`

The service tier for the interaction.

Possible values:

- `flex`: Flex service tier.
- `standard`: Standard service tier.
- `priority`: Priority service tier.

**steps**: [`Step`](/api-reference/interactions-api/create-interaction#Resource:Step) `array`

Output only. The steps that make up the interaction, if included in this event.

**continuation_token**: `string`

Opaque token to resume a long decode. Output: set when status is INCOMPLETE and decoding can be resumed. Input: pass the latest token back unchanged when creating the next interaction to continue decoding.

**agent**: `string`

The agent to interact with.

**object**: `string`

Output only. The resource type.

**event_type**: required `object`

Value: `interaction.created`

**event_id**: `string`

The event_id token to be used to resume the interaction stream, from this event.

**Example**

**Interaction Created**

```json
{
  "event_id": "evt_123",
  "event_type": "interaction.created",
  "interaction": {
    "created": "2025-12-04T15:01:45Z",
    "id": "v1_ChdXS0l4YWZXTk9xbk0xZThQczhEcmlROBIXV0tJeGFmV05PcW5NMWU4UHM4RHJpUTg",
    "model": "gemini-4-hydrogen",
    "status": "in_progress",
    "updated": "2025-12-04T15:01:45Z"
  }
}
```

**InteractionStatusUpdate**

**interaction_id**: required `string`

**status**: required `string enum`

Possible values:

- `in_progress`: The interaction is in progress.
- `requires_action`: The interaction requires action/input from the user.
- `completed`: The interaction is completed.
- `failed`: The interaction failed.
- `cancelled`: The interaction was cancelled.
- `incomplete`: The interaction is completed, but contains incomplete results (e.g. hitting max_tokens).
- `requires_continuation`: The interaction requires at least one more request for it to be completed. The next request should set the continuation_token to the one returned by this request.

**event_type**: required `object`

Value: `interaction.status_update`

**continuation_token**: `string`

An optional opaque continuation token used to resume decoding from the latest checkpoint after a disconnected stream.

**usage**: `Usage`

Model usage statistics up to this checkpoint.

**total_input_tokens**: `integer`

Number of tokens in the prompt (context).

**initial_input_tokens**: `integer`

Number of input tokens used in the first turn of this interaction.

**input_tokens_by_modality**: `ModalityTokens array`

A breakdown of input token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_cached_tokens**: `integer`

Number of tokens in the cached part of the prompt (the cached content).

**cached_tokens_by_modality**: `ModalityTokens array`

A breakdown of cached token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_output_tokens**: `integer`

Total number of tokens across all the generated responses.

**output_tokens_by_modality**: `ModalityTokens array`

A breakdown of output token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_tool_use_tokens**: `integer`

Number of tokens present in tool-use prompt(s).

**tool_use_tokens_by_modality**: `ModalityTokens array`

A breakdown of tool-use token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_thought_tokens**: `integer`

Number of tokens of thoughts for thinking models.

**total_tokens**: `integer`

Total token count for the interaction request (prompt + responses + other internal tokens).

**grounding_tool_count**: `GroundingToolCount array`

Grounding tool count.

**type**: `string enum`

The grounding tool type associated with the count.

Possible values:

- `google_search`: Grounding with Google Web Search and Image Search, & Web Grounding for Enterprise.
- `google_maps`: Grounding with Google Maps.

**count**: `integer`

The number of grounding tool counts.

**event_id**: `string`

The event_id token to be used to resume the interaction stream, from this event.

**Example**

**Interaction Status Update**

```json
{
  "event_type": "interaction.status_update",
  "interaction_id": "v1_ChdTMjQ0YWJ5TUF1TzcxZThQdjRpcnFRcxIXUzI0NGFieU1BdU83MWU4UHY0aXJxUXM",
  "status": "in_progress"
}
```

**StepDelta**

**index**: required `integer`

The 0-based index of the step to which this delta applies.

**delta**: required `StepDeltaData`

**Possible Types:** {.api-ref-label}

**ArgumentsDelta**

**type**: required `object`

Value: `arguments_delta`

**arguments**: `string`

**AudioDelta**

**type**: required `object`

Value: `audio`

**mime_type**: `string enum`

Possible values:

- `audio/wav`: WAV audio format
- `audio/mp3`: MP3 audio format
- `audio/aiff`: AIFF audio format
- `audio/aac`: AAC audio format
- `audio/ogg`: OGG audio format
- `audio/flac`: FLAC audio format
- `audio/mpeg`: MPEG audio format
- `audio/m4a`: M4A audio format
- `audio/l16`: L16 audio format
- `audio/opus`: OPUS audio format
- `audio/alaw`: ALAW audio format
- `audio/mulaw`: MULAW audio format
- `audio/webm`: WEBM audio format

**data**: `string`

**uri**: `string`

**sample_rate**: `integer`

The sample rate of the audio.

**channels**: `integer`

The number of audio channels.

**CodeExecutionCallDelta**

**arguments**: required `CodeExecutionCallArguments`

**language**: `string enum`

Programming language of the `code`.

Possible values:

- `python`: Python >= 3.10, with numpy and simpy available.
- `bash`: Bash. Only available for Gemini 3.0 model or above.

**code**: `string`

The code to be executed.

**type**: required `object`

Value: `code_execution_call`

**signature**: `string`

A signature hash for backend validation.

**CodeExecutionResultDelta**

**result**: required `string`

**type**: required `object`

Value: `code_execution_result`

**is_error**: `boolean`

**signature**: `string`

A signature hash for backend validation.

**DocumentDelta**

**type**: required `object`

Value: `document`

**mime_type**: `string enum`

Possible values:

- `application/pdf`: PDF document format
- `text/csv`: CSV document format
- `application/vnd.openxmlformats-officedocument.presentationml.presentation`: PPTX presentation format
- `application/vnd.ms-powerpoint`: PPT presentation format
- `application/vnd.oasis.opendocument.presentation`: ODP presentation format
- `application/vnd.openxmlformats-officedocument.wordprocessingml.document`: DOCX document format
- `application/msword`: DOC document format
- `application/vnd.openxmlformats-officedocument.wordprocessingml.template`: DOTX document template format
- `application/vnd.oasis.opendocument.text`: ODT document format
- `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`: XLSX spreadsheet format
- `application/vnd.ms-excel`: XLS spreadsheet format
- `application/vnd.oasis.opendocument.spreadsheet`: ODS spreadsheet format

**data**: `string`

**uri**: `string`

**FileSearchCallDelta**

**type**: required `object`

Value: `file_search_call`

**signature**: `string`

A signature hash for backend validation.

**FileSearchResultDelta**

**result**: required `FileSearchResult array`

**type**: required `object`

Value: `file_search_result`

**signature**: `string`

A signature hash for backend validation.

**FunctionResultDelta**

**result**: required ([`AudioContent`](/api-reference/interactions-api/create-interaction#Resource:AudioContent) or [`DocumentContent`](/api-reference/interactions-api/create-interaction#Resource:DocumentContent) or [`Function`](/api-reference/interactions-api/create-interaction#Resource:Function) or [`ImageContent`](/api-reference/interactions-api/create-interaction#Resource:ImageContent) or [`TextContent`](/api-reference/interactions-api/create-interaction#Resource:TextContent) or [`VideoContent`](/api-reference/interactions-api/create-interaction#Resource:VideoContent)) `array` or `object` or `string`

**Possible Types:** {.api-ref-label}

**([AudioContent](/api-reference/interactions-api/create-interaction#Resource:AudioContent) or [DocumentContent](/api-reference/interactions-api/create-interaction#Resource:DocumentContent) or [Function](/api-reference/interactions-api/create-interaction#Resource:Function) or [ImageContent](/api-reference/interactions-api/create-interaction#Resource:ImageContent) or [TextContent](/api-reference/interactions-api/create-interaction#Resource:TextContent) or [VideoContent](/api-reference/interactions-api/create-interaction#Resource:VideoContent)) array**

A list where each item is one of: [`AudioContent`](/api-reference/interactions-api/create-interaction#Resource:AudioContent), [`DocumentContent`](/api-reference/interactions-api/create-interaction#Resource:DocumentContent), [`Function`](/api-reference/interactions-api/create-interaction#Resource:Function), [`ImageContent`](/api-reference/interactions-api/create-interaction#Resource:ImageContent), [`TextContent`](/api-reference/interactions-api/create-interaction#Resource:TextContent), [`VideoContent`](/api-reference/interactions-api/create-interaction#Resource:VideoContent).

**string**

A direct string value.

**type**: required `object`

Value: `function_result`

**name**: `string`

**is_error**: `boolean`

**GoogleMapsCallDelta**

**type**: required `object`

Value: `google_maps_call`

**arguments**: `GoogleMapsCallArguments`

The arguments to pass to the Google Maps tool.

**queries**: `string array`

The queries to be executed.

**signature**: `string`

A signature hash for backend validation.

**GoogleMapsResultDelta**

**type**: required `object`

Value: `google_maps_result`

**result**: `GoogleMapsResult array`

The results of the Google Maps.

**places**: `Places array`

The places that were found.

**place_id**: `string`

The ID of the place, in `places/{place_id}` format.

**name**: `string`

Title of the place.

**url**: `string`

URI reference of the place.

**review_snippets**: `ReviewSnippet array`

Snippets of reviews that are used to generate answers about the features of a given place in Google Maps.

**title**: `string`

Title of the review.

**url**: `string`

A link that corresponds to the user review on Google Maps.

**review_id**: `string`

The ID of the review snippet.

**widget_context_token**: `string`

Resource name of the Google Maps widget context token.

**signature**: `string`

A signature hash for backend validation.

**GoogleSearchCallDelta**

**arguments**: required `GoogleSearchCallArguments`

**queries**: `string array`

Web search queries for the following-up web search.

**type**: required `object`

Value: `google_search_call`

**signature**: `string`

A signature hash for backend validation.

**GoogleSearchResultDelta**

**result**: required `GoogleSearchResult array`

**search_suggestions**: `string`

Web content snippet that can be embedded in a web page or an app webview.

**type**: required `object`

Value: `google_search_result`

**is_error**: `boolean`

**signature**: `string`

A signature hash for backend validation.

**ImageAnnotationDelta**

**type**: required `object`

Value: `image_annotation_delta`

**annotations**: `ImageAnnotation array`

Citation information for model-generated image content.

**Possible Types:** {.api-ref-label}

**ImageMetadata**

Metadata describing how the model uses an input image.

**type**: required `object`

Value: `image_metadata`

**reference_type**: `string enum`

How the model uses this image.

Possible values:

- `base_image`: The image to edit; the mask is applied to it. At most one per turn. If no image is marked, the model selects the image to edit.
- `mask`: A mask over the base image. White pixels mark the area to edit. Exactly one per masked edit; must match the base image's size.

**ImageUrlCitation**

A URL citation annotation.

**type**: required `object`

Value: `url_citation`

**url**: `string`

The URL.

**title**: `string`

The title of the URL.

**image_url**: `string`

The URL of the image from the source used for grounding.

**ImageDelta**

**type**: required `object`

Value: `image`

**mime_type**: `string enum`

Possible values:

- `image/png`: PNG image format
- `image/jpeg`: JPEG image format
- `image/webp`: WebP image format
- `image/heic`: HEIC image format
- `image/heif`: HEIF image format
- `image/gif`: GIF image format
- `image/bmp`: BMP image format
- `image/tiff`: TIFF image format

**data**: `string`

**uri**: `string`

**resolution**: `MediaResolution`

The resolution of the media.

Possible values:

- `low`: Low resolution.
- `medium`: Medium resolution.
- `high`: High resolution.
- `ultra_high`: Ultra high resolution.

**McpServerToolCallDelta**

**name**: required `string`

**server_name**: required `string`

**arguments**: required `object`

**type**: required `object`

Value: `mcp_server_tool_call`

**McpServerToolResultDelta**

**result**: required ([`AudioContent`](/api-reference/interactions-api/create-interaction#Resource:AudioContent) or [`DocumentContent`](/api-reference/interactions-api/create-interaction#Resource:DocumentContent) or [`Function`](/api-reference/interactions-api/create-interaction#Resource:Function) or [`ImageContent`](/api-reference/interactions-api/create-interaction#Resource:ImageContent) or [`TextContent`](/api-reference/interactions-api/create-interaction#Resource:TextContent) or [`VideoContent`](/api-reference/interactions-api/create-interaction#Resource:VideoContent)) `array` or `object` or `string`

**Possible Types:** {.api-ref-label}

**([AudioContent](/api-reference/interactions-api/create-interaction#Resource:AudioContent) or [DocumentContent](/api-reference/interactions-api/create-interaction#Resource:DocumentContent) or [Function](/api-reference/interactions-api/create-interaction#Resource:Function) or [ImageContent](/api-reference/interactions-api/create-interaction#Resource:ImageContent) or [TextContent](/api-reference/interactions-api/create-interaction#Resource:TextContent) or [VideoContent](/api-reference/interactions-api/create-interaction#Resource:VideoContent)) array**

A list where each item is one of: [`AudioContent`](/api-reference/interactions-api/create-interaction#Resource:AudioContent), [`DocumentContent`](/api-reference/interactions-api/create-interaction#Resource:DocumentContent), [`Function`](/api-reference/interactions-api/create-interaction#Resource:Function), [`ImageContent`](/api-reference/interactions-api/create-interaction#Resource:ImageContent), [`TextContent`](/api-reference/interactions-api/create-interaction#Resource:TextContent), [`VideoContent`](/api-reference/interactions-api/create-interaction#Resource:VideoContent).

**string**

A direct string value.

**type**: required `object`

Value: `mcp_server_tool_result`

**name**: `string`

**server_name**: `string`

**ProcessingCallDelta**

Streaming delta for a server-initiated media processing step.

**type**: required `object`

Value: `processing_call`

**signature**: `string`

A signature hash for backend validation.

**ProcessingResultDelta**

Streaming delta for the result of a server-initiated media processing step.

**type**: required `object`

Value: `processing_result`

**signature**: `string`

A signature hash for backend validation.

**TextAnnotationDelta**

**type**: required `object`

Value: `text_annotation_delta`

**annotations**: `Annotation array`

Citation information for model-generated content.

**Possible Types:** {.api-ref-label}

**FileCitation**

A file citation annotation.

**type**: required `object`

Value: `file_citation`

**document_uri**: `string`

The URI of the file.

**file_name**: `string`

The name of the file.

**source**: `string`

Source attributed for a portion of the text.

**custom_metadata**: `object`

User provided metadata about the retrieved context.

**page_number**: `integer`

Page number of the cited document, if applicable.

**media_id**: `string`

Media ID in-case of image citations, if applicable.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**PlaceCitation**

A place citation annotation.

**type**: required `object`

Value: `place_citation`

**place_id**: `string`

The ID of the place, in `places/{place_id}` format.

**name**: `string`

Title of the place.

**url**: `string`

URI reference of the place.

**review_snippets**: `ReviewSnippet array`

Snippets of reviews that are used to generate answers about the features of a given place in Google Maps.

**title**: `string`

Title of the review.

**url**: `string`

A link that corresponds to the user review on Google Maps.

**review_id**: `string`

The ID of the review snippet.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**SpeechAnnotation**

Speech annotation for text content.

**type**: required `object`

Value: `speech_metadata`

**speaker**: `string`

The speaker to associate with this turn.

**style**: `string`

Style instruction for the speech synthesis.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**UrlCitation**

A URL citation annotation.

**type**: required `object`

Value: `url_citation`

**url**: `string`

The URL.

**title**: `string`

The title of the URL.

**image_url**: `string`

The URL of the image from the source used for grounding.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**WordInfo**

Word-level ASR annotation for transcription output. Carries the word text, optional timing, and optional speaker attribution.

**type**: required `object`

Value: `word_info`

**text**: `string`

The transcribed word.

**start_offset**: `string`

Start offset in time of the word relative to the start of the audio. Present when timestamp_granularities contains "word".

**end_offset**: `string`

End offset in time of the word relative to the start of the audio. Present when timestamp_granularities contains "word".

**speaker**: `string`

Optional. Speaker label for this word (e.g. "spk_1", "spk_2"). Present when diarization_mode is set in TranscriptionConfig.

**language_code**: `string`

Optional. Represents the [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code of the detected language for this word or segment (e.g. "en", "es"). Populated automatically in `verbatim` transcription mode.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**TextDelta**

**text**: required `string`

**type**: required `object`

Value: `text`

**ThoughtSignatureDelta**

**type**: required `object`

Value: `thought_signature`

**signature**: `string`

Signature to match the backend source to be part of the generation.

**ThoughtSummaryDelta**

**type**: required `object`

Value: `thought_summary`

**content**: [`Content`](/api-reference/interactions-api/create-interaction#Resource:Content)

A new summary item to be added to the thought.

**ToolSearchCallDelta**

**type**: required `object`

Value: `tool_search_call`

**arguments**: `ToolSearchCallStepArguments`

**function_names**: `string array`

List of function names to load explicitly.

**signature**: `string`

A signature hash for backend validation.

**ToolSearchResultDelta**

**type**: required `object`

Value: `tool_search_result`

**result**: [`Function`](/api-reference/interactions-api/create-interaction#Resource:Function) `array`

**signature**: `string`

A signature hash for backend validation.

**UrlContextCallDelta**

**arguments**: required `UrlContextCallArguments`

**urls**: `string array`

The URLs to fetch.

**type**: required `object`

Value: `url_context_call`

**signature**: `string`

A signature hash for backend validation.

**UrlContextResultDelta**

**result**: required `UrlContextResult array`

**url**: `string`

The URL that was fetched.

**status**: `string enum`

The status of the URL retrieval.

Possible values:

- `success`: Url retrieval is successful.
- `error`: Url retrieval is failed due to error.
- `paywall`: Url retrieval is failed because the content is behind paywall.
- `unsafe`: Url retrieval is failed because the content is unsafe.

**type**: required `object`

Value: `url_context_result`

**is_error**: `boolean`

**signature**: `string`

A signature hash for backend validation.

**VideoDelta**

**type**: required `object`

Value: `video`

**mime_type**: `string enum`

Possible values:

- `video/mp4`: MP4 video format
- `video/mpeg`: MPEG video format
- `video/mpg`: MPG video format
- `video/mov`: MOV video format
- `video/avi`: AVI video format
- `video/x-flv`: FLV video format
- `video/webm`: WebM video format
- `video/wmv`: WMV video format
- `video/3gpp`: 3GPP video format
- `video/jpeg2000`: JPEG 2000 video format

**data**: `string`

**uri**: `string`

**resolution**: `MediaResolution`

The resolution of the media.

Possible values:

- `low`: Low resolution.
- `medium`: Medium resolution.
- `high`: High resolution.
- `ultra_high`: Ultra high resolution.

**event_type**: required `object`

Value: `step.delta`

**event_id**: `string`

The event_id token to be used to resume the interaction stream, from this event.

**metadata**: `StepDeltaMetadata`

**total_usage**: `Usage`

Statistics on the interaction request's token usage.

**total_input_tokens**: `integer`

Number of tokens in the prompt (context).

**initial_input_tokens**: `integer`

Number of input tokens used in the first turn of this interaction.

**input_tokens_by_modality**: `ModalityTokens array`

A breakdown of input token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_cached_tokens**: `integer`

Number of tokens in the cached part of the prompt (the cached content).

**cached_tokens_by_modality**: `ModalityTokens array`

A breakdown of cached token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_output_tokens**: `integer`

Total number of tokens across all the generated responses.

**output_tokens_by_modality**: `ModalityTokens array`

A breakdown of output token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_tool_use_tokens**: `integer`

Number of tokens present in tool-use prompt(s).

**tool_use_tokens_by_modality**: `ModalityTokens array`

A breakdown of tool-use token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_thought_tokens**: `integer`

Number of tokens of thoughts for thinking models.

**total_tokens**: `integer`

Total token count for the interaction request (prompt + responses + other internal tokens).

**grounding_tool_count**: `GroundingToolCount array`

Grounding tool count.

**type**: `string enum`

The grounding tool type associated with the count.

Possible values:

- `google_search`: Grounding with Google Web Search and Image Search, & Web Grounding for Enterprise.
- `google_maps`: Grounding with Google Maps.

**count**: `integer`

The number of grounding tool counts.

**Example**

**Step Delta**

```json
{
  "delta": {
    "type": "text",
    "text": "Hello"
  },
  "event_type": "step.delta",
  "index": 0
}
```

**StepStart**

**index**: required `integer`

The 0-based index of the step.

**step**: required [`Step`](/api-reference/interactions-api/create-interaction#Resource:Step)

**event_type**: required `object`

Value: `step.start`

**event_id**: `string`

The event_id token to be used to resume the interaction stream, from this event.

**Example**

**Step Start**

```json
{
  "event_type": "step.start",
  "index": 0,
  "step": {
    "type": "model_output"
  }
}
```

**StepStop**

**index**: required `integer`

The 0-based index of the step that stopped.

**event_type**: required `object`

Value: `step.stop`

**usage**: `Usage`

Cumulative model usage stats from the start of the session.

**total_input_tokens**: `integer`

Number of tokens in the prompt (context).

**initial_input_tokens**: `integer`

Number of input tokens used in the first turn of this interaction.

**input_tokens_by_modality**: `ModalityTokens array`

A breakdown of input token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_cached_tokens**: `integer`

Number of tokens in the cached part of the prompt (the cached content).

**cached_tokens_by_modality**: `ModalityTokens array`

A breakdown of cached token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_output_tokens**: `integer`

Total number of tokens across all the generated responses.

**output_tokens_by_modality**: `ModalityTokens array`

A breakdown of output token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_tool_use_tokens**: `integer`

Number of tokens present in tool-use prompt(s).

**tool_use_tokens_by_modality**: `ModalityTokens array`

A breakdown of tool-use token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_thought_tokens**: `integer`

Number of tokens of thoughts for thinking models.

**total_tokens**: `integer`

Total token count for the interaction request (prompt + responses + other internal tokens).

**grounding_tool_count**: `GroundingToolCount array`

Grounding tool count.

**type**: `string enum`

The grounding tool type associated with the count.

Possible values:

- `google_search`: Grounding with Google Web Search and Image Search, & Web Grounding for Enterprise.
- `google_maps`: Grounding with Google Maps.

**count**: `integer`

The number of grounding tool counts.

**step_usage**: `Usage`

Model usage stats for this specific step.

**total_input_tokens**: `integer`

Number of tokens in the prompt (context).

**initial_input_tokens**: `integer`

Number of input tokens used in the first turn of this interaction.

**input_tokens_by_modality**: `ModalityTokens array`

A breakdown of input token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_cached_tokens**: `integer`

Number of tokens in the cached part of the prompt (the cached content).

**cached_tokens_by_modality**: `ModalityTokens array`

A breakdown of cached token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_output_tokens**: `integer`

Total number of tokens across all the generated responses.

**output_tokens_by_modality**: `ModalityTokens array`

A breakdown of output token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_tool_use_tokens**: `integer`

Number of tokens present in tool-use prompt(s).

**tool_use_tokens_by_modality**: `ModalityTokens array`

A breakdown of tool-use token usage by modality.

**modality**: `ResponseModality`

The modality associated with the token count.

Possible values:

- `text`: Indicates the model should return text.
- `image`: Indicates the model should return images.
- `audio`: Indicates the model should return audio.
- `video`: Indicates the model should return video.
- `document`: Indicates the model should return documents.

**tokens**: `integer`

Number of tokens for the modality.

**total_thought_tokens**: `integer`

Number of tokens of thoughts for thinking models.

**total_tokens**: `integer`

Total token count for the interaction request (prompt + responses + other internal tokens).

**grounding_tool_count**: `GroundingToolCount array`

Grounding tool count.

**type**: `string enum`

The grounding tool type associated with the count.

Possible values:

- `google_search`: Grounding with Google Web Search and Image Search, & Web Grounding for Enterprise.
- `google_maps`: Grounding with Google Maps.

**count**: `integer`

The number of grounding tool counts.

**event_id**: `string`

The event_id token to be used to resume the interaction stream, from this event.

**Example**

**Step Stop**

```json
{
  "event_type": "step.stop",
  "index": 0
}
```

### ResponseFormat {#Resource:ResponseFormat .hide-from-toc}

**Polymorphic Types:**

**AudioResponseFormat**

Configuration for audio output format.

**type**: required `object`

Value: `audio`

**mime_type**: `string enum`

The MIME type of the audio output.

Possible values:

- `audio/mp3`: MP3 audio format.
- `audio/ogg_opus`: OGG Opus audio format.
- `audio/l16`: Raw PCM (L16) audio format.
- `audio/wav`: WAV audio format.
- `audio/alaw`: A-law audio format.
- `audio/mulaw`: Mu-law audio format.

**delivery**: `string enum`

The delivery mode for the audio output.

Possible values:

- `inline`: Audio data is returned inline in the response.
- `uri`: Audio data is returned as a URI.

**sample_rate**: `integer`

Sample rate in Hz.

**bit_rate**: `integer`

Bit rate in bits per second (bps). Only applicable for compressed formats (MP3, Opus).

**Example**

**Audio Output**

```json
{
  "type": "audio",
  "sample_rate": 24000
}
```

**ImageResponseFormat**

Configuration for image output format.

**type**: required `object`

Value: `image`

**mime_type**: `string enum`

The MIME type of the image output.

Possible values:

- `image/jpeg`: JPEG image format.
- `image/png`: PNG image format.

**delivery**: `string enum`

The delivery mode for the image output.

Possible values:

- `inline`: Image data is returned inline in the response.
- `uri`: Image data is returned as a URI.

**aspect_ratio**: `string enum`

The aspect ratio for the image output.

Possible values:

- `1:1`: 1:1 aspect ratio.
- `2:3`: 2:3 aspect ratio.
- `3:2`: 3:2 aspect ratio.
- `3:4`: 3:4 aspect ratio.
- `4:3`: 4:3 aspect ratio.
- `4:5`: 4:5 aspect ratio.
- `5:4`: 5:4 aspect ratio.
- `9:16`: 9:16 aspect ratio.
- `16:9`: 16:9 aspect ratio.
- `21:9`: 21:9 aspect ratio.
- `1:8`: 1:8 aspect ratio.
- `8:1`: 8:1 aspect ratio.
- `1:4`: 1:4 aspect ratio.
- `4:1`: 4:1 aspect ratio.

**image_size**: `string enum`

The size of the image output.

Possible values:

- `512`: 512px image size.
- `1K`: 1K image size.
- `2K`: 2K image size.
- `4K`: 4K image size.
- `8K`: 8K image size.

**background**: `string enum`

Background transparency mode for the image output.

Possible values:

- `auto`: The model automatically decides whether the background is transparent or opaque based on the prompt. Supported when the output MIME type is `image/png`, `image/jpeg`, or unset (when unset, transparent images are returned as `image/png` and opaque images as `image/jpeg`).
- `transparent`: Generates an image with a transparent background. Supported when the output MIME type is `image/png` or unset (unset returns `image/png`); fails with `INVALID_ARGUMENT` when the output MIME type is `image/jpeg`.
- `opaque`: Generates an image with an opaque background.

**Example**

**Image Output**

```json
{
  "type": "image",
  "aspect_ratio": "16:9",
  "image_size": "1K",
  "mime_type": "image/jpeg"
}
```

**TextResponseFormat**

Configuration for text output format.

**type**: required `object`

Value: `text`

**mime_type**: `string enum`

The MIME type of the text output.

Possible values:

- `application/json`: JSON output format.
- `text/plain`: Plain text output format.

**schema**: `object`

The JSON schema that the output should conform to. Only applicable when mime_type is application/json. Supports a subset of JSON Schema. `minLength`, `maxLength`, `minProperties`, `maxProperties`, `uniqueItems`, `contains`, `minContains`, and `maxContains` are ignored and not enforced; validate these in your application. `minItems` and `maxItems` are enforced. Schemas that are too complex to enforce (for example, large `maxItems` on nested arrays) return a 400 INVALID_ARGUMENT error.

**Example**

**Text Output (JSON Schema)**

```json
{
  "type": "text",
  "mime_type": "application/json",
  "schema": {
    "type": "object",
    "properties": {
      "ingredients": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "recipe_name": {
        "type": "string"
      }
    },
    "required": [
      "ingredients",
      "recipe_name"
    ]
  }
}
```

**VideoResponseFormat**

Configuration for video output format.

**type**: required `object`

Value: `video`

**delivery**: `string enum`

The delivery mode for the video output.

Possible values:

- `inline`: Video data is returned inline in the response.
- `uri`: Video data is returned as a URI.

**aspect_ratio**: `string enum`

The aspect ratio for the video output.

Possible values:

- `16:9`: 16:9 aspect ratio.
- `9:16`: 9:16 aspect ratio.

**duration**: `string`

The duration for the video output.

**resolution**: `string enum`

The video output resolution. Defaults to 720p.

Possible values:

- `360p`: 360p resolution.
- `720p`: 720p resolution.
- `1080p`: 1080p resolution.
- `4k`: 4K resolution.

**Example**

**Video Output**

```json
{
  "type": "video",
  "aspect_ratio": "16:9",
  "delivery": "inline"
}
```

### Step {#Resource:Step .hide-from-toc}

A step in the interaction.

**Polymorphic Types:**

**CodeExecutionCallStep**

Code execution call step.

**arguments**: required `CodeExecutionCallStepArguments`

The arguments to pass to the code execution.

**language**: `string enum`

Programming language of the `code`.

Possible values:

- `python`: Python >= 3.10, with numpy and simpy available.
- `bash`: Bash. Only available for Gemini 3.0 model or above.

**code**: `string`

The code to be executed.

**id**: required `string`

A unique ID for this specific tool call.

**type**: required `object`

Value: `code_execution_call`

**signature**: `string`

A signature hash for backend validation.

**Example**

**CodeExecutionCallStep**

```json
{
  "type": "code_execution_call",
  "arguments": {
    "code": "print(sum(range(1, 11)))"
  },
  "id": "code_call_71021"
}
```

**CodeExecutionResultStep**

Code execution result step.

**result**: required [`Content`](/api-reference/interactions-api/create-interaction#Resource:Content) `array` or `string`

The output of the code execution.

**Possible Types:** {.api-ref-label}

**[Content](/api-reference/interactions-api/create-interaction#Resource:Content) array**

The contents of the list.

**string**

A direct string value.

**call_id**: required `string`

ID to match the ID from the function call block.

**type**: required `object`

Value: `code_execution_result`

**is_error**: `boolean`

Whether the code execution resulted in an error.

**signature**: `string`

A signature hash for backend validation.

**Example**

**CodeExecutionResultStep**

```json
{
  "type": "code_execution_result",
  "call_id": "code_call_71021",
  "result": "55\n"
}
```

**FileSearchCallStep**

File Search call step.

**id**: required `string`

A unique ID for this specific tool call.

**type**: required `object`

Value: `file_search_call`

**signature**: `string`

A signature hash for backend validation.

**Example**

**FileSearchCallStep**

```json
{
  "type": "file_search_call",
  "id": "file_call_88192"
}
```

**FileSearchResultStep**

File Search result step.

**call_id**: required `string`

ID to match the ID from the function call block.

**type**: required `object`

Value: `file_search_result`

**signature**: `string`

A signature hash for backend validation.

**Example**

**FileSearchResultStep**

```json
{
  "type": "file_search_result",
  "call_id": "file_call_88192"
}
```

**FunctionCallStep**

A function tool call step.

**name**: required `string`

The name of the tool to call.

**arguments**: required `object`

The arguments to pass to the function.

**id**: required `string`

A unique ID for this specific tool call.

**type**: required `object`

Value: `function_call`

**Example**

**FunctionCallStep**

```json
{
  "name": "get_weather",
  "type": "function_call",
  "arguments": {
    "location": "Boston, MA"
  },
  "id": "call_98231"
}
```

**FunctionResultStep**

Result of a function tool call.

**result**: required ([`AudioContent`](/api-reference/interactions-api/create-interaction#Resource:AudioContent) or [`DocumentContent`](/api-reference/interactions-api/create-interaction#Resource:DocumentContent) or [`Function`](/api-reference/interactions-api/create-interaction#Resource:Function) or [`ImageContent`](/api-reference/interactions-api/create-interaction#Resource:ImageContent) or [`TextContent`](/api-reference/interactions-api/create-interaction#Resource:TextContent) or [`VideoContent`](/api-reference/interactions-api/create-interaction#Resource:VideoContent)) `array` or `object` or `string`

The result of the tool call.

**Possible Types:** {.api-ref-label}

**([AudioContent](/api-reference/interactions-api/create-interaction#Resource:AudioContent) or [DocumentContent](/api-reference/interactions-api/create-interaction#Resource:DocumentContent) or [Function](/api-reference/interactions-api/create-interaction#Resource:Function) or [ImageContent](/api-reference/interactions-api/create-interaction#Resource:ImageContent) or [TextContent](/api-reference/interactions-api/create-interaction#Resource:TextContent) or [VideoContent](/api-reference/interactions-api/create-interaction#Resource:VideoContent)) array**

A list where each item is one of: [`AudioContent`](/api-reference/interactions-api/create-interaction#Resource:AudioContent), [`DocumentContent`](/api-reference/interactions-api/create-interaction#Resource:DocumentContent), [`Function`](/api-reference/interactions-api/create-interaction#Resource:Function), [`ImageContent`](/api-reference/interactions-api/create-interaction#Resource:ImageContent), [`TextContent`](/api-reference/interactions-api/create-interaction#Resource:TextContent), [`VideoContent`](/api-reference/interactions-api/create-interaction#Resource:VideoContent).

**string**

A direct string value.

**call_id**: required `string`

ID to match the ID from the function call block.

**type**: required `object`

Value: `function_result`

**name**: `string`

The name of the tool that was called.

**is_error**: `boolean`

Whether the tool call resulted in an error.

**Example**

**FunctionResultStep**

```json
{
  "name": "get_weather",
  "type": "function_result",
  "call_id": "call_98231",
  "result": [
    {
      "type": "text",
      "text": "{\"weather\":\"sunny\"}"
    }
  ]
}
```

**GoogleMapsCallStep**

Google Maps call step.

**id**: required `string`

A unique ID for this specific tool call.

**type**: required `object`

Value: `google_maps_call`

**arguments**: `GoogleMapsCallStepArguments`

The arguments to pass to the Google Maps tool.

**queries**: `string array`

The queries to be executed.

**signature**: `string`

A signature hash for backend validation.

**Example**

**GoogleMapsCallStep**

```json
{
  "type": "google_maps_call",
  "arguments": {
    "latitude": 37.7749,
    "longitude": -122.4194
  },
  "id": "maps_call_39201"
}
```

**GoogleMapsResultStep**

Google Maps result step.

**result**: required `GoogleMapsResultItem array`

**places**: `GoogleMapsResultPlaces array`

**place_id**: `string`

**name**: `string`

**url**: `string`

**review_snippets**: `ReviewSnippet array`

**title**: `string`

Title of the review.

**url**: `string`

A link that corresponds to the user review on Google Maps.

**review_id**: `string`

The ID of the review snippet.

**widget_context_token**: `string`

**call_id**: required `string`

ID to match the ID from the function call block.

**type**: required `object`

Value: `google_maps_result`

**signature**: `string`

A signature hash for backend validation.

**Example**

**GoogleMapsResultStep**

```json
{
  "type": "google_maps_result",
  "call_id": "maps_call_39201",
  "result": [
    {
      "name": "Golden Gate Park",
      "place_id": "ChIJIQBpAG2ahYAR9R7bNdTLg8M",
      "rating": 4.8
    }
  ]
}
```

**GoogleSearchCallStep**

Google Search call step.

**arguments**: required `GoogleSearchCallStepArguments`

The arguments to pass to Google Search.

**queries**: `string array`

Web search queries for the following-up web search.

**id**: required `string`

A unique ID for this specific tool call.

**type**: required `object`

Value: `google_search_call`

**search_type**: `string enum`

The type of search grounding enabled.

Possible values:

- `web_search`: Setting this field enables web search. Only text results are returned.
- `image_search`: Setting this field enables image search. Image bytes are returned.

**signature**: `string`

A signature hash for backend validation.

**Example**

**GoogleSearchCallStep**

```json
{
  "type": "google_search_call",
  "arguments": {
    "query": "Who won the men's 100m in Paris 2024?"
  },
  "id": "search_call_19201"
}
```

**GoogleSearchResultStep**

Google Search result step.

**result**: required `GoogleSearchResultItem array`

The results of the Google Search.

**search_suggestions**: `string`

Web content snippet that can be embedded in a web page or an app webview.

**call_id**: required `string`

ID to match the ID from the function call block.

**type**: required `object`

Value: `google_search_result`

**is_error**: `boolean`

Whether the Google Search resulted in an error.

**signature**: `string`

A signature hash for backend validation.

**Example**

**GoogleSearchResultStep**

```json
{
  "type": "google_search_result",
  "call_id": "search_call_19201",
  "result": [
    {
      "title": "Paris 2024 Olympics: Noah Lyles wins men's 100m gold",
      "url": "https://olympics.com/en/news/paris-2024-noah-lyles-wins-mens-100m-gold",
      "snippet": "American Noah Lyles won the Olympic men's 100m gold medal in a photo finish."
    }
  ]
}
```

**McpServerToolCallStep**

MCPServer tool call step.

**name**: required `string`

The name of the tool which was called.

**server_name**: required `string`

The name of the used MCP server.

**arguments**: required `object`

The JSON object of arguments for the function.

**id**: required `string`

A unique ID for this specific tool call.

**type**: required `object`

Value: `mcp_server_tool_call`

**Example**

**McpServerToolCallStep**

```json
{
  "name": "calculate_tax",
  "type": "mcp_server_tool_call",
  "arguments": {
    "income": 120000,
    "state": "CA"
  },
  "id": "mcp_call_29012",
  "server_name": "financial_mcp_server"
}
```

**McpServerToolResultStep**

MCPServer tool result step.

**result**: required ([`AudioContent`](/api-reference/interactions-api/create-interaction#Resource:AudioContent) or [`DocumentContent`](/api-reference/interactions-api/create-interaction#Resource:DocumentContent) or [`Function`](/api-reference/interactions-api/create-interaction#Resource:Function) or [`ImageContent`](/api-reference/interactions-api/create-interaction#Resource:ImageContent) or [`TextContent`](/api-reference/interactions-api/create-interaction#Resource:TextContent) or [`VideoContent`](/api-reference/interactions-api/create-interaction#Resource:VideoContent)) `array` or `object` or `string`

The output from the MCP server call. Can be simple text or rich content.

**Possible Types:** {.api-ref-label}

**([AudioContent](/api-reference/interactions-api/create-interaction#Resource:AudioContent) or [DocumentContent](/api-reference/interactions-api/create-interaction#Resource:DocumentContent) or [Function](/api-reference/interactions-api/create-interaction#Resource:Function) or [ImageContent](/api-reference/interactions-api/create-interaction#Resource:ImageContent) or [TextContent](/api-reference/interactions-api/create-interaction#Resource:TextContent) or [VideoContent](/api-reference/interactions-api/create-interaction#Resource:VideoContent)) array**

A list where each item is one of: [`AudioContent`](/api-reference/interactions-api/create-interaction#Resource:AudioContent), [`DocumentContent`](/api-reference/interactions-api/create-interaction#Resource:DocumentContent), [`Function`](/api-reference/interactions-api/create-interaction#Resource:Function), [`ImageContent`](/api-reference/interactions-api/create-interaction#Resource:ImageContent), [`TextContent`](/api-reference/interactions-api/create-interaction#Resource:TextContent), [`VideoContent`](/api-reference/interactions-api/create-interaction#Resource:VideoContent).

**string**

A direct string value.

**call_id**: required `string`

ID to match the ID from the function call block.

**type**: required `object`

Value: `mcp_server_tool_result`

**name**: `string`

Name of the tool which is called for this specific tool call.

**server_name**: `string`

The name of the used MCP server.

**Example**

**McpServerToolResultStep**

```json
{
  "name": "calculate_tax",
  "type": "mcp_server_tool_result",
  "call_id": "mcp_call_29012",
  "result": {
    "tax_due": 32400
  },
  "server_name": "financial_mcp_server"
}
```

**ModelOutputStep**

Output generated by the model.

**type**: required `object`

Value: `model_output`

**content**: [`Content`](/api-reference/interactions-api/create-interaction#Resource:Content) `array`

**Example**

**ModelOutputStep**

```json
{
  "type": "model_output",
  "content": [
    {
      "type": "text",
      "text": "The capital of France is Paris."
    }
  ]
}
```

**ProcessingCallStep**

A server-initiated processing step for media analysis (e.g. video
understanding).

**id**: required `string`

A unique ID for this specific tool call.

**type**: required `object`

Value: `processing_call`

**signature**: `string`

A signature hash for backend validation.

**ProcessingResultStep**

The result of a server-initiated media processing step.

**call_id**: required `string`

ID to match the ID from the function call block.

**type**: required `object`

Value: `processing_result`

**signature**: `string`

A signature hash for backend validation.

**SystemInputStep**

A step representing mid-conversation developer instructions.

**type**: required `object`

Value: `system_input`

**content**: [`Content`](/api-reference/interactions-api/create-interaction#Resource:Content) `array`

The content of the system input step.

**added_tools**: [`Tool`](/api-reference/interactions-api/create-interaction#Resource:Tool) `array`

Optional. Tools dynamically added at this point in the conversation.

**removed_tools**: [`Tool`](/api-reference/interactions-api/create-interaction#Resource:Tool) `array`

Optional. Tools dynamically removed at this point in the conversation.

**Example**

**SystemInputStep**

```json
{
  "type": "system_input",
  "content": [
    {
      "type": "text",
      "text": "Respond in French."
    }
  ]
}
```

**ThoughtStep**

A thought step.

**type**: required `object`

Value: `thought`

**signature**: `string`

A signature hash for backend validation.

**summary**: [`Content`](/api-reference/interactions-api/create-interaction#Resource:Content) `array`

A summary of the thought.

**Example**

**ThoughtStep**

```json
{
  "type": "thought",
  "signature": "thought_sig_abcd1234",
  "summary": [
    {
      "type": "text",
      "text": "The model is searching Google for the capital of France."
    }
  ]
}
```

**ToolSearchCallStep**

Tool search call step.

**arguments**: required `ToolSearchCallStepArguments`

The arguments for tool search.

**function_names**: `string array`

List of function names to load explicitly.

**id**: required `string`

A unique ID for this specific tool call.

**type**: required `object`

Value: `tool_search_call`

**signature**: `string`

A signature hash for backend validation.

**ToolSearchResultStep**

Tool search result step.

**call_id**: required `string`

ID to match the ID from the function call block.

**type**: required `object`

Value: `tool_search_result`

**result**: [`Function`](/api-reference/interactions-api/create-interaction#Resource:Function) `array`

The retrieved function definitions.

**signature**: `string`

A signature hash for backend validation.

**UrlContextCallStep**

URL context call step.

**arguments**: required `UrlContextCallArguments`

The arguments to pass to the URL context.

**urls**: `string array`

The URLs to fetch.

**id**: required `string`

A unique ID for this specific tool call.

**type**: required `object`

Value: `url_context_call`

**signature**: `string`

A signature hash for backend validation.

**Example**

**UrlContextCallStep**

```json
{
  "type": "url_context_call",
  "arguments": {
    "urls": [
      "https://www.example.com"
    ]
  },
  "id": "url_call_10219"
}
```

**UrlContextResultStep**

URL context result step.

**result**: required `UrlContextResult array`

The results of the URL context.

**url**: `string`

The URL that was fetched.

**status**: `string enum`

The status of the URL retrieval.

Possible values:

- `success`: Url retrieval is successful.
- `error`: Url retrieval is failed due to error.
- `paywall`: Url retrieval is failed because the content is behind paywall.
- `unsafe`: Url retrieval is failed because the content is unsafe.

**call_id**: required `string`

ID to match the ID from the function call block.

**type**: required `object`

Value: `url_context_result`

**is_error**: `boolean`

Whether the URL context resulted in an error.

**signature**: `string`

A signature hash for backend validation.

**Example**

**UrlContextResultStep**

```json
{
  "type": "url_context_result",
  "call_id": "url_call_10219",
  "result": [
    {
      "title": "Example Domain",
      "url": "https://www.example.com",
      "snippet": "This domain is for use in illustrative examples in documents."
    }
  ]
}
```

**UserInputStep**

Input provided by the user.

**type**: required `object`

Value: `user_input`

**content**: [`Content`](/api-reference/interactions-api/create-interaction#Resource:Content) `array`

**Example**

**UserInputStep**

```json
{
  "type": "user_input",
  "content": [
    {
      "type": "text",
      "text": "What is the capital of France?"
    }
  ]
}
```

### EnvironmentConfig {#Resource:EnvironmentConfig .hide-from-toc}

Configuration for a custom environment.

**Properties:**

**type**: required `object`

Value: `remote`

**sources**: `Source array`

**type**: `string enum`

Possible values:

- `gcs`: A Cloud Storage bucket.
- `inline`: Inline content.
- `repository`: A generic repository. The protocol prefix in the source URL identifies the provider (e.g., github://, gcs://).

**source**: `string`

The source of the environment. For Cloud Storage, this is the Cloud Storage path. For GitHub, this is the GitHub path.

**target**: `string`

Where the source should appear in the environment.

**content**: `string`

The inline content if `type` is `INLINE`.

**encoding**: `string`

Optional encoding for inline content (e.g. `base64`).

**network**: [`EnvironmentNetworkEgressAllowlist`](/api-reference/interactions-api/create-interaction#Resource:EnvironmentNetworkEgressAllowlist) or `string enum`

Network configuration for the environment.

**Possible Types:** {.api-ref-label}

**[EnvironmentNetworkEgressAllowlist](/api-reference/interactions-api/create-interaction#Resource:EnvironmentNetworkEgressAllowlist)**

Network egress configuration for the environment.

**allowlist**: `EgressRule array` or `string enum`

List of allowed domains and their configurations. Set to `"disabled"` to block all network egress.

**Possible Types:** {.api-ref-label}

**EgressRule array**

A single domain allowlist rule with optional header injection.

**domain**: required `string`

Domain to allow outbound requests to. Supports wildcards (e.g. '*.googleapis.com'). Use '*' to allow all domains.

**transform**: `object`

Headers to inject into requests matching this rule. Key: header name (e.g., "Authorization"). Value: header value (e.g., "Bearer your-token").

**credential**: `string`

Optional. Reference to a server-managed Credential resource by ID.

**string enum**

Possible values:

- `disabled`: All network egress is blocked.

**string enum**

Possible values:

- `disabled`: All network egress is blocked.

**environment_id**: `string`

Optional. The environment ID for the interaction. If specified, the request will update the existing environment instead of creating a new one; creation-only fields (`env` and `sources`) cannot be updated when resuming an existing environment.

**env**: `object` or `string`

Environment variables to set in the sandbox environment.

**Possible Types:** {.api-ref-label}

**string**

A direct string value.

**mode**: `string enum`

The compute lifecycle mode for this environment.

Possible values:

- `on_demand`: The compute lifecycle mode for this environment.
- `self_hosted`: The compute lifecycle mode for this environment.

**custom_config**: `object`

Optional. Arbitrary customer-defined JSON configuration passed through to the self-hosted environment poller. Only supported when `mode` is `SELF_HOSTED`.

**Example**

Inline Sources

```json
{
  "type": "remote",
  "sources": [
    {
      "type": "inline",
      "content": "You are a data analyst. Always include visualizations and export results as PDF.",
      "target": ".agents/AGENTS.md"
    },
    {
      "type": "inline",
      "content": "---\nname: slide-maker\ndescription: Create HTML slide decks\n---\n# Slide Maker\n\nWhen asked to create a presentation:\n1. Analyze the input data\n2. Create an HTML slide deck with reveal.js\n3. Save to /workspace/output/slides.html",
      "target": ".agents/skills/slide-maker/SKILL.md"
    }
  ]
}
```

External Sources

```json
{
  "type": "remote",
  "sources": [
    {
      "type": "repository",
      "source": "https://github.com/my-org/my-skills.git",
      "target": ".agents/skills"
    },
    {
      "type": "gcs",
      "source": "gs://my-bucket/my-folder",
      "target": "/workspace/data"
    }
  ]
}
```

Network Allowlist

```json
{
  "type": "remote",
  "network": {
    "allowlist": [
      {
        "domain": "pypi.org"
      },
      {
        "domain": "*.github.com"
      }
    ]
  }
}
```

Proxy Credentials

```json
{
  "type": "remote",
  "network": {
    "allowlist": [
      {
        "domain": "api.github.com",
        "transform": {
          "Authorization": "Bearer YOUR_GITHUB_TOKEN"
        }
      }
    ]
  }
}
```

### EnvironmentNetworkEgressAllowlist {#Resource:EnvironmentNetworkEgressAllowlist .hide-from-toc}

Network egress configuration for the environment.

**Properties:**

**allowlist**: `EgressRule array` or `string enum`

List of allowed domains and their configurations. Set to `"disabled"` to block all network egress.

**Possible Types:** {.api-ref-label}

**EgressRule array**

A single domain allowlist rule with optional header injection.

**domain**: required `string`

Domain to allow outbound requests to. Supports wildcards (e.g. '*.googleapis.com'). Use '*' to allow all domains.

**transform**: `object`

Headers to inject into requests matching this rule. Key: header name (e.g., "Authorization"). Value: header value (e.g., "Bearer your-token").

**credential**: `string`

Optional. Reference to a server-managed Credential resource by ID.

**string enum**

Possible values:

- `disabled`: All network egress is blocked.

**Example**

**Network Allowlist**

```json
{
  "allowlist": [
    {
      "domain": "github.com",
      "transform": [
        {
          "Authorization": "Bearer your-token"
        }
      ]
    },
    {
      "domain": "*.googleapis.com"
    }
  ]
}
```

### ToolChoiceConfig {#Resource:ToolChoiceConfig .hide-from-toc}

The tool choice configuration containing allowed tools.

**Properties:**

**allowed_tools**: `AllowedTools`

The allowed tools.

**mode**: `string enum`

The mode of the tool choice.

Possible values:

- `auto`: Auto tool choice.
- `any`: Any tool choice.
- `none`: No tool choice.
- `validated`: Validated tool choice.

**tools**: `string array`

The names of the allowed tools.

**Example**

```json
{
  "allowed_tools": {
    "mode": "any",
    "tools": [
      "my_tool"
    ]
  }
}
```

### AudioContent {#Resource:AudioContent .hide-from-toc}

An audio content block.

**Properties:**

**type**: required `object`

Value: `audio`

**data**: `string`

The audio content.

**uri**: `string`

The URI of the audio.

**channels**: `integer`

The number of audio channels.

**sample_rate**: `integer`

The sample rate of the audio.

**processing**: `AudioMediaProcessing` or `string enum`

How the model processes this audio for understanding.

**Possible Types:** {.api-ref-label}

**AudioMediaProcessing**

**type**: required `object`

Value: `static`

**start_offset**: `string`

Optional. Segment start time, relative to the start of the audio stream. Specified as a decimal number of seconds followed by an 's' suffix, e.g., "10.5s". Must be non-negative.

**end_offset**: `string`

Optional. Segment end time, relative to the start of the audio stream. Specified as a decimal number of seconds followed by an 's' suffix, e.g., "30s". Must be positive and greater than `start_offset` if `start_offset` is set.

**string enum**

Possible values:

- `static`: All audio placed in context.

**mime_type**: `string enum`

The mime type of the audio.

Possible values:

- `audio/wav`: WAV audio format
- `audio/mp3`: MP3 audio format
- `audio/aiff`: AIFF audio format
- `audio/aac`: AAC audio format
- `audio/ogg`: OGG audio format
- `audio/flac`: FLAC audio format
- `audio/mpeg`: MPEG audio format
- `audio/m4a`: M4A audio format
- `audio/l16`: L16 audio format
- `audio/opus`: OPUS audio format
- `audio/alaw`: ALAW audio format
- `audio/mulaw`: MULAW audio format
- `audio/webm`: WEBM audio format

**Example**

**Audio**

```json
{
  "type": "audio",
  "data": "BASE64_ENCODED_AUDIO",
  "mime_type": "audio/wav"
}
```

### DocumentContent {#Resource:DocumentContent .hide-from-toc}

A document content block.

**Properties:**

**type**: required `object`

Value: `document`

**data**: `string`

The document content.

**uri**: `string`

The URI of the document.

**resolution**: `MediaResolution`

The resolution of the media. Applicable when PAGE_IMAGE is selected in content_layers.

Possible values:

- `low`: Low resolution.
- `medium`: Medium resolution.
- `high`: High resolution.
- `ultra_high`: Ultra high resolution.

**processing**: `DocumentMediaProcessing` or `string enum`

How the model processes this document for understanding.

**Possible Types:** {.api-ref-label}

**DocumentMediaProcessing**

**type**: required `object`

Value: `static`

**page_options**: `PageProcessingOptions`

Options for paginated documents. Only valid for paginated document MIME types (e.g. PDF, Office documents, and presentations).

**start_page**: `integer`

Optional. 1-indexed start page, inclusive.

**end_page**: `integer`

Optional. 1-indexed end page, inclusive. Must be >= `start_page` if `start_page` is set.

**content_layers**: `string enum array`

Optional. Content layers to extract from a paginated document.

Possible values:

- `page_image`: A rendered image of the page.
- `page_text`: The text of the page.

**spreadsheet_options**: `SpreadsheetProcessingOptions`

Options for spreadsheets. Only valid for spreadsheet MIME types (.xlsx, .xls, .ods).

**visible_cells**: `string`

Optional. The range of cells to extract, in A1 notation (e.g. "A1:D10"). If not set, the full occupied area of the sheet is used.

**sheet_index**: `integer`

Optional. The 1-indexed index of the sheet to extract, in workbook order. If not set, all sheets are extracted.

**content_layers**: `string enum array`

Optional. Content layers to extract from a spreadsheet.

Possible values:

- `visual`: A rendered image of the sheet.
- `data`: Cell values, merges, and formats.
- `formulas`: Formula expressions and their computed results.

**string enum**

Possible values:

- `static`: All extracted pages placed in context.

**mime_type**: `string enum`

The mime type of the document.

Possible values:

- `application/pdf`: PDF document format
- `text/csv`: CSV document format
- `application/vnd.openxmlformats-officedocument.presentationml.presentation`: PPTX presentation format
- `application/vnd.ms-powerpoint`: PPT presentation format
- `application/vnd.oasis.opendocument.presentation`: ODP presentation format
- `application/vnd.openxmlformats-officedocument.wordprocessingml.document`: DOCX document format
- `application/msword`: DOC document format
- `application/vnd.openxmlformats-officedocument.wordprocessingml.template`: DOTX document template format
- `application/vnd.oasis.opendocument.text`: ODT document format
- `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`: XLSX spreadsheet format
- `application/vnd.ms-excel`: XLS spreadsheet format
- `application/vnd.oasis.opendocument.spreadsheet`: ODS spreadsheet format

**Example**

**Document**

```json
{
  "type": "document",
  "data": "BASE64_ENCODED_DOCUMENT",
  "mime_type": "application/pdf"
}
```

### Function {#Resource:Function .hide-from-toc}

A tool that can be used by the model.

**Properties:**

**type**: required `object`

Value: `function`

**name**: `string`

The name of the function.

**description**: `string`

A description of the function.

**parameters**: `object`

The JSON Schema for the function's parameters. Supports a subset of JSON Schema. `minLength`, `maxLength`, `minProperties`, `maxProperties`, `uniqueItems`, `contains`, `minContains`, and `maxContains` are ignored and not enforced.

**defer_loading**: `boolean`

If true, the function's loading is deferred.

**short_description**: `string`

A brief description of the function, shown to the model as a short summary of functions with `defer_loading` set to true.

**Example**

REST

```sh
curl -X POST https://generativelanguage.googleapis.com/v1beta/interactions \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-hydrogen",
    "tools": [{
      "type": "function",
      "name": "get_weather",
      "description": "Get the current weather in a given location",
      "parameters": {
        "type": "object",
        "properties": {
          "location": {
            "type": "string",
            "description": "The city and state, e.g. San Francisco, CA"
          }
        },
        "required": ["location"]
      }
    }],
    "input": "What is the weather like in Boston, MA?"
  }'
```

Python

```python
from google import genai

client = genai.Client()
response = client.interactions.create(
    model="gemini-4-hydrogen",
    tools=[{
        "type": "function",
        "name": "get_weather",
        "description": "Get the current weather in a given location",
        "parameters": {
            "type": "object",
            "properties": {
                "location": {
                    "type": "string",
                    "description": (
                        "The city and state, e.g. San Francisco, CA"
                    ),
                }
            },
            "required": ["location"],
        },
    }],
    input="What is the weather like in Boston?",
)
print(response.steps[-1])
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});
const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  tools: [
    {
      type: 'function',
      name: 'get_weather',
      description: 'Get the current weather in a given location',
      parameters: {
        type: 'object',
        properties: {
          location: {
            type: 'string',
            description: 'The city and state, e.g. San Francisco, CA',
          },
        },
        required: ['location'],
      },
    },
  ],
  input: 'What is the weather like in Boston?',
});
console.log(interaction.steps.at(-1));
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Function;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.CreateInteractionResponse;
import java.util.List;
import java.util.Map;

Client client = new Client();
Map<String, Object> parameters =
    Map.of(
        "type", "object",
        "properties",
            Map.of(
                "location",
                Map.of(
                    "type", "string",
                    "description", "The city and state, e.g. San Francisco, CA")),
        "required", List.of("location"));
Function functionTool =
    Function.builder()
        .name("get_weather")
        .description("Get the current weather in a given location")
        .parameters(parameters)
        .build();
CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .tools(List.of(functionTool))
        .input(InteractionsInput.of("What is the weather like in Boston?"))
        .build();
CreateInteractionResponse response =
    client.interactions.create(CreateInteractionRequestBody.of(params));
Interaction interaction =
    response.interaction().orElseThrow(() -> new RuntimeException("No interaction returned"));
List<Step> steps = interaction.steps().orElse(List.of());
if (!steps.isEmpty()) {
  System.out.println(steps.get(steps.size() - 1));
}
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
    gaos_interactions "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    function := gaos_interactions.Function{
        Name:        genai.Ptr("get_weather"),
        Description: genai.Ptr("Get the current weather in a given location"),
        Parameters: map[string]any{
            "type": "object",
            "properties": map[string]any{
                "location": map[string]any{
                    "type":        "string",
                    "description": "The city and state, e.g. San Francisco, CA",
                },
            },
            "required": []string{"location"},
        },
    }

    tool := gaos_interactions.NewTool(function)

    body := operations.NewCreateInteractionRequestBody(gaos_interactions.CreateModelInteraction{
        Model: gaos_interactions.Model("gemini-4-hydrogen"),
        Input: genai.Ptr(gaos_interactions.NewInteractionsInput("What is the weather like in Boston, MA?")),
        Tools: []gaos_interactions.Tool{tool},
    })

    req := operations.CreateInteractionRequest{
        Body: body,
    }

    res, err := client.Interactions.Create(ctx, req)
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction != nil {
        for _, step := range res.Interaction.Steps {
            if step.FunctionCallStep != nil {
                fmt.Println("Function Call:", step.FunctionCallStep.Name)
                fmt.Println("Arguments:", step.FunctionCallStep.Arguments)
            }
        }
    }
}
```

C#

```csharp
using System;
using System.Collections.Generic;
using System.Text.Json;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var function = new Function
{
    Name = "get_weather",
    Description = "Get the current weather in a given location",
    Parameters = new Dictionary<string, object>
    {
        ["type"] = "object",
        ["properties"] = new Dictionary<string, object>
        {
            ["location"] = new Dictionary<string, object>
            {
                ["type"] = "string",
                ["description"] = "The city and state, e.g. San Francisco, CA",
            },
        },
        ["required"] = new[] { "location" },
    },
};

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Tools = [function],
    Input = "What is the weather like in Boston?",
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.FunctionCallStep is { } call)
    {
        Console.WriteLine($"Function Call: {call.Name}");
        Console.WriteLine($"Arguments: {JsonSerializer.Serialize(call.Arguments)}");
    }
}
```

### ImageContent {#Resource:ImageContent .hide-from-toc}

An image content block.

**Properties:**

**type**: required `object`

Value: `image`

**data**: `string`

The image content.

**uri**: `string`

The URI of the image.

**resolution**: `MediaResolution`

The resolution of the media.

Possible values:

- `low`: Low resolution.
- `medium`: Medium resolution.
- `high`: High resolution.
- `ultra_high`: Ultra high resolution.

**annotations**: `ImageAnnotation array`

Metadata and annotations for this image.

**Possible Types:** {.api-ref-label}

**ImageMetadata**

Metadata describing how the model uses an input image.

**type**: required `object`

Value: `image_metadata`

**reference_type**: `string enum`

How the model uses this image.

Possible values:

- `base_image`: The image to edit; the mask is applied to it. At most one per turn. If no image is marked, the model selects the image to edit.
- `mask`: A mask over the base image. White pixels mark the area to edit. Exactly one per masked edit; must match the base image's size.

**ImageUrlCitation**

A URL citation annotation.

**type**: required `object`

Value: `url_citation`

**url**: `string`

The URL.

**title**: `string`

The title of the URL.

**image_url**: `string`

The URL of the image from the source used for grounding.

**mime_type**: `string enum`

The mime type of the image.

Possible values:

- `image/png`: PNG image format
- `image/jpeg`: JPEG image format
- `image/webp`: WebP image format
- `image/heic`: HEIC image format
- `image/heif`: HEIF image format
- `image/gif`: GIF image format
- `image/bmp`: BMP image format
- `image/tiff`: TIFF image format

**Example**

**Image**

```json
{
  "type": "image",
  "data": "BASE64_ENCODED_IMAGE",
  "mime_type": "image/png"
}
```

### TextContent {#Resource:TextContent .hide-from-toc}

A text content block.

**Properties:**

**text**: required `string`

The text content.

**type**: required `object`

Value: `text`

**annotations**: `Annotation array`

Citation information for model-generated content.

**Possible Types:** {.api-ref-label}

**FileCitation**

A file citation annotation.

**type**: required `object`

Value: `file_citation`

**document_uri**: `string`

The URI of the file.

**file_name**: `string`

The name of the file.

**source**: `string`

Source attributed for a portion of the text.

**custom_metadata**: `object`

User provided metadata about the retrieved context.

**page_number**: `integer`

Page number of the cited document, if applicable.

**media_id**: `string`

Media ID in-case of image citations, if applicable.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**PlaceCitation**

A place citation annotation.

**type**: required `object`

Value: `place_citation`

**place_id**: `string`

The ID of the place, in `places/{place_id}` format.

**name**: `string`

Title of the place.

**url**: `string`

URI reference of the place.

**review_snippets**: `ReviewSnippet array`

Snippets of reviews that are used to generate answers about the features of a given place in Google Maps.

**title**: `string`

Title of the review.

**url**: `string`

A link that corresponds to the user review on Google Maps.

**review_id**: `string`

The ID of the review snippet.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**SpeechAnnotation**

Speech annotation for text content.

**type**: required `object`

Value: `speech_metadata`

**speaker**: `string`

The speaker to associate with this turn.

**style**: `string`

Style instruction for the speech synthesis.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**UrlCitation**

A URL citation annotation.

**type**: required `object`

Value: `url_citation`

**url**: `string`

The URL.

**title**: `string`

The title of the URL.

**image_url**: `string`

The URL of the image from the source used for grounding.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**WordInfo**

Word-level ASR annotation for transcription output. Carries the word text, optional timing, and optional speaker attribution.

**type**: required `object`

Value: `word_info`

**text**: `string`

The transcribed word.

**start_offset**: `string`

Start offset in time of the word relative to the start of the audio. Present when timestamp_granularities contains "word".

**end_offset**: `string`

End offset in time of the word relative to the start of the audio. Present when timestamp_granularities contains "word".

**speaker**: `string`

Optional. Speaker label for this word (e.g. "spk_1", "spk_2"). Present when diarization_mode is set in TranscriptionConfig.

**language_code**: `string`

Optional. Represents the [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code of the detected language for this word or segment (e.g. "en", "es"). Populated automatically in `verbatim` transcription mode.

**start_index**: `integer`

Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**end_index**: `integer`

End of the attributed segment, exclusive.

**Example**

**Text**

```json
{
  "type": "text",
  "text": "Hello, how are you?"
}
```

### VideoContent {#Resource:VideoContent .hide-from-toc}

A video content block.

**Properties:**

**type**: required `object`

Value: `video`

**data**: `string`

The video content.

**uri**: `string`

The URI of the video.

**resolution**: `MediaResolution`

The resolution of the media.

Possible values:

- `low`: Low resolution.
- `medium`: Medium resolution.
- `high`: High resolution.
- `ultra_high`: Ultra high resolution.

**processing**: `MediaProcessing` or `string enum`

How the model processes this video for understanding.

**Possible Types:** {.api-ref-label}

**MediaProcessing**

**type**: required `object`

Value: `static`

**start_offset**: `string`

Optional. Segment start time. Specified as a decimal number of seconds followed by an 's' suffix, e.g., "10.5s". Must be non-negative.

**end_offset**: `string`

Optional. Segment end time. Specified as a decimal number of seconds followed by an 's' suffix, e.g., "30s". Must be non-negative and greater than `start_offset` if `start_offset` is set.

**fps**: `number`

Optional. Video frame-rate sampling density.

**content_layers**: `string enum array`

Optional. Content layers to extract from the video.

Possible values:

- `frames`: Frames of the video.
- `audio`: Audio of the video.
- `transcript`: Transcript of the audio track.

**string enum**

Possible values:

- `static`: Fixed-rate frame extraction. All frames placed in context.
- `agentic`: Model-driven dynamic navigation.
- `auto`: The server picks STATIC or AGENTIC for each video based on its duration. Short videos are processed statically and long videos agentically.

**name**: `string`

A user-defined name for this content block. Can be referenced by the model in the final response.

**mime_type**: `string enum`

The mime type of the video.

Possible values:

- `video/mp4`: MP4 video format
- `video/mpeg`: MPEG video format
- `video/mpg`: MPG video format
- `video/mov`: MOV video format
- `video/avi`: AVI video format
- `video/x-flv`: FLV video format
- `video/webm`: WebM video format
- `video/wmv`: WMV video format
- `video/3gpp`: 3GPP video format

**Example**

**Video**

```json
{
  "type": "video",
  "uri": "https://www.youtube.com/watch?v=9hE5-98ZeCg"
}
```
