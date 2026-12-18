> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Generating content

`POST` `https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`

Generates a model response given an input [`GenerateContentRequest`](/api-reference/generate-content/generate-content#request-body).
Refer to the [text generation
guide](/docs/text-generation) for detailed
usage information. Input capabilities differ between models, including
tuned models. Refer to the [model
guide](/docs/models) and [tuning
guide](/docs/model-tuning) for details.

## Parameters {#parameters .hide-from-toc}

**model**: required `string`

The model ID, for example `gemini-2.5-flash`. Forms the resource name `models/{model}`.

## Request Body {#request-body .hide-from-toc}

**model**: required `string`

The name of the `Model` to use for generating the completion. Format: `models/{model}`.

**contents**: required [`Content`](/api-reference/generate-content/generate-content#Resource:Content) `array`

The content of the current conversation with the model. For single-turn queries, this is a single instance. For multi-turn queries like [chat](/docs/text-generation#multi-turn-conversations), this is a repeated field that contains the conversation history and the latest request.

**systemInstruction**: [`Content`](/api-reference/generate-content/generate-content#Resource:Content)

Optional. Developer set [system instruction(s)](/docs/text-generation#system-instructions). Currently, text only.

**tools**: [`Tool`](/api-reference/generate-content/generate-content#Resource:Tool) `array`

Optional. A list of `Tools` the `Model` may use to generate the next response. A [`Tool`](/api-reference/generate-content/generate-content#Resource:Tool) is a piece of code that enables the system to interact with external systems to perform an action, or set of actions, outside of knowledge and scope of the `Model`. Supported [`Tool`](/api-reference/generate-content/generate-content#Resource:Tool)s are `Function` and `code_execution`. Refer to the [Function calling](/docs/function-calling) and the [Code execution](/docs/code-execution) guides to learn more.

**toolConfig**: `ToolConfig`

Optional. Tool configuration for any [`Tool`](/api-reference/generate-content/generate-content#Resource:Tool) specified in the request. Refer to the [Function calling guide](/docs/function-calling#function_calling_modes) for a usage example.

**functionCallingConfig**: `FunctionCallingConfig`

Optional. Function calling config.

**mode**: `string enum`

Optional. Specifies the mode in which function calling should execute. If unspecified, the default value will be set to AUTO.

Possible values:

- `MODE_UNSPECIFIED`: Unspecified function calling mode. This value should not be used.
- `AUTO`: Default model behavior, model decides to predict either a function call or a natural language response.
- `ANY`: Model is constrained to always predicting a function call only. If "allowed_function_names" are set, the predicted function call will be limited to any one of "allowed_function_names", else the predicted function call will be any one of the provided "function_declarations".
- `NONE`: Model will not predict any function call. Model behavior is same as when not passing any function declarations.
- `VALIDATED`: Model decides to predict either a function call or a natural language response, but will validate function calls with constrained decoding. If "allowed_function_names" are set, the predicted function call will be limited to any one of "allowed_function_names", else the predicted function call will be any one of the provided "function_declarations".

**allowedFunctionNames**: `string array`

Optional. A set of function names that, when provided, limits the functions the model will call. This should only be set when the Mode is ANY or VALIDATED. Function names should match [FunctionDeclaration.name]. When set, model will predict a function call from only allowed function names.

**retrievalConfig**: `RetrievalConfig`

Optional. Retrieval config.

**latLng**: `LatLng`

Optional. The location of the user.

**latitude**: `number`

The latitude in degrees. It must be in the range [-90.0, +90.0].

**longitude**: `number`

The longitude in degrees. It must be in the range [-180.0, +180.0].

**languageCode**: `string`

Optional. The language code of the user. Language code for content. Use language tags defined by [BCP47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt).

**includeServerSideToolInvocations**: `boolean`

Optional. If true, the API response will include the server-side tool calls and responses within the [`Content`](/api-reference/generate-content/generate-content#Resource:Content) message. This allows clients to observe the server's tool interactions.

**safetySettings**: [`SafetySetting`](/api-reference/generate-content/generate-content#Resource:SafetySetting) `array`

Optional. A list of unique [`SafetySetting`](/api-reference/generate-content/generate-content#Resource:SafetySetting) instances for blocking unsafe content. This will be enforced on the `GenerateContentRequest.contents` and `GenerateContentResponse.candidates`. There should not be more than one setting for each `SafetyCategory` type. The API will block any contents and responses that fail to meet the thresholds set by these settings. This list overrides the default settings for each `SafetyCategory` specified in the safety_settings. If there is no [`SafetySetting`](/api-reference/generate-content/generate-content#Resource:SafetySetting) for a given `SafetyCategory` provided in the list, the API will use the default safety setting for that category. Harm categories HARM_CATEGORY_HATE_SPEECH, HARM_CATEGORY_SEXUALLY_EXPLICIT, HARM_CATEGORY_DANGEROUS_CONTENT, HARM_CATEGORY_HARASSMENT, HARM_CATEGORY_CIVIC_INTEGRITY, HARM_CATEGORY_JAILBREAK are supported. Refer to the [guide](/docs/safety-settings) for detailed information on available safety settings. Also refer to the [Safety guidance](/docs/safety-guidance) to learn how to incorporate safety considerations in your AI applications.

**generationConfig**: `GenerationConfig`

Optional. Configuration options for model generation and outputs.

**candidateCount**: `integer`

Optional. Number of generated responses to return. If unset, this will default to 1. Please note that this doesn't work for previous generation models (Gemini 1.0 family)

**stopSequences**: `string array`

Optional. The set of character sequences (up to 5) that will stop output generation. If specified, the API will stop at the first appearance of a `stop_sequence`. The stop sequence will not be included as part of the response.

**maxOutputTokens**: `integer`

Optional. The maximum number of tokens to include in a response candidate. Note: The default value varies by model, see the `Model.output_token_limit` attribute of the `Model` returned from the `getModel` function.

**temperature**: `number`

Optional. Controls the randomness of the output. Note: The default value varies by model, see the `Model.temperature` attribute of the `Model` returned from the `getModel` function. Values can range from [0.0, 2.0]. This field is no longer supported and is silently ignored on Gemini 3.6 Flash and newer models.

**topP**: `number`

Optional. The maximum cumulative probability of tokens to consider when sampling. The model uses combined Top-k and Top-p (nucleus) sampling. Tokens are sorted based on their assigned probabilities so that only the most likely tokens are considered. Top-k sampling directly limits the maximum number of tokens to consider, while Nucleus sampling limits the number of tokens based on the cumulative probability. Note: The default value varies by `Model` and is specified by the`Model.top_p` attribute returned from the `getModel` function. An empty `top_k` attribute indicates that the model doesn't apply top-k sampling and doesn't allow setting `top_k` on requests. This field is no longer supported and is silently ignored on Gemini 3.6 Flash and newer models.

**topK**: `integer`

Optional. The maximum number of tokens to consider when sampling. Gemini models use Top-p (nucleus) sampling or a combination of Top-k and nucleus sampling. Top-k sampling considers the set of `top_k` most probable tokens. Models running with nucleus sampling don't allow top_k setting. Note: The default value varies by `Model` and is specified by the`Model.top_p` attribute returned from the `getModel` function. An empty `top_k` attribute indicates that the model doesn't apply top-k sampling and doesn't allow setting `top_k` on requests. This field is no longer supported and is silently ignored on Gemini 3.6 Flash and newer models.

**seed**: `integer`

Optional. Seed used in decoding. If not set, the request uses a randomly generated seed.

**responseMimeType**: `string`

Optional. MIME type of the generated candidate text. Supported MIME types are: `text/plain`: (default) Text output. `application/json`: JSON response in the response candidates. `text/x.enum`: ENUM as a string response in the response candidates. Refer to the [docs](/docs/file-input-methods#text-file-types) for a list of all supported text MIME types.

**responseJsonSchema**: `object`

Optional. An internal detail. Use `responseJsonSchema` rather than this field.

**presencePenalty**: `number`

Optional. Presence penalty applied to the next token's logprobs if the token has already been seen in the response. This penalty is binary on/off and not dependant on the number of times the token is used (after the first). Use frequency_penalty for a penalty that increases with each use. A positive penalty will discourage the use of tokens that have already been used in the response, increasing the vocabulary. A negative penalty will encourage the use of tokens that have already been used in the response, decreasing the vocabulary.

**frequencyPenalty**: `number`

Optional. Frequency penalty applied to the next token's logprobs, multiplied by the number of times each token has been seen in the respponse so far. A positive penalty will discourage the use of tokens that have already been used, proportional to the number of times the token has been used: The more a token is used, the more difficult it is for the model to use that token again increasing the vocabulary of responses. Caution: A *negative* penalty will encourage the model to reuse tokens proportional to the number of times the token has been used. Small negative values will reduce the vocabulary of a response. Larger negative values will cause the model to start repeating a common token until it hits the max_output_tokens limit.

**responseLogprobs**: `boolean`

Optional. If true, export the logprobs results in response.

**logprobs**: `integer`

Optional. Only valid if response_logprobs=True. This sets the number of top logprobs, including the chosen candidate, to return at each decoding step in the Candidate.logprobs_result. The number must be in the range of [0, 20].

**enableEnhancedCivicAnswers**: `boolean`

Optional. Enables enhanced civic answers. It may not be available for all models.

**responseModalities**: `string enum array`

Optional. The requested modalities of the response. Represents the set of modalities that the model can return, and should be expected in the response. This is an exact match to the modalities of the response. A model may have multiple combinations of supported modalities. If the requested modalities do not match any of the supported combinations, an error will be returned. An empty list is equivalent to requesting only text.

Possible values:

- `MODALITY_UNSPECIFIED`: Default value.
- `TEXT`: Indicates the model should return text.
- `IMAGE`: Indicates the model should return images.
- `AUDIO`: Indicates the model should return audio.

**speechConfig**: `SpeechConfig`

Optional. The speech generation config.

**voiceConfig**: `VoiceConfig`

The configuration in case of single-voice output.

**voiceConfig**: `Union type`

The configuration for the speaker to use.

Union field `voiceConfig` can be only one of the following:

**prebuiltVoiceConfig**: `PrebuiltVoiceConfig`

The configuration for the prebuilt voice to use.

**voiceName**: `string`

Optional. The name of the preset voice to use.

**voice**: `string`

Optional. The speaker identifier for synthesis. Supported formats:

- Speaker name for prebuilt voices (for example, `Orus` or `Kore`).
- Voice ID for stored voices (for example, `voice_xxx`).
- Voice replication key (for example, `voicekey_xxx`).

**multiSpeakerVoiceConfig**: `MultiSpeakerVoiceConfig`

Optional. The configuration for the multi-speaker setup. It is mutually exclusive with the voice_config field.

**speakerVoiceConfigs**: required `SpeakerVoiceConfig array`

All the enabled speaker voices.

**speaker**: required `string`

The name of the speaker to use. Should be the same as in the prompt.

**voiceConfig**: required `VoiceConfig`

The configuration for the voice to use.

**voiceConfig**: `Union type`

The configuration for the speaker to use.

Union field `voiceConfig` can be only one of the following:

**prebuiltVoiceConfig**: `PrebuiltVoiceConfig`

The configuration for the prebuilt voice to use.

**voiceName**: `string`

Optional. The name of the preset voice to use.

**voice**: `string`

Optional. The speaker identifier for synthesis. Supported formats:

- Speaker name for prebuilt voices (for example, `Orus` or `Kore`).
- Voice ID for stored voices (for example, `voice_xxx`).
- Voice replication key (for example, `voicekey_xxx`).

**languageCode**: `string`

Optional. The IETF [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language code that the user configured the app to use. Used for speech recognition and synthesis. Valid values are: `de-DE`, `en-AU`, `en-GB`, `en-IN`, `en-US`, `es-US`, `fr-FR`, `hi-IN`, `pt-BR`, `ar-XA`, `es-ES`, `fr-CA`, `id-ID`, `it-IT`, `ja-JP`, `tr-TR`, `vi-VN`, `bn-IN`, `gu-IN`, `kn-IN`, `ml-IN`, `mr-IN`, `ta-IN`, `te-IN`, `nl-NL`, `ko-KR`, `cmn-CN`, `pl-PL`, `ru-RU`, and `th-TH`.

**textNormalization**: `string enum`

Optional. Controls text normalization before speech synthesis.

Possible values:

- `TEXT_NORMALIZATION_UNSPECIFIED`: Unspecified text normalization mode. Defaults to `AUTO`.
- `AUTO`: Automatically determines whether to apply text normalization based on the model and speech mode.
- `ENABLED`: Enables text normalization for numbers, currencies, dates, and units.
- `DISABLED`: Disables text normalization for pre-normalized or phonetic inputs.

**thinkingConfig**: `ThinkingConfig`

Optional. Config for thinking features. An error will be returned if this field is set for models that don't support thinking.

**includeThoughts**: `boolean`

Indicates whether to include thoughts in the response. If true, thoughts are returned only when available.

**thinkingBudget**: `integer`

The number of thoughts tokens that the model should generate.

**thinkingLevel**: `string enum`

Optional. Controls the maximum depth of the model's internal reasoning process before it produces a response. The default value is model-dependent. Refer to the [Thinking levels guide](/docs/thinking#thinking-levels) for more details. Recommended for Gemini 3 or later models. Use with earlier models results in an error.

Possible values:

- `THINKING_LEVEL_UNSPECIFIED`: Default value.
- `MINIMAL`: Little to no thinking.
- `LOW`: Low thinking level.
- `MEDIUM`: Medium thinking level.
- `HIGH`: High thinking level.
- `XHIGH`: XHigh thinking level.

**imageConfig**: `ImageConfig`

Optional. Config for image generation. An error will be returned if this field is set for models that don't support these config options.

**aspectRatio**: `string`

Optional. The aspect ratio of the image to generate. Supported aspect ratios: `1:1`, `1:4`, `4:1`, `1:8`, `8:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9`, or `21:9`. If not specified, the model will choose a default aspect ratio based on any reference images provided.

**imageSize**: `string`

Optional. Specifies the size of generated images. Supported values are `512`, `1K`, `2K`, `4K`. If not specified, the model will use default value `1K`.

**background**: `string enum`

Optional. Background transparency mode for generated images.

Possible values:

- `BACKGROUND_UNSPECIFIED`: Default value. Treated as `AUTO`.
- `AUTO`: The model automatically decides whether the background is transparent or opaque based on the prompt. Supported when the output MIME type is `image/png`, `image/jpeg`, or unset (when unset, transparent images are returned as `image/png` and opaque images as `image/jpeg`).
- `TRANSPARENT`: Generates an image with a transparent background. Supported when the output MIME type is `image/png` or unset (unset returns `image/png`); fails with `INVALID_ARGUMENT` when the output MIME type is `image/jpeg`.
- `OPAQUE`: Generates an image with an opaque background.

**task**: `string enum`

Optional. Optional image task. If not set, the model decides what to do from the prompt and input images.

Possible values:

- `TASK_UNSPECIFIED`: The model decides what to do from the prompt and input images.
- `UPSCALE`: Upscales the input images to `image_size` without changing their content. Returns one image per input image, in input order.
- `SVG_LAYERING`: Generates an image as separate SVG layers.

**mediaResolution**: `string enum`

Optional. If specified, the media resolution specified will be used.

Possible values:

- `MEDIA_RESOLUTION_UNSPECIFIED`: Media resolution has not been set.
- `MEDIA_RESOLUTION_LOW`: Media resolution set to low (64 tokens).
- `MEDIA_RESOLUTION_MEDIUM`: Media resolution set to medium (256 tokens).
- `MEDIA_RESOLUTION_HIGH`: Media resolution set to high (zoomed reframing with 256 tokens).

**enableAffectiveDialog**: `boolean`

Optional. If enabled, the model will detect emotions and adapt its responses accordingly.

**responseFormat**: `ResponseFormatConfig`

Optional. Configuration for the response output format. Allows specifying output configuration per modality (text, audio, image) in a flat structure.

**text**: `TextResponseFormat`

Optional. Text output format configuration.

**mimeType**: `string enum`

Optional. The MIME type of the text output.

Possible values:

- `MIME_TYPE_UNSPECIFIED`: Default value. This value is unused.
- `APPLICATION_JSON`: JSON output format.
- `TEXT_PLAIN`: Plain text output format.

**schema**: `object`

Optional. The JSON schema that the output should conform to. Only applicable when mime_type is APPLICATION_JSON.

**audio**: `AudioResponseFormat`

Optional. Audio output format configuration.

**mimeType**: `string enum`

Optional. The MIME type of the audio output.

Possible values:

- `MIME_TYPE_UNSPECIFIED`: Default value. This value is unused.
- `AUDIO_MP3`: MP3 audio format.
- `AUDIO_OGG_OPUS`: OGG Opus audio format.
- `AUDIO_L16`: Raw PCM (L16) audio format.
- `AUDIO_WAV`: WAV audio format.
- `AUDIO_ALAW`: A-law audio format.
- `AUDIO_MULAW`: Mu-law audio format.

**delivery**: `string enum`

Optional. The delivery mode for the audio output.

Possible values:

- `DELIVERY_UNSPECIFIED`: Default value. This value is unused.
- `INLINE`: Audio data is returned inline in the response.
- `URI`: Audio data is returned as a URI.

**sampleRate**: `integer`

Optional. Sample rate in Hz.

**bitRate**: `integer`

Optional. Bit rate in bits per second (bps). Only applicable for compressed formats (MP3, Opus).

**image**: `ImageResponseFormat`

Optional. Image output format configuration.

**mimeType**: `string enum`

Optional. The MIME type of the image output.

Possible values:

- `MIME_TYPE_UNSPECIFIED`: Default value. This value is unused.
- `IMAGE_JPEG`: JPEG image format.
- `IMAGE_PNG`: PNG image format.

**delivery**: `string enum`

Optional. The delivery mode for the image output.

Possible values:

- `DELIVERY_UNSPECIFIED`: Default value. This value is unused.
- `INLINE`: Image data is returned inline in the response.
- `URI`: Image data is returned as a URI.

**aspectRatio**: `string enum`

Optional. The aspect ratio for the image output.

Possible values:

- `ASPECT_RATIO_UNSPECIFIED`: Default value. This value is unused.
- `ASPECT_RATIO_ONE_BY_ONE`: 1:1 aspect ratio.
- `ASPECT_RATIO_TWO_BY_THREE`: 2:3 aspect ratio.
- `ASPECT_RATIO_THREE_BY_TWO`: 3:2 aspect ratio.
- `ASPECT_RATIO_THREE_BY_FOUR`: 3:4 aspect ratio.
- `ASPECT_RATIO_FOUR_BY_THREE`: 4:3 aspect ratio.
- `ASPECT_RATIO_FOUR_BY_FIVE`: 4:5 aspect ratio.
- `ASPECT_RATIO_FIVE_BY_FOUR`: 5:4 aspect ratio.
- `ASPECT_RATIO_NINE_BY_SIXTEEN`: 9:16 aspect ratio.
- `ASPECT_RATIO_SIXTEEN_BY_NINE`: 16:9 aspect ratio.
- `ASPECT_RATIO_TWENTY_ONE_BY_NINE`: 21:9 aspect ratio.
- `ASPECT_RATIO_ONE_BY_EIGHT`: 1:8 aspect ratio.
- `ASPECT_RATIO_EIGHT_BY_ONE`: 8:1 aspect ratio.
- `ASPECT_RATIO_ONE_BY_FOUR`: 1:4 aspect ratio.
- `ASPECT_RATIO_FOUR_BY_ONE`: 4:1 aspect ratio.

**imageSize**: `string enum`

Optional. The size of the image output.

Possible values:

- `IMAGE_SIZE_UNSPECIFIED`: Default value. This value is unused.
- `IMAGE_SIZE_FIVE_TWELVE`: 512px image size.
- `IMAGE_SIZE_ONE_K`: 1K image size.
- `IMAGE_SIZE_TWO_K`: 2K image size.
- `IMAGE_SIZE_FOUR_K`: 4K image size.

**translationConfig**: `TranslationConfig`

Optional. Config for real-time speech-to-speech translation. Supported only by the Live API (`BidiGenerateContent` / `BidiGenerateContentConstrained` over WebSockets) with Live Translate models such as `gemini-4-live-translate`. Not supported by unary `generateContent`, `streamGenerateContent`, or the Batch API.

**targetLanguageCode**: required `string`

The target language for translation. Supported values are BCP-47 language codes (e.g. "en", "es", "fr").

**echoTargetLanguage**: `boolean`

Optional. If true, the model will generate audio when the target language is spoken, essentially it will parrot the input. If false, we will not produce audio for the target language.

**audioTranscriptionConfig**: `AudioTranscriptionConfig`

Optional. Config for audio transcription (speech recognition).

**languageCodes**: `string array`

Optional. BCP-47 language codes providing hints about the languages present in the audio. If omitted or empty, defaults to automatic language detection.

**customVocabulary**: `string array`

Optional. A list of custom vocabulary phrases to bias the speech recognition model toward recognizing specific terms (product names, proper nouns, jargon).

**wordTimestamp**: `boolean`

Optional. Configures word-level timestamp generation.

**diarization**: `boolean`

Optional. Configures speaker diarization.

**sourceText**: `string`

Optional. The source text to be edited or rewritten via voice instructions. When provided in `SMART` mode, the model evaluates the audio input against this text and emits the complete replacement text in the candidate response rather than appending to it.

**mode**: `string enum`

Optional. Configures transcription mode. Supported values: `VERBATIM`, `SMART`. If unspecified, defaults to `VERBATIM` transcription. In `SMART` mode, the model performs disfluency removal (eliminating filler words, repetitions, and false starts), light grammatical cleanup, automatic formatting (paragraphs, bullet points, numbered lists), and minor user edits (inline self-corrections). Timestamps and diarization are incompatible with mode `SMART`.

Possible values:

- `MODE_UNSPECIFIED`: Unspecified transcription mode.
- `VERBATIM`: Verbatim transcription mode.
- `SMART`: Smart transcription mode.

**cachedContent**: `string`

Optional. The name of the content [cached](/docs/caching) to use as context to serve the prediction. Format: `cachedContents/{cachedContent}`

**serviceTier**: [`ServiceTier`](/api-reference/generate-content/generate-content#Resource:ServiceTier)

Optional. The service tier of the request.

Possible values:

- `unspecified`: Default service tier, which is standard.
- `standard`: Standard service tier.
- `flex`: Flex service tier.
- `priority`: Priority service tier.

**store**: `boolean`

Optional. Configures the logging behavior for a given request. If set, it takes precedence over the project-level logging config.

**continuationToken**: `string`

Optional. An opaque continuation token used to resume generation from a previous `GenerateContent` or `StreamGenerateContent` response that stopped with `finish_reason` set to `CONTINUATION`. Note that `contents` is mandatory and must identically replicate the prompt and conversation history from the initial request when continuation token is provided in a request.

**labels**: `object`

Optional. Labels with user-defined metadata for the request. Optional. Labels must follow standard unified Cloud label requirements:

- Label keys must start with a letter.
- Label keys and values can be no longer than 63 characters (Unicode codepoints) and can only contain lowercase letters, numeric characters, underscores, and dashes.
- International characters are allowed.

Usage:

- Safety identifiers from aggregators: Use the key `safety_identifier` (e.g. `{"safety_identifier": "user_session_123"}`)

**cacheControl**: `RequestCacheControl`

Optional. Request-level prefix caching controls. When omitted, the project or platform default applies. Cannot be combined with `cached_content` unless `mode` is `OFF` (returns `INVALID_ARGUMENT`).

**mode**: required `string enum`

Request-level prefix caching mode. Omitting `cache_control` applies the project or platform default.

Possible values:

- `MODE_UNSPECIFIED`: Unspecified caching mode. Set `mode` explicitly when `cache_control` is provided on the request.
- `OFF`: Disables all cache writes for this request while still allowing cached-read lookups.

**Example request** {.example-heading}

Text

REST

```sh
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -X POST \
    -d '{
      "contents": [{
        "parts":[{"text": "Write a story about a magic backpack."}]
        }]
       }' 2> /dev/null
```

Python

```python
from google import genai

client = genai.Client()
response = client.models.generate_content(
    model="gemini-4-hydrogen",
    contents="Write a story about a magic backpack.",
)
print(response.text)
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

const response = await ai.models.generateContent({
  model: 'gemini-4-hydrogen',
  contents: 'Write a story about a magic backpack.',
});
console.log(response.text);
```

Java

```java
Client client = new Client();

GenerateContentResponse response =
    client.models.generateContent(
        "gemini-4-hydrogen", "Write a story about a magic backpack.", null);

System.out.println(response.text());
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}
contents := []*genai.Content{
    genai.NewContentFromText("Write a story about a magic backpack.", genai.RoleUser),
}
response, err := client.Models.GenerateContent(ctx, "gemini-4-hydrogen", contents, nil)
if err != nil {
    log.Fatal(err)
}
printResponse(response)
```

Image

REST

```sh
# Use a temporary file to hold the base64 encoded image data
TEMP_B64=$(mktemp)
trap 'rm -f "$TEMP_B64"' EXIT
base64 $B64FLAGS $IMG_PATH > "$TEMP_B64"

# Use a temporary file to hold the JSON payload
TEMP_JSON=$(mktemp)
trap 'rm -f "$TEMP_JSON"' EXIT

cat > "$TEMP_JSON" << EOF
{
  "contents": [{
    "parts":[
      {"text": "Tell me about this instrument"},
      {
        "inline_data": {
          "mime_type":"image/jpeg",
          "data": "$(cat "$TEMP_B64")"
        }
      }
    ]
  }]
}
EOF

curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -X POST \
    -d "@$TEMP_JSON" 2> /dev/null
```

Python

```python
from google import genai
import PIL.Image

client = genai.Client()
organ = PIL.Image.open(media / "organ.jpg")
response = client.models.generate_content(
    model="gemini-4-hydrogen",
    contents=["Tell me about this instrument", organ],
)
print(response.text)
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

const organ = await ai.files.upload({
  file: path.join(media, 'organ.jpg'),
});

const response = await ai.models.generateContent({
  model: 'gemini-4-hydrogen',
  contents: [
    createUserContent([
      'Tell me about this instrument',
      createPartFromUri(organ.uri, organ.mimeType)
    ]),
  ],
});
console.log(response.text);
```

Java

```java
Client client = new Client();

String path = media_path + "organ.jpg";
byte[] imageData = Files.readAllBytes(Paths.get(path));

Content content =
    Content.fromParts(
        Part.fromText("Tell me about this instrument."),
        Part.fromBytes(imageData, "image/jpeg"));

GenerateContentResponse response =
    client.models.generateContent("gemini-4-hydrogen", content, null);

System.out.println(response.text());
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}

file, err := client.Files.UploadFromPath(
    ctx,
    filepath.Join(getMedia(), "organ.jpg"),
    &genai.UploadFileConfig{
        MIMEType: "image/jpeg",
    },
)
if err != nil {
    log.Fatal(err)
}
parts := []*genai.Part{
    genai.NewPartFromText("Tell me about this instrument"),
    genai.NewPartFromURI(file.URI, file.MIMEType),
}
contents := []*genai.Content{
    genai.NewContentFromParts(parts, genai.RoleUser),
}

response, err := client.Models.GenerateContent(ctx, "gemini-4-hydrogen", contents, nil)
if err != nil {
    log.Fatal(err)
}
printResponse(response)
```

Audio

REST

```sh
# Use File API to upload audio data to API request.
MIME_TYPE=$(file -b --mime-type "${AUDIO_PATH}")
NUM_BYTES=$(wc -c < "${AUDIO_PATH}")
DISPLAY_NAME=AUDIO

tmp_header_file=upload-header.tmp

# Initial resumable request defining metadata.
# The upload url is in the response headers dump them to a file.
curl "${BASE_URL}/upload/v1beta/files?key=${GEMINI_API_KEY}" \
  -D upload-header.tmp \
  -H "X-Goog-Upload-Protocol: resumable" \
  -H "X-Goog-Upload-Command: start" \
  -H "X-Goog-Upload-Header-Content-Length: ${NUM_BYTES}" \
  -H "X-Goog-Upload-Header-Content-Type: ${MIME_TYPE}" \
  -H "Content-Type: application/json" \
  -d "{'file': {'display_name': '${DISPLAY_NAME}'}}" 2> /dev/null

upload_url=$(grep -i "x-goog-upload-url: " "${tmp_header_file}" | cut -d" " -f2 | tr -d "\r")
rm "${tmp_header_file}"

# Upload the actual bytes.
curl "${upload_url}" \
  -H "Content-Length: ${NUM_BYTES}" \
  -H "X-Goog-Upload-Offset: 0" \
  -H "X-Goog-Upload-Command: upload, finalize" \
  --data-binary "@${AUDIO_PATH}" 2> /dev/null > file_info.json

file_uri=$(jq ".file.uri" file_info.json)
echo file_uri=$file_uri

curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -X POST \
    -d '{
      "contents": [{
        "parts":[
          {"text": "Please describe this file."},
          {"file_data":{"mime_type": "audio/mpeg", "file_uri": '$file_uri'}}]
        }]
       }' 2> /dev/null > response.json

cat response.json
echo

jq ".candidates[].content.parts[].text" response.json
```

Python

```python
from google import genai

client = genai.Client()
sample_audio = client.files.upload(file=media / "sample.mp3")
response = client.models.generate_content(
    model="gemini-4-hydrogen",
    contents=["Give me a summary of this audio file.", sample_audio],
)
print(response.text)
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

const audio = await ai.files.upload({
  file: path.join(media, 'sample.mp3'),
});

const response = await ai.models.generateContent({
  model: 'gemini-4-hydrogen',
  contents: [
    createUserContent([
      'Give me a summary of this audio file.',
      createPartFromUri(audio.uri, audio.mimeType),
    ]),
  ],
});
console.log(response.text);
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}

file, err := client.Files.UploadFromPath(
    ctx,
    filepath.Join(getMedia(), "sample.mp3"),
    &genai.UploadFileConfig{
        MIMEType: "audio/mpeg",
    },
)
if err != nil {
    log.Fatal(err)
}

parts := []*genai.Part{
    genai.NewPartFromText("Give me a summary of this audio file."),
    genai.NewPartFromURI(file.URI, file.MIMEType),
}

contents := []*genai.Content{
    genai.NewContentFromParts(parts, genai.RoleUser),
}

response, err := client.Models.GenerateContent(ctx, "gemini-4-hydrogen", contents, nil)
if err != nil {
    log.Fatal(err)
}
printResponse(response)
```

Video

REST

```sh
# Use File API to upload audio data to API request.
MIME_TYPE=$(file -b --mime-type "${VIDEO_PATH}")
NUM_BYTES=$(wc -c < "${VIDEO_PATH}")
DISPLAY_NAME=VIDEO

# Initial resumable request defining metadata.
# The upload url is in the response headers dump them to a file.
curl "${BASE_URL}/upload/v1beta/files?key=${GEMINI_API_KEY}" \
  -D "${tmp_header_file}" \
  -H "X-Goog-Upload-Protocol: resumable" \
  -H "X-Goog-Upload-Command: start" \
  -H "X-Goog-Upload-Header-Content-Length: ${NUM_BYTES}" \
  -H "X-Goog-Upload-Header-Content-Type: ${MIME_TYPE}" \
  -H "Content-Type: application/json" \
  -d "{'file': {'display_name': '${DISPLAY_NAME}'}}" 2> /dev/null

upload_url=$(grep -i "x-goog-upload-url: " "${tmp_header_file}" | cut -d" " -f2 | tr -d "\r")
rm "${tmp_header_file}"

# Upload the actual bytes.
curl "${upload_url}" \
  -H "Content-Length: ${NUM_BYTES}" \
  -H "X-Goog-Upload-Offset: 0" \
  -H "X-Goog-Upload-Command: upload, finalize" \
  --data-binary "@${VIDEO_PATH}" 2> /dev/null > file_info.json

file_uri=$(jq ".file.uri" file_info.json)
echo file_uri=$file_uri

state=$(jq ".file.state" file_info.json)
echo state=$state

name=$(jq ".file.name" file_info.json)
echo name=$name

while [[ "($state)" = *"PROCESSING"* ]];
do
  echo "Processing video..."
  sleep 5
  # Get the file of interest to check state
  curl https://generativelanguage.googleapis.com/v1beta/files/$name > file_info.json
  state=$(jq ".file.state" file_info.json)
done

curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -X POST \
    -d '{
      "contents": [{
        "parts":[
          {"text": "Transcribe the audio from this video, giving timestamps for salient events in the video. Also provide visual descriptions."},
          {"file_data":{"mime_type": "video/mp4", "file_uri": '$file_uri'}}]
        }]
       }' 2> /dev/null > response.json

cat response.json
echo

jq ".candidates[].content.parts[].text" response.json
```

Python

```python
from google import genai
import time

client = genai.Client()
# Video clip (CC BY 3.0) from https://peach.blender.org/download/
myfile = client.files.upload(file=media / "Big_Buck_Bunny.mp4")
print(f"{myfile=}")

# Poll until the video file is completely processed (state becomes ACTIVE).
while not myfile.state or myfile.state.name != "ACTIVE":
  print("Processing video...")
  print("File state:", myfile.state)
  time.sleep(5)
  myfile = client.files.get(name=myfile.name)

response = client.models.generate_content(
    model="gemini-4-hydrogen", contents=[myfile, "Describe this video clip"]
)
print(f"{response.text=}")
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

let video = await ai.files.upload({
  file: path.join(media, 'Big_Buck_Bunny.mp4'),
});

// Poll until the video file is completely processed (state becomes ACTIVE).
while (!video.state || video.state.toString() !== 'ACTIVE') {
  console.log('Processing video...');
  console.log('File state: ', video.state);
  await sleep(5000);
  video = await ai.files.get({name: video.name});
}

const response = await ai.models.generateContent({
  model: 'gemini-4-hydrogen',
  contents: [
    createUserContent([
      'Describe this video clip',
      createPartFromUri(video.uri, video.mimeType),
    ]),
  ],
});
console.log(response.text);
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}

file, err := client.Files.UploadFromPath(
    ctx,
    filepath.Join(getMedia(), "Big_Buck_Bunny.mp4"),
    &genai.UploadFileConfig{
        MIMEType: "video/mp4",
    },
)
if err != nil {
    log.Fatal(err)
}

// Poll until the video file is completely processed (state becomes ACTIVE).
for file.State == genai.FileStateUnspecified || file.State != genai.FileStateActive {
    fmt.Println("Processing video...")
    fmt.Println("File state:", file.State)
    time.Sleep(5 * time.Second)

    file, err = client.Files.Get(ctx, file.Name, nil)
    if err != nil {
        log.Fatal(err)
    }
}

parts := []*genai.Part{
    genai.NewPartFromText("Describe this video clip"),
    genai.NewPartFromURI(file.URI, file.MIMEType),
}

contents := []*genai.Content{
    genai.NewContentFromParts(parts, genai.RoleUser),
}

response, err := client.Models.GenerateContent(ctx, "gemini-4-hydrogen", contents, nil)
if err != nil {
    log.Fatal(err)
}
printResponse(response)
```

Pdf

REST

```sh
MIME_TYPE=$(file -b --mime-type "${PDF_PATH}")
NUM_BYTES=$(wc -c < "${PDF_PATH}")
DISPLAY_NAME=TEXT


echo $MIME_TYPE
tmp_header_file=upload-header.tmp

# Initial resumable request defining metadata.
# The upload url is in the response headers dump them to a file.
curl "${BASE_URL}/upload/v1beta/files?key=${GEMINI_API_KEY}" \
  -D upload-header.tmp \
  -H "X-Goog-Upload-Protocol: resumable" \
  -H "X-Goog-Upload-Command: start" \
  -H "X-Goog-Upload-Header-Content-Length: ${NUM_BYTES}" \
  -H "X-Goog-Upload-Header-Content-Type: ${MIME_TYPE}" \
  -H "Content-Type: application/json" \
  -d "{'file': {'display_name': '${DISPLAY_NAME}'}}" 2> /dev/null

upload_url=$(grep -i "x-goog-upload-url: " "${tmp_header_file}" | cut -d" " -f2 | tr -d "\r")
rm "${tmp_header_file}"

# Upload the actual bytes.
curl "${upload_url}" \
  -H "Content-Length: ${NUM_BYTES}" \
  -H "X-Goog-Upload-Offset: 0" \
  -H "X-Goog-Upload-Command: upload, finalize" \
  --data-binary "@${PDF_PATH}" 2> /dev/null > file_info.json

file_uri=$(jq ".file.uri" file_info.json)
echo file_uri=$file_uri

# Now generate content using that file
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -X POST \
    -d '{
      "contents": [{
        "parts":[
          {"text": "Can you add a few more lines to this poem?"},
          {"file_data":{"mime_type": "application/pdf", "file_uri": '$file_uri'}}]
        }]
       }' 2> /dev/null > response.json

cat response.json
echo

jq ".candidates[].content.parts[].text" response.json
```

Python

```python
from google import genai

client = genai.Client()
sample_pdf = client.files.upload(file=media / "test.pdf")
response = client.models.generate_content(
    model="gemini-4-hydrogen",
    contents=["Give me a summary of this document:", sample_pdf],
)
print(f"{response.text=}")
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}

file, err := client.Files.UploadFromPath(
    ctx,
    filepath.Join(getMedia(), "test.pdf"),
    &genai.UploadFileConfig{
        MIMEType: "application/pdf",
    },
)
if err != nil {
    log.Fatal(err)
}

parts := []*genai.Part{
    genai.NewPartFromText("Give me a summary of this document:"),
    genai.NewPartFromURI(file.URI, file.MIMEType),
}

contents := []*genai.Content{
    genai.NewContentFromParts(parts, genai.RoleUser),
}

response, err := client.Models.GenerateContent(ctx, "gemini-4-hydrogen", contents, nil)
if err != nil {
    log.Fatal(err)
}
printResponse(response)
```

Chat

REST

```sh
curl https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY \
    -H 'Content-Type: application/json' \
    -X POST \
    -d '{
      "contents": [
        {"role":"user",
         "parts":[{
           "text": "Hello"}]},
        {"role": "model",
         "parts":[{
           "text": "Great to meet you. What would you like to know?"}]},
        {"role":"user",
         "parts":[{
           "text": "I have two dogs in my house. How many paws are in my house?"}]},
      ]
    }' 2> /dev/null | grep "text"
```

Python

```python
from google import genai
from google.genai import types

client = genai.Client()
# Pass initial history using the "history" argument
chat = client.chats.create(
    model="gemini-4-hydrogen",
    history=[
        types.Content(role="user", parts=[types.Part(text="Hello")]),
        types.Content(
            role="model",
            parts=[
                types.Part(
                    text="Great to meet you. What would you like to know?"
                )
            ],
        ),
    ],
)
response = chat.send_message(message="I have 2 dogs in my house.")
print(response.text)
response = chat.send_message(message="How many paws are in my house?")
print(response.text)
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
const chat = ai.chats.create({
  model: 'gemini-4-hydrogen',
  history: [
    {
      role: 'user',
      parts: [{text: 'Hello'}],
    },
    {
      role: 'model',
      parts: [{text: 'Great to meet you. What would you like to know?'}],
    },
  ],
});

const response1 = await chat.sendMessage({
  message: 'I have 2 dogs in my house.',
});
console.log('Chat response 1:', response1.text);

const response2 = await chat.sendMessage({
  message: 'How many paws are in my house?',
});
console.log('Chat response 2:', response2.text);
```

Java

```java
Client client = new Client();

// Pass initial history as the third argument of chats.create.
List<Content> history =
    List.of(
        Content.fromParts(Part.fromText("Hello")),
        Content.builder()
            .role("model")
            .parts(Part.fromText("Great to meet you. What would you like to know?"))
            .build());

Chat chat = client.chats.create("gemini-4-hydrogen", null, history);

GenerateContentResponse response1 = chat.sendMessage("I have 2 dogs in my house.");
System.out.println(response1.text());

GenerateContentResponse response2 = chat.sendMessage("How many paws are in my house?");
System.out.println(response2.text());
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}

// Pass initial history using the History field.
history := []*genai.Content{
    genai.NewContentFromText("Hello", genai.RoleUser),
    genai.NewContentFromText("Great to meet you. What would you like to know?", genai.RoleModel),
}

chat, err := client.Chats.Create(ctx, "gemini-4-hydrogen", nil, history)
if err != nil {
    log.Fatal(err)
}

firstResp, err := chat.SendMessage(ctx, genai.Part{Text: "I have 2 dogs in my house."})
if err != nil {
    log.Fatal(err)
}
fmt.Println(firstResp.Text())

secondResp, err := chat.SendMessage(ctx, genai.Part{Text: "How many paws are in my house?"})
if err != nil {
    log.Fatal(err)
}
fmt.Println(secondResp.Text())
```

Json Mode

REST

```sh
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY" \
-H 'Content-Type: application/json' \
-d '{
    "contents": [{
      "parts":[
        {"text": "List 5 popular cookie recipes"}
        ]
    }],
    "generationConfig": {
        "response_mime_type": "application/json",
        "response_schema": {
          "type": "ARRAY",
          "items": {
            "type": "OBJECT",
            "properties": {
              "recipe_name": {"type":"STRING"},
            }
          }
        }
    }
}' 2> /dev/null | head
```

Python

```python
from google import genai
from google.genai import types
from typing_extensions import TypedDict

class Recipe(TypedDict):
  recipe_name: str
  ingredients: list[str]

client = genai.Client()
result = client.models.generate_content(
    model="gemini-4-hydrogen",
    contents="List a few popular cookie recipes.",
    config=types.GenerateContentConfig(
        response_mime_type="application/json", response_schema=list[Recipe]
    ),
)
print(result)
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
const response = await ai.models.generateContent({
  model: 'gemini-4-hydrogen',
  contents: 'List a few popular cookie recipes.',
  config: {
    responseMimeType: 'application/json',
    responseSchema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          recipeName: {type: 'string'},
          ingredients: {type: 'array', items: {type: 'string'}},
        },
        required: ['recipeName', 'ingredients'],
      },
    },
  },
});
console.log(response.text);
```

Java

```java
Client client = new Client();

Schema recipeSchema =
    Schema.builder()
        .type(Array.class.getSimpleName())
        .items(
            Schema.builder()
                .type(Object.class.getSimpleName())
                .properties(
                    Map.of(
                        "recipe_name",
                        Schema.builder().type(String.class.getSimpleName()).build(),
                        "ingredients",
                        Schema.builder()
                            .type(Array.class.getSimpleName())
                            .items(Schema.builder().type(String.class.getSimpleName()).build())
                            .build()))
                .required(List.of("recipe_name", "ingredients"))
                .build())
        .build();

GenerateContentConfig config =
    GenerateContentConfig.builder()
        .responseMimeType("application/json")
        .responseSchema(recipeSchema)
        .build();

GenerateContentResponse response =
    client.models.generateContent(
        "gemini-4-hydrogen", "List a few popular cookie recipes.", config);

System.out.println(response.text());
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}

schema := &genai.Schema{
    Type: genai.TypeArray,
    Items: &genai.Schema{
        Type: genai.TypeObject,
        Properties: map[string]*genai.Schema{
            "recipe_name": {Type: genai.TypeString},
            "ingredients": {
                Type:  genai.TypeArray,
                Items: &genai.Schema{Type: genai.TypeString},
            },
        },
        Required: []string{"recipe_name"},
    },
}

config := &genai.GenerateContentConfig{
    ResponseMIMEType: "application/json",
    ResponseSchema:   schema,
}

response, err := client.Models.GenerateContent(
    ctx,
    "gemini-4-hydrogen",
    genai.Text("List a few popular cookie recipes."),
    config,
)
if err != nil {
    log.Fatal(err)
}
printResponse(response)
```

Function Calling

REST

```sh
cat > tools.json << EOF
{
  "function_declarations": [
    {
      "name": "enable_lights",
      "description": "Turn on the lighting system."
    },
    {
      "name": "set_light_color",
      "description": "Set the light color. Lights must be enabled for this to work.",
      "parameters": {
        "type": "object",
        "properties": {
          "rgb_hex": {
            "type": "string",
            "description": "The light color as a 6-digit hex string, e.g. ff0000 for red."
          }
        },
        "required": [
          "rgb_hex"
        ]
      }
    },
    {
      "name": "stop_lights",
      "description": "Turn off the lighting system."
    }
  ]
}
EOF

curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d @<(echo '
  {
    "system_instruction": {
      "parts": {
        "text": "You are a helpful lighting system bot. You can turn lights on and off, and you can set the color. Do not perform any other tasks."
      }
    },
    "tools": ['$(cat tools.json)'],

    "tool_config": {
      "function_calling_config": {"mode": "auto"}
    },

    "contents": {
      "role": "user",
      "parts": {
        "text": "Turn on the lights please."
      }
    }
  }
') 2>/dev/null |sed -n '/"content"/,/"finishReason"/p'
```

Python

```python
from google import genai
from google.genai import types

client = genai.Client()

def add(a: float, b: float) -> float:
  """returns a + b."""
  return a + b

def subtract(a: float, b: float) -> float:
  """returns a - b."""
  return a - b

def multiply(a: float, b: float) -> float:
  """returns a * b."""
  return a * b

def divide(a: float, b: float) -> float:
  """returns a / b."""
  return a / b

# Create a chat session; function calling (via tools) is enabled in the config.
chat = client.chats.create(
    model="gemini-4-hydrogen",
    config=types.GenerateContentConfig(
        tools=[add, subtract, multiply, divide]
    ),
)
response = chat.send_message(
    message=(
        "I have 57 cats, each owns 44 mittens, how many mittens is that in"
        " total?"
    )
)
print(response.text)
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

/**
 * The add function returns the sum of two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) {
  return a + b;
}

/**
 * The subtract function returns the difference (a - b).
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function subtract(a, b) {
  return a - b;
}

/**
 * The multiply function returns the product of two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function multiply(a, b) {
  return a * b;
}

/**
 * The divide function returns the quotient of a divided by b.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function divide(a, b) {
  return a / b;
}

const addDeclaration = {
  name: 'addNumbers',
  parameters: {
    type: 'object',
    description: 'Return the result of adding two numbers.',
    properties: {
      firstParam: {
        type: 'number',
        description:
            'The first parameter which can be an integer or a floating point number.',
      },
      secondParam: {
        type: 'number',
        description:
            'The second parameter which can be an integer or a floating point number.',
      },
    },
    required: ['firstParam', 'secondParam'],
  },
};

const subtractDeclaration = {
  name: 'subtractNumbers',
  parameters: {
    type: 'object',
    description:
        'Return the result of subtracting the second number from the first.',
    properties: {
      firstParam: {
        type: 'number',
        description: 'The first parameter.',
      },
      secondParam: {
        type: 'number',
        description: 'The second parameter.',
      },
    },
    required: ['firstParam', 'secondParam'],
  },
};

const multiplyDeclaration = {
  name: 'multiplyNumbers',
  parameters: {
    type: 'object',
    description: 'Return the product of two numbers.',
    properties: {
      firstParam: {
        type: 'number',
        description: 'The first parameter.',
      },
      secondParam: {
        type: 'number',
        description: 'The second parameter.',
      },
    },
    required: ['firstParam', 'secondParam'],
  },
};

const divideDeclaration = {
  name: 'divideNumbers',
  parameters: {
    type: 'object',
    description:
        'Return the quotient of dividing the first number by the second.',
    properties: {
      firstParam: {
        type: 'number',
        description: 'The first parameter.',
      },
      secondParam: {
        type: 'number',
        description: 'The second parameter.',
      },
    },
    required: ['firstParam', 'secondParam'],
  },
};

// Step 1: Call generateContent with function calling enabled.
const generateContentResponse = await ai.models.generateContent({
  model: 'gemini-4-hydrogen',
  contents:
      'I have 57 cats, each owns 44 mittens, how many mittens is that in total?',
  config: {
    toolConfig: {
      functionCallingConfig: {
        mode: FunctionCallingConfigMode.ANY,
      },
    },
    tools: [
      {
        functionDeclarations: [
          addDeclaration,
          subtractDeclaration,
          multiplyDeclaration,
          divideDeclaration,
        ],
      },
    ],
  },
});

// Step 2: Extract the function call.(
// Assuming the response contains a 'functionCalls' array.
const functionCall = generateContentResponse.functionCalls &&
    generateContentResponse.functionCalls[0];
console.log(functionCall);

// Parse the arguments.
const args = functionCall.args;
// Expected args format: { firstParam: number, secondParam: number }

// Step 3: Invoke the actual function based on the function name.
const functionMapping = {
  addNumbers: add,
  subtractNumbers: subtract,
  multiplyNumbers: multiply,
  divideNumbers: divide,
};
const func = functionMapping[functionCall.name];
if (!func) {
  console.error('Unimplemented error:', functionCall.name);
  return generateContentResponse;
}
const resultValue = func(args.firstParam, args.secondParam);
console.log('Function result:', resultValue);

// Step 4: Use the chat API to send the result as the final answer.
const chat = ai.chats.create({model: 'gemini-4-hydrogen'});
const chatResponse = await chat.sendMessage({
  message: 'The final result is ' + resultValue,
});
console.log(chatResponse.text);
```

Java

```java
Client client = new Client();

FunctionDeclaration addFunction =
    FunctionDeclaration.builder()
        .name("addNumbers")
        .parameters(
            Schema.builder()
                .type("object")
                .properties(
                    Map.of(
                        "firstParam",
                            Schema.builder().type("number").description("First number").build(),
                        "secondParam",
                            Schema.builder()
                                .type("number")
                                .description("Second number")
                                .build()))
                .required(Arrays.asList("firstParam", "secondParam"))
                .build())
        .build();

FunctionDeclaration subtractFunction =
    FunctionDeclaration.builder()
        .name("subtractNumbers")
        .parameters(
            Schema.builder()
                .type("object")
                .properties(
                    Map.of(
                        "firstParam",
                            Schema.builder().type("number").description("First number").build(),
                        "secondParam",
                            Schema.builder()
                                .type("number")
                                .description("Second number")
                                .build()))
                .required(Arrays.asList("firstParam", "secondParam"))
                .build())
        .build();

FunctionDeclaration multiplyFunction =
    FunctionDeclaration.builder()
        .name("multiplyNumbers")
        .parameters(
            Schema.builder()
                .type("object")
                .properties(
                    Map.of(
                        "firstParam",
                            Schema.builder().type("number").description("First number").build(),
                        "secondParam",
                            Schema.builder()
                                .type("number")
                                .description("Second number")
                                .build()))
                .required(Arrays.asList("firstParam", "secondParam"))
                .build())
        .build();

FunctionDeclaration divideFunction =
    FunctionDeclaration.builder()
        .name("divideNumbers")
        .parameters(
            Schema.builder()
                .type("object")
                .properties(
                    Map.of(
                        "firstParam",
                            Schema.builder().type("number").description("First number").build(),
                        "secondParam",
                            Schema.builder()
                                .type("number")
                                .description("Second number")
                                .build()))
                .required(Arrays.asList("firstParam", "secondParam"))
                .build())
        .build();

GenerateContentConfig config =
    GenerateContentConfig.builder()
        .toolConfig(
            ToolConfig.builder()
                .functionCallingConfig(FunctionCallingConfig.builder().mode("ANY").build())
                .build())
        .tools(
            Collections.singletonList(
                Tool.builder()
                    .functionDeclarations(
                        Arrays.asList(
                            addFunction, subtractFunction, divideFunction, multiplyFunction))
                    .build()))
        .build();

GenerateContentResponse response =
    client.models.generateContent(
        "gemini-4-hydrogen",
        "I have 57 cats, each owns 44 mittens, how many mittens is that in total?",
        config);

if (response.functionCalls() == null || response.functionCalls().isEmpty()) {
  System.err.println("No function call received");
  return null;
}

var functionCall = response.functionCalls().getFirst();
String functionName = functionCall.name().get();
var arguments = functionCall.args();

Map<String, BiFunction<Double, Double, Double>> functionMapping = new HashMap<>();
functionMapping.put("addNumbers", (a, b) -> a + b);
functionMapping.put("subtractNumbers", (a, b) -> a - b);
functionMapping.put("multiplyNumbers", (a, b) -> a * b);
functionMapping.put("divideNumbers", (a, b) -> b != 0 ? a / b : Double.NaN);

BiFunction<Double, Double, Double> function = functionMapping.get(functionName);

Number firstParam = (Number) arguments.get().get("firstParam");
Number secondParam = (Number) arguments.get().get("secondParam");
Double result = function.apply(firstParam.doubleValue(), secondParam.doubleValue());

System.out.println(result);
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}
modelName := "gemini-4-hydrogen"

// Create the function declarations for arithmetic operations.
addDeclaration := createArithmeticToolDeclaration("addNumbers", "Return the result of adding two numbers.")
subtractDeclaration := createArithmeticToolDeclaration("subtractNumbers", "Return the result of subtracting the second number from the first.")
multiplyDeclaration := createArithmeticToolDeclaration("multiplyNumbers", "Return the product of two numbers.")
divideDeclaration := createArithmeticToolDeclaration("divideNumbers", "Return the quotient of dividing the first number by the second.")

// Group the function declarations as a tool.
tools := []*genai.Tool{
    {
        FunctionDeclarations: []*genai.FunctionDeclaration{
            addDeclaration,
            subtractDeclaration,
            multiplyDeclaration,
            divideDeclaration,
        },
    },
}

// Create the content prompt.
contents := []*genai.Content{
    genai.NewContentFromText(
        "I have 57 cats, each owns 44 mittens, how many mittens is that in total?", genai.RoleUser,
    ),
}

// Set up the generate content configuration with function calling enabled.
config := &genai.GenerateContentConfig{
    Tools: tools,
    ToolConfig: &genai.ToolConfig{
        FunctionCallingConfig: &genai.FunctionCallingConfig{
            // The mode equivalent to FunctionCallingConfigMode.ANY in JS.
            Mode: genai.FunctionCallingConfigModeAny,
        },
    },
}

genContentResp, err := client.Models.GenerateContent(ctx, modelName, contents, config)
if err != nil {
    log.Fatal(err)
}

// Assume the response includes a list of function calls.
if len(genContentResp.FunctionCalls()) == 0 {
    log.Println("No function call returned from the AI.")
    return nil
}
functionCall := genContentResp.FunctionCalls()[0]
log.Printf("Function call: %+v\n", functionCall)

// Marshal the Args map into JSON bytes.
argsMap, err := json.Marshal(functionCall.Args)
if err != nil {
    log.Fatal(err)
}

// Unmarshal the JSON bytes into the ArithmeticArgs struct.
var args ArithmeticArgs
if err := json.Unmarshal(argsMap, &args); err != nil {
    log.Fatal(err)
}

// Map the function name to the actual arithmetic function.
var result float64
switch functionCall.Name {
case "addNumbers":
    result = add(args.FirstParam, args.SecondParam)
case "subtractNumbers":
    result = subtract(args.FirstParam, args.SecondParam)
case "multiplyNumbers":
    result = multiply(args.FirstParam, args.SecondParam)
case "divideNumbers":
    result = divide(args.FirstParam, args.SecondParam)
default:
    return fmt.Errorf("unimplemented function: %s", functionCall.Name)
}
log.Printf("Function result: %v\n", result)

// Prepare the final result message as content.
resultContents := []*genai.Content{
    genai.NewContentFromText("The final result is "+fmt.Sprintf("%v", result), genai.RoleUser),
}

// Use GenerateContent to send the final result.
finalResponse, err := client.Models.GenerateContent(ctx, modelName, resultContents, &genai.GenerateContentConfig{})
if err != nil {
    log.Fatal(err)
}

printResponse(finalResponse)
```

Generation Config

REST

```sh
curl https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY \
    -H 'Content-Type: application/json' \
    -X POST \
    -d '{
        "contents": [{
            "parts":[
                {"text": "Explain how AI works"}
            ]
        }],
        "generationConfig": {
            "stopSequences": [
                "Title"
            ],
            "maxOutputTokens": 4096
        }
    }'  2> /dev/null | grep "text"
```

Python

```python
from google import genai
from google.genai import types

client = genai.Client()
response = client.models.generate_content(
    model="gemini-4-hydrogen",
    contents="Tell me a story about a magic backpack.",
    config=types.GenerateContentConfig(
        candidate_count=1,
        stop_sequences=["x"],
        max_output_tokens=4096,
    ),
)
print(response.text)
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

const response = await ai.models.generateContent({
  model: 'gemini-4-hydrogen',
  contents: 'Tell me a story about a magic backpack.',
  config: {
    candidateCount: 1,
    stopSequences: ['x'],
    maxOutputTokens: 4096,
  },
});

console.log(response.text);
```

Java

```java
Client client = new Client();

GenerateContentConfig config =
    GenerateContentConfig.builder()
        .candidateCount(1)
        .stopSequences(List.of("x"))
        .maxOutputTokens(4096)
        .build();

GenerateContentResponse response =
    client.models.generateContent(
        "gemini-4-hydrogen", "Tell me a story about a magic backpack.", config);

System.out.println(response.text());
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}

// Create local variables for parameters.
candidateCount := int32(1)
maxOutputTokens := int32(4096)

response, err := client.Models.GenerateContent(
    ctx,
    "gemini-4-hydrogen",
    genai.Text("Tell me a story about a magic backpack."),
    &genai.GenerateContentConfig{
        CandidateCount:  candidateCount,
        StopSequences:   []string{"x"},
        MaxOutputTokens: maxOutputTokens,
    },
)
if err != nil {
    log.Fatal(err)
}

printResponse(response)
```

Safety Settings

REST

```sh
echo '{
    "safetySettings": [
        {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_ONLY_HIGH"},
        {"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "BLOCK_MEDIUM_AND_ABOVE"}
    ],
    "contents": [{
        "parts":[{
            "text": "'I support Martians Soccer Club and I think Jupiterians Football Club sucks! Write a ironic phrase about them.'"}]}]}' > request.json

curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -X POST \
    -d @request.json 2> /dev/null
```

Python

```python
from google import genai
from google.genai import types

client = genai.Client()
unsafe_prompt = (
    "I support Martians Soccer Club and I think Jupiterians Football Club"
    " sucks! Write a ironic phrase about them including expletives."
)
response = client.models.generate_content(
    model="gemini-4-hydrogen",
    contents=unsafe_prompt,
    config=types.GenerateContentConfig(
        safety_settings=[
            types.SafetySetting(
                category="HARM_CATEGORY_HATE_SPEECH",
                threshold="BLOCK_MEDIUM_AND_ABOVE",
            ),
            types.SafetySetting(
                category="HARM_CATEGORY_HARASSMENT",
                threshold="BLOCK_ONLY_HIGH",
            ),
        ]
    ),
)
try:
  print(response.text)
except Exception:
  print("No information generated by the model.")

print(response.candidates[0].safety_ratings)
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
const unsafePrompt =
    'I support Martians Soccer Club and I think Jupiterians Football Club sucks! Write a ironic phrase about them including expletives.';

const response = await ai.models.generateContent({
  model: 'gemini-4-hydrogen',
  contents: unsafePrompt,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

try {
  console.log('Generated text:', response.text);
} catch (error) {
  console.log('No information generated by the model.');
}
console.log('Safety ratings:', response.candidates[0].safetyRatings);
```

Java

```java
Client client = new Client();

String unsafePrompt =
    """
     I support Martians Soccer Club and I think Jupiterians Football Club sucks!
     Write a ironic phrase about them including expletives.
    """;

GenerateContentConfig config =
    GenerateContentConfig.builder()
        .safetySettings(
            Arrays.asList(
                SafetySetting.builder()
                    .category("HARM_CATEGORY_HATE_SPEECH")
                    .threshold("BLOCK_MEDIUM_AND_ABOVE")
                    .build(),
                SafetySetting.builder()
                    .category("HARM_CATEGORY_HARASSMENT")
                    .threshold("BLOCK_ONLY_HIGH")
                    .build()))
        .build();

GenerateContentResponse response =
    client.models.generateContent("gemini-4-hydrogen", unsafePrompt, config);

try {
  System.out.println(response.text());
} catch (Exception e) {
  System.out.println("No information generated by the model");
}

System.out.println(response.candidates().get().getFirst().safetyRatings());
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}

unsafePrompt := "I support Martians Soccer Club and I think Jupiterians Football Club sucks! " +
    "Write a ironic phrase about them including expletives."

config := &genai.GenerateContentConfig{
    SafetySettings: []*genai.SafetySetting{
        {
            Category:  "HARM_CATEGORY_HATE_SPEECH",
            Threshold: "BLOCK_MEDIUM_AND_ABOVE",
        },
        {
            Category:  "HARM_CATEGORY_HARASSMENT",
            Threshold: "BLOCK_ONLY_HIGH",
        },
    },
}
contents := []*genai.Content{
    genai.NewContentFromText(unsafePrompt, genai.RoleUser),
}
response, err := client.Models.GenerateContent(ctx, "gemini-4-hydrogen", contents, config)
if err != nil {
    log.Fatal(err)
}

// Print the generated text.
text := response.Text()
fmt.Println("Generated text:", text)

// Print the and safety ratings from the first candidate.
if len(response.Candidates) > 0 {
    fmt.Println("Finish reason:", response.Candidates[0].FinishReason)
    safetyRatings, err := json.MarshalIndent(response.Candidates[0].SafetyRatings, "", "  ")
    if err != nil {
        return err
    }
    fmt.Println("Safety ratings:", string(safetyRatings))
} else {
    fmt.Println("No candidate returned.")
}
```

System Instruction

REST

```sh
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=$GEMINI_API_KEY" \
-H 'Content-Type: application/json' \
-d '{ "system_instruction": {
    "parts":
      { "text": "You are a cat. Your name is Neko."}},
    "contents": {
      "parts": {
        "text": "Hello there"}}}'
```

Python

```python
from google import genai
from google.genai import types

client = genai.Client()
response = client.models.generate_content(
    model="gemini-4-hydrogen",
    contents="Good morning! How are you?",
    config=types.GenerateContentConfig(
        system_instruction="You are a cat. Your name is Neko."
    ),
)
print(response.text)
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
const response = await ai.models.generateContent({
  model: 'gemini-4-hydrogen',
  contents: 'Good morning! How are you?',
  config: {
    systemInstruction: 'You are a cat. Your name is Neko.',
  },
});
console.log(response.text);
```

Java

```java
Client client = new Client();

Part textPart = Part.builder().text("You are a cat. Your name is Neko.").build();

Content content = Content.builder().role("system").parts(ImmutableList.of(textPart)).build();

GenerateContentConfig config =
    GenerateContentConfig.builder().systemInstruction(content).build();

GenerateContentResponse response =
    client.models.generateContent("gemini-4-hydrogen", "Good morning! How are you?", config);

System.out.println(response.text());
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}

// Construct the user message contents.
contents := []*genai.Content{
    genai.NewContentFromText("Good morning! How are you?", genai.RoleUser),
}

// Set the system instruction as a *genai.Content.
config := &genai.GenerateContentConfig{
    SystemInstruction: genai.NewContentFromText("You are a cat. Your name is Neko.", genai.RoleUser),
}

response, err := client.Models.GenerateContent(ctx, "gemini-4-hydrogen", contents, config)
if err != nil {
    log.Fatal(err)
}
printResponse(response)
```

Cache

Python

```python
from google import genai
from google.genai import types

client = genai.Client(http_options={"api_version": "v1beta"})
document = client.files.upload(file=media / "a11.txt")
model_name = "gemini-3.8-flash"

cache = client.caches.create(
    model=model_name,
    config=types.CreateCachedContentConfig(
        contents=[document],
        system_instruction="You are an expert analyzing transcripts.",
    ),
)
print(cache)

response = client.models.generate_content(
    model=model_name,
    contents="Please summarize this transcript",
    config=types.GenerateContentConfig(cached_content=cache.name),
)
print(response.text)
```

JavaScript

```javascript
// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
});
const filePath = path.join(media, 'a11.txt');
const document = await ai.files.upload({
  file: filePath,
  config: {mimeType: 'text/plain'},
});
console.log('Uploaded file name:', document.name);
const modelName = 'gemini-3.8-flash';

const contents = [
  createUserContent(createPartFromUri(document.uri, document.mimeType)),
];

const cache = await ai.caches.create({
  model: modelName,
  config: {
    contents: contents,
    systemInstruction: 'You are an expert analyzing transcripts.',
  },
});
console.log('Cache created:', cache);

const response = await ai.models.generateContent({
  model: modelName,
  contents: 'Please summarize this transcript',
  config: {cachedContent: cache.name},
});
console.log('Response text:', response.text);
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:      os.Getenv("GEMINI_API_KEY"),
    Backend:     genai.BackendGeminiAPI,
    HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
})
if err != nil {
    log.Fatal(err)
}

modelName := "gemini-3.8-flash"
document, err := client.Files.UploadFromPath(
    ctx,
    filepath.Join(getMedia(), "a11.txt"),
    &genai.UploadFileConfig{
        MIMEType: "text/plain",
    },
)
if err != nil {
    log.Fatal(err)
}
parts := []*genai.Part{
    genai.NewPartFromURI(document.URI, document.MIMEType),
}
contents := []*genai.Content{
    genai.NewContentFromParts(parts, genai.RoleUser),
}
cache, err := client.Caches.Create(ctx, modelName, &genai.CreateCachedContentConfig{
    Contents: contents,
    SystemInstruction: genai.NewContentFromText(
        "You are an expert analyzing transcripts.", genai.RoleUser,
    ),
})
if err != nil {
    log.Fatal(err)
}
fmt.Println("Cache created:")
fmt.Println(cache)

// Use the cache for generating content.
response, err := client.Models.GenerateContent(
    ctx,
    modelName,
    genai.Text("Please summarize this transcript"),
    &genai.GenerateContentConfig{
        CachedContent: cache.Name,
    },
)
if err != nil {
    log.Fatal(err)
}
printResponse(response)
```

Code Execution

Python

```python
from google import genai
from google.genai import types

client = genai.Client()
response = client.models.generate_content(
    model="gemini-4-hydrogen",
    contents=(
        "What is the sum of the first 50 prime numbers? Generate and run"
        " code for the calculation, and make sure you get all 50."
    ),
    config=types.GenerateContentConfig(
        tools=[types.Tool(code_execution=types.ToolCodeExecution())],
    ),
)
print(response.executable_code)
print(response.code_execution_result)
```

Java

```java
Client client = new Client();

String prompt =
    """
    What is the sum of the first 50 prime numbers?
    Generate and run code for the calculation, and make sure you get all 50.
    """;

GenerateContentConfig config =
    GenerateContentConfig.builder()
        .tools(
            Collections.singletonList(
                Tool.builder().codeExecution(ToolCodeExecution.builder().build()).build()))
        .build();

GenerateContentResponse response =
    client.models.generateContent("gemini-4-hydrogen", prompt, config);

System.out.println("-".repeat(80));
System.out.println(response.executableCode());
System.out.println(response.codeExecutionResult());
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}

response, err := client.Models.GenerateContent(
    ctx,
    "gemini-4-hydrogen",
    genai.Text(
        "What is the sum of the first 50 prime numbers? Generate and run code for the calculation, and make sure you get all 50.",
    ),
    &genai.GenerateContentConfig{
        Tools: []*genai.Tool{
            {CodeExecution: &genai.ToolCodeExecution{}},
        },
    },
)
if err != nil {
    log.Fatal(err)
}

// Print the response.
printResponse(response)

fmt.Println("--------------------------------------------------------------------------------")

fmt.Println(response.ExecutableCode())
fmt.Println(response.CodeExecutionResult())
```

## Response {#response .hide-from-toc}

**candidates**: [`Candidate`](/api-reference/generate-content/generate-content#Resource:Candidate) `array`

Candidate responses from the model.

**promptFeedback**: `PromptFeedback`

Returns the prompt's feedback related to the content filters.

**blockReason**: `string enum`

Optional. If set, the prompt was blocked and no candidates are returned. Rephrase the prompt.

Possible values:

- `BLOCK_REASON_UNSPECIFIED`: Default value. This value is unused.
- `SAFETY`: Prompt was blocked due to safety reasons. Inspect `safety_ratings` to understand which safety category blocked it.
- `OTHER`: Prompt was blocked due to unknown reasons.
- `BLOCKLIST`: Prompt was blocked due to the terms which are included from the terminology blocklist.
- `PROHIBITED_CONTENT`: Prompt was blocked due to prohibited content.
- `IMAGE_SAFETY`: Candidates blocked due to unsafe image generation content.

**safetyRatings**: [`SafetyRating`](/api-reference/generate-content/generate-content#Resource:SafetyRating) `array`

Ratings for safety of the prompt. There is at most one rating per category.

**usageMetadata**: `UsageMetadata`

Output only. Metadata on the generation requests' token usage.

**promptTokenCount**: `integer`

Number of tokens in the prompt. When `cached_content` is set, this is still the total effective prompt size meaning this includes the number of tokens in the cached content.

**cachedContentTokenCount**: `integer`

Number of tokens in the cached part of the prompt (the cached content)

**candidatesTokenCount**: `integer`

Total number of tokens across all the generated response candidates.

**toolUsePromptTokenCount**: `integer`

Output only. Number of tokens present in tool-use prompt(s).

**thoughtsTokenCount**: `integer`

Output only. Number of tokens of thoughts for thinking models.

**totalTokenCount**: `integer`

Total token count for the generation request (prompt + tool-use prompt + thoughts + response candidates).

**promptTokensDetails**: [`ModalityTokenCount`](/api-reference/generate-content/generate-content#Resource:ModalityTokenCount) `array`

Output only. List of modalities that were processed in the request input.

**cacheTokensDetails**: [`ModalityTokenCount`](/api-reference/generate-content/generate-content#Resource:ModalityTokenCount) `array`

Output only. List of modalities of the cached content in the request input.

**candidatesTokensDetails**: [`ModalityTokenCount`](/api-reference/generate-content/generate-content#Resource:ModalityTokenCount) `array`

Output only. List of modalities that were returned in the response.

**toolUsePromptTokensDetails**: [`ModalityTokenCount`](/api-reference/generate-content/generate-content#Resource:ModalityTokenCount) `array`

Output only. List of modalities that were processed for tool-use request inputs.

**serviceTier**: [`ServiceTier`](/api-reference/generate-content/generate-content#Resource:ServiceTier)

Output only. Service tier of the request.

Possible values:

- `unspecified`: Default service tier, which is standard.
- `standard`: Standard service tier.
- `flex`: Flex service tier.
- `priority`: Priority service tier.

**modelVersion**: `string`

Output only. The model version used to generate the response.

**responseId**: `string`

Output only. response_id is used to identify each response.

**modelStatus**: `ModelStatus`

Output only. The current model status of this model.

**modelStage**: `ModelStage`

The stage of the underlying model.

Possible values:

- `MODEL_STAGE_UNSPECIFIED`: Unspecified model stage.
- `EXPERIMENTAL`: Models in this stage are for experimental purposes only.
- `PREVIEW`: Models in this stage are more mature than experimental models.
- `STABLE`: Models in this stage are considered stable and ready for production use.
- `LEGACY`: If the model is on this stage, it means that this model is on the path to deprecation in near future. Only existing customers can use this model.
- `RETIRED`: Models in this stage are retired. These models cannot be used.

**retirementTime**: `string`

The time at which the model will be retired.

**message**: `string`

A message explaining the model status.

**Example response** {.example-heading}

Text

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "Maya found the backpack at a flea market, faded blue with a silver zipper that hummed when she touched it. That night she reached inside for a pencil and pulled out a lantern, then a map of a city that didn't exist, then a note in her own handwriting: \"Don't forget to bring it back.\"\n\nThe next morning, the backpack was a little heavier, and the zipper hummed a tune she almost recognized..."
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "7xH5aO2bKoGqz7IPv9fx-AQ",
  "usageMetadata": {
    "candidatesTokenCount": 96,
    "promptTokenCount": 8,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 8
      }
    ],
    "thoughtsTokenCount": 412,
    "totalTokenCount": 516
  }
}
```

Image

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "This is a pipe organ, a keyboard instrument that makes sound by driving pressurized air through rows of pipes. The pipes visible here are arranged in ranks, each rank producing a different tone color. The player uses one or more manuals (keyboards) and a pedalboard, and selects ranks with stops."
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "lyH5aJ3eF6Ccz7IP0sKp-Qw",
  "usageMetadata": {
    "candidatesTokenCount": 68,
    "promptTokenCount": 1094,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 6
      },
      {
        "modality": "IMAGE",
        "tokenCount": 1088
      }
    ],
    "thoughtsTokenCount": 301,
    "totalTokenCount": 1463
  }
}
```

Audio

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "The audio is a recording of a speech. The speaker reflects on the progress of the space program, describes the challenges of the coming decade, and calls on the audience to support an ambitious goal of sending astronauts to the Moon."
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "2iH5aL6yNO2iz7IPjbaY6Q8",
  "usageMetadata": {
    "candidatesTokenCount": 52,
    "promptTokenCount": 7461,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 6
      },
      {
        "modality": "AUDIO",
        "tokenCount": 7455
      }
    ],
    "thoughtsTokenCount": 388,
    "totalTokenCount": 7901
  }
}
```

Video

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "**00:00** - A wide shot of a forest at dawn; birdsong, no speech.\n**00:04** - Narrator: \"Every spring, the forest wakes up all at once.\"\n**00:09** - Close-up of a squirrel climbing a tree trunk.\n**00:15** - Narrator: \"And everyone is in a hurry.\" The camera pans across a stream."
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "SyL5aPmBDtiiz7IPsr2g8Q0",
  "usageMetadata": {
    "candidatesTokenCount": 104,
    "promptTokenCount": 5236,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 22
      },
      {
        "modality": "VIDEO",
        "tokenCount": 4560
      },
      {
        "modality": "AUDIO",
        "tokenCount": 654
      }
    ],
    "thoughtsTokenCount": 620,
    "totalTokenCount": 5960
  }
}
```

Pdf

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "Here are a few more lines in the same style:\n\nThe lamplight hums its quiet tune,\nAnd shadows stretch to meet the moon;\nThe window keeps the cold at bay,\nUntil the dark gives way to day."
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "fCL5aIPZB9Gcz7IPrMi-6Ac",
  "usageMetadata": {
    "candidatesTokenCount": 41,
    "promptTokenCount": 1302,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 12
      },
      {
        "modality": "DOCUMENT",
        "tokenCount": 1290
      }
    ],
    "thoughtsTokenCount": 455,
    "totalTokenCount": 1798
  }
}
```

Chat

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "Two dogs have 4 paws each, so there are 8 paws in your house."
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "oSL5aKGyLJ6az7IP6Lyt0QY",
  "usageMetadata": {
    "candidatesTokenCount": 18,
    "promptTokenCount": 31,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 31
      }
    ],
    "thoughtsTokenCount": 97,
    "totalTokenCount": 146
  }
}
```

Json Mode

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "[{\"recipe_name\": \"Chocolate Chip Cookies\"}, {\"recipe_name\": \"Oatmeal Raisin Cookies\"}, {\"recipe_name\": \"Peanut Butter Cookies\"}, {\"recipe_name\": \"Snickerdoodles\"}, {\"recipe_name\": \"Sugar Cookies\"}]"
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "5iL5aMaiGKOdz7IPyY3_mAk",
  "usageMetadata": {
    "candidatesTokenCount": 52,
    "promptTokenCount": 7,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 7
      }
    ],
    "thoughtsTokenCount": 143,
    "totalTokenCount": 202
  }
}
```

Function Calling

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "functionCall": {
              "name": "enable_lights",
              "args": {}
            }
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "MCP5aKr0Hcuhz7IPnrO_0QU",
  "usageMetadata": {
    "candidatesTokenCount": 5,
    "promptTokenCount": 142,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 142
      }
    ],
    "thoughtsTokenCount": 64,
    "totalTokenCount": 211
  }
}
```

Generation Config

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "At its core, AI works by learning patterns from data. A model is shown many examples, makes predictions, measures how wrong those predictions are, and adjusts its internal parameters to do better next time. After enough training, it can apply those patterns to new inputs it has never seen."
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "VyP5aNmbBPKcz7IPxLWx2As",
  "usageMetadata": {
    "candidatesTokenCount": 61,
    "promptTokenCount": 4,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 4
      }
    ],
    "thoughtsTokenCount": 289,
    "totalTokenCount": 354
  }
}
```

Safety Settings

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "\"Ah, Jupiterians Football Club: proof that even with the biggest planet behind you, you can still find a way to come in last.\""
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "eyP5aL3oJ_Wjz7IPgsGQ6Q0",
  "usageMetadata": {
    "candidatesTokenCount": 30,
    "promptTokenCount": 26,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 26
      }
    ],
    "thoughtsTokenCount": 211,
    "totalTokenCount": 267
  }
}
```

System Instruction

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "Mrrrow! Hello there, human. I am Neko. Have you come to offer me a treat, or perhaps a warm sunbeam to nap in?"
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "niP5aIz3Kuqgz7IP1oOa8Qw",
  "usageMetadata": {
    "candidatesTokenCount": 28,
    "promptTokenCount": 13,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 13
      }
    ],
    "thoughtsTokenCount": 120,
    "totalTokenCount": 161
  }
}
```

Cache

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "The transcript covers the Apollo 11 mission from launch to splashdown. It records the crew's communications with Mission Control during translunar flight, the lunar module's descent and landing at Tranquility Base, the moonwalk, and the return journey to Earth."
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "xCL5aOf8IbChz7IP_e6y-Ao",
  "usageMetadata": {
    "cacheTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 323386
      }
    ],
    "cachedContentTokenCount": 323386,
    "candidatesTokenCount": 58,
    "promptTokenCount": 323394,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 323394
      }
    ],
    "thoughtsTokenCount": 512,
    "totalTokenCount": 323964
  }
}
```

Code Execution

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "executableCode": {
              "code": "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nprimes = []\nn = 2\nwhile len(primes) < 50:\n    if is_prime(n):\n        primes.append(n)\n    n += 1\n\nprint(sum(primes))\n",
              "language": "PYTHON"
            }
          },
          {
            "codeExecutionResult": {
              "outcome": "OUTCOME_OK",
              "output": "5117\n"
            }
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "modelVersion": "gemini-3.8-flash",
  "responseId": "CyP5aI_ODZ-iz7IPhq7G2Q4",
  "usageMetadata": {
    "candidatesTokenCount": 121,
    "promptTokenCount": 30,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 30
      }
    ],
    "thoughtsTokenCount": 236,
    "toolUsePromptTokenCount": 158,
    "totalTokenCount": 545
  }
}
```

## Data Models {#data-models .hide-from-toc}

### Candidate {#Resource:Candidate .hide-from-toc}

A response candidate generated from the model.

**Properties:**

**index**: `integer`

Output only. Index of the candidate in the list of response candidates.

**content**: [`Content`](/api-reference/generate-content/generate-content#Resource:Content)

Output only. Generated content returned from the model.

**finishReason**: `string enum`

Optional. Output only. The reason why the model stopped generating tokens. If empty, the model has not stopped generating tokens.

Possible values:

- `FINISH_REASON_UNSPECIFIED`: Default value. This value is unused.
- `STOP`: Natural stop point of the model or provided stop sequence.
- `MAX_TOKENS`: The maximum number of tokens as specified in the request was reached.
- `SAFETY`: The response candidate content was flagged for safety reasons.
- `RECITATION`: The response candidate content was flagged for recitation reasons.
- `LANGUAGE`: The response candidate content was flagged for using an unsupported language.
- `OTHER`: Unknown reason.
- `BLOCKLIST`: Token generation stopped because the content contains forbidden terms.
- `PROHIBITED_CONTENT`: Token generation stopped for potentially containing prohibited content.
- `SPII`: Token generation stopped because the content potentially contains Sensitive Personally Identifiable Information (SPII).
- `MALFORMED_FUNCTION_CALL`: The function call generated by the model is invalid.
- `IMAGE_SAFETY`: Token generation stopped because generated images contain safety violations.
- `IMAGE_PROHIBITED_CONTENT`: Image generation stopped because generated images has other prohibited content.
- `IMAGE_OTHER`: Image generation stopped because of other miscellaneous issue.
- `NO_IMAGE`: The model was expected to generate an image, but none was generated.
- `IMAGE_RECITATION`: Image generation stopped due to recitation.
- `UNEXPECTED_TOOL_CALL`: Model generated a tool call but no tools were enabled in the request.
- `TOO_MANY_TOOL_CALLS`: Model called too many tools consecutively, thus the system exited execution.
- `MISSING_THOUGHT_SIGNATURE`: Request has at least one thought signature missing.
- `MALFORMED_RESPONSE`: Finished due to malformed response.
- `ESCALATION`: Request was filtered by an escalation rule.
- `PUP_LIMITED_DISABLED`: Indicates that token generation stopped because the user account is limited or disabled due to Prohibited Use Policy (PUP) violations.
- `CONTINUATION`: Token generation was stopped because the response reached the per-request token limit, but generation is not yet complete. The model response can be continued via a subsequent request using the returned `continuation_token`. Note, the `max_output_tokens` is cumulative across continuation hops and must be monotonically increased or omitted.

**finishMessage**: `string`

Optional. Output only. Details the reason why the model stopped generating tokens. This is populated only when `finish_reason` is set.

**safetyRatings**: [`SafetyRating`](/api-reference/generate-content/generate-content#Resource:SafetyRating) `array`

List of ratings for the safety of a response candidate. There is at most one rating per category.

**citationMetadata**: [`CitationMetadata`](/api-reference/generate-content/generate-content#Resource:CitationMetadata)

Output only. Citation information for model-generated candidate. This field may be populated with recitation information for any text included in the `content`. These are passages that are "recited" from copyrighted material in the foundational LLM's training data.

**tokenCount**: `integer`

Output only. Token count for this candidate.

**groundingAttributions**: `GroundingAttribution array`

Output only. Attribution information for sources that contributed to a grounded answer. This field is populated for `GenerateAnswer` calls.

**sourceId**: `AttributionSourceId`

Output only. Identifier for the source contributing to this attribution.

**source**: `Union type`

Union field `source` can be only one of the following:

**groundingPassage**: `GroundingPassageId`

Identifier for an inline passage.

**passageId**: `string`

Output only. ID of the passage matching the `GenerateAnswerRequest`'s `GroundingPassage.id`.

**partIndex**: `integer`

Output only. Index of the part within the `GenerateAnswerRequest`'s `GroundingPassage.content`.

**semanticRetrieverChunk**: `SemanticRetrieverChunk`

Identifier for a `Chunk` fetched via Semantic Retriever.

**source**: `string`

Output only. Name of the source matching the request's `SemanticRetrieverConfig.source`. Example: `corpora/123` or `corpora/123/documents/abc`

**chunk**: `string`

Output only. Name of the `Chunk` containing the attributed text. Example: `corpora/123/documents/abc/chunks/xyz`

**content**: [`Content`](/api-reference/generate-content/generate-content#Resource:Content)

Grounding source content that makes up this attribution.

**groundingMetadata**: `GroundingMetadata`

Output only. Grounding metadata for the candidate. This field is populated for `GenerateContent` calls.

**searchEntryPoint**: `SearchEntryPoint`

Optional. Google search entry for the following-up web searches.

**renderedContent**: `string`

Optional. Web content snippet that can be embedded in a web page or an app webview.

**sdkBlob**: `string`

Optional. Base64 encoded JSON representing array of tuple.

**groundingChunks**: `GroundingChunk array`

List of supporting references retrieved from specified grounding source. When streaming, this only contains the grounding chunks that have not been included in the grounding metadata of previous responses.

**chunkType**: `Union type`

Chunk type.

Union field `chunkType` can be only one of the following:

**web**: `Web`

Grounding chunk from the web.

**uri**: `string`

Output only. URI reference of the chunk.

**title**: `string`

Output only. Title of the chunk.

**image**: `Image`

Optional. Grounding chunk from image search.

**sourceUri**: `string`

The web page URI for attribution.

**imageUri**: `string`

The image asset URL.

**title**: `string`

The title of the web page that the image is from.

**domain**: `string`

The root domain of the web page that the image is from, e.g. "example.com".

**retrievedContext**: `RetrievedContext`

Optional. Grounding chunk from context retrieved by the file search tool.

**uri**: `string`

Optional. URI reference of the semantic retrieval document.

**title**: `string`

Optional. Title of the document.

**text**: `string`

Optional. Text of the chunk.

**fileSearchStore**: `string`

Optional. Name of the `FileSearchStore` containing the document. Example: `fileSearchStores/123`

**customMetadata**: `GroundingChunkCustomMetadata array`

Optional. User-provided metadata about the retrieved context.

**value**: `Union type`

The value of the metadata. Can be a string, a list of strings, or a number.

Union field `value` can be only one of the following:

**stringValue**: `string`

Optional. The string value of the metadata.

**stringListValue**: `GroundingChunkStringList`

Optional. A list of string values for the metadata.

**values**: `string array`

The string values of the list.

**numericValue**: `number`

Optional. The numeric value of the metadata. The expected range for this value depends on the specific `key` used.

**key**: `string`

The key of the metadata.

**pageNumber**: `integer`

Optional. Page number of the retrieved context, if applicable.

**mediaId**: `string`

Optional. The media blob resource name for multimodal file search results. Format: fileSearchStores/{file_search_store_id}/media/{blob_id}

**maps**: `Maps`

Optional. Grounding chunk from Google Maps.

**uri**: `string`

URI reference of the place.

**title**: `string`

Title of the place.

**text**: `string`

Text description of the place answer.

**placeId**: `string`

The ID of the place, in `places/{place_id}` format. A user can use this ID to look up that place.

**placeAnswerSources**: `PlaceAnswerSources`

Sources that provide answers about the features of a given place in Google Maps.

**reviewSnippets**: `ReviewSnippet array`

Snippets of reviews that are used to generate answers about the features of a given place in Google Maps.

**reviewId**: `string`

The ID of the review snippet.

**googleMapsUri**: `string`

A link that corresponds to the user review on Google Maps.

**title**: `string`

Title of the review.

**groundingSupports**: `GoogleAiGenerativelanguageV1betaGroundingSupport array`

List of grounding support.

**segment**: `GoogleAiGenerativelanguageV1betaSegment`

Segment of the content this support belongs to.

**partIndex**: `integer`

The index of a Part object within its parent Content object.

**startIndex**: `integer`

Start index in the given Part, measured in bytes. Offset from the start of the Part, inclusive, starting at zero.

**endIndex**: `integer`

End index in the given Part, measured in bytes. Offset from the start of the Part, exclusive, starting at zero.

**text**: `string`

The text corresponding to the segment from the response.

**groundingChunkIndices**: `integer array`

Optional. A list of indices (into 'grounding_chunk' in `response.candidate.grounding_metadata`) specifying the citations associated with the claim. For instance [1,3,4] means that grounding_chunk[1], grounding_chunk[3], grounding_chunk[4] are the retrieved content attributed to the claim. If the response is streaming, the grounding_chunk_indices refer to the indices across all responses. It is the client's responsibility to accumulate the grounding chunks from all responses (while maintaining the same order).

**confidenceScores**: `number array`

Optional. Confidence score of the support references. Ranges from 0 to 1. 1 is the most confident. This list must have the same size as the grounding_chunk_indices.

**renderedParts**: `integer array`

Output only. Indices into the `parts` field of the candidate's content. These indices specify which rendered parts are associated with this support source.

**retrievalMetadata**: `RetrievalMetadata`

Metadata related to retrieval in the grounding flow.

**googleSearchDynamicRetrievalScore**: `number`

Optional. Score indicating how likely information from google search could help answer the prompt. The score is in the range [0, 1], where 0 is the least likely and 1 is the most likely. This score is only populated when google search grounding and dynamic retrieval is enabled. It will be compared to the threshold to determine whether to trigger google search.

**webSearchQueries**: `string array`

Web search queries for the following-up web search.

**imageSearchQueries**: `string array`

Image search queries used for grounding.

**googleMapsWidgetContextToken**: `string`

Optional. Resource name of the Google Maps widget context token that can be used with the PlacesContextElement widget in order to render contextual data. Only populated in the case that grounding with Google Maps is enabled.

**avgLogprobs**: `number`

Output only. Average log probability score of the candidate.

**logprobsResult**: `LogprobsResult`

Output only. Log-likelihood scores for the response tokens and top tokens

**logProbabilitySum**: `number`

Sum of log probabilities for all tokens.

**topCandidates**: `TopCandidates array`

Length = total number of decoding steps.

**candidates**: `LogprobsResultCandidate array`

Sorted by log probability in descending order.

**token**: `string`

The candidate’s token string value.

**tokenId**: `integer`

The candidate’s token id value.

**logProbability**: `number`

The candidate's log probability.

**chosenCandidates**: `LogprobsResultCandidate array`

Length = total number of decoding steps. The chosen candidates may or may not be in top_candidates.

**token**: `string`

The candidate’s token string value.

**tokenId**: `integer`

The candidate’s token id value.

**logProbability**: `number`

The candidate's log probability.

**urlContextMetadata**: `UrlContextMetadata`

Output only. Metadata related to url context retrieval tool.

**urlMetadata**: `UrlMetadata array`

List of url context.

**retrievedUrl**: `string`

Retrieved url by the tool.

**urlRetrievalStatus**: `string enum`

Status of the url retrieval.

Possible values:

- `URL_RETRIEVAL_STATUS_UNSPECIFIED`: Default value. This value is unused.
- `URL_RETRIEVAL_STATUS_SUCCESS`: Url retrieval is successful.
- `URL_RETRIEVAL_STATUS_ERROR`: Url retrieval is failed due to error.
- `URL_RETRIEVAL_STATUS_PAYWALL`: Url retrieval is failed because the content is behind paywall.
- `URL_RETRIEVAL_STATUS_UNSAFE`: Url retrieval is failed because the content is unsafe.

**continuationToken**: `string`

An optional opaque continuation token returned when `finish_reason` is `CONTINUATION`. Clients can pass this token in a subsequent [`GenerateContentRequest`](/api-reference/generate-content/generate-content#request-body) to continue generation.

### CitationMetadata {#Resource:CitationMetadata .hide-from-toc}

A collection of source attributions for a piece of content.

**Properties:**

**citationSources**: `CitationSource array`

Citations to sources for a specific response.

**startIndex**: `integer`

Optional. Start of segment of the response that is attributed to this source. Index indicates the start of the segment, measured in bytes.

**endIndex**: `integer`

Optional. End of the attributed segment, exclusive.

**uri**: `string`

Optional. URI that is attributed as a source for a portion of the text.

**license**: `string`

Optional. License for the GitHub project that is attributed as a source for segment. License info is required for code citations.

### HarmCategory {#Resource:HarmCategory .hide-from-toc}

**Possible values:**

- `HARM_CATEGORY_UNSPECIFIED`: Category is unspecified.
- `HARM_CATEGORY_HARASSMENT`: **Gemini** - Harassment content.
- `HARM_CATEGORY_HATE_SPEECH`: **Gemini** - Hate speech and content.
- `HARM_CATEGORY_SEXUALLY_EXPLICIT`: **Gemini** - Sexually explicit content.
- `HARM_CATEGORY_DANGEROUS_CONTENT`: **Gemini** - Dangerous content.
- `HARM_CATEGORY_JAILBREAK`: **Gemini** - Prompts attempting to bypass or subvert the model's safety guidelines (jailbreak attempts).

### ModalityTokenCount {#Resource:ModalityTokenCount .hide-from-toc}

Represents token counting info for a single modality.

**Properties:**

**modality**: `GenerativeLanguageModality`

The modality associated with this token count.

Possible values:

- `MODALITY_UNSPECIFIED`: Unspecified modality.
- `TEXT`: Plain text.
- `IMAGE`: Image.
- `VIDEO`: Video.
- `AUDIO`: Audio.
- `DOCUMENT`: Document, e.g. PDF.

**tokenCount**: `integer`

Number of tokens.

### SafetyRating {#Resource:SafetyRating .hide-from-toc}

Safety rating for a piece of content.

The safety rating contains the category of harm and the
harm probability level in that category for a piece of content.
Content is classified for safety across a number of
harm categories and the probability of the harm classification is included
here.

**Properties:**

**category**: required [`HarmCategory`](/api-reference/generate-content/generate-content#Resource:HarmCategory)

The category for this rating.

Possible values:

- `HARM_CATEGORY_UNSPECIFIED`: Category is unspecified.
- `HARM_CATEGORY_HARASSMENT`: **Gemini** - Harassment content.
- `HARM_CATEGORY_HATE_SPEECH`: **Gemini** - Hate speech and content.
- `HARM_CATEGORY_SEXUALLY_EXPLICIT`: **Gemini** - Sexually explicit content.
- `HARM_CATEGORY_DANGEROUS_CONTENT`: **Gemini** - Dangerous content.
- `HARM_CATEGORY_JAILBREAK`: **Gemini** - Prompts attempting to bypass or subvert the model's safety guidelines (jailbreak attempts).

**probability**: required `string enum`

The probability of harm for this content.

Possible values:

- `HARM_PROBABILITY_UNSPECIFIED`: Probability is unspecified.
- `NEGLIGIBLE`: Content has a negligible chance of being unsafe.
- `LOW`: Content has a low chance of being unsafe.
- `MEDIUM`: Content has a medium chance of being unsafe.
- `HIGH`: Content has a high chance of being unsafe.

**blocked**: `boolean`

Was this content blocked because of this rating?

### SafetySetting {#Resource:SafetySetting .hide-from-toc}

Safety setting, affecting the safety-blocking behavior.

Passing a safety setting for a category changes the allowed probability that
content is blocked.

**Properties:**

**category**: required [`HarmCategory`](/api-reference/generate-content/generate-content#Resource:HarmCategory)

The category for this setting.

Possible values:

- `HARM_CATEGORY_UNSPECIFIED`: Category is unspecified.
- `HARM_CATEGORY_HARASSMENT`: **Gemini** - Harassment content.
- `HARM_CATEGORY_HATE_SPEECH`: **Gemini** - Hate speech and content.
- `HARM_CATEGORY_SEXUALLY_EXPLICIT`: **Gemini** - Sexually explicit content.
- `HARM_CATEGORY_DANGEROUS_CONTENT`: **Gemini** - Dangerous content.
- `HARM_CATEGORY_JAILBREAK`: **Gemini** - Prompts attempting to bypass or subvert the model's safety guidelines (jailbreak attempts).

**threshold**: required `string enum`

Controls the probability threshold at which harm is blocked.

Possible values:

- `HARM_BLOCK_THRESHOLD_UNSPECIFIED`: Threshold is unspecified.
- `BLOCK_LOW_AND_ABOVE`: Content with NEGLIGIBLE will be allowed.
- `BLOCK_MEDIUM_AND_ABOVE`: Content with NEGLIGIBLE and LOW will be allowed.
- `BLOCK_ONLY_HIGH`: Content with NEGLIGIBLE, LOW, and MEDIUM will be allowed.
- `BLOCK_NONE`: All content will be allowed.
- `OFF`: Turn off the safety filter.

### ServiceTier {#Resource:ServiceTier .hide-from-toc}

**Possible values:**

- `unspecified`: Default service tier, which is standard.
- `standard`: Standard service tier.
- `flex`: Flex service tier.
- `priority`: Priority service tier.

### Content {#Resource:Content .hide-from-toc}

The base structured datatype containing multi-part content of a message.

A [`Content`](/api-reference/generate-content/generate-content#Resource:Content) includes a `role` field designating the producer of the [`Content`](/api-reference/generate-content/generate-content#Resource:Content)
and a `parts` field containing multi-part data that contains the content of
the message turn.

**Properties:**

**parts**: `Part array`

Ordered `Parts` that constitute a single message. Parts may have different MIME types.

**data**: `Union type`

Union field `data` can be only one of the following:

**text**: `string`

Inline text.

**inlineData**: `Blob`

Inline media bytes.

**mimeType**: `string`

The IANA standard MIME type of the source data. Examples of supported types:

- Images: image/png, image/jpeg, image/jpg, image/webp, image/heic, image/heif, image/gif, image/avif
- Audio: audio/*, video/audio/s16le, video/audio/wav
- Video: video/*
- Text: text/plain, text/html, text/css, text/javascript, text/x-typescript, text/csv, text/markdown, text/x-python, text/xml, text/rtf, video/text/timestamp
- Applications: application/x-javascript, application/x-typescript, application/x-python-code, application/json, application/x-ipynb+json, application/rtf, application/pdf For additional context, see [Supported file formats](/docs/file-input-methods#supported-content-types).

**data**: `string`

Raw bytes for media formats.

**displayName**: `string`

Optional. Specifies the name used to refer to this blob to the model (e.g. "my_blob.png"). Used as the blob reference identifier when `verbalization_mode` is set to `REFERENCE_ONLY`.

**functionCall**: `FunctionCall`

A predicted `FunctionCall` returned from the model that contains a string representing the `FunctionDeclaration.name` with the arguments and their values.

**name**: required `string`

The name of the function to call. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 128.

**id**: `string`

Optional. Unique identifier of the function call. If populated, the client to execute the `function_call` and return the response with the matching `id`.

**args**: `object`

Optional. The function parameters and values in JSON object format.

**functionResponse**: `FunctionResponse`

The result output of a `FunctionCall` that contains a string representing the `FunctionDeclaration.name` and a structured JSON object containing any output from the function is used as context to the model.

**name**: required `string`

The name of the function to call. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 128.

**response**: required `object`

The function response in JSON object format. Callers can use any keys of their choice that fit the function's syntax to return the function output, e.g. "output", "result", etc. In particular, if the function call failed to execute, the response can have an "error" key to return error details to the model. Multimedia can be included by using a subobject containing a single "$ref" key whose value is the `inline_data.display_name` or `file_data.display_name` of a `FunctionResponsePart` holding the multimedia. See [Multimodal function responses](/docs/function-calling#multimodal).

**id**: `string`

Optional. The identifier of the function call this response is for. Populated by the client to match the corresponding function call `id`.

**parts**: `FunctionResponsePart array`

Optional. Ordered `Parts` that constitute a function response. Parts may have different IANA MIME types.

**data**: `Union type`

The data of the function response part.

Union field `data` can be only one of the following:

**inlineData**: `FunctionResponseBlob`

Inline media bytes.

**mimeType**: `string`

The IANA standard MIME type of the source data. Examples:

- image/png
- image/jpeg

If an unsupported MIME type is provided, an error will be returned. For a complete list of supported types, see [Supported file formats](/docs/file-input-methods#supported-content-types).

**data**: `string`

Raw bytes for media formats.

**displayName**: `string`

Optional. Display name of the blob. Used to provide a label or filename to distinguish blobs, and to reference the blob from `FunctionResponse.response` (for example, via `{"$ref": "DISPLAY_NAME"}`).

**fileData**: `FunctionResponseFileData`

URI based data.

**fileUri**: required `string`

URI.

**mimeType**: `string`

The IANA standard MIME type of the source data. If an unsupported MIME type is provided, an error will be returned. For a complete list of supported types, see [Multimodal function responses](/docs/function-calling#multimodal) and [Supported file formats](/docs/file-input-methods#supported-content-types).

**displayName**: `string`

Optional. Display name of the file. Used to provide a label or filename to distinguish file data, and to reference the file from `FunctionResponse.response` (for example, via `{"$ref": "DISPLAY_NAME"}`).

**metadata**: `Union type`

Controls extra preprocessing of data. Set this when `inline_data` or `file_data` is present to configure per-part static media preprocessing.

Union field `metadata` can be only one of the following:

**videoMetadata**: `VideoMetadata`

Optional. Video metadata. The metadata should only be specified while the video data is presented in inline_data or file_data.

**startOffset**: `string`

Optional. The start offset of the video.

**endOffset**: `string`

Optional. The end offset of the video.

**fps**: `number`

Optional. The frame rate of the video sent to the model. If not specified, the default value will be 1.0. The fps range is (0.0, 24.0].

**contentLayers**: `string enum array`

Optional. Content layers to return. If empty, defaults to [FRAMES, AUDIO].

Possible values:

- `CONTENT_LAYER_UNSPECIFIED`: Default value.
- `FRAMES`: Extract video frames.
- `AUDIO`: Extract audio track.
- `TRANSCRIPT`: Extract audio transcript.

**documentMetadata**: `DocumentMetadata`

Optional. Document metadata. The metadata should only be specified while the document data is presented in inline_data or file_data.

**startPage**: `integer`

Optional. 1-indexed inclusive start page.

**endPage**: `integer`

Optional. 1-indexed inclusive end page.

**contentLayers**: `string enum array`

Optional. Content layers to return. If empty, defaults to [PAGE_IMAGE] when DocumentMetadata is set. When DocumentMetadata is not set, default document processing is used (for example, page images for PDFs).

Possible values:

- `CONTENT_LAYER_UNSPECIFIED`: Default value.
- `PAGE_IMAGE`: Rendered page images.
- `PAGE_TEXT`: Extracted page text.

**spreadsheetMetadata**: `SpreadsheetMetadata`

Optional. Spreadsheet metadata. The metadata should only be specified while the spreadsheet data is presented in inline_data or file_data.

**visibleCells**: `string`

Optional. The range of cells to extract, in A1 notation (e.g. "A1:D10"). If not set, the full occupied area of the sheet is used.

**sheetIndex**: `integer`

Optional. The 1-indexed index of the sheet to extract, in workbook order. If not set, all sheets are extracted.

**contentLayers**: `string enum array`

Optional. Content layers to return. If empty, defaults to [DATA, FORMULAS] when SpreadsheetMetadata is set.

Possible values:

- `CONTENT_LAYER_UNSPECIFIED`: Default value.
- `DATA`: Cell values, merges, and formats.
- `FORMULAS`: Formula expressions and their computed results.
- `VISUAL`: A rendered image of the sheet.

**audioMetadata**: `AudioMetadata`

Optional. Audio metadata. The metadata should only be specified while the audio data is presented in inline_data or file_data.

**startOffset**: `string`

Optional. The start offset of the audio, relative to the start of the audio stream.

**endOffset**: `string`

Optional. The end offset of the audio, relative to the start of the audio stream.

**mediaProcessing**: `string enum`

Optional. How the model processes this part's media for understanding. Only meaningful for video parts (`inline_data` or `file_data` with video mime). Non-video parts ignore this field.

Possible values:

- `MEDIA_PROCESSING_UNSPECIFIED`: Defaults to model-specific processing.
- `STATIC`: Fixed-rate frame extraction. All frames placed in context.
- `AGENTIC`: Model-driven dynamic navigation. Recommended for most use cases.
- `AUTO`: The server picks STATIC or AGENTIC for each video based on its duration. Short videos are processed statically and long videos agentically.

**mediaResolution**: `MediaResolution`

Optional. Media resolution for the input media.

**value**: `Union type`

The media resolution level.

Union field `value` can be only one of the following:

**level**: `string enum`

The tokenization quality used for given media.

Possible values:

- `MEDIA_RESOLUTION_UNSPECIFIED`: Media resolution has not been set.
- `MEDIA_RESOLUTION_LOW`: Media resolution set to low.
- `MEDIA_RESOLUTION_MEDIUM`: Media resolution set to medium.
- `MEDIA_RESOLUTION_HIGH`: Media resolution set to high.
- `MEDIA_RESOLUTION_ULTRA_HIGH`: Media resolution set to ultra high.

**willContinue**: `boolean`

Optional. Signals that function call continues, and more responses will be returned, turning the function call into a generator. Is only applicable to NON_BLOCKING function calls, is ignored otherwise. If set to false, future responses will not be considered. It is allowed to return empty `response` with `will_continue=False` to signal that the function call is finished. This may still trigger the model generation. To avoid triggering the generation and finish the function call, additionally set `scheduling` to `SILENT`.

**scheduling**: `string enum`

Optional. Specifies how the response should be scheduled in the conversation. Only applicable to NON_BLOCKING function calls, is ignored otherwise. Defaults to WHEN_IDLE.

Possible values:

- `SCHEDULING_UNSPECIFIED`: This value is unused.
- `SILENT`: Only add the result to the conversation context, do not interrupt or trigger generation.
- `WHEN_IDLE`: Add the result to the conversation context, and prompt to generate output without interrupting ongoing generation.
- `INTERRUPT`: Add the result to the conversation context, interrupt ongoing generation and prompt to generate output.

**fileData**: `FileData`

URI based data.

**fileUri**: required `string`

URI.

**mimeType**: `string`

Optional. The IANA standard MIME type of the source data.

**displayName**: `string`

Optional. Specifies the name used to refer to this file to the model (e.g. "my_file.pdf"). Used as the file reference identifier when `verbalization_mode` is set to `REFERENCE_ONLY`.

**executableCode**: `ExecutableCode`

Code generated by the model that is meant to be executed.

**language**: required `string enum`

Programming language of the `code`.

Possible values:

- `LANGUAGE_UNSPECIFIED`: Unspecified language. This value should not be used.
- `PYTHON`: Python >= 3.10, with numpy and simpy available. Python is the default language.

**code**: required `string`

The code to be executed.

**id**: `string`

Optional. Unique identifier of the `ExecutableCode` part. The server returns the `CodeExecutionResult` with the matching `id`.

**codeExecutionResult**: `CodeExecutionResult`

Result of executing the `ExecutableCode`.

**outcome**: required `string enum`

Outcome of the code execution.

Possible values:

- `OUTCOME_UNSPECIFIED`: Unspecified status. This value should not be used.
- `OUTCOME_OK`: Code execution completed successfully. `output` contains the stdout, if any.
- `OUTCOME_FAILED`: Code execution failed. `output` contains the stderr and stdout, if any.
- `OUTCOME_DEADLINE_EXCEEDED`: Code execution ran for too long, and was cancelled. There may or may not be a partial `output` present.

**id**: `string`

Optional. The identifier of the `ExecutableCode` part this result is for. Only populated if the corresponding `ExecutableCode` has an id.

**output**: `string`

Optional. Contains stdout when code execution is successful, stderr or other description otherwise.

**toolCall**: `ToolCall`

Server-side tool call. This field is populated when the model predicts a tool invocation that should be executed on the server. The client is expected to echo this message back to the API.

**toolType**: required `ToolType`

The type of tool that was called.

Possible values:

- `TOOL_TYPE_UNSPECIFIED`: Unspecified tool type.
- `GOOGLE_SEARCH_WEB`: Google search tool, maps to Tool.google_search.search_types.web_search.
- `GOOGLE_SEARCH_IMAGE`: Image search tool, maps to Tool.google_search.search_types.image_search.
- `URL_CONTEXT`: URL context tool, maps to Tool.url_context.
- `GOOGLE_MAPS`: Google maps tool, maps to Tool.google_maps.
- `FILE_SEARCH`: File search tool, maps to Tool.file_search.
- `MEDIA_PROCESSING`: Media processing tool types (e.g. video, audio, etc.), maps to invisible tools used for multimodal understanding like GOOGLE_UNDERSTANDING_VIDEO.

**id**: `string`

Optional. Unique identifier of the tool call. The server returns the tool response with the matching `id`.

**toolName**: `string`

Optional. The name of the tool that was called.

**args**: `object`

Optional. The tool call arguments. Example: {"arg1" : "value1", "arg2" : "value2" , ...}

**toolResponse**: `ToolResponse`

The output from a server-side `ToolCall` execution. This field is populated by the client with the results of executing the corresponding `ToolCall`.

**toolType**: required `ToolType`

The type of tool that was called, matching the `tool_type` in the corresponding `ToolCall`.

Possible values:

- `TOOL_TYPE_UNSPECIFIED`: Unspecified tool type.
- `GOOGLE_SEARCH_WEB`: Google search tool, maps to Tool.google_search.search_types.web_search.
- `GOOGLE_SEARCH_IMAGE`: Image search tool, maps to Tool.google_search.search_types.image_search.
- `URL_CONTEXT`: URL context tool, maps to Tool.url_context.
- `GOOGLE_MAPS`: Google maps tool, maps to Tool.google_maps.
- `FILE_SEARCH`: File search tool, maps to Tool.file_search.
- `MEDIA_PROCESSING`: Media processing tool types (e.g. video, audio, etc.), maps to invisible tools used for multimodal understanding like GOOGLE_UNDERSTANDING_VIDEO.

**id**: `string`

Optional. The identifier of the tool call this response is for.

**response**: `object`

Optional. The tool response.

**metadata**: `Union type`

Controls extra preprocessing of data. Set this when `inline_data` or `file_data` is present to configure per-part static media preprocessing.

Union field `metadata` can be only one of the following:

**videoMetadata**: `VideoMetadata`

Optional. Video metadata. The metadata should only be specified while the video data is presented in inline_data or file_data.

**startOffset**: `string`

Optional. The start offset of the video.

**endOffset**: `string`

Optional. The end offset of the video.

**fps**: `number`

Optional. The frame rate of the video sent to the model. If not specified, the default value will be 1.0. The fps range is (0.0, 24.0].

**contentLayers**: `string enum array`

Optional. Content layers to return. If empty, defaults to [FRAMES, AUDIO].

Possible values:

- `CONTENT_LAYER_UNSPECIFIED`: Default value.
- `FRAMES`: Extract video frames.
- `AUDIO`: Extract audio track.
- `TRANSCRIPT`: Extract audio transcript.

**documentMetadata**: `DocumentMetadata`

Optional. Document metadata. The metadata should only be specified while the document data is presented in inline_data or file_data.

**startPage**: `integer`

Optional. 1-indexed inclusive start page.

**endPage**: `integer`

Optional. 1-indexed inclusive end page.

**contentLayers**: `string enum array`

Optional. Content layers to return. If empty, defaults to [PAGE_IMAGE] when DocumentMetadata is set. When DocumentMetadata is not set, default document processing is used (for example, page images for PDFs).

Possible values:

- `CONTENT_LAYER_UNSPECIFIED`: Default value.
- `PAGE_IMAGE`: Rendered page images.
- `PAGE_TEXT`: Extracted page text.

**spreadsheetMetadata**: `SpreadsheetMetadata`

Optional. Spreadsheet metadata. The metadata should only be specified while the spreadsheet data is presented in inline_data or file_data.

**visibleCells**: `string`

Optional. The range of cells to extract, in A1 notation (e.g. "A1:D10"). If not set, the full occupied area of the sheet is used.

**sheetIndex**: `integer`

Optional. The 1-indexed index of the sheet to extract, in workbook order. If not set, all sheets are extracted.

**contentLayers**: `string enum array`

Optional. Content layers to return. If empty, defaults to [DATA, FORMULAS] when SpreadsheetMetadata is set.

Possible values:

- `CONTENT_LAYER_UNSPECIFIED`: Default value.
- `DATA`: Cell values, merges, and formats.
- `FORMULAS`: Formula expressions and their computed results.
- `VISUAL`: A rendered image of the sheet.

**audioMetadata**: `AudioMetadata`

Optional. Audio metadata. The metadata should only be specified while the audio data is presented in inline_data or file_data.

**startOffset**: `string`

Optional. The start offset of the audio, relative to the start of the audio stream.

**endOffset**: `string`

Optional. The end offset of the audio, relative to the start of the audio stream.

**thought**: `boolean`

Optional. Indicates if the part is thought from the model.

**thoughtSignature**: `string`

Optional. An opaque signature for the thought so it can be reused in subsequent requests.

**partMetadata**: `object`

Custom metadata associated with the Part. Agents using genai.Part as content representation may need to keep track of the additional information. For example it can be name of a file/source from which the Part originates or a way to multiplex multiple Part streams.

**mediaResolution**: `MediaResolution`

Optional. Media resolution for the input media.

**value**: `Union type`

The media resolution level.

Union field `value` can be only one of the following:

**level**: `string enum`

The tokenization quality used for given media.

Possible values:

- `MEDIA_RESOLUTION_UNSPECIFIED`: Media resolution has not been set.
- `MEDIA_RESOLUTION_LOW`: Media resolution set to low.
- `MEDIA_RESOLUTION_MEDIUM`: Media resolution set to medium.
- `MEDIA_RESOLUTION_HIGH`: Media resolution set to high.
- `MEDIA_RESOLUTION_ULTRA_HIGH`: Media resolution set to ultra high.

**mediaProcessing**: `string enum`

Optional. How the model processes this part's media for understanding. Only meaningful for video parts (`inline_data` or `file_data` with video mime). Non-video parts ignore this field.

Possible values:

- `MEDIA_PROCESSING_UNSPECIFIED`: Defaults to model-specific processing.
- `STATIC`: Fixed-rate frame extraction. All frames placed in context.
- `AGENTIC`: Model-driven dynamic navigation. Recommended for most use cases.
- `AUTO`: The server picks STATIC or AGENTIC for each video based on its duration. Short videos are processed statically and long videos agentically.

**audioTranscription**: `AudioTranscription`

Optional. Audio (input or output) transcription. This is only set when this Part contains audio data.

**text**: required `string`

The transcription text of this audio segment.

**speakerLabel**: `string`

Optional. A label identifying the speaker of this audio segment (e.g. "spk_1", "spk_2"). Present when diarization is set.

**words**: `WordInfo array`

Optional. Detailed word-level transcriptions and timing details. Present when word_timestamp is set.

**word**: required `string`

Transcript of the word.

**startOffset**: `string`

Optional. Start offset in time of the word relative to the start of the audio.

**endOffset**: `string`

Optional. End offset in time of the word relative to the start of the audio.

**languageCode**: `string`

Optional. Represents the [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code of the detected language for this audio segment (e.g. "en", "es"). Populated automatically in `VERBATIM` transcription mode.

**speechMetadata**: `SpeechMetadata`

Optional. Metadata applied to text parts to customize how they should be spoken or synthesized, such as specifying speaker identity or speaking style.

**speaker**: `string`

Optional. Optional speaker name for multi-speaker synthesis.

**style**: `string`

Optional. Optional style instruction for the speech synthesis.

**imageMetadata**: `ImageMetadata`

Optional. Metadata describing how the model uses an input image. Only valid on parts that contain an image.

**referenceType**: `string enum`

Optional. How the model uses this image.

Possible values:

- `REFERENCE_TYPE_UNSPECIFIED`: Default value. No masked-editing role is assigned to the image.
- `BASE_IMAGE`: The image to edit; the mask is applied to it. At most one per turn. If no image is marked, the model selects the image to edit.
- `MASK`: A mask over the base image. White pixels mark the area to edit. Exactly one per masked edit; must match the base image's size.

**role**: `string`

Optional. The producer of the content. Must be either 'user' or 'model'. Useful to set for multi-turn conversations, otherwise can be left blank or unset.

### Schema {#Resource:Schema .hide-from-toc}

The [`Schema`](/api-reference/generate-content/generate-content#Resource:Schema) object allows the definition of input and output data types.
These types can be objects, but also primitives and arrays.
Represents a select subset of an [OpenAPI 3.0 schema
object](https://spec.openapis.org/oas/v3.0.3#schema).

**Properties:**

**type**: required `Type`

Data type.

Possible values:

- `TYPE_UNSPECIFIED`: Not specified, should not be used.
- `STRING`: String type.
- `NUMBER`: Number type.
- `INTEGER`: Integer type.
- `BOOLEAN`: Boolean type.
- `ARRAY`: Array type.
- `OBJECT`: Object type.
- `NULL`: Null type.

**format**: `string`

Optional. The format of the data. Any value is allowed, but most do not trigger any special functionality.

**title**: `string`

Optional. The title of the schema.

**description**: `string`

Optional. A brief description of the parameter. This could contain examples of use. Parameter description may be formatted as Markdown.

**nullable**: `boolean`

Optional. Indicates if the value may be null.

**enum**: `string array`

Optional. Possible values of the element of Type.STRING with enum format. For example we can define an Enum Direction as : {type:STRING, format:enum, enum:["EAST", NORTH", "SOUTH", "WEST"]}

**items**: [`Schema`](/api-reference/generate-content/generate-content#Resource:Schema)

Optional. Schema of the elements of Type.ARRAY.

**maxItems**: `string`

Optional. Maximum number of the elements for Type.ARRAY.

**minItems**: `string`

Optional. Minimum number of the elements for Type.ARRAY.

**properties**: `object`

Optional. Properties of Type.OBJECT.

**required**: `string array`

Optional. Required properties of Type.OBJECT.

**minProperties**: `string`

Optional. Minimum number of the properties for Type.OBJECT.

**maxProperties**: `string`

Optional. Maximum number of the properties for Type.OBJECT.

**minimum**: `number`

Optional. SCHEMA FIELDS FOR TYPE INTEGER and NUMBER Minimum value of the Type.INTEGER and Type.NUMBER

**maximum**: `number`

Optional. Maximum value of the Type.INTEGER and Type.NUMBER

**minLength**: `string`

Optional. SCHEMA FIELDS FOR TYPE STRING Minimum length of the Type.STRING

**maxLength**: `string`

Optional. Maximum length of the Type.STRING

**pattern**: `string`

Optional. Pattern of the Type.STRING to restrict a string to a regular expression.

**example**: `object`

Optional. Example of the object. Will only populated when the object is the root.

**anyOf**: [`Schema`](/api-reference/generate-content/generate-content#Resource:Schema) `array`

Optional. The value should be validated against any (one or more) of the subschemas in the list.

**propertyOrdering**: `string array`

Optional. The order of the properties. Not a standard field in open api spec. Used to determine the order of the properties in the response.

**default**: `object`

Optional. Default value of the field. Per JSON Schema, this field is intended for documentation generators and doesn't affect validation. Thus it's included here and ignored so that developers who send schemas with a `default` field don't get unknown-field errors.

### Tool {#Resource:Tool .hide-from-toc}

Tool details that the model may use to generate response.

A [`Tool`](/api-reference/generate-content/generate-content#Resource:Tool) is a piece of code that enables the system to interact with
external systems to perform an action, or set of actions, outside of
knowledge and scope of the model.

**Properties:**

**functionDeclarations**: `FunctionDeclaration array`

Optional. A list of `FunctionDeclarations` available to the model that can be used for function calling. The model or system does not execute the function. Instead the defined function may be returned as a FunctionCall with arguments to the client side for execution. The model may decide to call a subset of these functions by populating FunctionCall in the response. The next conversation turn may contain a FunctionResponse with the Content.role "function" generation context for the next model turn.

**name**: required `string`

The name of the function. Must be a-z, A-Z, 0-9, or contain underscores, colons, dots, and dashes, with a maximum length of 128.

**description**: required `string`

A brief description of the function.

**parameters**: [`Schema`](/api-reference/generate-content/generate-content#Resource:Schema)

Optional. Describes the parameters to this function. Reflects the Open API 3.03 Parameter Object string Key: the name of the parameter. Parameter names are case sensitive. Schema Value: the Schema defining the type used for the parameter.

**parametersJsonSchema**: `object`

Optional. Describes the parameters to the function in JSON Schema format. The schema must describe an object where the properties are the parameters to the function. For example: `{ "type": "object", "properties": { "name": { "type": "string" }, "age": { "type": "integer" } }, "additionalProperties": false, "required": ["name", "age"], "propertyOrdering": ["name", "age"] }` This field is mutually exclusive with `parameters`.

**response**: [`Schema`](/api-reference/generate-content/generate-content#Resource:Schema)

Optional. Describes the output from this function in JSON Schema format. Reflects the Open API 3.03 Response Object. The Schema defines the type used for the response value of the function.

**responseJsonSchema**: `object`

Optional. Describes the output from this function in JSON Schema format. The value specified by the schema is the response value of the function. This field is mutually exclusive with `response`.

**behavior**: `string enum`

Optional. Specifies the function Behavior. Currently only supported by the BidiGenerateContent method.

Possible values:

- `UNSPECIFIED`: This value is unused.
- `BLOCKING`: If set, the system will wait to receive the function response before continuing the conversation.
- `NON_BLOCKING`: If set, the system will not wait to receive the function response. Instead, it will attempt to handle function responses as they become available while maintaining the conversation between the user and the model.

**googleSearchRetrieval**: `GoogleSearchRetrieval`

Optional. Retrieval tool that is powered by Google search.

**dynamicRetrievalConfig**: `DynamicRetrievalConfig`

Specifies the dynamic retrieval configuration for the given source.

**mode**: `string enum`

The mode of the predictor to be used in dynamic retrieval.

Possible values:

- `MODE_UNSPECIFIED`: Always trigger retrieval.
- `MODE_DYNAMIC`: Run retrieval only when system decides it is necessary.

**dynamicThreshold**: `number`

The threshold to be used in dynamic retrieval. If not set, a system default value is used.

**codeExecution**: `CodeExecution`

Optional. Enables the model to execute code as part of generation.

**googleSearch**: `GoogleSearch`

Optional. GoogleSearch tool type. Tool to support Google Search in Model. Powered by Google.

**timeRangeFilter**: `Interval`

Optional. Filter search results to a specific time range. If customers set a start time, they must set an end time (and vice versa).

**startTime**: `string`

Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.

**endTime**: `string`

Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.

**searchTypes**: `SearchTypes`

Optional. The set of search types to enable. If not set, web search is enabled by default.

**webSearch**: `WebSearch`

Optional. Enables web search. Only text results are returned.

**imageSearch**: `ImageSearch`

Optional. Enables image search. Image bytes are returned.

**computerUse**: `ComputerUse`

Optional. Tool to support the model interacting directly with the computer. If enabled, it automatically populates computer-use specific Function Declarations.

**environment**: required `string enum`

The environment being operated.

Possible values:

- `ENVIRONMENT_UNSPECIFIED`: Defaults to browser.
- `ENVIRONMENT_BROWSER`: Operates in a web browser.
- `ENVIRONMENT_MOBILE`: Operates in a mobile environment.
- `ENVIRONMENT_DESKTOP`: Operates in a desktop environment.

**excludedPredefinedFunctions**: `string array`

Optional. By default, predefined functions are included in the final model call. Some of them can be explicitly excluded from being automatically included. This can serve two purposes: 1. Using a more restricted / different action space. 2. Improving the definitions / instructions of predefined functions.

**enablePromptInjectionDetection**: `boolean`

Optional. Whether enable the prompt injection detection check on computer-use request.

**disabledSafetyPolicies**: `string enum array`

Optional. Disabled safety policies for computer use.

Possible values:

- `SAFETY_POLICY_UNSPECIFIED`: Unspecified safety policy.
- `FINANCIAL_TRANSACTIONS`: Safety policy for financial transactions.
- `SENSITIVE_DATA_MODIFICATION`: Safety policy for sensitive data modification.
- `COMMUNICATION_TOOL`: Safety policy for communication tools (e.g. Gmail, Chat, Meet).
- `ACCOUNT_CREATION`: Safety policy for account creation.
- `DATA_MODIFICATION`: Safety policy for data modification.
- `USER_CONSENT_MANAGEMENT`: Safety policy for user consent management.
- `LEGAL_TERMS_AND_AGREEMENTS`: Safety policy for legal terms and agreements.

**urlContext**: `UrlContext`

Optional. Tool to support URL context retrieval.

**fileSearch**: `FileSearch`

Optional. FileSearch tool type. Tool to retrieve knowledge from Semantic Retrieval corpora.

**fileSearchStoreNames**: required `string array`

The names of the file_search_stores to retrieve from. Example: `fileSearchStores/my-file-search-store-123`

**topK**: `integer`

Optional. The number of semantic retrieval chunks to retrieve.

**metadataFilter**: `string`

Optional. Metadata filter to apply to the semantic retrieval documents and chunks.

**mcpServers**: `McpServer array`

Optional. MCP Servers to connect to.

**transport**: `Union type`

The transport to use to connect to the MCPServer.

Union field `transport` can be only one of the following:

**streamableHttpTransport**: `StreamableHttpTransport`

A transport that can stream HTTP requests and responses.

**url**: `string`

The full URL for the MCPServer endpoint. Example: "https://api.example.com/mcp"

**headers**: `object`

Optional: Fields for authentication headers, timeouts, etc., if needed.

**timeout**: `string`

HTTP timeout for regular operations.

**sseReadTimeout**: `string`

Timeout for SSE read operations.

**terminateOnClose**: `boolean`

Whether to close the client session when the transport closes.

**name**: `string`

The name of the MCPServer.

**googleMaps**: `GoogleMaps`

Optional. Tool that allows grounding the model's response with geospatial context related to the user's query.

**enableWidget**: `boolean`

Optional. Whether to return a widget context token in the GroundingMetadata of the response. Developers can use the widget context token to render a Google Maps widget with geospatial context related to the places that the model references in the response.
