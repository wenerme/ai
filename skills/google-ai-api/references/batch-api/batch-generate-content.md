> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Creating a content generation batch

`POST` `https://generativelanguage.googleapis.com/v1beta/models/{model}:batchGenerateContent`

Enqueues a batch of `GenerateContent` requests for batch processing.

## Parameters {#parameters .hide-from-toc}

**model**: required `string`

The model ID, for example `gemini-2.5-flash`. Forms the resource name `models/{model}`.

## Request Body {#request-body .hide-from-toc}

**batch**: required [`GenerateContentBatch`](/api-reference/batch-api/batch-generate-content#Resource:GenerateContentBatch)

The batch to create.

**Example request** {.example-heading}

REST

```sh
curl -X POST "https://generativelanguage.googleapis.com/v1beta/models/$MODEL_ID:batchGenerateContent" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
  "batch": {
    "model": "string",
    "displayName": "string",
    "inputConfig": {
      "fileName": "string"
    }
  }
}'
```

## Response {#response .hide-from-toc}

**error**: `Status`

The error result of the operation in case of failure or cancellation.

**code**: `integer`

The status code, which should be an enum value of google.rpc.Code.

**message**: `string`

A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.

**details**: `object array`

A list of messages that carry the error details. There is a common set of message types for APIs to use.

**response**: `BatchGenerateContentResponse`

**output**: `GenerateContentBatchOutput`

Output only. The output of the batch request.

**output**: `Union type`

The output of the batch request.

Union field `output` can be only one of the following:

**responsesFile**: `string`

Output only. The file ID of the file containing the responses. The file will be a JSONL file with a single response per line. The responses will be `GenerateContentResponse` messages formatted as JSON. The responses will be written in the same order as the input requests.

**inlinedResponses**: `InlinedResponses`

Output only. The responses to the requests in the batch. Returned when the batch was built using inlined requests. The responses will be in the same order as the input requests.

**inlinedResponses**: `InlinedResponse array`

Output only. The responses to the requests in the batch.

**output**: `Union type`

The output of the request.

Union field `output` can be only one of the following:

**error**: `Status`

Output only. The error encountered while processing the request.

**code**: `integer`

The status code, which should be an enum value of google.rpc.Code.

**message**: `string`

A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.

**details**: `object array`

A list of messages that carry the error details. There is a common set of message types for APIs to use.

**response**: `GenerateContentResponse`

Output only. The response to the request.

**candidates**: `Candidate array`

Candidate responses from the model.

**index**: `integer`

Output only. Index of the candidate in the list of response candidates.

**content**: `Content`

Output only. Generated content returned from the model.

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

**safetyRatings**: `SafetyRating array`

List of ratings for the safety of a response candidate. There is at most one rating per category.

**category**: required `HarmCategory`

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

**citationMetadata**: `CitationMetadata`

Output only. Citation information for model-generated candidate. This field may be populated with recitation information for any text included in the `content`. These are passages that are "recited" from copyrighted material in the foundational LLM's training data.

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

**content**: `Content`

Grounding source content that makes up this attribution.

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

An optional opaque continuation token returned when `finish_reason` is `CONTINUATION`. Clients can pass this token in a subsequent `GenerateContentRequest` to continue generation.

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

**safetyRatings**: `SafetyRating array`

Ratings for safety of the prompt. There is at most one rating per category.

**category**: required `HarmCategory`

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

**promptTokensDetails**: `ModalityTokenCount array`

Output only. List of modalities that were processed in the request input.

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

**cacheTokensDetails**: `ModalityTokenCount array`

Output only. List of modalities of the cached content in the request input.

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

**candidatesTokensDetails**: `ModalityTokenCount array`

Output only. List of modalities that were returned in the response.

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

**toolUsePromptTokensDetails**: `ModalityTokenCount array`

Output only. List of modalities that were processed for tool-use request inputs.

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

**serviceTier**: [`ServiceTier`](/api-reference/batch-api/batch-generate-content#Resource:ServiceTier)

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

**metadata**: `object`

Output only. The metadata associated with the request.

**name**: `string`

The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.

**metadata**: [`GenerateContentBatch`](/api-reference/batch-api/batch-generate-content#Resource:GenerateContentBatch)

**done**: `boolean`

If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.

**Example response** {.example-heading}

```json
{
  "error": {
    "code": 0,
    "message": "string",
    "details": [
      {}
    ]
  },
  "response": {
    "output": {
      "responsesFile": "string",
      "inlinedResponses": {
        "inlinedResponses": [
          {
            "error": "...",
            "response": "...",
            "metadata": "..."
          }
        ]
      }
    }
  },
  "name": "string",
  "metadata": {
    "model": "string",
    "displayName": "string",
    "inputConfig": {
      "fileName": "string",
      "requests": {
        "requests": [
          {
            "request": "...",
            "metadata": "..."
          }
        ]
      }
    },
    "name": "string",
    "output": {
      "responsesFile": "string",
      "inlinedResponses": {
        "inlinedResponses": [
          {
            "error": "...",
            "response": "...",
            "metadata": "..."
          }
        ]
      }
    },
    "createTime": "string",
    "endTime": "string",
    "updateTime": "string",
    "batchStats": {
      "requestCount": "string",
      "successfulRequestCount": "string",
      "failedRequestCount": "string",
      "pendingRequestCount": "string"
    },
    "state": "BATCH_STATE_UNSPECIFIED",
    "priority": "string"
  },
  "done": true
}
```

## Resources {#resources .hide-from-toc}

### GenerateContentBatch {#Resource:GenerateContentBatch .hide-from-toc}

A resource representing a batch of `GenerateContent` requests.

**Properties:**

**model**: required `string`

The name of the `Model` to use for generating the completion. Format: `models/{model}`.

**displayName**: required `string`

The user-defined name of this batch.

**inputConfig**: required `InputConfig`

Input configuration of the instances on which batch processing are performed.

**source**: required `Union type`

The source of the input.

Union field `source` can be only one of the following:

**fileName**: `string`

The name of the `File` containing the input requests.

**requests**: `InlinedRequests`

The requests to be processed in the batch.

**requests**: required `InlinedRequest array`

The requests to be processed in the batch.

**request**: required `GenerateContentRequest`

The request to be processed in the batch.

**model**: required `string`

The name of the `Model` to use for generating the completion. Format: `models/{model}`.

**contents**: required `Content array`

The content of the current conversation with the model. For single-turn queries, this is a single instance. For multi-turn queries like [chat](/docs/text-generation#multi-turn-conversations), this is a repeated field that contains the conversation history and the latest request.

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

**systemInstruction**: `Content`

Optional. Developer set [system instruction(s)](/docs/text-generation#system-instructions). Currently, text only.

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

**tools**: `Tool array`

Optional. A list of `Tools` the `Model` may use to generate the next response. A `Tool` is a piece of code that enables the system to interact with external systems to perform an action, or set of actions, outside of knowledge and scope of the `Model`. Supported `Tool`s are `Function` and `code_execution`. Refer to the [Function calling](/docs/function-calling) and the [Code execution](/docs/code-execution) guides to learn more.

**functionDeclarations**: `FunctionDeclaration array`

Optional. A list of `FunctionDeclarations` available to the model that can be used for function calling. The model or system does not execute the function. Instead the defined function may be returned as a FunctionCall with arguments to the client side for execution. The model may decide to call a subset of these functions by populating FunctionCall in the response. The next conversation turn may contain a FunctionResponse with the Content.role "function" generation context for the next model turn.

**name**: required `string`

The name of the function. Must be a-z, A-Z, 0-9, or contain underscores, colons, dots, and dashes, with a maximum length of 128.

**description**: required `string`

A brief description of the function.

**parameters**: `Schema`

Optional. Describes the parameters to this function. Reflects the Open API 3.03 Parameter Object string Key: the name of the parameter. Parameter names are case sensitive. Schema Value: the Schema defining the type used for the parameter.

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

**items**: `Schema`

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

**anyOf**: `Schema array`

Optional. The value should be validated against any (one or more) of the subschemas in the list.

**propertyOrdering**: `string array`

Optional. The order of the properties. Not a standard field in open api spec. Used to determine the order of the properties in the response.

**default**: `object`

Optional. Default value of the field. Per JSON Schema, this field is intended for documentation generators and doesn't affect validation. Thus it's included here and ignored so that developers who send schemas with a `default` field don't get unknown-field errors.

**parametersJsonSchema**: `object`

Optional. Describes the parameters to the function in JSON Schema format. The schema must describe an object where the properties are the parameters to the function. For example: `{ "type": "object", "properties": { "name": { "type": "string" }, "age": { "type": "integer" } }, "additionalProperties": false, "required": ["name", "age"], "propertyOrdering": ["name", "age"] }` This field is mutually exclusive with `parameters`.

**response**: `Schema`

Optional. Describes the output from this function in JSON Schema format. Reflects the Open API 3.03 Response Object. The Schema defines the type used for the response value of the function.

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

**items**: `Schema`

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

**anyOf**: `Schema array`

Optional. The value should be validated against any (one or more) of the subschemas in the list.

**propertyOrdering**: `string array`

Optional. The order of the properties. Not a standard field in open api spec. Used to determine the order of the properties in the response.

**default**: `object`

Optional. Default value of the field. Per JSON Schema, this field is intended for documentation generators and doesn't affect validation. Thus it's included here and ignored so that developers who send schemas with a `default` field don't get unknown-field errors.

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

**toolConfig**: `ToolConfig`

Optional. Tool configuration for any `Tool` specified in the request. Refer to the [Function calling guide](/docs/function-calling#function_calling_modes) for a usage example.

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

Optional. If true, the API response will include the server-side tool calls and responses within the `Content` message. This allows clients to observe the server's tool interactions.

**safetySettings**: `SafetySetting array`

Optional. A list of unique `SafetySetting` instances for blocking unsafe content. This will be enforced on the `GenerateContentRequest.contents` and `GenerateContentResponse.candidates`. There should not be more than one setting for each `SafetyCategory` type. The API will block any contents and responses that fail to meet the thresholds set by these settings. This list overrides the default settings for each `SafetyCategory` specified in the safety_settings. If there is no `SafetySetting` for a given `SafetyCategory` provided in the list, the API will use the default safety setting for that category. Harm categories HARM_CATEGORY_HATE_SPEECH, HARM_CATEGORY_SEXUALLY_EXPLICIT, HARM_CATEGORY_DANGEROUS_CONTENT, HARM_CATEGORY_HARASSMENT, HARM_CATEGORY_CIVIC_INTEGRITY, HARM_CATEGORY_JAILBREAK are supported. Refer to the [guide](/docs/safety-settings) for detailed information on available safety settings. Also refer to the [Safety guidance](/docs/safety-guidance) to learn how to incorporate safety considerations in your AI applications.

**category**: required `HarmCategory`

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

**serviceTier**: [`ServiceTier`](/api-reference/batch-api/batch-generate-content#Resource:ServiceTier)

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

**metadata**: `object`

Optional. The metadata to be associated with the request.

**name**: `string`

Output only. Identifier. Resource name of the batch. Format: `batches/{batch_id}`.

**output**: `GenerateContentBatchOutput`

Output only. The output of the batch request.

**output**: `Union type`

The output of the batch request.

Union field `output` can be only one of the following:

**responsesFile**: `string`

Output only. The file ID of the file containing the responses. The file will be a JSONL file with a single response per line. The responses will be `GenerateContentResponse` messages formatted as JSON. The responses will be written in the same order as the input requests.

**inlinedResponses**: `InlinedResponses`

Output only. The responses to the requests in the batch. Returned when the batch was built using inlined requests. The responses will be in the same order as the input requests.

**inlinedResponses**: `InlinedResponse array`

Output only. The responses to the requests in the batch.

**output**: `Union type`

The output of the request.

Union field `output` can be only one of the following:

**error**: `Status`

Output only. The error encountered while processing the request.

**code**: `integer`

The status code, which should be an enum value of google.rpc.Code.

**message**: `string`

A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.

**details**: `object array`

A list of messages that carry the error details. There is a common set of message types for APIs to use.

**response**: `GenerateContentResponse`

Output only. The response to the request.

**candidates**: `Candidate array`

Candidate responses from the model.

**index**: `integer`

Output only. Index of the candidate in the list of response candidates.

**content**: `Content`

Output only. Generated content returned from the model.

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

**safetyRatings**: `SafetyRating array`

List of ratings for the safety of a response candidate. There is at most one rating per category.

**category**: required `HarmCategory`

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

**citationMetadata**: `CitationMetadata`

Output only. Citation information for model-generated candidate. This field may be populated with recitation information for any text included in the `content`. These are passages that are "recited" from copyrighted material in the foundational LLM's training data.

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

**content**: `Content`

Grounding source content that makes up this attribution.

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

An optional opaque continuation token returned when `finish_reason` is `CONTINUATION`. Clients can pass this token in a subsequent `GenerateContentRequest` to continue generation.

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

**safetyRatings**: `SafetyRating array`

Ratings for safety of the prompt. There is at most one rating per category.

**category**: required `HarmCategory`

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

**promptTokensDetails**: `ModalityTokenCount array`

Output only. List of modalities that were processed in the request input.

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

**cacheTokensDetails**: `ModalityTokenCount array`

Output only. List of modalities of the cached content in the request input.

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

**candidatesTokensDetails**: `ModalityTokenCount array`

Output only. List of modalities that were returned in the response.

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

**toolUsePromptTokensDetails**: `ModalityTokenCount array`

Output only. List of modalities that were processed for tool-use request inputs.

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

**serviceTier**: [`ServiceTier`](/api-reference/batch-api/batch-generate-content#Resource:ServiceTier)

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

**metadata**: `object`

Output only. The metadata associated with the request.

**createTime**: `string`

Output only. The time at which the batch was created.

**endTime**: `string`

Output only. The time at which the batch processing completed.

**updateTime**: `string`

Output only. The time at which the batch was last updated.

**batchStats**: `BatchStats`

Output only. Stats about the batch.

**requestCount**: `string`

Output only. The number of requests in the batch.

**successfulRequestCount**: `string`

Output only. The number of requests that were successfully processed.

**failedRequestCount**: `string`

Output only. The number of requests that failed to be processed.

**pendingRequestCount**: `string`

Output only. The number of requests that are still pending processing.

**state**: [`BatchState`](/api-reference/batch-api/batch-generate-content#Resource:BatchState)

Output only. The state of the batch.

Possible values:

- `BATCH_STATE_UNSPECIFIED`: The batch state is unspecified.
- `BATCH_STATE_PENDING`: The service is preparing to run the batch.
- `BATCH_STATE_RUNNING`: The batch is in progress.
- `BATCH_STATE_SUCCEEDED`: The batch completed successfully.
- `BATCH_STATE_FAILED`: The batch failed.
- `BATCH_STATE_CANCELLED`: The batch has been cancelled.
- `BATCH_STATE_EXPIRED`: The batch has expired.

**priority**: `string`

Optional. The priority of the batch. Batches with a higher priority value will be processed before batches with a lower priority value. Negative values are allowed. Default is 0.

## Data Models {#data-models .hide-from-toc}

### BatchState {#Resource:BatchState .hide-from-toc}

**Possible values:**

- `BATCH_STATE_UNSPECIFIED`: The batch state is unspecified.
- `BATCH_STATE_PENDING`: The service is preparing to run the batch.
- `BATCH_STATE_RUNNING`: The batch is in progress.
- `BATCH_STATE_SUCCEEDED`: The batch completed successfully.
- `BATCH_STATE_FAILED`: The batch failed.
- `BATCH_STATE_CANCELLED`: The batch has been cancelled.
- `BATCH_STATE_EXPIRED`: The batch has expired.

### ServiceTier {#Resource:ServiceTier .hide-from-toc}

**Possible values:**

- `unspecified`: Default service tier, which is standard.
- `standard`: Standard service tier.
- `flex`: Flex service tier.
- `priority`: Priority service tier.
