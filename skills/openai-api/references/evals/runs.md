# Runs

## Cancel eval run

**post** `/evals/{eval_id}/runs/{run_id}/cancel`

Cancel an ongoing evaluation run.

The Evals API shut down on November 30, 2026.
[Migrate to Promptfoo](/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).

### Path Parameters

- `eval_id: string`

  The ID of the evaluation whose run you want to cancel.

- `run_id: string`

  The ID of the run to cancel.

### Returns

- `id: string`

  Unique identifier for the evaluation run.

- `created_at: integer`

  Unix timestamp (in seconds) when the evaluation run was created.

  `format: unixtime`

- `data_source: CreateEvalJSONLRunDataSource or CreateEvalCompletionsRunDataSource or ResponsesRunDataSource { source, type, input_messages, 2 more }`

  Information about the run's data source.

  - `CreateEvalJSONLRunDataSource object { source, type }`

    A JsonlRunDataSource object with that specifies a JSONL file that matches the eval

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }`

      Determines what populates the `item` namespace in the data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

    - `type: "jsonl" (default: "jsonl")`

      The type of data source. Always `jsonl`.

      - `"jsonl"`

  - `CreateEvalCompletionsRunDataSource object { source, type, input_messages, 2 more }`

    A CompletionsRunDataSource object describing a model sampling configuration.

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or StoredCompletionsRunDataSource { type, created_after, created_before, 3 more }`

      Determines what populates the `item` namespace in this run's data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

      - `StoredCompletionsRunDataSource object { type, created_after, created_before, 3 more }`

        A StoredCompletionsRunDataSource configuration describing a set of filters

        - `type: "stored_completions" (default: "stored_completions")`

          The type of source. Always `stored_completions`.

          - `"stored_completions"`

        - `created_after: optional integer or null`

          An optional Unix timestamp to filter items created after this time.

        - `created_before: optional integer or null`

          An optional Unix timestamp to filter items created before this time.

        - `limit: optional integer or null`

          An optional maximum number of items to return.

        - `metadata: optional Metadata or null`

          Set of 16 key-value pairs that can be attached to an object. This can be
          useful for storing additional information about the object in a structured
          format.

          Keys are strings with a maximum length of 64 characters. Values are strings
          with a maximum length of 512 characters.

        - `model: optional string or null`

          An optional model to filter by (e.g., 'gpt-4.1-mini-2025-04-14').

    - `type: "completions" (default: "completions")`

      The type of run data source. Always `completions`.

      - `"completions"`

    - `input_messages: optional TemplateInputMessages { template, type }  or ItemReferenceInputMessages { item_reference, type }`

      Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

      - `TemplateInputMessages object { template, type }`

        - `template: array of EasyInputMessage or EvalMessageObject { content, role, type }`

          A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

          - `EasyInputMessage object { content, role, phase, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputMessageContentList`

              Text, image, or file input to the model, used to generate a response.
              Can also contain previous assistant responses.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputMessageContentList = array of ResponseInputContent`

                A list of one or many input items to the model, containing different content
                types.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                  - `text: string`

                    The text input to the model.

                  - `type: "input_text" (default: "input_text")`

                    The type of the input item. Always `input_text`.

                    - `"input_text"`

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

                - `ResponseInputImage object { detail, type, file_id, 2 more }`

                  An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

                  - `detail: ImageDetail`

                    The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

                    - `"low"`

                    - `"high"`

                    - `"auto"`

                    - `"original"`

                  - `type: "input_image" (default: "input_image")`

                    The type of the input item. Always `input_image`.

                    - `"input_image"`

                  - `file_id: optional string or null`

                    The ID of the file to be sent to the model.

                  - `image_url: optional string or null`

                    The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

                    `format: uri`

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

                - `ResponseInputFile object { type, detail, file_data, 4 more }`

                  A file input to the model.

                  - `type: "input_file" (default: "input_file")`

                    The type of the input item. Always `input_file`.

                    - `"input_file"`

                  - `detail: optional "auto" or "low" or "high"`

                    The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

                    - `"auto"`

                    - `"low"`

                    - `"high"`

                  - `file_data: optional string`

                    The content of the file to be sent to the model.

                  - `file_id: optional string or null`

                    The ID of the file to be sent to the model.

                  - `file_url: optional string`

                    The URL of the file to be sent to the model.

                    `format: uri`

                  - `filename: optional string`

                    The name of the file to be sent to the model.

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `phase: optional "commentary" or "final_answer" or null`

              Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
              When sending follow-up requests, preserve the phase of every assistant message that includes it.
              Dropping the phase can degrade performance. User messages do not use this field.

              - `"commentary"`

              - `"final_answer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

          - `EvalMessageObject object { content, role, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

              Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                A text input to the model.

              - `OutputText object { text, type }`

                A text output from the model.

                - `text: string`

                  The text output from the model.

                - `type: "output_text"`

                  The type of the output text. Always `output_text`.

                  - `"output_text"`

              - `InputImage object { image_url, type, detail }`

                An image input block used within EvalItem content arrays.

                - `image_url: string`

                  The URL of the image input.

                  `format: uri`

                - `type: "input_image"`

                  The type of the image input. Always `input_image`.

                  - `"input_image"`

                - `detail: optional string`

                  The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

              - `ResponseInputAudio object { input_audio, type }`

                An audio input to the model.

                - `input_audio: object { data, format }`

                  - `data: string`

                    Base64-encoded audio data.

                  - `format: "mp3" or "wav"`

                    The format of the audio data. Currently supported formats are `mp3` and
                    `wav`.

                    - `"mp3"`

                    - `"wav"`

                - `type: "input_audio"`

                  The type of the input item. Always `input_audio`.

                  - `"input_audio"`

              - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                A list of inputs, each of which may be either an input text, output text, input
                image, or input audio object.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

        - `type: "template"`

          The type of input messages. Always `template`.

          - `"template"`

      - `ItemReferenceInputMessages object { item_reference, type }`

        - `item_reference: string`

          A reference to a variable in the `item` namespace. Ie, "item.input_trajectory"

        - `type: "item_reference"`

          The type of input messages. Always `item_reference`.

          - `"item_reference"`

    - `model: optional string`

      The model to use to sample outputs with the Chat Completions API.

    - `sampling_params: optional object { max_completion_tokens, reasoning_effort, response_format, 4 more }`

      - `max_completion_tokens: optional integer`

        The maximum number of tokens in the generated output.

      - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

        Controls how much the model reasons. Lower effort can reduce latency and
        reasoning token use. Supported values and defaults depend on the model
        and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
        `xhigh`, and `max`.

        The schema lists `medium` as the default. If you omit this field, the
        model's default can be `none`. If you need `medium`, set it explicitly
        when supported. A client that inserts `medium` can enable reasoning and
        cause the API to reject a custom `temperature` or `top_p`.

        When creating a response, use `reasoning.effort`. In Chat Completions,
        use `reasoning_effort`. The same model can accept `max` on Responses
        and reject it on Chat Completions. Chat Completions can reject an
        explicit `null`. See the
        [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `"none"`

        - `"minimal"`

        - `"low"`

        - `"medium"`

        - `"high"`

        - `"xhigh"`

        - `"max"`

      - `response_format: optional ResponseFormatText or ResponseFormatJSONSchema or ResponseFormatJSONObject`

        An object specifying the format that the model must output.

        Setting to `{ "type": "json_schema", "json_schema": {...} }` enables
        Structured Outputs which ensures the model will match your supplied JSON
        schema. Learn more in the [Structured Outputs
        guide](/api/docs/guides/structured-outputs).

        Setting to `{ "type": "json_object" }` enables the older JSON mode, which
        ensures the message the model generates is valid JSON. Using `json_schema`
        is preferred for models that support it.

        - `ResponseFormatText object { type }`

          Default response format. Used to generate text responses.

          - `type: "text"`

            The type of response format being defined. Always `text`.

            - `"text"`

        - `ResponseFormatJSONSchema object { json_schema, type }`

          JSON Schema response format. Used to generate structured JSON responses.
          Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

          - `json_schema: object { name, description, schema, strict }`

            Structured Outputs configuration options, including a JSON Schema.

            - `name: string`

              The name of the response format. Must be a-z, A-Z, 0-9, or contain
              underscores and dashes, with a maximum length of 64.

            - `description: optional string`

              A description of what the response format is for, used by the model to
              determine how to respond in the format.

            - `schema: optional map[unknown]`

              The schema for the response format, described as a JSON Schema object.
              Learn how to build JSON schemas [here](https://json-schema.org/).

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the output.
              If set to true, the model will always follow the exact schema defined
              in the `schema` field. Only a subset of JSON Schema is supported when
              `strict` is `true`. To learn more, read the [Structured Outputs
              guide](/api/docs/guides/structured-outputs).

          - `type: "json_schema"`

            The type of response format being defined. Always `json_schema`.

            - `"json_schema"`

        - `ResponseFormatJSONObject object { type }`

          JSON object response format. An older method of generating JSON responses.
          Using `json_schema` is recommended for models that support it. Note that the
          model will not generate JSON without a system or user message instructing it
          to do so.

          - `type: "json_object"`

            The type of response format being defined. Always `json_object`.

            - `"json_object"`

      - `seed: optional integer (default: 42)`

        A seed value to initialize the randomness, during sampling.

      - `temperature: optional number (default: 1)`

        A higher temperature increases randomness in the outputs.

      - `tools: optional array of ChatCompletionFunctionTool`

        A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported.

        - `function: FunctionDefinition`

          - `name: string`

            The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64.

          - `description: optional string`

            A description of what the function does, used by the model to choose when and how to call the function.

          - `parameters: optional FunctionParameters`

            The parameters the functions accepts, described as a JSON Schema object. See the [guide](/api/docs/guides/function-calling) for examples, and the [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format.

            Omitting `parameters` defines a function with an empty parameter list.

          - `strict: optional boolean or null (default: false)`

            Whether to enable strict schema adherence when generating the function call. If set to true, the model will follow the exact schema defined in the `parameters` field. Only a subset of JSON Schema is supported when `strict` is `true`. Learn more about Structured Outputs in the [function calling guide](/api/docs/guides/function-calling).

        - `type: "function"`

          The type of the tool. Currently, only `function` is supported.

          - `"function"`

      - `top_p: optional number (default: 1)`

        An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

  - `ResponsesRunDataSource object { source, type, input_messages, 2 more }`

    A ResponsesRunDataSource object describing a model sampling configuration.

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or EvalResponsesSource { type, created_after, created_before, 8 more }`

      Determines what populates the `item` namespace in this run's data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

      - `EvalResponsesSource object { type, created_after, created_before, 8 more }`

        A EvalResponsesSource object describing a run data source configuration.

        - `type: "responses"`

          The type of run data source. Always `responses`.

          - `"responses"`

        - `created_after: optional integer or null`

          Only include items created after this timestamp (inclusive). This is a query parameter used to select responses.

          `minimum: 0`

        - `created_before: optional integer or null`

          Only include items created before this timestamp (inclusive). This is a query parameter used to select responses.

          `minimum: 0`

        - `instructions_search: optional string or null`

          Optional string to search the 'instructions' field. This is a query parameter used to select responses.

        - `metadata: optional unknown or null`

          Metadata filter for the responses. This is a query parameter used to select responses.

        - `model: optional string or null`

          The name of the model to find responses for. This is a query parameter used to select responses.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `temperature: optional number or null`

          Sampling temperature. This is a query parameter used to select responses.

        - `tools: optional array of string or null`

          List of tool names. This is a query parameter used to select responses.

        - `top_p: optional number or null`

          Nucleus sampling parameter. This is a query parameter used to select responses.

        - `users: optional array of string or null`

          List of user identifiers. This is a query parameter used to select responses.

    - `type: "responses" (default: "responses")`

      The type of run data source. Always `responses`.

      - `"responses"`

    - `input_messages: optional InputMessagesTemplate { template, type }  or InputMessagesItemReference { item_reference, type }`

      Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

      - `InputMessagesTemplate object { template, type }`

        - `template: array of ChatMessage { content, role }  or EvalMessageObject { content, role, type }`

          A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

          - `ChatMessage object { content, role }`

            - `content: string`

              The content of the message.

            - `role: string`

              The role of the message (e.g. "system", "assistant", "user").

          - `EvalMessageObject object { content, role, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

              Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                A text input to the model.

              - `OutputText object { text, type }`

                A text output from the model.

                - `text: string`

                  The text output from the model.

                - `type: "output_text"`

                  The type of the output text. Always `output_text`.

                  - `"output_text"`

              - `InputImage object { image_url, type, detail }`

                An image input block used within EvalItem content arrays.

                - `image_url: string`

                  The URL of the image input.

                  `format: uri`

                - `type: "input_image"`

                  The type of the image input. Always `input_image`.

                  - `"input_image"`

                - `detail: optional string`

                  The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

              - `ResponseInputAudio object { input_audio, type }`

                An audio input to the model.

              - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                A list of inputs, each of which may be either an input text, output text, input
                image, or input audio object.

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

        - `type: "template"`

          The type of input messages. Always `template`.

          - `"template"`

      - `InputMessagesItemReference object { item_reference, type }`

        - `item_reference: string`

          A reference to a variable in the `item` namespace. Ie, "item.name"

        - `type: "item_reference"`

          The type of input messages. Always `item_reference`.

          - `"item_reference"`

    - `model: optional string`

      The model to use to sample outputs with the Responses API.

    - `sampling_params: optional object { max_completion_tokens, reasoning_effort, seed, 4 more }`

      - `max_completion_tokens: optional integer`

        The maximum number of tokens in the generated output.

      - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

        Controls how much the model reasons. Lower effort can reduce latency and
        reasoning token use. Supported values and defaults depend on the model
        and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
        `xhigh`, and `max`.

        The schema lists `medium` as the default. If you omit this field, the
        model's default can be `none`. If you need `medium`, set it explicitly
        when supported. A client that inserts `medium` can enable reasoning and
        cause the API to reject a custom `temperature` or `top_p`.

        When creating a response, use `reasoning.effort`. In Chat Completions,
        use `reasoning_effort`. The same model can accept `max` on Responses
        and reject it on Chat Completions. Chat Completions can reject an
        explicit `null`. See the
        [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

      - `seed: optional integer (default: 42)`

        A seed value to initialize the randomness, during sampling.

      - `temperature: optional number (default: 1)`

        A higher temperature increases randomness in the outputs.

      - `text: optional object { format }`

        Configuration options for a text response from the model. Can be plain
        text or structured JSON data. Learn more:

        - [Text inputs and outputs](/api/docs/guides/text)
        - [Structured Outputs](/api/docs/guides/structured-outputs)

        - `format: optional ResponseFormatTextConfig`

          An object specifying the format that the model must output.

          Configuring `{ "type": "json_schema" }` enables Structured Outputs,
          which ensures the model will match your supplied JSON schema. Learn more in the
          [Structured Outputs guide](/api/docs/guides/structured-outputs).

          The default format is `{ "type": "text" }` with no additional options.

          Setting to `{ "type": "json_object" }` enables the older JSON mode, which
          ensures the message the model generates is valid JSON. Using `json_schema`
          is preferred for models that support it.

          - `ResponseFormatText object { type }`

            Default response format. Used to generate text responses.

          - `ResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

            JSON Schema response format. Used to generate structured JSON responses.
            Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

            - `name: string`

              The name of the response format. Must be a-z, A-Z, 0-9, or contain
              underscores and dashes, with a maximum length of 64.

            - `schema: map[unknown]`

              The schema for the response format, described as a JSON Schema object.
              Learn how to build JSON schemas [here](https://json-schema.org/).

            - `type: "json_schema"`

              The type of response format being defined. Always `json_schema`.

              - `"json_schema"`

            - `description: optional string`

              A description of what the response format is for, used by the model to
              determine how to respond in the format.

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the output.
              If set to true, the model will always follow the exact schema defined
              in the `schema` field. Only a subset of JSON Schema is supported when
              `strict` is `true`. To learn more, read the [Structured Outputs
              guide](/api/docs/guides/structured-outputs).

          - `ResponseFormatJSONObject object { type }`

            JSON object response format. An older method of generating JSON responses.
            Using `json_schema` is recommended for models that support it. Note that the
            model will not generate JSON without a system or user message instructing it
            to do so.

      - `tools: optional array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 14 more`

        An array of tools the model may call while generating a response. You
        can specify which tool to use by setting the `tool_choice` parameter.

        The two categories of tools you can provide the model are:

        - **Built-in tools**: Tools that are provided by OpenAI that extend the
          model's capabilities, like [web search](/api/docs/guides/tools-web-search)
          or [file search](/api/docs/guides/tools-file-search). Learn more about
          [built-in tools](/api/docs/guides/tools).
        - **Function calls (custom tools)**: Functions that are defined by you,
          enabling the model to call your own code. Learn more about
          [function calling](/api/docs/guides/function-calling).

        - `Function object { name, parameters, strict, 6 more }`

          Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

          - `name: string`

            The name of the function to call.

          - `parameters: map[unknown] or null`

            A JSON schema object describing the parameters of the function.

          - `strict: boolean or null`

            Whether strict parameter validation is enforced for this function tool.

          - `type: "function" (default: "function")`

            The type of the function tool. Always `function`.

            - `"function"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            - `"direct"`

            - `"programmatic"`

          - `async: optional boolean`

          - `defer_loading: optional boolean`

            Whether this function is deferred and loaded via tool search.

          - `description: optional string or null`

            A description of the function. Used by the model to determine whether or not to call the function.

          - `output_schema: optional map[unknown] or null`

            A JSON schema object describing the JSON value encoded in string outputs for this function.

        - `FileSearch object { type, vector_store_ids, filters, 2 more }`

          A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

          - `type: "file_search" (default: "file_search")`

            The type of the file search tool. Always `file_search`.

            - `"file_search"`

          - `vector_store_ids: array of string`

            The IDs of the vector stores to search.

          - `filters: optional ComparisonFilter or CompoundFilter or null`

            A filter to apply.

            - `ComparisonFilter object { key, type, value }`

              A filter used to compare a specified attribute key to a given value using a defined comparison operation.

              - `key: string`

                The key to compare against the value.

              - `type: "eq" or "ne" or "gt" or 5 more (default: "eq")`

                Specifies the comparison operator: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin`.

                - `eq`: equals
                - `ne`: not equal
                - `gt`: greater than
                - `gte`: greater than or equal
                - `lt`: less than
                - `lte`: less than or equal
                - `in`: in
                - `nin`: not in

                - `"eq"`

                - `"ne"`

                - `"gt"`

                - `"gte"`

                - `"lt"`

                - `"lte"`

                - `"in"`

                - `"nin"`

              - `value: string or number or boolean or array of string or number`

                The value to compare against the attribute key; supports string, number, or boolean types.

                - `string`

                - `number`

                - `boolean`

                - `array of string or number`

                  - `string`

                  - `number`

            - `CompoundFilter object { filters, type }`

              Combine multiple filters using `and` or `or`.

              - `filters: array of ComparisonFilter or CompoundFilter`

                Array of filters to combine. Items can be `ComparisonFilter` or `CompoundFilter`.

                - `ComparisonFilter object { key, type, value }`

                  A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                - `CompoundFilter object { filters, type }`

                  Combine multiple filters using `and` or `or`.

              - `type: "and" or "or"`

                Type of operation: `and` or `or`.

                - `"and"`

                - `"or"`

          - `max_num_results: optional integer`

            The maximum number of results to return. This number should be between 1 and 50 inclusive.

          - `ranking_options: optional object { hybrid_search, ranker, score_threshold }`

            Ranking options for search.

            - `hybrid_search: optional object { embedding_weight, text_weight }`

              Weights that control how reciprocal rank fusion balances semantic embedding matches versus sparse keyword matches when hybrid search is enabled.

              - `embedding_weight: number`

                The weight of the embedding in the reciprocal ranking fusion.

              - `text_weight: number`

                The weight of the text in the reciprocal ranking fusion.

            - `ranker: optional "auto" or "default-2024-11-15"`

              The ranker to use for the file search.

              - `"auto"`

              - `"default-2024-11-15"`

            - `score_threshold: optional number`

              The score threshold for the file search, a number between 0 and 1. Numbers closer to 1 will attempt to return only the most relevant results, but may return fewer results.

        - `Computer object { type }`

          A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

          - `type: "computer" (default: "computer")`

            The type of the computer tool. Always `computer`.

            - `"computer"`

        - `ComputerUsePreview object { display_height, display_width, environment, type }`

          A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

          - `display_height: integer`

            The height of the computer display.

          - `display_width: integer`

            The width of the computer display.

          - `environment: "windows" or "mac" or "linux" or 2 more`

            The type of computer environment to control.

            - `"windows"`

            - `"mac"`

            - `"linux"`

            - `"ubuntu"`

            - `"browser"`

          - `type: "computer_use_preview" (default: "computer_use_preview")`

            The type of the computer use tool. Always `computer_use_preview`.

            - `"computer_use_preview"`

        - `WebSearch object { type, external_web_access, filters, 4 more }`

          Search the Internet for sources related to the prompt. Learn more about the
          [web search tool](/api/docs/guides/tools-web-search).

          - `type: "web_search" or "web_search_2025_08_26" (default: "web_search")`

            The type of the web search tool. One of `web_search` or `web_search_2025_08_26`.

            - `"web_search"`

            - `"web_search_2025_08_26"`

          - `external_web_access: optional boolean (default: true)`

            Allow live internet access for web search. Defaults to true when omitted. When false, the web search tool runs in offline/cache-only mode and will not fetch new external content.

          - `filters: optional object { allowed_domains }  or null`

            Filters for the search.

            - `allowed_domains: optional array of string or null (default: [])`

              Allowed domains for the search. If not provided, all domains are allowed.
              Subdomains of the provided domains are allowed as well.

              Example: `["pubmed.ncbi.nlm.nih.gov"]`

          - `image_settings: optional object { caption, max_results }`

            Image settings applied to web search.

            - `caption: optional boolean or null`

              Whether to include captions for image results.

            - `max_results: optional integer or null`

              The maximum number of image results to return.

              `minimum: 1`

          - `search_content_types: optional array of "text" or "image"`

            The content types to include in web search results.

            `minItems: 1`

            - `"text"`

            - `"image"`

          - `search_context_size: optional "low" or "medium" or "high" (default: "medium")`

            High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `user_location: optional object { city, country, region, 2 more }  or null`

            The approximate location of the user. If omitted or null, defaults to the
            United States. To avoid this fallback, pass `{"type": "approximate"}` without
            location fields. To localize results, provide the relevant location fields.

            - `city: optional string or null`

              Free text input for the city of the user, e.g. `San Francisco`.

            - `country: optional string or null`

              The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

            - `region: optional string or null`

              Free text input for the region of the user, e.g. `California`.

            - `timezone: optional string or null`

              The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

            - `type: optional "approximate" (default: "approximate")`

              The type of location approximation. Always `approximate`.

              - `"approximate"`

        - `Mcp object { server_label, type, allowed_callers, 9 more }`

          Give the model access to additional tools via remote Model Context Protocol
          (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

          - `server_label: string`

            A label for this MCP server, used to identify it in tool calls.

          - `type: "mcp"`

            The type of the MCP tool. Always `mcp`.

            - `"mcp"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `allowed_tools: optional array of string or McpToolFilter { read_only, tool_names }  or null`

            List of allowed tool names or a filter object.

            - `McpAllowedTools = array of string`

              A string array of allowed tool names

            - `McpToolFilter object { read_only, tool_names }`

              A filter object to specify which tools are allowed.

              - `read_only: optional boolean`

                Indicates whether or not a tool modifies data or is read-only. If an
                MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                it will match this filter.

              - `tool_names: optional array of string`

                List of allowed tool names.

          - `authorization: optional string`

            An OAuth access token that can be used with a remote MCP server, either
            with a custom MCP server URL or a service connector. Your application
            must handle the OAuth authorization flow and provide the token here.

          - `connector_id: optional "connector_dropbox" or "connector_gmail" or "connector_googlecalendar" or 5 more`

            Identifier for service connectors, like those available in ChatGPT. One of
            `server_url`, `connector_id`, or `tunnel_id` must be provided. Learn more
            about service connectors [here](/api/docs/guides/tools-connectors-mcp#connectors).

            This field is deprecated for models released after September 1, 2026.
            Use `server_url` to connect to a remote MCP server, or `tunnel_id` to
            connect through a Secure MCP Tunnel.

            Currently supported `connector_id` values are:

            - Dropbox: `connector_dropbox`
            - Gmail: `connector_gmail`
            - Google Calendar: `connector_googlecalendar`
            - Google Drive: `connector_googledrive`
            - Microsoft Teams: `connector_microsoftteams`
            - Outlook Calendar: `connector_outlookcalendar`
            - Outlook Email: `connector_outlookemail`
            - SharePoint: `connector_sharepoint`

            - `"connector_dropbox"`

            - `"connector_gmail"`

            - `"connector_googlecalendar"`

            - `"connector_googledrive"`

            - `"connector_microsoftteams"`

            - `"connector_outlookcalendar"`

            - `"connector_outlookemail"`

            - `"connector_sharepoint"`

          - `defer_loading: optional boolean`

            Whether this MCP tool is deferred and discovered via tool search.

          - `headers: optional map[string] or null`

            Optional HTTP headers to send to the MCP server. Use for authentication
            or other purposes.

          - `require_approval: optional McpToolApprovalFilter { always, never }  or "always" or "never" or null (default: "always")`

            Specify which of the MCP server's tools require approval.

            - `McpToolApprovalFilter object { always, never }`

              Specify which of the MCP server's tools require approval. Can be
              `always`, `never`, or a filter object associated with tools
              that require approval.

              - `always: optional object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

              - `never: optional object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

            - `McpToolApprovalSetting = "always" or "never"`

              Specify a single approval policy for all tools. One of `always` or
              `never`. When set to `always`, all tools will require approval. When
              set to `never`, all tools will not require approval.

              - `"always"`

              - `"never"`

          - `server_description: optional string`

            Optional description of the MCP server, used to provide more context.

          - `server_url: optional string`

            The URL for the MCP server. One of `server_url`, `connector_id`, or
            `tunnel_id` must be provided.

            `format: uri`

          - `tunnel_id: optional string`

            The Secure MCP Tunnel ID to use instead of a direct server URL. One of
            `server_url`, `connector_id`, or `tunnel_id` must be provided.

            `pattern: ^tunnel_[a-z0-9]{32}$`

        - `CodeInterpreter object { container, type, allowed_callers }`

          A tool that runs Python code to help generate a response to a prompt.

          - `container: string or CodeInterpreterToolAuto { type, file_ids, memory_limit, network_policy }`

            The code interpreter container. Can be a container ID or an object that
            specifies uploaded file IDs to make available to your code, along with an
            optional `memory_limit` setting.

            - `string`

              The container ID.

            - `CodeInterpreterToolAuto object { type, file_ids, memory_limit, network_policy }`

              Configuration for a code interpreter container. Optionally specify the IDs of the files to run the code on.

              - `type: "auto" (default: "auto")`

                Always `auto`.

                - `"auto"`

              - `file_ids: optional array of string`

                An optional list of uploaded files to make available to your code.

                `maxItems: 50`

              - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                The memory limit for the code interpreter container.

                - `"1g"`

                - `"4g"`

                - `"16g"`

                - `"64g"`

              - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `ContainerNetworkPolicyDisabled object { type }`

                  - `type: "disabled" (default: "disabled")`

                    Disable outbound network access. Always `disabled`.

                    - `"disabled"`

                - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                  - `allowed_domains: array of string`

                    A list of allowed domains when type is `allowlist`.

                    `minItems: 1`

                  - `type: "allowlist" (default: "allowlist")`

                    Allow outbound network access only to specified domains. Always `allowlist`.

                    - `"allowlist"`

                  - `domain_secrets: optional array of ContainerNetworkPolicyDomainSecret`

                    Optional domain-scoped secrets for allowlisted domains.

                    `minItems: 1`

                    - `domain: string`

                      The domain associated with the secret.

                      `minLength: 1`

                    - `name: string`

                      The name of the secret to inject for the domain.

                      `minLength: 1`

                    - `value: string`

                      The secret value to inject for the domain.

                      `minLength: 1`, `maxLength: 10485760`

          - `type: "code_interpreter"`

            The type of the code interpreter tool. Always `code_interpreter`.

            - `"code_interpreter"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

        - `Clock object { type }`

          - `type: "clock" (default: "clock")`

            The tool type. Always `clock`.

            - `"clock"`

        - `ProgrammaticToolCalling object { type }`

          - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

            The type of the tool. Always `programmatic_tool_calling`.

            - `"programmatic_tool_calling"`

        - `ImageGeneration object { type, action, background, 13 more }`

          A tool that generates images using the GPT image models.

          - `type: "image_generation"`

            The type of the image generation tool. Always `image_generation`.

            - `"image_generation"`

          - `action: optional "generate" or "edit" or "auto"`

            Whether to generate a new image or edit an existing image. Default: `auto`.

            - `"generate"`

            - `"edit"`

            - `"auto"`

          - `background: optional "transparent" or "opaque" or "auto" (default: "auto")`

            Choose `auto` (default), `opaque` or `transparent`. For transparent backgrounds,
            use a supported model such as GPT Image 2.6 Sunburst or Flare and set `output_format` to `png` or `webp`.

            - `"transparent"`

            - `"opaque"`

            - `"auto"`

          - `complexity: optional "low" or "medium" or "high"`

            Computation spent planning the image, independently of rendering quality.
            Overrides the outer response's `reasoning.effort` for image generation.
            When omitted, inherits a supported outer reasoning effort or uses the
            image model's configured default.
            For SVG output, controls the reference image, not the SVG author's
            reasoning.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `frame_count: optional integer (default: 9)`

            Number of GIF frames. Requires `output_format` to be `gif`. Default: 9.

            `minimum: 2`, `maximum: 16`

          - `frame_duration_ms: optional integer (default: 200)`

            Duration of each GIF frame in milliseconds, rounded to 10 ms.
            Requires `output_format` to be `gif`. Default: 200.

            `minimum: 20`, `maximum: 2000`

          - `input_fidelity: optional "high" or "low" or null`

            Legacy control for matching the style and features of input images. Omit this parameter for GPT Image 2 and later.

            - `"high"`

            - `"low"`

          - `input_image_mask: optional object { file_id, image_url }`

            Optional mask for inpainting. Contains `image_url`
            (string, optional) and `file_id` (string, optional).

            - `file_id: optional string`

              File ID for the mask image.

            - `image_url: optional string`

              Base64-encoded mask image.

          - `model: optional string or "gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

            Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
            The default is `gpt-image-2.6-sunburst`.

            - `string`

            - `"gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

              Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
              The default is `gpt-image-2.6-sunburst`.

              - `"gpt-image-2.6-sunburst"`

              - `"gpt-image-2.5-sunburst"`

              - `"gpt-image-2.5-sunburst-2026-09-08"`

              - `"gpt-image-2.5-flare"`

              - `"gpt-image-2.5-flare-2026-09-08"`

              - `"gpt-image-2.6-flare"`

          - `moderation: optional "auto" or "low" (default: "auto")`

            Moderation level for the generated image. Default: `auto`.

            - `"auto"`

            - `"low"`

          - `output_compression: optional integer (default: 100)`

            Compression level for the output image. Default: 100.

            `minimum: 0`, `maximum: 100`

          - `output_format: optional "png" or "webp" or "jpeg" or 2 more (default: "png")`

            The output format of the generated image. One of `png`, `webp`, `jpeg`,
            `gif`, or `svg`. Default: `png`. GIF and SVG output require a model
            that supports the selected format. GIF output does not support
            partial image streaming (`partial_images` greater than `0`),
            `input_image_mask`, or custom `output_compression`.
            Responses lifecycle events can still be streamed for GIF output.

            - `"png"`

            - `"webp"`

            - `"jpeg"`

            - `"gif"`

            - `"svg"`

          - `partial_images: optional integer (default: 0)`

            Number of partial images to generate in streaming mode, from 0 (default value) to 3.

            `minimum: 0`, `maximum: 3`

          - `quality: optional "low" or "medium" or "high" or 3 more (default: "auto")`

            Output quality defaults to `auto`. Choose `low`, `medium`, or `high`.
            GPT Image 2.6 and 2.5 Sunburst and Flare also support `xhigh` and `max`.

            - `"low"`

            - `"medium"`

            - `"high"`

            - `"xhigh"`

            - `"max"`

            - `"auto"`

          - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

            Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
            Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
            The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
            until their scheduled shutdown on February 10, 2027.
            Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
            between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
            resolutions above `2560x1440` are experimental.

            - `string`

            - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

              Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
              Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
              The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
              until their scheduled shutdown on February 10, 2027.
              Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
              between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
              resolutions above `2560x1440` are experimental.

              - `"1024x1024"`

              - `"1024x1536"`

              - `"1536x1024"`

              - `"auto"`

          - `svg: optional object { model, reasoning }`

            SVG author model settings. Requires `output_format` to be `svg`.
            When SVG model selection is enabled, omitting this object uses the
            outer response model. Otherwise, the default SVG author is used and
            explicit model overrides are unavailable.

            - `model: optional string`

              `minLength: 1`

            - `reasoning: optional object { effort }  or null`

              Reasoning effort for SVG authoring. When omitted, uses the author model's default in both Images and Responses.

              - `effort: optional "none" or "minimal" or "low" or 4 more`

                Controls how much effort the model should spend on reasoning for this request.

                - `"none"`

                - `"minimal"`

                - `"low"`

                - `"medium"`

                - `"high"`

                - `"xhigh"`

                - `"max"`

        - `Shell object { type, allowed_callers, environment }`

          A tool that allows the model to execute shell commands.

          - `type: "shell" (default: "shell")`

            The type of the shell tool. Always `shell`.

            - `"shell"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `environment: optional ContainerAuto or LocalEnvironment or ContainerReference or null`

            - `ContainerAuto object { type, file_ids, memory_limit, 2 more }`

              - `type: "container_auto" (default: "container_auto")`

                Automatically creates a container for this request

                - `"container_auto"`

              - `file_ids: optional array of string`

                An optional list of uploaded files to make available to your code.

                `maxItems: 50`

              - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                The memory limit for the container.

                - `"1g"`

                - `"4g"`

                - `"16g"`

                - `"64g"`

              - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `ContainerNetworkPolicyDisabled object { type }`

                - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

              - `skills: optional array of SkillReference or InlineSkill`

                An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                `maxItems: 200`

                - `SkillReference object { skill_id, type, version }`

                  - `skill_id: string`

                    The ID of the referenced skill.

                    `minLength: 1`, `maxLength: 64`

                  - `type: "skill_reference" (default: "skill_reference")`

                    References a skill created with the /v1/skills endpoint.

                    - `"skill_reference"`

                  - `version: optional string`

                    Optional skill version. Use a positive integer or 'latest'. Omit for default.

                - `InlineSkill object { description, name, source, type }`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `source: InlineSkillSource`

                    Inline skill payload

                    - `data: string`

                      Base64-encoded skill zip bundle.

                      `minLength: 1`, `maxLength: 70254592`

                    - `media_type: "application/zip" (default: "application/zip")`

                      The media type of the inline skill payload. Must be `application/zip`.

                      - `"application/zip"`

                    - `type: "base64" (default: "base64")`

                      The type of the inline skill source. Must be `base64`.

                      - `"base64"`

                  - `type: "inline" (default: "inline")`

                    Defines an inline skill for this request.

                    - `"inline"`

            - `LocalEnvironment object { type, skills }`

              - `type: "local" (default: "local")`

                Use a local computer environment.

                - `"local"`

              - `skills: optional array of LocalSkill`

                An optional list of skills.

                `maxItems: 200`

                - `description: string`

                  The description of the skill.

                - `name: string`

                  The name of the skill.

                - `path: string`

                  The path to the directory containing the skill.

            - `ContainerReference object { container_id, type }`

              - `container_id: string`

                The ID of the referenced container.

              - `type: "container_reference" (default: "container_reference")`

                References a container created with the /v1/containers endpoint

                - `"container_reference"`

        - `Custom object { name, type, allowed_callers, 4 more }`

          A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

          - `name: string`

            The name of the custom tool, used to identify it in tool calls.

          - `type: "custom" (default: "custom")`

            The type of the custom tool. Always `custom`.

            - `"custom"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `async: optional boolean`

            Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

          - `defer_loading: optional boolean`

            Whether this tool should be deferred and discovered via tool search.

          - `description: optional string`

            Optional description of the custom tool, used to provide more context.

          - `format: optional CustomToolInputFormat`

            The input format for the custom tool. Default is unconstrained text.

            - `Text object { type }`

              Unconstrained free-form text.

              - `type: "text" (default: "text")`

                Unconstrained text format. Always `text`.

                - `"text"`

            - `Grammar object { definition, syntax, type }`

              A grammar defined by the user.

              - `definition: string`

                The grammar definition.

              - `syntax: "lark" or "regex"`

                The syntax of the grammar definition. One of `lark` or `regex`.

                - `"lark"`

                - `"regex"`

              - `type: "grammar" (default: "grammar")`

                Grammar format. Always `grammar`.

                - `"grammar"`

        - `Namespace object { description, name, tools, type }`

          Groups function/custom tools under a shared namespace.

          - `description: string`

            A description of the namespace shown to the model.

          - `name: string`

            The namespace name used in tool calls (for example, `crm`).

            `minLength: 1`

          - `tools: array of Function { name, type, allowed_callers, 6 more }  or Custom { name, type, allowed_callers, 4 more }`

            The function/custom tools available inside this namespace.

            `minItems: 1`

            - `Function object { name, type, allowed_callers, 6 more }`

              - `name: string`

                `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

              - `type: "function" (default: "function")`

                - `"function"`

              - `allowed_callers: optional array of "direct" or "programmatic" or null`

                The tool invocation context(s).

                `minItems: 1`

                - `"direct"`

                - `"programmatic"`

              - `async: optional boolean`

                Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

              - `defer_loading: optional boolean`

                Whether this function should be deferred and discovered via tool search.

              - `description: optional string or null`

              - `output_schema: optional map[unknown] or null`

                A JSON Schema describing the JSON value encoded in string outputs for this function tool. This does not describe content-array outputs.

              - `parameters: optional unknown or null`

              - `strict: optional boolean or null`

                Whether to enforce strict parameter validation. If omitted, Responses attempts to use strict validation when the schema is compatible, and falls back to non-strict validation otherwise.

            - `Custom object { name, type, allowed_callers, 4 more }`

              A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

              - `name: string`

                The name of the custom tool, used to identify it in tool calls.

              - `type: "custom" (default: "custom")`

                The type of the custom tool. Always `custom`.

                - `"custom"`

              - `allowed_callers: optional array of "direct" or "programmatic" or null`

                The tool invocation context(s).

                `minItems: 1`

                - `"direct"`

                - `"programmatic"`

              - `async: optional boolean`

                Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

              - `defer_loading: optional boolean`

                Whether this tool should be deferred and discovered via tool search.

              - `description: optional string`

                Optional description of the custom tool, used to provide more context.

              - `format: optional CustomToolInputFormat`

                The input format for the custom tool. Default is unconstrained text.

          - `type: "namespace" (default: "namespace")`

            The type of the tool. Always `namespace`.

            - `"namespace"`

        - `ToolSearch object { type, description, execution, parameters }`

          Hosted or BYOT tool search configuration for deferred tools.

          - `type: "tool_search" (default: "tool_search")`

            The type of the tool. Always `tool_search`.

            - `"tool_search"`

          - `description: optional string or null`

            Description shown to the model for a client-executed tool search tool.

          - `execution: optional "server" or "client"`

            Whether tool search is executed by the server or by the client.

            - `"server"`

            - `"client"`

          - `parameters: optional unknown or null`

            Parameter schema for a client-executed tool search tool.

        - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

          This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

          - `type: "web_search_preview" or "web_search_preview_2025_03_11" (default: "web_search_preview")`

            The type of the web search tool. One of `web_search_preview` or `web_search_preview_2025_03_11`.

            - `"web_search_preview"`

            - `"web_search_preview_2025_03_11"`

          - `search_content_types: optional array of "text" or "image"`

            Response only. Omit this field when using `web_search_preview` or `web_search_preview_2025_03_11`. To choose which content types to search, use `web_search`.

            - `"text"`

            - `"image"`

          - `search_context_size: optional "low" or "medium" or "high"`

            High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `user_location: optional object { type, city, country, 2 more }  or null`

            The approximate location of the user. If omitted or null, defaults to the United States. To avoid this fallback, pass `{"type": "approximate"}` without location fields. To localize results, provide the relevant location fields.

            - `type: "approximate" (default: "approximate")`

              The type of location approximation. Always `approximate`.

              - `"approximate"`

            - `city: optional string or null`

              Free text input for the city of the user, e.g. `San Francisco`.

            - `country: optional string or null`

              The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

            - `region: optional string or null`

              Free text input for the region of the user, e.g. `California`.

            - `timezone: optional string or null`

              The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

        - `ApplyPatch object { type, allowed_callers }`

          Allows the assistant to create, delete, or update files using unified diffs.

          - `type: "apply_patch" (default: "apply_patch")`

            The type of the tool. Always `apply_patch`.

            - `"apply_patch"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

        - `VideoRead object { execution, type }`

          Reads metadata, frames, and audio from video references in user messages. Supply this tool once. Set `execution` on the tool and each new reference to the same value. With `server`, supply a Files API `file_id` on the reference. The service performs reads and includes calls and their outputs in the response. With `client`, supply a local `video_id` and fulfill the returned calls.
          Hosted reads require unrestricted processing and cannot be combined with tools that require a client handoff. In the beta Responses API, hosted reads also cannot be combined with `multi_agent.enabled: true`. Both modes support response creation and compaction. Neither mode supports Conversations, signed assistant history, or input token counting. Background requests require `store: false` and inline history without `previous_response_id`.
          For client reads with `store: true`, send the matching tool outputs with `previous_response_id` set to the response that requested them. With stateless HTTP, replay prior input and response items in order before appending the tool outputs. For hosted replay, include the original video reference and completed calls with their matching results in order. On a WebSocket connection, use `previous_response_id` on that same connection to continue an unstored response.
          The combined inline image and audio data in `input`, including data URL prefixes and encoded bytes, must be less than 512 MiB per request.

          - `execution: "client" or "server"`

            Where to read the video source.

            - `"client"`

            - `"server"`

          - `type: "video_read" (default: "video_read")`

            The tool type. Always `video_read`.

            - `"video_read"`

      - `top_p: optional number (default: 1)`

        An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

- `error: EvalAPIError or null`

  An object representing an error response from the Eval API.

  - `code: string`

    The error code.

  - `message: string`

    The error message.

- `eval_id: string`

  The identifier of the associated evaluation.

- `metadata: Metadata or null`

  Set of 16 key-value pairs that can be attached to an object. This can be
  useful for storing additional information about the object in a structured
  format.

  Keys are strings with a maximum length of 64 characters. Values are strings
  with a maximum length of 512 characters.

- `model: string or null`

  The model that is evaluated, if applicable.

- `name: string or null`

  The name of the evaluation run.

- `object: "eval.run" (default: "eval.run")`

  The type of the object. Always "eval.run".

  - `"eval.run"`

- `per_model_usage: array of object { cached_tokens, completion_tokens, invocation_count, 3 more }  or null`

  Usage statistics for each model during the evaluation run.

  - `cached_tokens: integer`

    The number of tokens retrieved from cache.

  - `completion_tokens: integer`

    The number of completion tokens generated.

  - `invocation_count: integer`

    The number of invocations.

  - `model_name: string`

    The name of the model.

  - `prompt_tokens: integer`

    The number of prompt tokens used.

  - `total_tokens: integer`

    The total number of tokens used.

- `per_testing_criteria_results: array of object { failed, passed, testing_criteria }  or null`

  Results per testing criteria applied during the evaluation run.

  - `failed: integer`

    Number of tests failed for this criteria.

  - `passed: integer`

    Number of tests passed for this criteria.

  - `testing_criteria: string`

    A description of the testing criteria.

- `report_url: string`

  The URL to the rendered evaluation run report on the UI dashboard.

  `format: uri`

- `result_counts: object { errored, failed, passed, total }`

  Counters summarizing the outcomes of the evaluation run.

  - `errored: integer`

    Number of output items that resulted in an error.

  - `failed: integer`

    Number of output items that failed to pass the evaluation.

  - `passed: integer`

    Number of output items that passed the evaluation.

  - `total: integer`

    Total number of executed output items.

- `status: string`

  The status of the evaluation run.

## Create eval run

**post** `/evals/{eval_id}/runs`

Kicks off a new run for a given evaluation, specifying the data source, and what model configuration to use to test. The datasource will be validated against the schema specified in the config of the evaluation.

The Evals API shut down on November 30, 2026.
[Migrate to Promptfoo](/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).

### Path Parameters

- `eval_id: string`

  The ID of the evaluation to create a run for.

### Body Parameters

Content type: `application/json`

- `data_source: CreateEvalJSONLRunDataSource or CreateEvalCompletionsRunDataSource or ResponsesRunDataSource { source, type, input_messages, 2 more }`

  Details about the run's data source.

  - `CreateEvalJSONLRunDataSource object { source, type }`

    A JsonlRunDataSource object with that specifies a JSONL file that matches the eval

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }`

      Determines what populates the `item` namespace in the data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

    - `type: "jsonl" (default: "jsonl")`

      The type of data source. Always `jsonl`.

      - `"jsonl"`

  - `CreateEvalCompletionsRunDataSource object { source, type, input_messages, 2 more }`

    A CompletionsRunDataSource object describing a model sampling configuration.

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or StoredCompletionsRunDataSource { type, created_after, created_before, 3 more }`

      Determines what populates the `item` namespace in this run's data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

      - `StoredCompletionsRunDataSource object { type, created_after, created_before, 3 more }`

        A StoredCompletionsRunDataSource configuration describing a set of filters

        - `type: "stored_completions" (default: "stored_completions")`

          The type of source. Always `stored_completions`.

          - `"stored_completions"`

        - `created_after: optional integer or null`

          An optional Unix timestamp to filter items created after this time.

        - `created_before: optional integer or null`

          An optional Unix timestamp to filter items created before this time.

        - `limit: optional integer or null`

          An optional maximum number of items to return.

        - `metadata: optional Metadata or null`

          Set of 16 key-value pairs that can be attached to an object. This can be
          useful for storing additional information about the object in a structured
          format.

          Keys are strings with a maximum length of 64 characters. Values are strings
          with a maximum length of 512 characters.

        - `model: optional string or null`

          An optional model to filter by (e.g., 'gpt-4.1-mini-2025-04-14').

    - `type: "completions" (default: "completions")`

      The type of run data source. Always `completions`.

      - `"completions"`

    - `input_messages: optional TemplateInputMessages { template, type }  or ItemReferenceInputMessages { item_reference, type }`

      Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

      - `TemplateInputMessages object { template, type }`

        - `template: array of EasyInputMessage or EvalMessageObject { content, role, type }`

          A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

          - `EasyInputMessage object { content, role, phase, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputMessageContentList`

              Text, image, or file input to the model, used to generate a response.
              Can also contain previous assistant responses.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputMessageContentList = array of ResponseInputContent`

                A list of one or many input items to the model, containing different content
                types.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                  - `text: string`

                    The text input to the model.

                  - `type: "input_text" (default: "input_text")`

                    The type of the input item. Always `input_text`.

                    - `"input_text"`

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

                - `ResponseInputImage object { detail, type, file_id, 2 more }`

                  An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

                  - `detail: ImageDetail`

                    The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

                    - `"low"`

                    - `"high"`

                    - `"auto"`

                    - `"original"`

                  - `type: "input_image" (default: "input_image")`

                    The type of the input item. Always `input_image`.

                    - `"input_image"`

                  - `file_id: optional string or null`

                    The ID of the file to be sent to the model.

                  - `image_url: optional string or null`

                    The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

                    `format: uri`

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

                - `ResponseInputFile object { type, detail, file_data, 4 more }`

                  A file input to the model.

                  - `type: "input_file" (default: "input_file")`

                    The type of the input item. Always `input_file`.

                    - `"input_file"`

                  - `detail: optional "auto" or "low" or "high"`

                    The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

                    - `"auto"`

                    - `"low"`

                    - `"high"`

                  - `file_data: optional string`

                    The content of the file to be sent to the model.

                  - `file_id: optional string or null`

                    The ID of the file to be sent to the model.

                  - `file_url: optional string`

                    The URL of the file to be sent to the model.

                    `format: uri`

                  - `filename: optional string`

                    The name of the file to be sent to the model.

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `phase: optional "commentary" or "final_answer" or null`

              Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
              When sending follow-up requests, preserve the phase of every assistant message that includes it.
              Dropping the phase can degrade performance. User messages do not use this field.

              - `"commentary"`

              - `"final_answer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

          - `EvalMessageObject object { content, role, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

              Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                A text input to the model.

              - `OutputText object { text, type }`

                A text output from the model.

                - `text: string`

                  The text output from the model.

                - `type: "output_text"`

                  The type of the output text. Always `output_text`.

                  - `"output_text"`

              - `InputImage object { image_url, type, detail }`

                An image input block used within EvalItem content arrays.

                - `image_url: string`

                  The URL of the image input.

                  `format: uri`

                - `type: "input_image"`

                  The type of the image input. Always `input_image`.

                  - `"input_image"`

                - `detail: optional string`

                  The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

              - `ResponseInputAudio object { input_audio, type }`

                An audio input to the model.

                - `input_audio: object { data, format }`

                  - `data: string`

                    Base64-encoded audio data.

                  - `format: "mp3" or "wav"`

                    The format of the audio data. Currently supported formats are `mp3` and
                    `wav`.

                    - `"mp3"`

                    - `"wav"`

                - `type: "input_audio"`

                  The type of the input item. Always `input_audio`.

                  - `"input_audio"`

              - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                A list of inputs, each of which may be either an input text, output text, input
                image, or input audio object.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

        - `type: "template"`

          The type of input messages. Always `template`.

          - `"template"`

      - `ItemReferenceInputMessages object { item_reference, type }`

        - `item_reference: string`

          A reference to a variable in the `item` namespace. Ie, "item.input_trajectory"

        - `type: "item_reference"`

          The type of input messages. Always `item_reference`.

          - `"item_reference"`

    - `model: optional string`

      The model to use to sample outputs with the Chat Completions API.

    - `sampling_params: optional object { max_completion_tokens, reasoning_effort, response_format, 4 more }`

      - `max_completion_tokens: optional integer`

        The maximum number of tokens in the generated output.

      - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

        Controls how much the model reasons. Lower effort can reduce latency and
        reasoning token use. Supported values and defaults depend on the model
        and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
        `xhigh`, and `max`.

        The schema lists `medium` as the default. If you omit this field, the
        model's default can be `none`. If you need `medium`, set it explicitly
        when supported. A client that inserts `medium` can enable reasoning and
        cause the API to reject a custom `temperature` or `top_p`.

        When creating a response, use `reasoning.effort`. In Chat Completions,
        use `reasoning_effort`. The same model can accept `max` on Responses
        and reject it on Chat Completions. Chat Completions can reject an
        explicit `null`. See the
        [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `"none"`

        - `"minimal"`

        - `"low"`

        - `"medium"`

        - `"high"`

        - `"xhigh"`

        - `"max"`

      - `response_format: optional ResponseFormatText or ResponseFormatJSONSchema or ResponseFormatJSONObject`

        An object specifying the format that the model must output.

        Setting to `{ "type": "json_schema", "json_schema": {...} }` enables
        Structured Outputs which ensures the model will match your supplied JSON
        schema. Learn more in the [Structured Outputs
        guide](/api/docs/guides/structured-outputs).

        Setting to `{ "type": "json_object" }` enables the older JSON mode, which
        ensures the message the model generates is valid JSON. Using `json_schema`
        is preferred for models that support it.

        - `ResponseFormatText object { type }`

          Default response format. Used to generate text responses.

          - `type: "text"`

            The type of response format being defined. Always `text`.

            - `"text"`

        - `ResponseFormatJSONSchema object { json_schema, type }`

          JSON Schema response format. Used to generate structured JSON responses.
          Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

          - `json_schema: object { name, description, schema, strict }`

            Structured Outputs configuration options, including a JSON Schema.

            - `name: string`

              The name of the response format. Must be a-z, A-Z, 0-9, or contain
              underscores and dashes, with a maximum length of 64.

            - `description: optional string`

              A description of what the response format is for, used by the model to
              determine how to respond in the format.

            - `schema: optional map[unknown]`

              The schema for the response format, described as a JSON Schema object.
              Learn how to build JSON schemas [here](https://json-schema.org/).

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the output.
              If set to true, the model will always follow the exact schema defined
              in the `schema` field. Only a subset of JSON Schema is supported when
              `strict` is `true`. To learn more, read the [Structured Outputs
              guide](/api/docs/guides/structured-outputs).

          - `type: "json_schema"`

            The type of response format being defined. Always `json_schema`.

            - `"json_schema"`

        - `ResponseFormatJSONObject object { type }`

          JSON object response format. An older method of generating JSON responses.
          Using `json_schema` is recommended for models that support it. Note that the
          model will not generate JSON without a system or user message instructing it
          to do so.

          - `type: "json_object"`

            The type of response format being defined. Always `json_object`.

            - `"json_object"`

      - `seed: optional integer (default: 42)`

        A seed value to initialize the randomness, during sampling.

      - `temperature: optional number (default: 1)`

        A higher temperature increases randomness in the outputs.

      - `tools: optional array of ChatCompletionFunctionTool`

        A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported.

        - `function: FunctionDefinition`

          - `name: string`

            The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64.

          - `description: optional string`

            A description of what the function does, used by the model to choose when and how to call the function.

          - `parameters: optional FunctionParameters`

            The parameters the functions accepts, described as a JSON Schema object. See the [guide](/api/docs/guides/function-calling) for examples, and the [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format.

            Omitting `parameters` defines a function with an empty parameter list.

          - `strict: optional boolean or null (default: false)`

            Whether to enable strict schema adherence when generating the function call. If set to true, the model will follow the exact schema defined in the `parameters` field. Only a subset of JSON Schema is supported when `strict` is `true`. Learn more about Structured Outputs in the [function calling guide](/api/docs/guides/function-calling).

        - `type: "function"`

          The type of the tool. Currently, only `function` is supported.

          - `"function"`

      - `top_p: optional number (default: 1)`

        An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

  - `ResponsesRunDataSource object { source, type, input_messages, 2 more }`

    A ResponsesRunDataSource object describing a model sampling configuration.

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or EvalResponsesSource { type, created_after, created_before, 8 more }`

      Determines what populates the `item` namespace in this run's data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

      - `EvalResponsesSource object { type, created_after, created_before, 8 more }`

        A EvalResponsesSource object describing a run data source configuration.

        - `type: "responses"`

          The type of run data source. Always `responses`.

          - `"responses"`

        - `created_after: optional integer or null`

          Only include items created after this timestamp (inclusive). This is a query parameter used to select responses.

          `minimum: 0`

        - `created_before: optional integer or null`

          Only include items created before this timestamp (inclusive). This is a query parameter used to select responses.

          `minimum: 0`

        - `instructions_search: optional string or null`

          Optional string to search the 'instructions' field. This is a query parameter used to select responses.

        - `metadata: optional unknown or null`

          Metadata filter for the responses. This is a query parameter used to select responses.

        - `model: optional string or null`

          The name of the model to find responses for. This is a query parameter used to select responses.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `temperature: optional number or null`

          Sampling temperature. This is a query parameter used to select responses.

        - `tools: optional array of string or null`

          List of tool names. This is a query parameter used to select responses.

        - `top_p: optional number or null`

          Nucleus sampling parameter. This is a query parameter used to select responses.

        - `users: optional array of string or null`

          List of user identifiers. This is a query parameter used to select responses.

    - `type: "responses" (default: "responses")`

      The type of run data source. Always `responses`.

      - `"responses"`

    - `input_messages: optional InputMessagesTemplate { template, type }  or InputMessagesItemReference { item_reference, type }`

      Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

      - `InputMessagesTemplate object { template, type }`

        - `template: array of ChatMessage { content, role }  or EvalMessageObject { content, role, type }`

          A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

          - `ChatMessage object { content, role }`

            - `content: string`

              The content of the message.

            - `role: string`

              The role of the message (e.g. "system", "assistant", "user").

          - `EvalMessageObject object { content, role, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

              Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                A text input to the model.

              - `OutputText object { text, type }`

                A text output from the model.

                - `text: string`

                  The text output from the model.

                - `type: "output_text"`

                  The type of the output text. Always `output_text`.

                  - `"output_text"`

              - `InputImage object { image_url, type, detail }`

                An image input block used within EvalItem content arrays.

                - `image_url: string`

                  The URL of the image input.

                  `format: uri`

                - `type: "input_image"`

                  The type of the image input. Always `input_image`.

                  - `"input_image"`

                - `detail: optional string`

                  The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

              - `ResponseInputAudio object { input_audio, type }`

                An audio input to the model.

              - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                A list of inputs, each of which may be either an input text, output text, input
                image, or input audio object.

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

        - `type: "template"`

          The type of input messages. Always `template`.

          - `"template"`

      - `InputMessagesItemReference object { item_reference, type }`

        - `item_reference: string`

          A reference to a variable in the `item` namespace. Ie, "item.name"

        - `type: "item_reference"`

          The type of input messages. Always `item_reference`.

          - `"item_reference"`

    - `model: optional string`

      The model to use to sample outputs with the Responses API.

    - `sampling_params: optional object { max_completion_tokens, reasoning_effort, seed, 4 more }`

      - `max_completion_tokens: optional integer`

        The maximum number of tokens in the generated output.

      - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

        Controls how much the model reasons. Lower effort can reduce latency and
        reasoning token use. Supported values and defaults depend on the model
        and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
        `xhigh`, and `max`.

        The schema lists `medium` as the default. If you omit this field, the
        model's default can be `none`. If you need `medium`, set it explicitly
        when supported. A client that inserts `medium` can enable reasoning and
        cause the API to reject a custom `temperature` or `top_p`.

        When creating a response, use `reasoning.effort`. In Chat Completions,
        use `reasoning_effort`. The same model can accept `max` on Responses
        and reject it on Chat Completions. Chat Completions can reject an
        explicit `null`. See the
        [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

      - `seed: optional integer (default: 42)`

        A seed value to initialize the randomness, during sampling.

      - `temperature: optional number (default: 1)`

        A higher temperature increases randomness in the outputs.

      - `text: optional object { format }`

        Configuration options for a text response from the model. Can be plain
        text or structured JSON data. Learn more:

        - [Text inputs and outputs](/api/docs/guides/text)
        - [Structured Outputs](/api/docs/guides/structured-outputs)

        - `format: optional ResponseFormatTextConfig`

          An object specifying the format that the model must output.

          Configuring `{ "type": "json_schema" }` enables Structured Outputs,
          which ensures the model will match your supplied JSON schema. Learn more in the
          [Structured Outputs guide](/api/docs/guides/structured-outputs).

          The default format is `{ "type": "text" }` with no additional options.

          Setting to `{ "type": "json_object" }` enables the older JSON mode, which
          ensures the message the model generates is valid JSON. Using `json_schema`
          is preferred for models that support it.

          - `ResponseFormatText object { type }`

            Default response format. Used to generate text responses.

          - `ResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

            JSON Schema response format. Used to generate structured JSON responses.
            Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

            - `name: string`

              The name of the response format. Must be a-z, A-Z, 0-9, or contain
              underscores and dashes, with a maximum length of 64.

            - `schema: map[unknown]`

              The schema for the response format, described as a JSON Schema object.
              Learn how to build JSON schemas [here](https://json-schema.org/).

            - `type: "json_schema"`

              The type of response format being defined. Always `json_schema`.

              - `"json_schema"`

            - `description: optional string`

              A description of what the response format is for, used by the model to
              determine how to respond in the format.

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the output.
              If set to true, the model will always follow the exact schema defined
              in the `schema` field. Only a subset of JSON Schema is supported when
              `strict` is `true`. To learn more, read the [Structured Outputs
              guide](/api/docs/guides/structured-outputs).

          - `ResponseFormatJSONObject object { type }`

            JSON object response format. An older method of generating JSON responses.
            Using `json_schema` is recommended for models that support it. Note that the
            model will not generate JSON without a system or user message instructing it
            to do so.

      - `tools: optional array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 14 more`

        An array of tools the model may call while generating a response. You
        can specify which tool to use by setting the `tool_choice` parameter.

        The two categories of tools you can provide the model are:

        - **Built-in tools**: Tools that are provided by OpenAI that extend the
          model's capabilities, like [web search](/api/docs/guides/tools-web-search)
          or [file search](/api/docs/guides/tools-file-search). Learn more about
          [built-in tools](/api/docs/guides/tools).
        - **Function calls (custom tools)**: Functions that are defined by you,
          enabling the model to call your own code. Learn more about
          [function calling](/api/docs/guides/function-calling).

        - `Function object { name, parameters, strict, 6 more }`

          Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

          - `name: string`

            The name of the function to call.

          - `parameters: map[unknown] or null`

            A JSON schema object describing the parameters of the function.

          - `strict: boolean or null`

            Whether strict parameter validation is enforced for this function tool.

          - `type: "function" (default: "function")`

            The type of the function tool. Always `function`.

            - `"function"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            - `"direct"`

            - `"programmatic"`

          - `async: optional boolean`

          - `defer_loading: optional boolean`

            Whether this function is deferred and loaded via tool search.

          - `description: optional string or null`

            A description of the function. Used by the model to determine whether or not to call the function.

          - `output_schema: optional map[unknown] or null`

            A JSON schema object describing the JSON value encoded in string outputs for this function.

        - `FileSearch object { type, vector_store_ids, filters, 2 more }`

          A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

          - `type: "file_search" (default: "file_search")`

            The type of the file search tool. Always `file_search`.

            - `"file_search"`

          - `vector_store_ids: array of string`

            The IDs of the vector stores to search.

          - `filters: optional ComparisonFilter or CompoundFilter or null`

            A filter to apply.

            - `ComparisonFilter object { key, type, value }`

              A filter used to compare a specified attribute key to a given value using a defined comparison operation.

              - `key: string`

                The key to compare against the value.

              - `type: "eq" or "ne" or "gt" or 5 more (default: "eq")`

                Specifies the comparison operator: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin`.

                - `eq`: equals
                - `ne`: not equal
                - `gt`: greater than
                - `gte`: greater than or equal
                - `lt`: less than
                - `lte`: less than or equal
                - `in`: in
                - `nin`: not in

                - `"eq"`

                - `"ne"`

                - `"gt"`

                - `"gte"`

                - `"lt"`

                - `"lte"`

                - `"in"`

                - `"nin"`

              - `value: string or number or boolean or array of string or number`

                The value to compare against the attribute key; supports string, number, or boolean types.

                - `string`

                - `number`

                - `boolean`

                - `array of string or number`

                  - `string`

                  - `number`

            - `CompoundFilter object { filters, type }`

              Combine multiple filters using `and` or `or`.

              - `filters: array of ComparisonFilter or CompoundFilter`

                Array of filters to combine. Items can be `ComparisonFilter` or `CompoundFilter`.

                - `ComparisonFilter object { key, type, value }`

                  A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                - `CompoundFilter object { filters, type }`

                  Combine multiple filters using `and` or `or`.

              - `type: "and" or "or"`

                Type of operation: `and` or `or`.

                - `"and"`

                - `"or"`

          - `max_num_results: optional integer`

            The maximum number of results to return. This number should be between 1 and 50 inclusive.

          - `ranking_options: optional object { hybrid_search, ranker, score_threshold }`

            Ranking options for search.

            - `hybrid_search: optional object { embedding_weight, text_weight }`

              Weights that control how reciprocal rank fusion balances semantic embedding matches versus sparse keyword matches when hybrid search is enabled.

              - `embedding_weight: number`

                The weight of the embedding in the reciprocal ranking fusion.

              - `text_weight: number`

                The weight of the text in the reciprocal ranking fusion.

            - `ranker: optional "auto" or "default-2024-11-15"`

              The ranker to use for the file search.

              - `"auto"`

              - `"default-2024-11-15"`

            - `score_threshold: optional number`

              The score threshold for the file search, a number between 0 and 1. Numbers closer to 1 will attempt to return only the most relevant results, but may return fewer results.

        - `Computer object { type }`

          A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

          - `type: "computer" (default: "computer")`

            The type of the computer tool. Always `computer`.

            - `"computer"`

        - `ComputerUsePreview object { display_height, display_width, environment, type }`

          A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

          - `display_height: integer`

            The height of the computer display.

          - `display_width: integer`

            The width of the computer display.

          - `environment: "windows" or "mac" or "linux" or 2 more`

            The type of computer environment to control.

            - `"windows"`

            - `"mac"`

            - `"linux"`

            - `"ubuntu"`

            - `"browser"`

          - `type: "computer_use_preview" (default: "computer_use_preview")`

            The type of the computer use tool. Always `computer_use_preview`.

            - `"computer_use_preview"`

        - `WebSearch object { type, external_web_access, filters, 4 more }`

          Search the Internet for sources related to the prompt. Learn more about the
          [web search tool](/api/docs/guides/tools-web-search).

          - `type: "web_search" or "web_search_2025_08_26" (default: "web_search")`

            The type of the web search tool. One of `web_search` or `web_search_2025_08_26`.

            - `"web_search"`

            - `"web_search_2025_08_26"`

          - `external_web_access: optional boolean (default: true)`

            Allow live internet access for web search. Defaults to true when omitted. When false, the web search tool runs in offline/cache-only mode and will not fetch new external content.

          - `filters: optional object { allowed_domains }  or null`

            Filters for the search.

            - `allowed_domains: optional array of string or null (default: [])`

              Allowed domains for the search. If not provided, all domains are allowed.
              Subdomains of the provided domains are allowed as well.

              Example: `["pubmed.ncbi.nlm.nih.gov"]`

          - `image_settings: optional object { caption, max_results }`

            Image settings applied to web search.

            - `caption: optional boolean or null`

              Whether to include captions for image results.

            - `max_results: optional integer or null`

              The maximum number of image results to return.

              `minimum: 1`

          - `search_content_types: optional array of "text" or "image"`

            The content types to include in web search results.

            `minItems: 1`

            - `"text"`

            - `"image"`

          - `search_context_size: optional "low" or "medium" or "high" (default: "medium")`

            High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `user_location: optional object { city, country, region, 2 more }  or null`

            The approximate location of the user. If omitted or null, defaults to the
            United States. To avoid this fallback, pass `{"type": "approximate"}` without
            location fields. To localize results, provide the relevant location fields.

            - `city: optional string or null`

              Free text input for the city of the user, e.g. `San Francisco`.

            - `country: optional string or null`

              The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

            - `region: optional string or null`

              Free text input for the region of the user, e.g. `California`.

            - `timezone: optional string or null`

              The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

            - `type: optional "approximate" (default: "approximate")`

              The type of location approximation. Always `approximate`.

              - `"approximate"`

        - `Mcp object { server_label, type, allowed_callers, 9 more }`

          Give the model access to additional tools via remote Model Context Protocol
          (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

          - `server_label: string`

            A label for this MCP server, used to identify it in tool calls.

          - `type: "mcp"`

            The type of the MCP tool. Always `mcp`.

            - `"mcp"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `allowed_tools: optional array of string or McpToolFilter { read_only, tool_names }  or null`

            List of allowed tool names or a filter object.

            - `McpAllowedTools = array of string`

              A string array of allowed tool names

            - `McpToolFilter object { read_only, tool_names }`

              A filter object to specify which tools are allowed.

              - `read_only: optional boolean`

                Indicates whether or not a tool modifies data or is read-only. If an
                MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                it will match this filter.

              - `tool_names: optional array of string`

                List of allowed tool names.

          - `authorization: optional string`

            An OAuth access token that can be used with a remote MCP server, either
            with a custom MCP server URL or a service connector. Your application
            must handle the OAuth authorization flow and provide the token here.

          - `connector_id: optional "connector_dropbox" or "connector_gmail" or "connector_googlecalendar" or 5 more`

            Identifier for service connectors, like those available in ChatGPT. One of
            `server_url`, `connector_id`, or `tunnel_id` must be provided. Learn more
            about service connectors [here](/api/docs/guides/tools-connectors-mcp#connectors).

            This field is deprecated for models released after September 1, 2026.
            Use `server_url` to connect to a remote MCP server, or `tunnel_id` to
            connect through a Secure MCP Tunnel.

            Currently supported `connector_id` values are:

            - Dropbox: `connector_dropbox`
            - Gmail: `connector_gmail`
            - Google Calendar: `connector_googlecalendar`
            - Google Drive: `connector_googledrive`
            - Microsoft Teams: `connector_microsoftteams`
            - Outlook Calendar: `connector_outlookcalendar`
            - Outlook Email: `connector_outlookemail`
            - SharePoint: `connector_sharepoint`

            - `"connector_dropbox"`

            - `"connector_gmail"`

            - `"connector_googlecalendar"`

            - `"connector_googledrive"`

            - `"connector_microsoftteams"`

            - `"connector_outlookcalendar"`

            - `"connector_outlookemail"`

            - `"connector_sharepoint"`

          - `defer_loading: optional boolean`

            Whether this MCP tool is deferred and discovered via tool search.

          - `headers: optional map[string] or null`

            Optional HTTP headers to send to the MCP server. Use for authentication
            or other purposes.

          - `require_approval: optional McpToolApprovalFilter { always, never }  or "always" or "never" or null (default: "always")`

            Specify which of the MCP server's tools require approval.

            - `McpToolApprovalFilter object { always, never }`

              Specify which of the MCP server's tools require approval. Can be
              `always`, `never`, or a filter object associated with tools
              that require approval.

              - `always: optional object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

              - `never: optional object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

            - `McpToolApprovalSetting = "always" or "never"`

              Specify a single approval policy for all tools. One of `always` or
              `never`. When set to `always`, all tools will require approval. When
              set to `never`, all tools will not require approval.

              - `"always"`

              - `"never"`

          - `server_description: optional string`

            Optional description of the MCP server, used to provide more context.

          - `server_url: optional string`

            The URL for the MCP server. One of `server_url`, `connector_id`, or
            `tunnel_id` must be provided.

            `format: uri`

          - `tunnel_id: optional string`

            The Secure MCP Tunnel ID to use instead of a direct server URL. One of
            `server_url`, `connector_id`, or `tunnel_id` must be provided.

            `pattern: ^tunnel_[a-z0-9]{32}$`

        - `CodeInterpreter object { container, type, allowed_callers }`

          A tool that runs Python code to help generate a response to a prompt.

          - `container: string or CodeInterpreterToolAuto { type, file_ids, memory_limit, network_policy }`

            The code interpreter container. Can be a container ID or an object that
            specifies uploaded file IDs to make available to your code, along with an
            optional `memory_limit` setting.

            - `string`

              The container ID.

            - `CodeInterpreterToolAuto object { type, file_ids, memory_limit, network_policy }`

              Configuration for a code interpreter container. Optionally specify the IDs of the files to run the code on.

              - `type: "auto" (default: "auto")`

                Always `auto`.

                - `"auto"`

              - `file_ids: optional array of string`

                An optional list of uploaded files to make available to your code.

                `maxItems: 50`

              - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                The memory limit for the code interpreter container.

                - `"1g"`

                - `"4g"`

                - `"16g"`

                - `"64g"`

              - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `ContainerNetworkPolicyDisabled object { type }`

                  - `type: "disabled" (default: "disabled")`

                    Disable outbound network access. Always `disabled`.

                    - `"disabled"`

                - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                  - `allowed_domains: array of string`

                    A list of allowed domains when type is `allowlist`.

                    `minItems: 1`

                  - `type: "allowlist" (default: "allowlist")`

                    Allow outbound network access only to specified domains. Always `allowlist`.

                    - `"allowlist"`

                  - `domain_secrets: optional array of ContainerNetworkPolicyDomainSecret`

                    Optional domain-scoped secrets for allowlisted domains.

                    `minItems: 1`

                    - `domain: string`

                      The domain associated with the secret.

                      `minLength: 1`

                    - `name: string`

                      The name of the secret to inject for the domain.

                      `minLength: 1`

                    - `value: string`

                      The secret value to inject for the domain.

                      `minLength: 1`, `maxLength: 10485760`

          - `type: "code_interpreter"`

            The type of the code interpreter tool. Always `code_interpreter`.

            - `"code_interpreter"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

        - `Clock object { type }`

          - `type: "clock" (default: "clock")`

            The tool type. Always `clock`.

            - `"clock"`

        - `ProgrammaticToolCalling object { type }`

          - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

            The type of the tool. Always `programmatic_tool_calling`.

            - `"programmatic_tool_calling"`

        - `ImageGeneration object { type, action, background, 13 more }`

          A tool that generates images using the GPT image models.

          - `type: "image_generation"`

            The type of the image generation tool. Always `image_generation`.

            - `"image_generation"`

          - `action: optional "generate" or "edit" or "auto"`

            Whether to generate a new image or edit an existing image. Default: `auto`.

            - `"generate"`

            - `"edit"`

            - `"auto"`

          - `background: optional "transparent" or "opaque" or "auto" (default: "auto")`

            Choose `auto` (default), `opaque` or `transparent`. For transparent backgrounds,
            use a supported model such as GPT Image 2.6 Sunburst or Flare and set `output_format` to `png` or `webp`.

            - `"transparent"`

            - `"opaque"`

            - `"auto"`

          - `complexity: optional "low" or "medium" or "high"`

            Computation spent planning the image, independently of rendering quality.
            Overrides the outer response's `reasoning.effort` for image generation.
            When omitted, inherits a supported outer reasoning effort or uses the
            image model's configured default.
            For SVG output, controls the reference image, not the SVG author's
            reasoning.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `frame_count: optional integer (default: 9)`

            Number of GIF frames. Requires `output_format` to be `gif`. Default: 9.

            `minimum: 2`, `maximum: 16`

          - `frame_duration_ms: optional integer (default: 200)`

            Duration of each GIF frame in milliseconds, rounded to 10 ms.
            Requires `output_format` to be `gif`. Default: 200.

            `minimum: 20`, `maximum: 2000`

          - `input_fidelity: optional "high" or "low" or null`

            Legacy control for matching the style and features of input images. Omit this parameter for GPT Image 2 and later.

            - `"high"`

            - `"low"`

          - `input_image_mask: optional object { file_id, image_url }`

            Optional mask for inpainting. Contains `image_url`
            (string, optional) and `file_id` (string, optional).

            - `file_id: optional string`

              File ID for the mask image.

            - `image_url: optional string`

              Base64-encoded mask image.

          - `model: optional string or "gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

            Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
            The default is `gpt-image-2.6-sunburst`.

            - `string`

            - `"gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

              Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
              The default is `gpt-image-2.6-sunburst`.

              - `"gpt-image-2.6-sunburst"`

              - `"gpt-image-2.5-sunburst"`

              - `"gpt-image-2.5-sunburst-2026-09-08"`

              - `"gpt-image-2.5-flare"`

              - `"gpt-image-2.5-flare-2026-09-08"`

              - `"gpt-image-2.6-flare"`

          - `moderation: optional "auto" or "low" (default: "auto")`

            Moderation level for the generated image. Default: `auto`.

            - `"auto"`

            - `"low"`

          - `output_compression: optional integer (default: 100)`

            Compression level for the output image. Default: 100.

            `minimum: 0`, `maximum: 100`

          - `output_format: optional "png" or "webp" or "jpeg" or 2 more (default: "png")`

            The output format of the generated image. One of `png`, `webp`, `jpeg`,
            `gif`, or `svg`. Default: `png`. GIF and SVG output require a model
            that supports the selected format. GIF output does not support
            partial image streaming (`partial_images` greater than `0`),
            `input_image_mask`, or custom `output_compression`.
            Responses lifecycle events can still be streamed for GIF output.

            - `"png"`

            - `"webp"`

            - `"jpeg"`

            - `"gif"`

            - `"svg"`

          - `partial_images: optional integer (default: 0)`

            Number of partial images to generate in streaming mode, from 0 (default value) to 3.

            `minimum: 0`, `maximum: 3`

          - `quality: optional "low" or "medium" or "high" or 3 more (default: "auto")`

            Output quality defaults to `auto`. Choose `low`, `medium`, or `high`.
            GPT Image 2.6 and 2.5 Sunburst and Flare also support `xhigh` and `max`.

            - `"low"`

            - `"medium"`

            - `"high"`

            - `"xhigh"`

            - `"max"`

            - `"auto"`

          - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

            Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
            Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
            The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
            until their scheduled shutdown on February 10, 2027.
            Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
            between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
            resolutions above `2560x1440` are experimental.

            - `string`

            - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

              Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
              Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
              The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
              until their scheduled shutdown on February 10, 2027.
              Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
              between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
              resolutions above `2560x1440` are experimental.

              - `"1024x1024"`

              - `"1024x1536"`

              - `"1536x1024"`

              - `"auto"`

          - `svg: optional object { model, reasoning }`

            SVG author model settings. Requires `output_format` to be `svg`.
            When SVG model selection is enabled, omitting this object uses the
            outer response model. Otherwise, the default SVG author is used and
            explicit model overrides are unavailable.

            - `model: optional string`

              `minLength: 1`

            - `reasoning: optional object { effort }  or null`

              Reasoning effort for SVG authoring. When omitted, uses the author model's default in both Images and Responses.

              - `effort: optional "none" or "minimal" or "low" or 4 more`

                Controls how much effort the model should spend on reasoning for this request.

                - `"none"`

                - `"minimal"`

                - `"low"`

                - `"medium"`

                - `"high"`

                - `"xhigh"`

                - `"max"`

        - `Shell object { type, allowed_callers, environment }`

          A tool that allows the model to execute shell commands.

          - `type: "shell" (default: "shell")`

            The type of the shell tool. Always `shell`.

            - `"shell"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `environment: optional ContainerAuto or LocalEnvironment or ContainerReference or null`

            - `ContainerAuto object { type, file_ids, memory_limit, 2 more }`

              - `type: "container_auto" (default: "container_auto")`

                Automatically creates a container for this request

                - `"container_auto"`

              - `file_ids: optional array of string`

                An optional list of uploaded files to make available to your code.

                `maxItems: 50`

              - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                The memory limit for the container.

                - `"1g"`

                - `"4g"`

                - `"16g"`

                - `"64g"`

              - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `ContainerNetworkPolicyDisabled object { type }`

                - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

              - `skills: optional array of SkillReference or InlineSkill`

                An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                `maxItems: 200`

                - `SkillReference object { skill_id, type, version }`

                  - `skill_id: string`

                    The ID of the referenced skill.

                    `minLength: 1`, `maxLength: 64`

                  - `type: "skill_reference" (default: "skill_reference")`

                    References a skill created with the /v1/skills endpoint.

                    - `"skill_reference"`

                  - `version: optional string`

                    Optional skill version. Use a positive integer or 'latest'. Omit for default.

                - `InlineSkill object { description, name, source, type }`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `source: InlineSkillSource`

                    Inline skill payload

                    - `data: string`

                      Base64-encoded skill zip bundle.

                      `minLength: 1`, `maxLength: 70254592`

                    - `media_type: "application/zip" (default: "application/zip")`

                      The media type of the inline skill payload. Must be `application/zip`.

                      - `"application/zip"`

                    - `type: "base64" (default: "base64")`

                      The type of the inline skill source. Must be `base64`.

                      - `"base64"`

                  - `type: "inline" (default: "inline")`

                    Defines an inline skill for this request.

                    - `"inline"`

            - `LocalEnvironment object { type, skills }`

              - `type: "local" (default: "local")`

                Use a local computer environment.

                - `"local"`

              - `skills: optional array of LocalSkill`

                An optional list of skills.

                `maxItems: 200`

                - `description: string`

                  The description of the skill.

                - `name: string`

                  The name of the skill.

                - `path: string`

                  The path to the directory containing the skill.

            - `ContainerReference object { container_id, type }`

              - `container_id: string`

                The ID of the referenced container.

              - `type: "container_reference" (default: "container_reference")`

                References a container created with the /v1/containers endpoint

                - `"container_reference"`

        - `Custom object { name, type, allowed_callers, 4 more }`

          A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

          - `name: string`

            The name of the custom tool, used to identify it in tool calls.

          - `type: "custom" (default: "custom")`

            The type of the custom tool. Always `custom`.

            - `"custom"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `async: optional boolean`

            Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

          - `defer_loading: optional boolean`

            Whether this tool should be deferred and discovered via tool search.

          - `description: optional string`

            Optional description of the custom tool, used to provide more context.

          - `format: optional CustomToolInputFormat`

            The input format for the custom tool. Default is unconstrained text.

            - `Text object { type }`

              Unconstrained free-form text.

              - `type: "text" (default: "text")`

                Unconstrained text format. Always `text`.

                - `"text"`

            - `Grammar object { definition, syntax, type }`

              A grammar defined by the user.

              - `definition: string`

                The grammar definition.

              - `syntax: "lark" or "regex"`

                The syntax of the grammar definition. One of `lark` or `regex`.

                - `"lark"`

                - `"regex"`

              - `type: "grammar" (default: "grammar")`

                Grammar format. Always `grammar`.

                - `"grammar"`

        - `Namespace object { description, name, tools, type }`

          Groups function/custom tools under a shared namespace.

          - `description: string`

            A description of the namespace shown to the model.

          - `name: string`

            The namespace name used in tool calls (for example, `crm`).

            `minLength: 1`

          - `tools: array of Function { name, type, allowed_callers, 6 more }  or Custom { name, type, allowed_callers, 4 more }`

            The function/custom tools available inside this namespace.

            `minItems: 1`

            - `Function object { name, type, allowed_callers, 6 more }`

              - `name: string`

                `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

              - `type: "function" (default: "function")`

                - `"function"`

              - `allowed_callers: optional array of "direct" or "programmatic" or null`

                The tool invocation context(s).

                `minItems: 1`

                - `"direct"`

                - `"programmatic"`

              - `async: optional boolean`

                Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

              - `defer_loading: optional boolean`

                Whether this function should be deferred and discovered via tool search.

              - `description: optional string or null`

              - `output_schema: optional map[unknown] or null`

                A JSON Schema describing the JSON value encoded in string outputs for this function tool. This does not describe content-array outputs.

              - `parameters: optional unknown or null`

              - `strict: optional boolean or null`

                Whether to enforce strict parameter validation. If omitted, Responses attempts to use strict validation when the schema is compatible, and falls back to non-strict validation otherwise.

            - `Custom object { name, type, allowed_callers, 4 more }`

              A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

              - `name: string`

                The name of the custom tool, used to identify it in tool calls.

              - `type: "custom" (default: "custom")`

                The type of the custom tool. Always `custom`.

                - `"custom"`

              - `allowed_callers: optional array of "direct" or "programmatic" or null`

                The tool invocation context(s).

                `minItems: 1`

                - `"direct"`

                - `"programmatic"`

              - `async: optional boolean`

                Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

              - `defer_loading: optional boolean`

                Whether this tool should be deferred and discovered via tool search.

              - `description: optional string`

                Optional description of the custom tool, used to provide more context.

              - `format: optional CustomToolInputFormat`

                The input format for the custom tool. Default is unconstrained text.

          - `type: "namespace" (default: "namespace")`

            The type of the tool. Always `namespace`.

            - `"namespace"`

        - `ToolSearch object { type, description, execution, parameters }`

          Hosted or BYOT tool search configuration for deferred tools.

          - `type: "tool_search" (default: "tool_search")`

            The type of the tool. Always `tool_search`.

            - `"tool_search"`

          - `description: optional string or null`

            Description shown to the model for a client-executed tool search tool.

          - `execution: optional "server" or "client"`

            Whether tool search is executed by the server or by the client.

            - `"server"`

            - `"client"`

          - `parameters: optional unknown or null`

            Parameter schema for a client-executed tool search tool.

        - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

          This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

          - `type: "web_search_preview" or "web_search_preview_2025_03_11" (default: "web_search_preview")`

            The type of the web search tool. One of `web_search_preview` or `web_search_preview_2025_03_11`.

            - `"web_search_preview"`

            - `"web_search_preview_2025_03_11"`

          - `search_content_types: optional array of "text" or "image"`

            Response only. Omit this field when using `web_search_preview` or `web_search_preview_2025_03_11`. To choose which content types to search, use `web_search`.

            - `"text"`

            - `"image"`

          - `search_context_size: optional "low" or "medium" or "high"`

            High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `user_location: optional object { type, city, country, 2 more }  or null`

            The approximate location of the user. If omitted or null, defaults to the United States. To avoid this fallback, pass `{"type": "approximate"}` without location fields. To localize results, provide the relevant location fields.

            - `type: "approximate" (default: "approximate")`

              The type of location approximation. Always `approximate`.

              - `"approximate"`

            - `city: optional string or null`

              Free text input for the city of the user, e.g. `San Francisco`.

            - `country: optional string or null`

              The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

            - `region: optional string or null`

              Free text input for the region of the user, e.g. `California`.

            - `timezone: optional string or null`

              The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

        - `ApplyPatch object { type, allowed_callers }`

          Allows the assistant to create, delete, or update files using unified diffs.

          - `type: "apply_patch" (default: "apply_patch")`

            The type of the tool. Always `apply_patch`.

            - `"apply_patch"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

        - `VideoRead object { execution, type }`

          Reads metadata, frames, and audio from video references in user messages. Supply this tool once. Set `execution` on the tool and each new reference to the same value. With `server`, supply a Files API `file_id` on the reference. The service performs reads and includes calls and their outputs in the response. With `client`, supply a local `video_id` and fulfill the returned calls.
          Hosted reads require unrestricted processing and cannot be combined with tools that require a client handoff. In the beta Responses API, hosted reads also cannot be combined with `multi_agent.enabled: true`. Both modes support response creation and compaction. Neither mode supports Conversations, signed assistant history, or input token counting. Background requests require `store: false` and inline history without `previous_response_id`.
          For client reads with `store: true`, send the matching tool outputs with `previous_response_id` set to the response that requested them. With stateless HTTP, replay prior input and response items in order before appending the tool outputs. For hosted replay, include the original video reference and completed calls with their matching results in order. On a WebSocket connection, use `previous_response_id` on that same connection to continue an unstored response.
          The combined inline image and audio data in `input`, including data URL prefixes and encoded bytes, must be less than 512 MiB per request.

          - `execution: "client" or "server"`

            Where to read the video source.

            - `"client"`

            - `"server"`

          - `type: "video_read" (default: "video_read")`

            The tool type. Always `video_read`.

            - `"video_read"`

      - `top_p: optional number (default: 1)`

        An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

- `metadata: optional Metadata or null`

  Set of 16 key-value pairs that can be attached to an object. This can be
  useful for storing additional information about the object in a structured
  format.

  Keys are strings with a maximum length of 64 characters. Values are strings
  with a maximum length of 512 characters.

- `name: optional string`

  The name of the run.

### Returns

- `id: string`

  Unique identifier for the evaluation run.

- `created_at: integer`

  Unix timestamp (in seconds) when the evaluation run was created.

  `format: unixtime`

- `data_source: CreateEvalJSONLRunDataSource or CreateEvalCompletionsRunDataSource or ResponsesRunDataSource { source, type, input_messages, 2 more }`

  Information about the run's data source.

  - `CreateEvalJSONLRunDataSource object { source, type }`

    A JsonlRunDataSource object with that specifies a JSONL file that matches the eval

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }`

      Determines what populates the `item` namespace in the data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

    - `type: "jsonl" (default: "jsonl")`

      The type of data source. Always `jsonl`.

      - `"jsonl"`

  - `CreateEvalCompletionsRunDataSource object { source, type, input_messages, 2 more }`

    A CompletionsRunDataSource object describing a model sampling configuration.

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or StoredCompletionsRunDataSource { type, created_after, created_before, 3 more }`

      Determines what populates the `item` namespace in this run's data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

      - `StoredCompletionsRunDataSource object { type, created_after, created_before, 3 more }`

        A StoredCompletionsRunDataSource configuration describing a set of filters

        - `type: "stored_completions" (default: "stored_completions")`

          The type of source. Always `stored_completions`.

          - `"stored_completions"`

        - `created_after: optional integer or null`

          An optional Unix timestamp to filter items created after this time.

        - `created_before: optional integer or null`

          An optional Unix timestamp to filter items created before this time.

        - `limit: optional integer or null`

          An optional maximum number of items to return.

        - `metadata: optional Metadata or null`

          Set of 16 key-value pairs that can be attached to an object. This can be
          useful for storing additional information about the object in a structured
          format.

          Keys are strings with a maximum length of 64 characters. Values are strings
          with a maximum length of 512 characters.

        - `model: optional string or null`

          An optional model to filter by (e.g., 'gpt-4.1-mini-2025-04-14').

    - `type: "completions" (default: "completions")`

      The type of run data source. Always `completions`.

      - `"completions"`

    - `input_messages: optional TemplateInputMessages { template, type }  or ItemReferenceInputMessages { item_reference, type }`

      Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

      - `TemplateInputMessages object { template, type }`

        - `template: array of EasyInputMessage or EvalMessageObject { content, role, type }`

          A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

          - `EasyInputMessage object { content, role, phase, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputMessageContentList`

              Text, image, or file input to the model, used to generate a response.
              Can also contain previous assistant responses.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputMessageContentList = array of ResponseInputContent`

                A list of one or many input items to the model, containing different content
                types.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                  - `text: string`

                    The text input to the model.

                  - `type: "input_text" (default: "input_text")`

                    The type of the input item. Always `input_text`.

                    - `"input_text"`

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

                - `ResponseInputImage object { detail, type, file_id, 2 more }`

                  An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

                  - `detail: ImageDetail`

                    The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

                    - `"low"`

                    - `"high"`

                    - `"auto"`

                    - `"original"`

                  - `type: "input_image" (default: "input_image")`

                    The type of the input item. Always `input_image`.

                    - `"input_image"`

                  - `file_id: optional string or null`

                    The ID of the file to be sent to the model.

                  - `image_url: optional string or null`

                    The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

                    `format: uri`

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

                - `ResponseInputFile object { type, detail, file_data, 4 more }`

                  A file input to the model.

                  - `type: "input_file" (default: "input_file")`

                    The type of the input item. Always `input_file`.

                    - `"input_file"`

                  - `detail: optional "auto" or "low" or "high"`

                    The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

                    - `"auto"`

                    - `"low"`

                    - `"high"`

                  - `file_data: optional string`

                    The content of the file to be sent to the model.

                  - `file_id: optional string or null`

                    The ID of the file to be sent to the model.

                  - `file_url: optional string`

                    The URL of the file to be sent to the model.

                    `format: uri`

                  - `filename: optional string`

                    The name of the file to be sent to the model.

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `phase: optional "commentary" or "final_answer" or null`

              Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
              When sending follow-up requests, preserve the phase of every assistant message that includes it.
              Dropping the phase can degrade performance. User messages do not use this field.

              - `"commentary"`

              - `"final_answer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

          - `EvalMessageObject object { content, role, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

              Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                A text input to the model.

              - `OutputText object { text, type }`

                A text output from the model.

                - `text: string`

                  The text output from the model.

                - `type: "output_text"`

                  The type of the output text. Always `output_text`.

                  - `"output_text"`

              - `InputImage object { image_url, type, detail }`

                An image input block used within EvalItem content arrays.

                - `image_url: string`

                  The URL of the image input.

                  `format: uri`

                - `type: "input_image"`

                  The type of the image input. Always `input_image`.

                  - `"input_image"`

                - `detail: optional string`

                  The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

              - `ResponseInputAudio object { input_audio, type }`

                An audio input to the model.

                - `input_audio: object { data, format }`

                  - `data: string`

                    Base64-encoded audio data.

                  - `format: "mp3" or "wav"`

                    The format of the audio data. Currently supported formats are `mp3` and
                    `wav`.

                    - `"mp3"`

                    - `"wav"`

                - `type: "input_audio"`

                  The type of the input item. Always `input_audio`.

                  - `"input_audio"`

              - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                A list of inputs, each of which may be either an input text, output text, input
                image, or input audio object.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

        - `type: "template"`

          The type of input messages. Always `template`.

          - `"template"`

      - `ItemReferenceInputMessages object { item_reference, type }`

        - `item_reference: string`

          A reference to a variable in the `item` namespace. Ie, "item.input_trajectory"

        - `type: "item_reference"`

          The type of input messages. Always `item_reference`.

          - `"item_reference"`

    - `model: optional string`

      The model to use to sample outputs with the Chat Completions API.

    - `sampling_params: optional object { max_completion_tokens, reasoning_effort, response_format, 4 more }`

      - `max_completion_tokens: optional integer`

        The maximum number of tokens in the generated output.

      - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

        Controls how much the model reasons. Lower effort can reduce latency and
        reasoning token use. Supported values and defaults depend on the model
        and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
        `xhigh`, and `max`.

        The schema lists `medium` as the default. If you omit this field, the
        model's default can be `none`. If you need `medium`, set it explicitly
        when supported. A client that inserts `medium` can enable reasoning and
        cause the API to reject a custom `temperature` or `top_p`.

        When creating a response, use `reasoning.effort`. In Chat Completions,
        use `reasoning_effort`. The same model can accept `max` on Responses
        and reject it on Chat Completions. Chat Completions can reject an
        explicit `null`. See the
        [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `"none"`

        - `"minimal"`

        - `"low"`

        - `"medium"`

        - `"high"`

        - `"xhigh"`

        - `"max"`

      - `response_format: optional ResponseFormatText or ResponseFormatJSONSchema or ResponseFormatJSONObject`

        An object specifying the format that the model must output.

        Setting to `{ "type": "json_schema", "json_schema": {...} }` enables
        Structured Outputs which ensures the model will match your supplied JSON
        schema. Learn more in the [Structured Outputs
        guide](/api/docs/guides/structured-outputs).

        Setting to `{ "type": "json_object" }` enables the older JSON mode, which
        ensures the message the model generates is valid JSON. Using `json_schema`
        is preferred for models that support it.

        - `ResponseFormatText object { type }`

          Default response format. Used to generate text responses.

          - `type: "text"`

            The type of response format being defined. Always `text`.

            - `"text"`

        - `ResponseFormatJSONSchema object { json_schema, type }`

          JSON Schema response format. Used to generate structured JSON responses.
          Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

          - `json_schema: object { name, description, schema, strict }`

            Structured Outputs configuration options, including a JSON Schema.

            - `name: string`

              The name of the response format. Must be a-z, A-Z, 0-9, or contain
              underscores and dashes, with a maximum length of 64.

            - `description: optional string`

              A description of what the response format is for, used by the model to
              determine how to respond in the format.

            - `schema: optional map[unknown]`

              The schema for the response format, described as a JSON Schema object.
              Learn how to build JSON schemas [here](https://json-schema.org/).

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the output.
              If set to true, the model will always follow the exact schema defined
              in the `schema` field. Only a subset of JSON Schema is supported when
              `strict` is `true`. To learn more, read the [Structured Outputs
              guide](/api/docs/guides/structured-outputs).

          - `type: "json_schema"`

            The type of response format being defined. Always `json_schema`.

            - `"json_schema"`

        - `ResponseFormatJSONObject object { type }`

          JSON object response format. An older method of generating JSON responses.
          Using `json_schema` is recommended for models that support it. Note that the
          model will not generate JSON without a system or user message instructing it
          to do so.

          - `type: "json_object"`

            The type of response format being defined. Always `json_object`.

            - `"json_object"`

      - `seed: optional integer (default: 42)`

        A seed value to initialize the randomness, during sampling.

      - `temperature: optional number (default: 1)`

        A higher temperature increases randomness in the outputs.

      - `tools: optional array of ChatCompletionFunctionTool`

        A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported.

        - `function: FunctionDefinition`

          - `name: string`

            The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64.

          - `description: optional string`

            A description of what the function does, used by the model to choose when and how to call the function.

          - `parameters: optional FunctionParameters`

            The parameters the functions accepts, described as a JSON Schema object. See the [guide](/api/docs/guides/function-calling) for examples, and the [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format.

            Omitting `parameters` defines a function with an empty parameter list.

          - `strict: optional boolean or null (default: false)`

            Whether to enable strict schema adherence when generating the function call. If set to true, the model will follow the exact schema defined in the `parameters` field. Only a subset of JSON Schema is supported when `strict` is `true`. Learn more about Structured Outputs in the [function calling guide](/api/docs/guides/function-calling).

        - `type: "function"`

          The type of the tool. Currently, only `function` is supported.

          - `"function"`

      - `top_p: optional number (default: 1)`

        An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

  - `ResponsesRunDataSource object { source, type, input_messages, 2 more }`

    A ResponsesRunDataSource object describing a model sampling configuration.

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or EvalResponsesSource { type, created_after, created_before, 8 more }`

      Determines what populates the `item` namespace in this run's data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

      - `EvalResponsesSource object { type, created_after, created_before, 8 more }`

        A EvalResponsesSource object describing a run data source configuration.

        - `type: "responses"`

          The type of run data source. Always `responses`.

          - `"responses"`

        - `created_after: optional integer or null`

          Only include items created after this timestamp (inclusive). This is a query parameter used to select responses.

          `minimum: 0`

        - `created_before: optional integer or null`

          Only include items created before this timestamp (inclusive). This is a query parameter used to select responses.

          `minimum: 0`

        - `instructions_search: optional string or null`

          Optional string to search the 'instructions' field. This is a query parameter used to select responses.

        - `metadata: optional unknown or null`

          Metadata filter for the responses. This is a query parameter used to select responses.

        - `model: optional string or null`

          The name of the model to find responses for. This is a query parameter used to select responses.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `temperature: optional number or null`

          Sampling temperature. This is a query parameter used to select responses.

        - `tools: optional array of string or null`

          List of tool names. This is a query parameter used to select responses.

        - `top_p: optional number or null`

          Nucleus sampling parameter. This is a query parameter used to select responses.

        - `users: optional array of string or null`

          List of user identifiers. This is a query parameter used to select responses.

    - `type: "responses" (default: "responses")`

      The type of run data source. Always `responses`.

      - `"responses"`

    - `input_messages: optional InputMessagesTemplate { template, type }  or InputMessagesItemReference { item_reference, type }`

      Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

      - `InputMessagesTemplate object { template, type }`

        - `template: array of ChatMessage { content, role }  or EvalMessageObject { content, role, type }`

          A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

          - `ChatMessage object { content, role }`

            - `content: string`

              The content of the message.

            - `role: string`

              The role of the message (e.g. "system", "assistant", "user").

          - `EvalMessageObject object { content, role, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

              Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                A text input to the model.

              - `OutputText object { text, type }`

                A text output from the model.

                - `text: string`

                  The text output from the model.

                - `type: "output_text"`

                  The type of the output text. Always `output_text`.

                  - `"output_text"`

              - `InputImage object { image_url, type, detail }`

                An image input block used within EvalItem content arrays.

                - `image_url: string`

                  The URL of the image input.

                  `format: uri`

                - `type: "input_image"`

                  The type of the image input. Always `input_image`.

                  - `"input_image"`

                - `detail: optional string`

                  The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

              - `ResponseInputAudio object { input_audio, type }`

                An audio input to the model.

              - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                A list of inputs, each of which may be either an input text, output text, input
                image, or input audio object.

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

        - `type: "template"`

          The type of input messages. Always `template`.

          - `"template"`

      - `InputMessagesItemReference object { item_reference, type }`

        - `item_reference: string`

          A reference to a variable in the `item` namespace. Ie, "item.name"

        - `type: "item_reference"`

          The type of input messages. Always `item_reference`.

          - `"item_reference"`

    - `model: optional string`

      The model to use to sample outputs with the Responses API.

    - `sampling_params: optional object { max_completion_tokens, reasoning_effort, seed, 4 more }`

      - `max_completion_tokens: optional integer`

        The maximum number of tokens in the generated output.

      - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

        Controls how much the model reasons. Lower effort can reduce latency and
        reasoning token use. Supported values and defaults depend on the model
        and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
        `xhigh`, and `max`.

        The schema lists `medium` as the default. If you omit this field, the
        model's default can be `none`. If you need `medium`, set it explicitly
        when supported. A client that inserts `medium` can enable reasoning and
        cause the API to reject a custom `temperature` or `top_p`.

        When creating a response, use `reasoning.effort`. In Chat Completions,
        use `reasoning_effort`. The same model can accept `max` on Responses
        and reject it on Chat Completions. Chat Completions can reject an
        explicit `null`. See the
        [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

      - `seed: optional integer (default: 42)`

        A seed value to initialize the randomness, during sampling.

      - `temperature: optional number (default: 1)`

        A higher temperature increases randomness in the outputs.

      - `text: optional object { format }`

        Configuration options for a text response from the model. Can be plain
        text or structured JSON data. Learn more:

        - [Text inputs and outputs](/api/docs/guides/text)
        - [Structured Outputs](/api/docs/guides/structured-outputs)

        - `format: optional ResponseFormatTextConfig`

          An object specifying the format that the model must output.

          Configuring `{ "type": "json_schema" }` enables Structured Outputs,
          which ensures the model will match your supplied JSON schema. Learn more in the
          [Structured Outputs guide](/api/docs/guides/structured-outputs).

          The default format is `{ "type": "text" }` with no additional options.

          Setting to `{ "type": "json_object" }` enables the older JSON mode, which
          ensures the message the model generates is valid JSON. Using `json_schema`
          is preferred for models that support it.

          - `ResponseFormatText object { type }`

            Default response format. Used to generate text responses.

          - `ResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

            JSON Schema response format. Used to generate structured JSON responses.
            Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

            - `name: string`

              The name of the response format. Must be a-z, A-Z, 0-9, or contain
              underscores and dashes, with a maximum length of 64.

            - `schema: map[unknown]`

              The schema for the response format, described as a JSON Schema object.
              Learn how to build JSON schemas [here](https://json-schema.org/).

            - `type: "json_schema"`

              The type of response format being defined. Always `json_schema`.

              - `"json_schema"`

            - `description: optional string`

              A description of what the response format is for, used by the model to
              determine how to respond in the format.

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the output.
              If set to true, the model will always follow the exact schema defined
              in the `schema` field. Only a subset of JSON Schema is supported when
              `strict` is `true`. To learn more, read the [Structured Outputs
              guide](/api/docs/guides/structured-outputs).

          - `ResponseFormatJSONObject object { type }`

            JSON object response format. An older method of generating JSON responses.
            Using `json_schema` is recommended for models that support it. Note that the
            model will not generate JSON without a system or user message instructing it
            to do so.

      - `tools: optional array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 14 more`

        An array of tools the model may call while generating a response. You
        can specify which tool to use by setting the `tool_choice` parameter.

        The two categories of tools you can provide the model are:

        - **Built-in tools**: Tools that are provided by OpenAI that extend the
          model's capabilities, like [web search](/api/docs/guides/tools-web-search)
          or [file search](/api/docs/guides/tools-file-search). Learn more about
          [built-in tools](/api/docs/guides/tools).
        - **Function calls (custom tools)**: Functions that are defined by you,
          enabling the model to call your own code. Learn more about
          [function calling](/api/docs/guides/function-calling).

        - `Function object { name, parameters, strict, 6 more }`

          Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

          - `name: string`

            The name of the function to call.

          - `parameters: map[unknown] or null`

            A JSON schema object describing the parameters of the function.

          - `strict: boolean or null`

            Whether strict parameter validation is enforced for this function tool.

          - `type: "function" (default: "function")`

            The type of the function tool. Always `function`.

            - `"function"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            - `"direct"`

            - `"programmatic"`

          - `async: optional boolean`

          - `defer_loading: optional boolean`

            Whether this function is deferred and loaded via tool search.

          - `description: optional string or null`

            A description of the function. Used by the model to determine whether or not to call the function.

          - `output_schema: optional map[unknown] or null`

            A JSON schema object describing the JSON value encoded in string outputs for this function.

        - `FileSearch object { type, vector_store_ids, filters, 2 more }`

          A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

          - `type: "file_search" (default: "file_search")`

            The type of the file search tool. Always `file_search`.

            - `"file_search"`

          - `vector_store_ids: array of string`

            The IDs of the vector stores to search.

          - `filters: optional ComparisonFilter or CompoundFilter or null`

            A filter to apply.

            - `ComparisonFilter object { key, type, value }`

              A filter used to compare a specified attribute key to a given value using a defined comparison operation.

              - `key: string`

                The key to compare against the value.

              - `type: "eq" or "ne" or "gt" or 5 more (default: "eq")`

                Specifies the comparison operator: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin`.

                - `eq`: equals
                - `ne`: not equal
                - `gt`: greater than
                - `gte`: greater than or equal
                - `lt`: less than
                - `lte`: less than or equal
                - `in`: in
                - `nin`: not in

                - `"eq"`

                - `"ne"`

                - `"gt"`

                - `"gte"`

                - `"lt"`

                - `"lte"`

                - `"in"`

                - `"nin"`

              - `value: string or number or boolean or array of string or number`

                The value to compare against the attribute key; supports string, number, or boolean types.

                - `string`

                - `number`

                - `boolean`

                - `array of string or number`

                  - `string`

                  - `number`

            - `CompoundFilter object { filters, type }`

              Combine multiple filters using `and` or `or`.

              - `filters: array of ComparisonFilter or CompoundFilter`

                Array of filters to combine. Items can be `ComparisonFilter` or `CompoundFilter`.

                - `ComparisonFilter object { key, type, value }`

                  A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                - `CompoundFilter object { filters, type }`

                  Combine multiple filters using `and` or `or`.

              - `type: "and" or "or"`

                Type of operation: `and` or `or`.

                - `"and"`

                - `"or"`

          - `max_num_results: optional integer`

            The maximum number of results to return. This number should be between 1 and 50 inclusive.

          - `ranking_options: optional object { hybrid_search, ranker, score_threshold }`

            Ranking options for search.

            - `hybrid_search: optional object { embedding_weight, text_weight }`

              Weights that control how reciprocal rank fusion balances semantic embedding matches versus sparse keyword matches when hybrid search is enabled.

              - `embedding_weight: number`

                The weight of the embedding in the reciprocal ranking fusion.

              - `text_weight: number`

                The weight of the text in the reciprocal ranking fusion.

            - `ranker: optional "auto" or "default-2024-11-15"`

              The ranker to use for the file search.

              - `"auto"`

              - `"default-2024-11-15"`

            - `score_threshold: optional number`

              The score threshold for the file search, a number between 0 and 1. Numbers closer to 1 will attempt to return only the most relevant results, but may return fewer results.

        - `Computer object { type }`

          A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

          - `type: "computer" (default: "computer")`

            The type of the computer tool. Always `computer`.

            - `"computer"`

        - `ComputerUsePreview object { display_height, display_width, environment, type }`

          A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

          - `display_height: integer`

            The height of the computer display.

          - `display_width: integer`

            The width of the computer display.

          - `environment: "windows" or "mac" or "linux" or 2 more`

            The type of computer environment to control.

            - `"windows"`

            - `"mac"`

            - `"linux"`

            - `"ubuntu"`

            - `"browser"`

          - `type: "computer_use_preview" (default: "computer_use_preview")`

            The type of the computer use tool. Always `computer_use_preview`.

            - `"computer_use_preview"`

        - `WebSearch object { type, external_web_access, filters, 4 more }`

          Search the Internet for sources related to the prompt. Learn more about the
          [web search tool](/api/docs/guides/tools-web-search).

          - `type: "web_search" or "web_search_2025_08_26" (default: "web_search")`

            The type of the web search tool. One of `web_search` or `web_search_2025_08_26`.

            - `"web_search"`

            - `"web_search_2025_08_26"`

          - `external_web_access: optional boolean (default: true)`

            Allow live internet access for web search. Defaults to true when omitted. When false, the web search tool runs in offline/cache-only mode and will not fetch new external content.

          - `filters: optional object { allowed_domains }  or null`

            Filters for the search.

            - `allowed_domains: optional array of string or null (default: [])`

              Allowed domains for the search. If not provided, all domains are allowed.
              Subdomains of the provided domains are allowed as well.

              Example: `["pubmed.ncbi.nlm.nih.gov"]`

          - `image_settings: optional object { caption, max_results }`

            Image settings applied to web search.

            - `caption: optional boolean or null`

              Whether to include captions for image results.

            - `max_results: optional integer or null`

              The maximum number of image results to return.

              `minimum: 1`

          - `search_content_types: optional array of "text" or "image"`

            The content types to include in web search results.

            `minItems: 1`

            - `"text"`

            - `"image"`

          - `search_context_size: optional "low" or "medium" or "high" (default: "medium")`

            High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `user_location: optional object { city, country, region, 2 more }  or null`

            The approximate location of the user. If omitted or null, defaults to the
            United States. To avoid this fallback, pass `{"type": "approximate"}` without
            location fields. To localize results, provide the relevant location fields.

            - `city: optional string or null`

              Free text input for the city of the user, e.g. `San Francisco`.

            - `country: optional string or null`

              The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

            - `region: optional string or null`

              Free text input for the region of the user, e.g. `California`.

            - `timezone: optional string or null`

              The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

            - `type: optional "approximate" (default: "approximate")`

              The type of location approximation. Always `approximate`.

              - `"approximate"`

        - `Mcp object { server_label, type, allowed_callers, 9 more }`

          Give the model access to additional tools via remote Model Context Protocol
          (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

          - `server_label: string`

            A label for this MCP server, used to identify it in tool calls.

          - `type: "mcp"`

            The type of the MCP tool. Always `mcp`.

            - `"mcp"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `allowed_tools: optional array of string or McpToolFilter { read_only, tool_names }  or null`

            List of allowed tool names or a filter object.

            - `McpAllowedTools = array of string`

              A string array of allowed tool names

            - `McpToolFilter object { read_only, tool_names }`

              A filter object to specify which tools are allowed.

              - `read_only: optional boolean`

                Indicates whether or not a tool modifies data or is read-only. If an
                MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                it will match this filter.

              - `tool_names: optional array of string`

                List of allowed tool names.

          - `authorization: optional string`

            An OAuth access token that can be used with a remote MCP server, either
            with a custom MCP server URL or a service connector. Your application
            must handle the OAuth authorization flow and provide the token here.

          - `connector_id: optional "connector_dropbox" or "connector_gmail" or "connector_googlecalendar" or 5 more`

            Identifier for service connectors, like those available in ChatGPT. One of
            `server_url`, `connector_id`, or `tunnel_id` must be provided. Learn more
            about service connectors [here](/api/docs/guides/tools-connectors-mcp#connectors).

            This field is deprecated for models released after September 1, 2026.
            Use `server_url` to connect to a remote MCP server, or `tunnel_id` to
            connect through a Secure MCP Tunnel.

            Currently supported `connector_id` values are:

            - Dropbox: `connector_dropbox`
            - Gmail: `connector_gmail`
            - Google Calendar: `connector_googlecalendar`
            - Google Drive: `connector_googledrive`
            - Microsoft Teams: `connector_microsoftteams`
            - Outlook Calendar: `connector_outlookcalendar`
            - Outlook Email: `connector_outlookemail`
            - SharePoint: `connector_sharepoint`

            - `"connector_dropbox"`

            - `"connector_gmail"`

            - `"connector_googlecalendar"`

            - `"connector_googledrive"`

            - `"connector_microsoftteams"`

            - `"connector_outlookcalendar"`

            - `"connector_outlookemail"`

            - `"connector_sharepoint"`

          - `defer_loading: optional boolean`

            Whether this MCP tool is deferred and discovered via tool search.

          - `headers: optional map[string] or null`

            Optional HTTP headers to send to the MCP server. Use for authentication
            or other purposes.

          - `require_approval: optional McpToolApprovalFilter { always, never }  or "always" or "never" or null (default: "always")`

            Specify which of the MCP server's tools require approval.

            - `McpToolApprovalFilter object { always, never }`

              Specify which of the MCP server's tools require approval. Can be
              `always`, `never`, or a filter object associated with tools
              that require approval.

              - `always: optional object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

              - `never: optional object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

            - `McpToolApprovalSetting = "always" or "never"`

              Specify a single approval policy for all tools. One of `always` or
              `never`. When set to `always`, all tools will require approval. When
              set to `never`, all tools will not require approval.

              - `"always"`

              - `"never"`

          - `server_description: optional string`

            Optional description of the MCP server, used to provide more context.

          - `server_url: optional string`

            The URL for the MCP server. One of `server_url`, `connector_id`, or
            `tunnel_id` must be provided.

            `format: uri`

          - `tunnel_id: optional string`

            The Secure MCP Tunnel ID to use instead of a direct server URL. One of
            `server_url`, `connector_id`, or `tunnel_id` must be provided.

            `pattern: ^tunnel_[a-z0-9]{32}$`

        - `CodeInterpreter object { container, type, allowed_callers }`

          A tool that runs Python code to help generate a response to a prompt.

          - `container: string or CodeInterpreterToolAuto { type, file_ids, memory_limit, network_policy }`

            The code interpreter container. Can be a container ID or an object that
            specifies uploaded file IDs to make available to your code, along with an
            optional `memory_limit` setting.

            - `string`

              The container ID.

            - `CodeInterpreterToolAuto object { type, file_ids, memory_limit, network_policy }`

              Configuration for a code interpreter container. Optionally specify the IDs of the files to run the code on.

              - `type: "auto" (default: "auto")`

                Always `auto`.

                - `"auto"`

              - `file_ids: optional array of string`

                An optional list of uploaded files to make available to your code.

                `maxItems: 50`

              - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                The memory limit for the code interpreter container.

                - `"1g"`

                - `"4g"`

                - `"16g"`

                - `"64g"`

              - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `ContainerNetworkPolicyDisabled object { type }`

                  - `type: "disabled" (default: "disabled")`

                    Disable outbound network access. Always `disabled`.

                    - `"disabled"`

                - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                  - `allowed_domains: array of string`

                    A list of allowed domains when type is `allowlist`.

                    `minItems: 1`

                  - `type: "allowlist" (default: "allowlist")`

                    Allow outbound network access only to specified domains. Always `allowlist`.

                    - `"allowlist"`

                  - `domain_secrets: optional array of ContainerNetworkPolicyDomainSecret`

                    Optional domain-scoped secrets for allowlisted domains.

                    `minItems: 1`

                    - `domain: string`

                      The domain associated with the secret.

                      `minLength: 1`

                    - `name: string`

                      The name of the secret to inject for the domain.

                      `minLength: 1`

                    - `value: string`

                      The secret value to inject for the domain.

                      `minLength: 1`, `maxLength: 10485760`

          - `type: "code_interpreter"`

            The type of the code interpreter tool. Always `code_interpreter`.

            - `"code_interpreter"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

        - `Clock object { type }`

          - `type: "clock" (default: "clock")`

            The tool type. Always `clock`.

            - `"clock"`

        - `ProgrammaticToolCalling object { type }`

          - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

            The type of the tool. Always `programmatic_tool_calling`.

            - `"programmatic_tool_calling"`

        - `ImageGeneration object { type, action, background, 13 more }`

          A tool that generates images using the GPT image models.

          - `type: "image_generation"`

            The type of the image generation tool. Always `image_generation`.

            - `"image_generation"`

          - `action: optional "generate" or "edit" or "auto"`

            Whether to generate a new image or edit an existing image. Default: `auto`.

            - `"generate"`

            - `"edit"`

            - `"auto"`

          - `background: optional "transparent" or "opaque" or "auto" (default: "auto")`

            Choose `auto` (default), `opaque` or `transparent`. For transparent backgrounds,
            use a supported model such as GPT Image 2.6 Sunburst or Flare and set `output_format` to `png` or `webp`.

            - `"transparent"`

            - `"opaque"`

            - `"auto"`

          - `complexity: optional "low" or "medium" or "high"`

            Computation spent planning the image, independently of rendering quality.
            Overrides the outer response's `reasoning.effort` for image generation.
            When omitted, inherits a supported outer reasoning effort or uses the
            image model's configured default.
            For SVG output, controls the reference image, not the SVG author's
            reasoning.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `frame_count: optional integer (default: 9)`

            Number of GIF frames. Requires `output_format` to be `gif`. Default: 9.

            `minimum: 2`, `maximum: 16`

          - `frame_duration_ms: optional integer (default: 200)`

            Duration of each GIF frame in milliseconds, rounded to 10 ms.
            Requires `output_format` to be `gif`. Default: 200.

            `minimum: 20`, `maximum: 2000`

          - `input_fidelity: optional "high" or "low" or null`

            Legacy control for matching the style and features of input images. Omit this parameter for GPT Image 2 and later.

            - `"high"`

            - `"low"`

          - `input_image_mask: optional object { file_id, image_url }`

            Optional mask for inpainting. Contains `image_url`
            (string, optional) and `file_id` (string, optional).

            - `file_id: optional string`

              File ID for the mask image.

            - `image_url: optional string`

              Base64-encoded mask image.

          - `model: optional string or "gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

            Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
            The default is `gpt-image-2.6-sunburst`.

            - `string`

            - `"gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

              Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
              The default is `gpt-image-2.6-sunburst`.

              - `"gpt-image-2.6-sunburst"`

              - `"gpt-image-2.5-sunburst"`

              - `"gpt-image-2.5-sunburst-2026-09-08"`

              - `"gpt-image-2.5-flare"`

              - `"gpt-image-2.5-flare-2026-09-08"`

              - `"gpt-image-2.6-flare"`

          - `moderation: optional "auto" or "low" (default: "auto")`

            Moderation level for the generated image. Default: `auto`.

            - `"auto"`

            - `"low"`

          - `output_compression: optional integer (default: 100)`

            Compression level for the output image. Default: 100.

            `minimum: 0`, `maximum: 100`

          - `output_format: optional "png" or "webp" or "jpeg" or 2 more (default: "png")`

            The output format of the generated image. One of `png`, `webp`, `jpeg`,
            `gif`, or `svg`. Default: `png`. GIF and SVG output require a model
            that supports the selected format. GIF output does not support
            partial image streaming (`partial_images` greater than `0`),
            `input_image_mask`, or custom `output_compression`.
            Responses lifecycle events can still be streamed for GIF output.

            - `"png"`

            - `"webp"`

            - `"jpeg"`

            - `"gif"`

            - `"svg"`

          - `partial_images: optional integer (default: 0)`

            Number of partial images to generate in streaming mode, from 0 (default value) to 3.

            `minimum: 0`, `maximum: 3`

          - `quality: optional "low" or "medium" or "high" or 3 more (default: "auto")`

            Output quality defaults to `auto`. Choose `low`, `medium`, or `high`.
            GPT Image 2.6 and 2.5 Sunburst and Flare also support `xhigh` and `max`.

            - `"low"`

            - `"medium"`

            - `"high"`

            - `"xhigh"`

            - `"max"`

            - `"auto"`

          - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

            Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
            Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
            The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
            until their scheduled shutdown on February 10, 2027.
            Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
            between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
            resolutions above `2560x1440` are experimental.

            - `string`

            - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

              Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
              Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
              The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
              until their scheduled shutdown on February 10, 2027.
              Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
              between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
              resolutions above `2560x1440` are experimental.

              - `"1024x1024"`

              - `"1024x1536"`

              - `"1536x1024"`

              - `"auto"`

          - `svg: optional object { model, reasoning }`

            SVG author model settings. Requires `output_format` to be `svg`.
            When SVG model selection is enabled, omitting this object uses the
            outer response model. Otherwise, the default SVG author is used and
            explicit model overrides are unavailable.

            - `model: optional string`

              `minLength: 1`

            - `reasoning: optional object { effort }  or null`

              Reasoning effort for SVG authoring. When omitted, uses the author model's default in both Images and Responses.

              - `effort: optional "none" or "minimal" or "low" or 4 more`

                Controls how much effort the model should spend on reasoning for this request.

                - `"none"`

                - `"minimal"`

                - `"low"`

                - `"medium"`

                - `"high"`

                - `"xhigh"`

                - `"max"`

        - `Shell object { type, allowed_callers, environment }`

          A tool that allows the model to execute shell commands.

          - `type: "shell" (default: "shell")`

            The type of the shell tool. Always `shell`.

            - `"shell"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `environment: optional ContainerAuto or LocalEnvironment or ContainerReference or null`

            - `ContainerAuto object { type, file_ids, memory_limit, 2 more }`

              - `type: "container_auto" (default: "container_auto")`

                Automatically creates a container for this request

                - `"container_auto"`

              - `file_ids: optional array of string`

                An optional list of uploaded files to make available to your code.

                `maxItems: 50`

              - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                The memory limit for the container.

                - `"1g"`

                - `"4g"`

                - `"16g"`

                - `"64g"`

              - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `ContainerNetworkPolicyDisabled object { type }`

                - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

              - `skills: optional array of SkillReference or InlineSkill`

                An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                `maxItems: 200`

                - `SkillReference object { skill_id, type, version }`

                  - `skill_id: string`

                    The ID of the referenced skill.

                    `minLength: 1`, `maxLength: 64`

                  - `type: "skill_reference" (default: "skill_reference")`

                    References a skill created with the /v1/skills endpoint.

                    - `"skill_reference"`

                  - `version: optional string`

                    Optional skill version. Use a positive integer or 'latest'. Omit for default.

                - `InlineSkill object { description, name, source, type }`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `source: InlineSkillSource`

                    Inline skill payload

                    - `data: string`

                      Base64-encoded skill zip bundle.

                      `minLength: 1`, `maxLength: 70254592`

                    - `media_type: "application/zip" (default: "application/zip")`

                      The media type of the inline skill payload. Must be `application/zip`.

                      - `"application/zip"`

                    - `type: "base64" (default: "base64")`

                      The type of the inline skill source. Must be `base64`.

                      - `"base64"`

                  - `type: "inline" (default: "inline")`

                    Defines an inline skill for this request.

                    - `"inline"`

            - `LocalEnvironment object { type, skills }`

              - `type: "local" (default: "local")`

                Use a local computer environment.

                - `"local"`

              - `skills: optional array of LocalSkill`

                An optional list of skills.

                `maxItems: 200`

                - `description: string`

                  The description of the skill.

                - `name: string`

                  The name of the skill.

                - `path: string`

                  The path to the directory containing the skill.

            - `ContainerReference object { container_id, type }`

              - `container_id: string`

                The ID of the referenced container.

              - `type: "container_reference" (default: "container_reference")`

                References a container created with the /v1/containers endpoint

                - `"container_reference"`

        - `Custom object { name, type, allowed_callers, 4 more }`

          A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

          - `name: string`

            The name of the custom tool, used to identify it in tool calls.

          - `type: "custom" (default: "custom")`

            The type of the custom tool. Always `custom`.

            - `"custom"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `async: optional boolean`

            Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

          - `defer_loading: optional boolean`

            Whether this tool should be deferred and discovered via tool search.

          - `description: optional string`

            Optional description of the custom tool, used to provide more context.

          - `format: optional CustomToolInputFormat`

            The input format for the custom tool. Default is unconstrained text.

            - `Text object { type }`

              Unconstrained free-form text.

              - `type: "text" (default: "text")`

                Unconstrained text format. Always `text`.

                - `"text"`

            - `Grammar object { definition, syntax, type }`

              A grammar defined by the user.

              - `definition: string`

                The grammar definition.

              - `syntax: "lark" or "regex"`

                The syntax of the grammar definition. One of `lark` or `regex`.

                - `"lark"`

                - `"regex"`

              - `type: "grammar" (default: "grammar")`

                Grammar format. Always `grammar`.

                - `"grammar"`

        - `Namespace object { description, name, tools, type }`

          Groups function/custom tools under a shared namespace.

          - `description: string`

            A description of the namespace shown to the model.

          - `name: string`

            The namespace name used in tool calls (for example, `crm`).

            `minLength: 1`

          - `tools: array of Function { name, type, allowed_callers, 6 more }  or Custom { name, type, allowed_callers, 4 more }`

            The function/custom tools available inside this namespace.

            `minItems: 1`

            - `Function object { name, type, allowed_callers, 6 more }`

              - `name: string`

                `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

              - `type: "function" (default: "function")`

                - `"function"`

              - `allowed_callers: optional array of "direct" or "programmatic" or null`

                The tool invocation context(s).

                `minItems: 1`

                - `"direct"`

                - `"programmatic"`

              - `async: optional boolean`

                Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

              - `defer_loading: optional boolean`

                Whether this function should be deferred and discovered via tool search.

              - `description: optional string or null`

              - `output_schema: optional map[unknown] or null`

                A JSON Schema describing the JSON value encoded in string outputs for this function tool. This does not describe content-array outputs.

              - `parameters: optional unknown or null`

              - `strict: optional boolean or null`

                Whether to enforce strict parameter validation. If omitted, Responses attempts to use strict validation when the schema is compatible, and falls back to non-strict validation otherwise.

            - `Custom object { name, type, allowed_callers, 4 more }`

              A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

              - `name: string`

                The name of the custom tool, used to identify it in tool calls.

              - `type: "custom" (default: "custom")`

                The type of the custom tool. Always `custom`.

                - `"custom"`

              - `allowed_callers: optional array of "direct" or "programmatic" or null`

                The tool invocation context(s).

                `minItems: 1`

                - `"direct"`

                - `"programmatic"`

              - `async: optional boolean`

                Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

              - `defer_loading: optional boolean`

                Whether this tool should be deferred and discovered via tool search.

              - `description: optional string`

                Optional description of the custom tool, used to provide more context.

              - `format: optional CustomToolInputFormat`

                The input format for the custom tool. Default is unconstrained text.

          - `type: "namespace" (default: "namespace")`

            The type of the tool. Always `namespace`.

            - `"namespace"`

        - `ToolSearch object { type, description, execution, parameters }`

          Hosted or BYOT tool search configuration for deferred tools.

          - `type: "tool_search" (default: "tool_search")`

            The type of the tool. Always `tool_search`.

            - `"tool_search"`

          - `description: optional string or null`

            Description shown to the model for a client-executed tool search tool.

          - `execution: optional "server" or "client"`

            Whether tool search is executed by the server or by the client.

            - `"server"`

            - `"client"`

          - `parameters: optional unknown or null`

            Parameter schema for a client-executed tool search tool.

        - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

          This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

          - `type: "web_search_preview" or "web_search_preview_2025_03_11" (default: "web_search_preview")`

            The type of the web search tool. One of `web_search_preview` or `web_search_preview_2025_03_11`.

            - `"web_search_preview"`

            - `"web_search_preview_2025_03_11"`

          - `search_content_types: optional array of "text" or "image"`

            Response only. Omit this field when using `web_search_preview` or `web_search_preview_2025_03_11`. To choose which content types to search, use `web_search`.

            - `"text"`

            - `"image"`

          - `search_context_size: optional "low" or "medium" or "high"`

            High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `user_location: optional object { type, city, country, 2 more }  or null`

            The approximate location of the user. If omitted or null, defaults to the United States. To avoid this fallback, pass `{"type": "approximate"}` without location fields. To localize results, provide the relevant location fields.

            - `type: "approximate" (default: "approximate")`

              The type of location approximation. Always `approximate`.

              - `"approximate"`

            - `city: optional string or null`

              Free text input for the city of the user, e.g. `San Francisco`.

            - `country: optional string or null`

              The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

            - `region: optional string or null`

              Free text input for the region of the user, e.g. `California`.

            - `timezone: optional string or null`

              The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

        - `ApplyPatch object { type, allowed_callers }`

          Allows the assistant to create, delete, or update files using unified diffs.

          - `type: "apply_patch" (default: "apply_patch")`

            The type of the tool. Always `apply_patch`.

            - `"apply_patch"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

        - `VideoRead object { execution, type }`

          Reads metadata, frames, and audio from video references in user messages. Supply this tool once. Set `execution` on the tool and each new reference to the same value. With `server`, supply a Files API `file_id` on the reference. The service performs reads and includes calls and their outputs in the response. With `client`, supply a local `video_id` and fulfill the returned calls.
          Hosted reads require unrestricted processing and cannot be combined with tools that require a client handoff. In the beta Responses API, hosted reads also cannot be combined with `multi_agent.enabled: true`. Both modes support response creation and compaction. Neither mode supports Conversations, signed assistant history, or input token counting. Background requests require `store: false` and inline history without `previous_response_id`.
          For client reads with `store: true`, send the matching tool outputs with `previous_response_id` set to the response that requested them. With stateless HTTP, replay prior input and response items in order before appending the tool outputs. For hosted replay, include the original video reference and completed calls with their matching results in order. On a WebSocket connection, use `previous_response_id` on that same connection to continue an unstored response.
          The combined inline image and audio data in `input`, including data URL prefixes and encoded bytes, must be less than 512 MiB per request.

          - `execution: "client" or "server"`

            Where to read the video source.

            - `"client"`

            - `"server"`

          - `type: "video_read" (default: "video_read")`

            The tool type. Always `video_read`.

            - `"video_read"`

      - `top_p: optional number (default: 1)`

        An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

- `error: EvalAPIError or null`

  An object representing an error response from the Eval API.

  - `code: string`

    The error code.

  - `message: string`

    The error message.

- `eval_id: string`

  The identifier of the associated evaluation.

- `metadata: Metadata or null`

  Set of 16 key-value pairs that can be attached to an object. This can be
  useful for storing additional information about the object in a structured
  format.

  Keys are strings with a maximum length of 64 characters. Values are strings
  with a maximum length of 512 characters.

- `model: string or null`

  The model that is evaluated, if applicable.

- `name: string or null`

  The name of the evaluation run.

- `object: "eval.run" (default: "eval.run")`

  The type of the object. Always "eval.run".

  - `"eval.run"`

- `per_model_usage: array of object { cached_tokens, completion_tokens, invocation_count, 3 more }  or null`

  Usage statistics for each model during the evaluation run.

  - `cached_tokens: integer`

    The number of tokens retrieved from cache.

  - `completion_tokens: integer`

    The number of completion tokens generated.

  - `invocation_count: integer`

    The number of invocations.

  - `model_name: string`

    The name of the model.

  - `prompt_tokens: integer`

    The number of prompt tokens used.

  - `total_tokens: integer`

    The total number of tokens used.

- `per_testing_criteria_results: array of object { failed, passed, testing_criteria }  or null`

  Results per testing criteria applied during the evaluation run.

  - `failed: integer`

    Number of tests failed for this criteria.

  - `passed: integer`

    Number of tests passed for this criteria.

  - `testing_criteria: string`

    A description of the testing criteria.

- `report_url: string`

  The URL to the rendered evaluation run report on the UI dashboard.

  `format: uri`

- `result_counts: object { errored, failed, passed, total }`

  Counters summarizing the outcomes of the evaluation run.

  - `errored: integer`

    Number of output items that resulted in an error.

  - `failed: integer`

    Number of output items that failed to pass the evaluation.

  - `passed: integer`

    Number of output items that passed the evaluation.

  - `total: integer`

    Total number of executed output items.

- `status: string`

  The status of the evaluation run.

## Delete eval run

**delete** `/evals/{eval_id}/runs/{run_id}`

Delete an eval run.

The Evals API shut down on November 30, 2026.
[Migrate to Promptfoo](/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).

### Path Parameters

- `eval_id: string`

  The ID of the evaluation to delete the run from.

- `run_id: string`

  The ID of the run to delete.

### Returns

- `deleted: optional boolean`

- `object: optional string`

- `run_id: optional string`

## Get eval runs

**get** `/evals/{eval_id}/runs`

Get a list of runs for an evaluation.

The Evals API shut down on November 30, 2026.
[Migrate to Promptfoo](/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).

### Path Parameters

- `eval_id: string`

  The ID of the evaluation to retrieve runs for.

### Query Parameters

- `after: optional string`

  Identifier for the last run from the previous pagination request.

- `limit: optional integer (default: 20)`

  Number of runs to retrieve.

- `order: optional "asc" or "desc" (default: "asc")`

  Sort order for runs by timestamp. Use `asc` for ascending order or `desc` for descending order. Defaults to `asc`.

  - `"asc"`

  - `"desc"`

- `status: optional "queued" or "in_progress" or "completed" or 2 more`

  Filter runs by status. One of `queued` | `in_progress` | `failed` | `completed` | `canceled`.

  - `"queued"`

  - `"in_progress"`

  - `"completed"`

  - `"canceled"`

  - `"failed"`

### Returns

- `data: array of object { id, created_at, data_source, 11 more }`

  An array of eval run objects.

  - `id: string`

    Unique identifier for the evaluation run.

  - `created_at: integer`

    Unix timestamp (in seconds) when the evaluation run was created.

    `format: unixtime`

  - `data_source: CreateEvalJSONLRunDataSource or CreateEvalCompletionsRunDataSource or ResponsesRunDataSource { source, type, input_messages, 2 more }`

    Information about the run's data source.

    - `CreateEvalJSONLRunDataSource object { source, type }`

      A JsonlRunDataSource object with that specifies a JSONL file that matches the eval

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }`

        Determines what populates the `item` namespace in the data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

      - `type: "jsonl" (default: "jsonl")`

        The type of data source. Always `jsonl`.

        - `"jsonl"`

    - `CreateEvalCompletionsRunDataSource object { source, type, input_messages, 2 more }`

      A CompletionsRunDataSource object describing a model sampling configuration.

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or StoredCompletionsRunDataSource { type, created_after, created_before, 3 more }`

        Determines what populates the `item` namespace in this run's data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

        - `StoredCompletionsRunDataSource object { type, created_after, created_before, 3 more }`

          A StoredCompletionsRunDataSource configuration describing a set of filters

          - `type: "stored_completions" (default: "stored_completions")`

            The type of source. Always `stored_completions`.

            - `"stored_completions"`

          - `created_after: optional integer or null`

            An optional Unix timestamp to filter items created after this time.

          - `created_before: optional integer or null`

            An optional Unix timestamp to filter items created before this time.

          - `limit: optional integer or null`

            An optional maximum number of items to return.

          - `metadata: optional Metadata or null`

            Set of 16 key-value pairs that can be attached to an object. This can be
            useful for storing additional information about the object in a structured
            format.

            Keys are strings with a maximum length of 64 characters. Values are strings
            with a maximum length of 512 characters.

          - `model: optional string or null`

            An optional model to filter by (e.g., 'gpt-4.1-mini-2025-04-14').

      - `type: "completions" (default: "completions")`

        The type of run data source. Always `completions`.

        - `"completions"`

      - `input_messages: optional TemplateInputMessages { template, type }  or ItemReferenceInputMessages { item_reference, type }`

        Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

        - `TemplateInputMessages object { template, type }`

          - `template: array of EasyInputMessage or EvalMessageObject { content, role, type }`

            A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

            - `EasyInputMessage object { content, role, phase, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputMessageContentList`

                Text, image, or file input to the model, used to generate a response.
                Can also contain previous assistant responses.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputMessageContentList = array of ResponseInputContent`

                  A list of one or many input items to the model, containing different content
                  types.

                  - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                    A text input to the model.

                    - `text: string`

                      The text input to the model.

                    - `type: "input_text" (default: "input_text")`

                      The type of the input item. Always `input_text`.

                      - `"input_text"`

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

                  - `ResponseInputImage object { detail, type, file_id, 2 more }`

                    An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

                    - `detail: ImageDetail`

                      The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

                      - `"low"`

                      - `"high"`

                      - `"auto"`

                      - `"original"`

                    - `type: "input_image" (default: "input_image")`

                      The type of the input item. Always `input_image`.

                      - `"input_image"`

                    - `file_id: optional string or null`

                      The ID of the file to be sent to the model.

                    - `image_url: optional string or null`

                      The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

                      `format: uri`

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

                  - `ResponseInputFile object { type, detail, file_data, 4 more }`

                    A file input to the model.

                    - `type: "input_file" (default: "input_file")`

                      The type of the input item. Always `input_file`.

                      - `"input_file"`

                    - `detail: optional "auto" or "low" or "high"`

                      The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

                      - `"auto"`

                      - `"low"`

                      - `"high"`

                    - `file_data: optional string`

                      The content of the file to be sent to the model.

                    - `file_id: optional string or null`

                      The ID of the file to be sent to the model.

                    - `file_url: optional string`

                      The URL of the file to be sent to the model.

                      `format: uri`

                    - `filename: optional string`

                      The name of the file to be sent to the model.

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `phase: optional "commentary" or "final_answer" or null`

                Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
                When sending follow-up requests, preserve the phase of every assistant message that includes it.
                Dropping the phase can degrade performance. User messages do not use this field.

                - `"commentary"`

                - `"final_answer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

            - `EvalMessageObject object { content, role, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

                Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

                  - `input_audio: object { data, format }`

                    - `data: string`

                      Base64-encoded audio data.

                    - `format: "mp3" or "wav"`

                      The format of the audio data. Currently supported formats are `mp3` and
                      `wav`.

                      - `"mp3"`

                      - `"wav"`

                  - `type: "input_audio"`

                    The type of the input item. Always `input_audio`.

                    - `"input_audio"`

                - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                  A list of inputs, each of which may be either an input text, output text, input
                  image, or input audio object.

                  - `TextInput = string`

                    A text input to the model.

                  - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                    A text input to the model.

                  - `OutputText object { text, type }`

                    A text output from the model.

                    - `text: string`

                      The text output from the model.

                    - `type: "output_text"`

                      The type of the output text. Always `output_text`.

                      - `"output_text"`

                  - `InputImage object { image_url, type, detail }`

                    An image input block used within EvalItem content arrays.

                    - `image_url: string`

                      The URL of the image input.

                      `format: uri`

                    - `type: "input_image"`

                      The type of the image input. Always `input_image`.

                      - `"input_image"`

                    - `detail: optional string`

                      The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                  - `ResponseInputAudio object { input_audio, type }`

                    An audio input to the model.

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

          - `type: "template"`

            The type of input messages. Always `template`.

            - `"template"`

        - `ItemReferenceInputMessages object { item_reference, type }`

          - `item_reference: string`

            A reference to a variable in the `item` namespace. Ie, "item.input_trajectory"

          - `type: "item_reference"`

            The type of input messages. Always `item_reference`.

            - `"item_reference"`

      - `model: optional string`

        The model to use to sample outputs with the Chat Completions API.

      - `sampling_params: optional object { max_completion_tokens, reasoning_effort, response_format, 4 more }`

        - `max_completion_tokens: optional integer`

          The maximum number of tokens in the generated output.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

          - `"none"`

          - `"minimal"`

          - `"low"`

          - `"medium"`

          - `"high"`

          - `"xhigh"`

          - `"max"`

        - `response_format: optional ResponseFormatText or ResponseFormatJSONSchema or ResponseFormatJSONObject`

          An object specifying the format that the model must output.

          Setting to `{ "type": "json_schema", "json_schema": {...} }` enables
          Structured Outputs which ensures the model will match your supplied JSON
          schema. Learn more in the [Structured Outputs
          guide](/api/docs/guides/structured-outputs).

          Setting to `{ "type": "json_object" }` enables the older JSON mode, which
          ensures the message the model generates is valid JSON. Using `json_schema`
          is preferred for models that support it.

          - `ResponseFormatText object { type }`

            Default response format. Used to generate text responses.

            - `type: "text"`

              The type of response format being defined. Always `text`.

              - `"text"`

          - `ResponseFormatJSONSchema object { json_schema, type }`

            JSON Schema response format. Used to generate structured JSON responses.
            Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

            - `json_schema: object { name, description, schema, strict }`

              Structured Outputs configuration options, including a JSON Schema.

              - `name: string`

                The name of the response format. Must be a-z, A-Z, 0-9, or contain
                underscores and dashes, with a maximum length of 64.

              - `description: optional string`

                A description of what the response format is for, used by the model to
                determine how to respond in the format.

              - `schema: optional map[unknown]`

                The schema for the response format, described as a JSON Schema object.
                Learn how to build JSON schemas [here](https://json-schema.org/).

              - `strict: optional boolean or null (default: false)`

                Whether to enable strict schema adherence when generating the output.
                If set to true, the model will always follow the exact schema defined
                in the `schema` field. Only a subset of JSON Schema is supported when
                `strict` is `true`. To learn more, read the [Structured Outputs
                guide](/api/docs/guides/structured-outputs).

            - `type: "json_schema"`

              The type of response format being defined. Always `json_schema`.

              - `"json_schema"`

          - `ResponseFormatJSONObject object { type }`

            JSON object response format. An older method of generating JSON responses.
            Using `json_schema` is recommended for models that support it. Note that the
            model will not generate JSON without a system or user message instructing it
            to do so.

            - `type: "json_object"`

              The type of response format being defined. Always `json_object`.

              - `"json_object"`

        - `seed: optional integer (default: 42)`

          A seed value to initialize the randomness, during sampling.

        - `temperature: optional number (default: 1)`

          A higher temperature increases randomness in the outputs.

        - `tools: optional array of ChatCompletionFunctionTool`

          A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported.

          - `function: FunctionDefinition`

            - `name: string`

              The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64.

            - `description: optional string`

              A description of what the function does, used by the model to choose when and how to call the function.

            - `parameters: optional FunctionParameters`

              The parameters the functions accepts, described as a JSON Schema object. See the [guide](/api/docs/guides/function-calling) for examples, and the [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format.

              Omitting `parameters` defines a function with an empty parameter list.

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the function call. If set to true, the model will follow the exact schema defined in the `parameters` field. Only a subset of JSON Schema is supported when `strict` is `true`. Learn more about Structured Outputs in the [function calling guide](/api/docs/guides/function-calling).

          - `type: "function"`

            The type of the tool. Currently, only `function` is supported.

            - `"function"`

        - `top_p: optional number (default: 1)`

          An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

    - `ResponsesRunDataSource object { source, type, input_messages, 2 more }`

      A ResponsesRunDataSource object describing a model sampling configuration.

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or EvalResponsesSource { type, created_after, created_before, 8 more }`

        Determines what populates the `item` namespace in this run's data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

        - `EvalResponsesSource object { type, created_after, created_before, 8 more }`

          A EvalResponsesSource object describing a run data source configuration.

          - `type: "responses"`

            The type of run data source. Always `responses`.

            - `"responses"`

          - `created_after: optional integer or null`

            Only include items created after this timestamp (inclusive). This is a query parameter used to select responses.

            `minimum: 0`

          - `created_before: optional integer or null`

            Only include items created before this timestamp (inclusive). This is a query parameter used to select responses.

            `minimum: 0`

          - `instructions_search: optional string or null`

            Optional string to search the 'instructions' field. This is a query parameter used to select responses.

          - `metadata: optional unknown or null`

            Metadata filter for the responses. This is a query parameter used to select responses.

          - `model: optional string or null`

            The name of the model to find responses for. This is a query parameter used to select responses.

          - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

            Controls how much the model reasons. Lower effort can reduce latency and
            reasoning token use. Supported values and defaults depend on the model
            and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
            `xhigh`, and `max`.

            The schema lists `medium` as the default. If you omit this field, the
            model's default can be `none`. If you need `medium`, set it explicitly
            when supported. A client that inserts `medium` can enable reasoning and
            cause the API to reject a custom `temperature` or `top_p`.

            When creating a response, use `reasoning.effort`. In Chat Completions,
            use `reasoning_effort`. The same model can accept `max` on Responses
            and reject it on Chat Completions. Chat Completions can reject an
            explicit `null`. See the
            [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

          - `temperature: optional number or null`

            Sampling temperature. This is a query parameter used to select responses.

          - `tools: optional array of string or null`

            List of tool names. This is a query parameter used to select responses.

          - `top_p: optional number or null`

            Nucleus sampling parameter. This is a query parameter used to select responses.

          - `users: optional array of string or null`

            List of user identifiers. This is a query parameter used to select responses.

      - `type: "responses" (default: "responses")`

        The type of run data source. Always `responses`.

        - `"responses"`

      - `input_messages: optional InputMessagesTemplate { template, type }  or InputMessagesItemReference { item_reference, type }`

        Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

        - `InputMessagesTemplate object { template, type }`

          - `template: array of ChatMessage { content, role }  or EvalMessageObject { content, role, type }`

            A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

            - `ChatMessage object { content, role }`

              - `content: string`

                The content of the message.

              - `role: string`

                The role of the message (e.g. "system", "assistant", "user").

            - `EvalMessageObject object { content, role, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

                Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

                - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                  A list of inputs, each of which may be either an input text, output text, input
                  image, or input audio object.

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

          - `type: "template"`

            The type of input messages. Always `template`.

            - `"template"`

        - `InputMessagesItemReference object { item_reference, type }`

          - `item_reference: string`

            A reference to a variable in the `item` namespace. Ie, "item.name"

          - `type: "item_reference"`

            The type of input messages. Always `item_reference`.

            - `"item_reference"`

      - `model: optional string`

        The model to use to sample outputs with the Responses API.

      - `sampling_params: optional object { max_completion_tokens, reasoning_effort, seed, 4 more }`

        - `max_completion_tokens: optional integer`

          The maximum number of tokens in the generated output.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `seed: optional integer (default: 42)`

          A seed value to initialize the randomness, during sampling.

        - `temperature: optional number (default: 1)`

          A higher temperature increases randomness in the outputs.

        - `text: optional object { format }`

          Configuration options for a text response from the model. Can be plain
          text or structured JSON data. Learn more:

          - [Text inputs and outputs](/api/docs/guides/text)
          - [Structured Outputs](/api/docs/guides/structured-outputs)

          - `format: optional ResponseFormatTextConfig`

            An object specifying the format that the model must output.

            Configuring `{ "type": "json_schema" }` enables Structured Outputs,
            which ensures the model will match your supplied JSON schema. Learn more in the
            [Structured Outputs guide](/api/docs/guides/structured-outputs).

            The default format is `{ "type": "text" }` with no additional options.

            Setting to `{ "type": "json_object" }` enables the older JSON mode, which
            ensures the message the model generates is valid JSON. Using `json_schema`
            is preferred for models that support it.

            - `ResponseFormatText object { type }`

              Default response format. Used to generate text responses.

            - `ResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

              JSON Schema response format. Used to generate structured JSON responses.
              Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

              - `name: string`

                The name of the response format. Must be a-z, A-Z, 0-9, or contain
                underscores and dashes, with a maximum length of 64.

              - `schema: map[unknown]`

                The schema for the response format, described as a JSON Schema object.
                Learn how to build JSON schemas [here](https://json-schema.org/).

              - `type: "json_schema"`

                The type of response format being defined. Always `json_schema`.

                - `"json_schema"`

              - `description: optional string`

                A description of what the response format is for, used by the model to
                determine how to respond in the format.

              - `strict: optional boolean or null (default: false)`

                Whether to enable strict schema adherence when generating the output.
                If set to true, the model will always follow the exact schema defined
                in the `schema` field. Only a subset of JSON Schema is supported when
                `strict` is `true`. To learn more, read the [Structured Outputs
                guide](/api/docs/guides/structured-outputs).

            - `ResponseFormatJSONObject object { type }`

              JSON object response format. An older method of generating JSON responses.
              Using `json_schema` is recommended for models that support it. Note that the
              model will not generate JSON without a system or user message instructing it
              to do so.

        - `tools: optional array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 14 more`

          An array of tools the model may call while generating a response. You
          can specify which tool to use by setting the `tool_choice` parameter.

          The two categories of tools you can provide the model are:

          - **Built-in tools**: Tools that are provided by OpenAI that extend the
            model's capabilities, like [web search](/api/docs/guides/tools-web-search)
            or [file search](/api/docs/guides/tools-file-search). Learn more about
            [built-in tools](/api/docs/guides/tools).
          - **Function calls (custom tools)**: Functions that are defined by you,
            enabling the model to call your own code. Learn more about
            [function calling](/api/docs/guides/function-calling).

          - `Function object { name, parameters, strict, 6 more }`

            Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

            - `name: string`

              The name of the function to call.

            - `parameters: map[unknown] or null`

              A JSON schema object describing the parameters of the function.

            - `strict: boolean or null`

              Whether strict parameter validation is enforced for this function tool.

            - `type: "function" (default: "function")`

              The type of the function tool. Always `function`.

              - `"function"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              - `"direct"`

              - `"programmatic"`

            - `async: optional boolean`

            - `defer_loading: optional boolean`

              Whether this function is deferred and loaded via tool search.

            - `description: optional string or null`

              A description of the function. Used by the model to determine whether or not to call the function.

            - `output_schema: optional map[unknown] or null`

              A JSON schema object describing the JSON value encoded in string outputs for this function.

          - `FileSearch object { type, vector_store_ids, filters, 2 more }`

            A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

            - `type: "file_search" (default: "file_search")`

              The type of the file search tool. Always `file_search`.

              - `"file_search"`

            - `vector_store_ids: array of string`

              The IDs of the vector stores to search.

            - `filters: optional ComparisonFilter or CompoundFilter or null`

              A filter to apply.

              - `ComparisonFilter object { key, type, value }`

                A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                - `key: string`

                  The key to compare against the value.

                - `type: "eq" or "ne" or "gt" or 5 more (default: "eq")`

                  Specifies the comparison operator: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin`.

                  - `eq`: equals
                  - `ne`: not equal
                  - `gt`: greater than
                  - `gte`: greater than or equal
                  - `lt`: less than
                  - `lte`: less than or equal
                  - `in`: in
                  - `nin`: not in

                  - `"eq"`

                  - `"ne"`

                  - `"gt"`

                  - `"gte"`

                  - `"lt"`

                  - `"lte"`

                  - `"in"`

                  - `"nin"`

                - `value: string or number or boolean or array of string or number`

                  The value to compare against the attribute key; supports string, number, or boolean types.

                  - `string`

                  - `number`

                  - `boolean`

                  - `array of string or number`

                    - `string`

                    - `number`

              - `CompoundFilter object { filters, type }`

                Combine multiple filters using `and` or `or`.

                - `filters: array of ComparisonFilter or CompoundFilter`

                  Array of filters to combine. Items can be `ComparisonFilter` or `CompoundFilter`.

                  - `ComparisonFilter object { key, type, value }`

                    A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                  - `CompoundFilter object { filters, type }`

                    Combine multiple filters using `and` or `or`.

                - `type: "and" or "or"`

                  Type of operation: `and` or `or`.

                  - `"and"`

                  - `"or"`

            - `max_num_results: optional integer`

              The maximum number of results to return. This number should be between 1 and 50 inclusive.

            - `ranking_options: optional object { hybrid_search, ranker, score_threshold }`

              Ranking options for search.

              - `hybrid_search: optional object { embedding_weight, text_weight }`

                Weights that control how reciprocal rank fusion balances semantic embedding matches versus sparse keyword matches when hybrid search is enabled.

                - `embedding_weight: number`

                  The weight of the embedding in the reciprocal ranking fusion.

                - `text_weight: number`

                  The weight of the text in the reciprocal ranking fusion.

              - `ranker: optional "auto" or "default-2024-11-15"`

                The ranker to use for the file search.

                - `"auto"`

                - `"default-2024-11-15"`

              - `score_threshold: optional number`

                The score threshold for the file search, a number between 0 and 1. Numbers closer to 1 will attempt to return only the most relevant results, but may return fewer results.

          - `Computer object { type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

            - `type: "computer" (default: "computer")`

              The type of the computer tool. Always `computer`.

              - `"computer"`

          - `ComputerUsePreview object { display_height, display_width, environment, type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

            - `display_height: integer`

              The height of the computer display.

            - `display_width: integer`

              The width of the computer display.

            - `environment: "windows" or "mac" or "linux" or 2 more`

              The type of computer environment to control.

              - `"windows"`

              - `"mac"`

              - `"linux"`

              - `"ubuntu"`

              - `"browser"`

            - `type: "computer_use_preview" (default: "computer_use_preview")`

              The type of the computer use tool. Always `computer_use_preview`.

              - `"computer_use_preview"`

          - `WebSearch object { type, external_web_access, filters, 4 more }`

            Search the Internet for sources related to the prompt. Learn more about the
            [web search tool](/api/docs/guides/tools-web-search).

            - `type: "web_search" or "web_search_2025_08_26" (default: "web_search")`

              The type of the web search tool. One of `web_search` or `web_search_2025_08_26`.

              - `"web_search"`

              - `"web_search_2025_08_26"`

            - `external_web_access: optional boolean (default: true)`

              Allow live internet access for web search. Defaults to true when omitted. When false, the web search tool runs in offline/cache-only mode and will not fetch new external content.

            - `filters: optional object { allowed_domains }  or null`

              Filters for the search.

              - `allowed_domains: optional array of string or null (default: [])`

                Allowed domains for the search. If not provided, all domains are allowed.
                Subdomains of the provided domains are allowed as well.

                Example: `["pubmed.ncbi.nlm.nih.gov"]`

            - `image_settings: optional object { caption, max_results }`

              Image settings applied to web search.

              - `caption: optional boolean or null`

                Whether to include captions for image results.

              - `max_results: optional integer or null`

                The maximum number of image results to return.

                `minimum: 1`

            - `search_content_types: optional array of "text" or "image"`

              The content types to include in web search results.

              `minItems: 1`

              - `"text"`

              - `"image"`

            - `search_context_size: optional "low" or "medium" or "high" (default: "medium")`

              High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `user_location: optional object { city, country, region, 2 more }  or null`

              The approximate location of the user. If omitted or null, defaults to the
              United States. To avoid this fallback, pass `{"type": "approximate"}` without
              location fields. To localize results, provide the relevant location fields.

              - `city: optional string or null`

                Free text input for the city of the user, e.g. `San Francisco`.

              - `country: optional string or null`

                The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

              - `region: optional string or null`

                Free text input for the region of the user, e.g. `California`.

              - `timezone: optional string or null`

                The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

              - `type: optional "approximate" (default: "approximate")`

                The type of location approximation. Always `approximate`.

                - `"approximate"`

          - `Mcp object { server_label, type, allowed_callers, 9 more }`

            Give the model access to additional tools via remote Model Context Protocol
            (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

            - `server_label: string`

              A label for this MCP server, used to identify it in tool calls.

            - `type: "mcp"`

              The type of the MCP tool. Always `mcp`.

              - `"mcp"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `allowed_tools: optional array of string or McpToolFilter { read_only, tool_names }  or null`

              List of allowed tool names or a filter object.

              - `McpAllowedTools = array of string`

                A string array of allowed tool names

              - `McpToolFilter object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

            - `authorization: optional string`

              An OAuth access token that can be used with a remote MCP server, either
              with a custom MCP server URL or a service connector. Your application
              must handle the OAuth authorization flow and provide the token here.

            - `connector_id: optional "connector_dropbox" or "connector_gmail" or "connector_googlecalendar" or 5 more`

              Identifier for service connectors, like those available in ChatGPT. One of
              `server_url`, `connector_id`, or `tunnel_id` must be provided. Learn more
              about service connectors [here](/api/docs/guides/tools-connectors-mcp#connectors).

              This field is deprecated for models released after September 1, 2026.
              Use `server_url` to connect to a remote MCP server, or `tunnel_id` to
              connect through a Secure MCP Tunnel.

              Currently supported `connector_id` values are:

              - Dropbox: `connector_dropbox`
              - Gmail: `connector_gmail`
              - Google Calendar: `connector_googlecalendar`
              - Google Drive: `connector_googledrive`
              - Microsoft Teams: `connector_microsoftteams`
              - Outlook Calendar: `connector_outlookcalendar`
              - Outlook Email: `connector_outlookemail`
              - SharePoint: `connector_sharepoint`

              - `"connector_dropbox"`

              - `"connector_gmail"`

              - `"connector_googlecalendar"`

              - `"connector_googledrive"`

              - `"connector_microsoftteams"`

              - `"connector_outlookcalendar"`

              - `"connector_outlookemail"`

              - `"connector_sharepoint"`

            - `defer_loading: optional boolean`

              Whether this MCP tool is deferred and discovered via tool search.

            - `headers: optional map[string] or null`

              Optional HTTP headers to send to the MCP server. Use for authentication
              or other purposes.

            - `require_approval: optional McpToolApprovalFilter { always, never }  or "always" or "never" or null (default: "always")`

              Specify which of the MCP server's tools require approval.

              - `McpToolApprovalFilter object { always, never }`

                Specify which of the MCP server's tools require approval. Can be
                `always`, `never`, or a filter object associated with tools
                that require approval.

                - `always: optional object { read_only, tool_names }`

                  A filter object to specify which tools are allowed.

                  - `read_only: optional boolean`

                    Indicates whether or not a tool modifies data or is read-only. If an
                    MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                    it will match this filter.

                  - `tool_names: optional array of string`

                    List of allowed tool names.

                - `never: optional object { read_only, tool_names }`

                  A filter object to specify which tools are allowed.

                  - `read_only: optional boolean`

                    Indicates whether or not a tool modifies data or is read-only. If an
                    MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                    it will match this filter.

                  - `tool_names: optional array of string`

                    List of allowed tool names.

              - `McpToolApprovalSetting = "always" or "never"`

                Specify a single approval policy for all tools. One of `always` or
                `never`. When set to `always`, all tools will require approval. When
                set to `never`, all tools will not require approval.

                - `"always"`

                - `"never"`

            - `server_description: optional string`

              Optional description of the MCP server, used to provide more context.

            - `server_url: optional string`

              The URL for the MCP server. One of `server_url`, `connector_id`, or
              `tunnel_id` must be provided.

              `format: uri`

            - `tunnel_id: optional string`

              The Secure MCP Tunnel ID to use instead of a direct server URL. One of
              `server_url`, `connector_id`, or `tunnel_id` must be provided.

              `pattern: ^tunnel_[a-z0-9]{32}$`

          - `CodeInterpreter object { container, type, allowed_callers }`

            A tool that runs Python code to help generate a response to a prompt.

            - `container: string or CodeInterpreterToolAuto { type, file_ids, memory_limit, network_policy }`

              The code interpreter container. Can be a container ID or an object that
              specifies uploaded file IDs to make available to your code, along with an
              optional `memory_limit` setting.

              - `string`

                The container ID.

              - `CodeInterpreterToolAuto object { type, file_ids, memory_limit, network_policy }`

                Configuration for a code interpreter container. Optionally specify the IDs of the files to run the code on.

                - `type: "auto" (default: "auto")`

                  Always `auto`.

                  - `"auto"`

                - `file_ids: optional array of string`

                  An optional list of uploaded files to make available to your code.

                  `maxItems: 50`

                - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                  The memory limit for the code interpreter container.

                  - `"1g"`

                  - `"4g"`

                  - `"16g"`

                  - `"64g"`

                - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `ContainerNetworkPolicyDisabled object { type }`

                    - `type: "disabled" (default: "disabled")`

                      Disable outbound network access. Always `disabled`.

                      - `"disabled"`

                  - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                    - `allowed_domains: array of string`

                      A list of allowed domains when type is `allowlist`.

                      `minItems: 1`

                    - `type: "allowlist" (default: "allowlist")`

                      Allow outbound network access only to specified domains. Always `allowlist`.

                      - `"allowlist"`

                    - `domain_secrets: optional array of ContainerNetworkPolicyDomainSecret`

                      Optional domain-scoped secrets for allowlisted domains.

                      `minItems: 1`

                      - `domain: string`

                        The domain associated with the secret.

                        `minLength: 1`

                      - `name: string`

                        The name of the secret to inject for the domain.

                        `minLength: 1`

                      - `value: string`

                        The secret value to inject for the domain.

                        `minLength: 1`, `maxLength: 10485760`

            - `type: "code_interpreter"`

              The type of the code interpreter tool. Always `code_interpreter`.

              - `"code_interpreter"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

          - `Clock object { type }`

            - `type: "clock" (default: "clock")`

              The tool type. Always `clock`.

              - `"clock"`

          - `ProgrammaticToolCalling object { type }`

            - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

              The type of the tool. Always `programmatic_tool_calling`.

              - `"programmatic_tool_calling"`

          - `ImageGeneration object { type, action, background, 13 more }`

            A tool that generates images using the GPT image models.

            - `type: "image_generation"`

              The type of the image generation tool. Always `image_generation`.

              - `"image_generation"`

            - `action: optional "generate" or "edit" or "auto"`

              Whether to generate a new image or edit an existing image. Default: `auto`.

              - `"generate"`

              - `"edit"`

              - `"auto"`

            - `background: optional "transparent" or "opaque" or "auto" (default: "auto")`

              Choose `auto` (default), `opaque` or `transparent`. For transparent backgrounds,
              use a supported model such as GPT Image 2.6 Sunburst or Flare and set `output_format` to `png` or `webp`.

              - `"transparent"`

              - `"opaque"`

              - `"auto"`

            - `complexity: optional "low" or "medium" or "high"`

              Computation spent planning the image, independently of rendering quality.
              Overrides the outer response's `reasoning.effort` for image generation.
              When omitted, inherits a supported outer reasoning effort or uses the
              image model's configured default.
              For SVG output, controls the reference image, not the SVG author's
              reasoning.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `frame_count: optional integer (default: 9)`

              Number of GIF frames. Requires `output_format` to be `gif`. Default: 9.

              `minimum: 2`, `maximum: 16`

            - `frame_duration_ms: optional integer (default: 200)`

              Duration of each GIF frame in milliseconds, rounded to 10 ms.
              Requires `output_format` to be `gif`. Default: 200.

              `minimum: 20`, `maximum: 2000`

            - `input_fidelity: optional "high" or "low" or null`

              Legacy control for matching the style and features of input images. Omit this parameter for GPT Image 2 and later.

              - `"high"`

              - `"low"`

            - `input_image_mask: optional object { file_id, image_url }`

              Optional mask for inpainting. Contains `image_url`
              (string, optional) and `file_id` (string, optional).

              - `file_id: optional string`

                File ID for the mask image.

              - `image_url: optional string`

                Base64-encoded mask image.

            - `model: optional string or "gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

              Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
              The default is `gpt-image-2.6-sunburst`.

              - `string`

              - `"gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

                Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
                The default is `gpt-image-2.6-sunburst`.

                - `"gpt-image-2.6-sunburst"`

                - `"gpt-image-2.5-sunburst"`

                - `"gpt-image-2.5-sunburst-2026-09-08"`

                - `"gpt-image-2.5-flare"`

                - `"gpt-image-2.5-flare-2026-09-08"`

                - `"gpt-image-2.6-flare"`

            - `moderation: optional "auto" or "low" (default: "auto")`

              Moderation level for the generated image. Default: `auto`.

              - `"auto"`

              - `"low"`

            - `output_compression: optional integer (default: 100)`

              Compression level for the output image. Default: 100.

              `minimum: 0`, `maximum: 100`

            - `output_format: optional "png" or "webp" or "jpeg" or 2 more (default: "png")`

              The output format of the generated image. One of `png`, `webp`, `jpeg`,
              `gif`, or `svg`. Default: `png`. GIF and SVG output require a model
              that supports the selected format. GIF output does not support
              partial image streaming (`partial_images` greater than `0`),
              `input_image_mask`, or custom `output_compression`.
              Responses lifecycle events can still be streamed for GIF output.

              - `"png"`

              - `"webp"`

              - `"jpeg"`

              - `"gif"`

              - `"svg"`

            - `partial_images: optional integer (default: 0)`

              Number of partial images to generate in streaming mode, from 0 (default value) to 3.

              `minimum: 0`, `maximum: 3`

            - `quality: optional "low" or "medium" or "high" or 3 more (default: "auto")`

              Output quality defaults to `auto`. Choose `low`, `medium`, or `high`.
              GPT Image 2.6 and 2.5 Sunburst and Flare also support `xhigh` and `max`.

              - `"low"`

              - `"medium"`

              - `"high"`

              - `"xhigh"`

              - `"max"`

              - `"auto"`

            - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

              Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
              Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
              The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
              until their scheduled shutdown on February 10, 2027.
              Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
              between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
              resolutions above `2560x1440` are experimental.

              - `string`

              - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

                Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
                Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
                The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
                until their scheduled shutdown on February 10, 2027.
                Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
                between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
                resolutions above `2560x1440` are experimental.

                - `"1024x1024"`

                - `"1024x1536"`

                - `"1536x1024"`

                - `"auto"`

            - `svg: optional object { model, reasoning }`

              SVG author model settings. Requires `output_format` to be `svg`.
              When SVG model selection is enabled, omitting this object uses the
              outer response model. Otherwise, the default SVG author is used and
              explicit model overrides are unavailable.

              - `model: optional string`

                `minLength: 1`

              - `reasoning: optional object { effort }  or null`

                Reasoning effort for SVG authoring. When omitted, uses the author model's default in both Images and Responses.

                - `effort: optional "none" or "minimal" or "low" or 4 more`

                  Controls how much effort the model should spend on reasoning for this request.

                  - `"none"`

                  - `"minimal"`

                  - `"low"`

                  - `"medium"`

                  - `"high"`

                  - `"xhigh"`

                  - `"max"`

          - `Shell object { type, allowed_callers, environment }`

            A tool that allows the model to execute shell commands.

            - `type: "shell" (default: "shell")`

              The type of the shell tool. Always `shell`.

              - `"shell"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `environment: optional ContainerAuto or LocalEnvironment or ContainerReference or null`

              - `ContainerAuto object { type, file_ids, memory_limit, 2 more }`

                - `type: "container_auto" (default: "container_auto")`

                  Automatically creates a container for this request

                  - `"container_auto"`

                - `file_ids: optional array of string`

                  An optional list of uploaded files to make available to your code.

                  `maxItems: 50`

                - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                  The memory limit for the container.

                  - `"1g"`

                  - `"4g"`

                  - `"16g"`

                  - `"64g"`

                - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `ContainerNetworkPolicyDisabled object { type }`

                  - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                - `skills: optional array of SkillReference or InlineSkill`

                  An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                  `maxItems: 200`

                  - `SkillReference object { skill_id, type, version }`

                    - `skill_id: string`

                      The ID of the referenced skill.

                      `minLength: 1`, `maxLength: 64`

                    - `type: "skill_reference" (default: "skill_reference")`

                      References a skill created with the /v1/skills endpoint.

                      - `"skill_reference"`

                    - `version: optional string`

                      Optional skill version. Use a positive integer or 'latest'. Omit for default.

                  - `InlineSkill object { description, name, source, type }`

                    - `description: string`

                      The description of the skill.

                    - `name: string`

                      The name of the skill.

                    - `source: InlineSkillSource`

                      Inline skill payload

                      - `data: string`

                        Base64-encoded skill zip bundle.

                        `minLength: 1`, `maxLength: 70254592`

                      - `media_type: "application/zip" (default: "application/zip")`

                        The media type of the inline skill payload. Must be `application/zip`.

                        - `"application/zip"`

                      - `type: "base64" (default: "base64")`

                        The type of the inline skill source. Must be `base64`.

                        - `"base64"`

                    - `type: "inline" (default: "inline")`

                      Defines an inline skill for this request.

                      - `"inline"`

              - `LocalEnvironment object { type, skills }`

                - `type: "local" (default: "local")`

                  Use a local computer environment.

                  - `"local"`

                - `skills: optional array of LocalSkill`

                  An optional list of skills.

                  `maxItems: 200`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `path: string`

                    The path to the directory containing the skill.

              - `ContainerReference object { container_id, type }`

                - `container_id: string`

                  The ID of the referenced container.

                - `type: "container_reference" (default: "container_reference")`

                  References a container created with the /v1/containers endpoint

                  - `"container_reference"`

          - `Custom object { name, type, allowed_callers, 4 more }`

            A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

            - `name: string`

              The name of the custom tool, used to identify it in tool calls.

            - `type: "custom" (default: "custom")`

              The type of the custom tool. Always `custom`.

              - `"custom"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `async: optional boolean`

              Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

            - `defer_loading: optional boolean`

              Whether this tool should be deferred and discovered via tool search.

            - `description: optional string`

              Optional description of the custom tool, used to provide more context.

            - `format: optional CustomToolInputFormat`

              The input format for the custom tool. Default is unconstrained text.

              - `Text object { type }`

                Unconstrained free-form text.

                - `type: "text" (default: "text")`

                  Unconstrained text format. Always `text`.

                  - `"text"`

              - `Grammar object { definition, syntax, type }`

                A grammar defined by the user.

                - `definition: string`

                  The grammar definition.

                - `syntax: "lark" or "regex"`

                  The syntax of the grammar definition. One of `lark` or `regex`.

                  - `"lark"`

                  - `"regex"`

                - `type: "grammar" (default: "grammar")`

                  Grammar format. Always `grammar`.

                  - `"grammar"`

          - `Namespace object { description, name, tools, type }`

            Groups function/custom tools under a shared namespace.

            - `description: string`

              A description of the namespace shown to the model.

            - `name: string`

              The namespace name used in tool calls (for example, `crm`).

              `minLength: 1`

            - `tools: array of Function { name, type, allowed_callers, 6 more }  or Custom { name, type, allowed_callers, 4 more }`

              The function/custom tools available inside this namespace.

              `minItems: 1`

              - `Function object { name, type, allowed_callers, 6 more }`

                - `name: string`

                  `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

                - `type: "function" (default: "function")`

                  - `"function"`

                - `allowed_callers: optional array of "direct" or "programmatic" or null`

                  The tool invocation context(s).

                  `minItems: 1`

                  - `"direct"`

                  - `"programmatic"`

                - `async: optional boolean`

                  Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

                - `defer_loading: optional boolean`

                  Whether this function should be deferred and discovered via tool search.

                - `description: optional string or null`

                - `output_schema: optional map[unknown] or null`

                  A JSON Schema describing the JSON value encoded in string outputs for this function tool. This does not describe content-array outputs.

                - `parameters: optional unknown or null`

                - `strict: optional boolean or null`

                  Whether to enforce strict parameter validation. If omitted, Responses attempts to use strict validation when the schema is compatible, and falls back to non-strict validation otherwise.

              - `Custom object { name, type, allowed_callers, 4 more }`

                A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

                - `name: string`

                  The name of the custom tool, used to identify it in tool calls.

                - `type: "custom" (default: "custom")`

                  The type of the custom tool. Always `custom`.

                  - `"custom"`

                - `allowed_callers: optional array of "direct" or "programmatic" or null`

                  The tool invocation context(s).

                  `minItems: 1`

                  - `"direct"`

                  - `"programmatic"`

                - `async: optional boolean`

                  Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

                - `defer_loading: optional boolean`

                  Whether this tool should be deferred and discovered via tool search.

                - `description: optional string`

                  Optional description of the custom tool, used to provide more context.

                - `format: optional CustomToolInputFormat`

                  The input format for the custom tool. Default is unconstrained text.

            - `type: "namespace" (default: "namespace")`

              The type of the tool. Always `namespace`.

              - `"namespace"`

          - `ToolSearch object { type, description, execution, parameters }`

            Hosted or BYOT tool search configuration for deferred tools.

            - `type: "tool_search" (default: "tool_search")`

              The type of the tool. Always `tool_search`.

              - `"tool_search"`

            - `description: optional string or null`

              Description shown to the model for a client-executed tool search tool.

            - `execution: optional "server" or "client"`

              Whether tool search is executed by the server or by the client.

              - `"server"`

              - `"client"`

            - `parameters: optional unknown or null`

              Parameter schema for a client-executed tool search tool.

          - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

            This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

            - `type: "web_search_preview" or "web_search_preview_2025_03_11" (default: "web_search_preview")`

              The type of the web search tool. One of `web_search_preview` or `web_search_preview_2025_03_11`.

              - `"web_search_preview"`

              - `"web_search_preview_2025_03_11"`

            - `search_content_types: optional array of "text" or "image"`

              Response only. Omit this field when using `web_search_preview` or `web_search_preview_2025_03_11`. To choose which content types to search, use `web_search`.

              - `"text"`

              - `"image"`

            - `search_context_size: optional "low" or "medium" or "high"`

              High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `user_location: optional object { type, city, country, 2 more }  or null`

              The approximate location of the user. If omitted or null, defaults to the United States. To avoid this fallback, pass `{"type": "approximate"}` without location fields. To localize results, provide the relevant location fields.

              - `type: "approximate" (default: "approximate")`

                The type of location approximation. Always `approximate`.

                - `"approximate"`

              - `city: optional string or null`

                Free text input for the city of the user, e.g. `San Francisco`.

              - `country: optional string or null`

                The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

              - `region: optional string or null`

                Free text input for the region of the user, e.g. `California`.

              - `timezone: optional string or null`

                The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

          - `ApplyPatch object { type, allowed_callers }`

            Allows the assistant to create, delete, or update files using unified diffs.

            - `type: "apply_patch" (default: "apply_patch")`

              The type of the tool. Always `apply_patch`.

              - `"apply_patch"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

          - `VideoRead object { execution, type }`

            Reads metadata, frames, and audio from video references in user messages. Supply this tool once. Set `execution` on the tool and each new reference to the same value. With `server`, supply a Files API `file_id` on the reference. The service performs reads and includes calls and their outputs in the response. With `client`, supply a local `video_id` and fulfill the returned calls.
            Hosted reads require unrestricted processing and cannot be combined with tools that require a client handoff. In the beta Responses API, hosted reads also cannot be combined with `multi_agent.enabled: true`. Both modes support response creation and compaction. Neither mode supports Conversations, signed assistant history, or input token counting. Background requests require `store: false` and inline history without `previous_response_id`.
            For client reads with `store: true`, send the matching tool outputs with `previous_response_id` set to the response that requested them. With stateless HTTP, replay prior input and response items in order before appending the tool outputs. For hosted replay, include the original video reference and completed calls with their matching results in order. On a WebSocket connection, use `previous_response_id` on that same connection to continue an unstored response.
            The combined inline image and audio data in `input`, including data URL prefixes and encoded bytes, must be less than 512 MiB per request.

            - `execution: "client" or "server"`

              Where to read the video source.

              - `"client"`

              - `"server"`

            - `type: "video_read" (default: "video_read")`

              The tool type. Always `video_read`.

              - `"video_read"`

        - `top_p: optional number (default: 1)`

          An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

  - `error: EvalAPIError or null`

    An object representing an error response from the Eval API.

    - `code: string`

      The error code.

    - `message: string`

      The error message.

  - `eval_id: string`

    The identifier of the associated evaluation.

  - `metadata: Metadata or null`

    Set of 16 key-value pairs that can be attached to an object. This can be
    useful for storing additional information about the object in a structured
    format.

    Keys are strings with a maximum length of 64 characters. Values are strings
    with a maximum length of 512 characters.

  - `model: string or null`

    The model that is evaluated, if applicable.

  - `name: string or null`

    The name of the evaluation run.

  - `object: "eval.run" (default: "eval.run")`

    The type of the object. Always "eval.run".

    - `"eval.run"`

  - `per_model_usage: array of object { cached_tokens, completion_tokens, invocation_count, 3 more }  or null`

    Usage statistics for each model during the evaluation run.

    - `cached_tokens: integer`

      The number of tokens retrieved from cache.

    - `completion_tokens: integer`

      The number of completion tokens generated.

    - `invocation_count: integer`

      The number of invocations.

    - `model_name: string`

      The name of the model.

    - `prompt_tokens: integer`

      The number of prompt tokens used.

    - `total_tokens: integer`

      The total number of tokens used.

  - `per_testing_criteria_results: array of object { failed, passed, testing_criteria }  or null`

    Results per testing criteria applied during the evaluation run.

    - `failed: integer`

      Number of tests failed for this criteria.

    - `passed: integer`

      Number of tests passed for this criteria.

    - `testing_criteria: string`

      A description of the testing criteria.

  - `report_url: string`

    The URL to the rendered evaluation run report on the UI dashboard.

    `format: uri`

  - `result_counts: object { errored, failed, passed, total }`

    Counters summarizing the outcomes of the evaluation run.

    - `errored: integer`

      Number of output items that resulted in an error.

    - `failed: integer`

      Number of output items that failed to pass the evaluation.

    - `passed: integer`

      Number of output items that passed the evaluation.

    - `total: integer`

      Total number of executed output items.

  - `status: string`

    The status of the evaluation run.

- `first_id: string`

  The identifier of the first eval run in the data array.

- `has_more: boolean`

  Indicates whether there are more evals available.

- `last_id: string`

  The identifier of the last eval run in the data array.

- `object: "list" (default: "list")`

  The type of this object. It is always set to "list".

  - `"list"`

## Get an eval run

**get** `/evals/{eval_id}/runs/{run_id}`

Get an evaluation run by ID.

The Evals API shut down on November 30, 2026.
[Migrate to Promptfoo](/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).

### Path Parameters

- `eval_id: string`

  The ID of the evaluation to retrieve runs for.

- `run_id: string`

  The ID of the run to retrieve.

### Returns

- `id: string`

  Unique identifier for the evaluation run.

- `created_at: integer`

  Unix timestamp (in seconds) when the evaluation run was created.

  `format: unixtime`

- `data_source: CreateEvalJSONLRunDataSource or CreateEvalCompletionsRunDataSource or ResponsesRunDataSource { source, type, input_messages, 2 more }`

  Information about the run's data source.

  - `CreateEvalJSONLRunDataSource object { source, type }`

    A JsonlRunDataSource object with that specifies a JSONL file that matches the eval

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }`

      Determines what populates the `item` namespace in the data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

    - `type: "jsonl" (default: "jsonl")`

      The type of data source. Always `jsonl`.

      - `"jsonl"`

  - `CreateEvalCompletionsRunDataSource object { source, type, input_messages, 2 more }`

    A CompletionsRunDataSource object describing a model sampling configuration.

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or StoredCompletionsRunDataSource { type, created_after, created_before, 3 more }`

      Determines what populates the `item` namespace in this run's data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

      - `StoredCompletionsRunDataSource object { type, created_after, created_before, 3 more }`

        A StoredCompletionsRunDataSource configuration describing a set of filters

        - `type: "stored_completions" (default: "stored_completions")`

          The type of source. Always `stored_completions`.

          - `"stored_completions"`

        - `created_after: optional integer or null`

          An optional Unix timestamp to filter items created after this time.

        - `created_before: optional integer or null`

          An optional Unix timestamp to filter items created before this time.

        - `limit: optional integer or null`

          An optional maximum number of items to return.

        - `metadata: optional Metadata or null`

          Set of 16 key-value pairs that can be attached to an object. This can be
          useful for storing additional information about the object in a structured
          format.

          Keys are strings with a maximum length of 64 characters. Values are strings
          with a maximum length of 512 characters.

        - `model: optional string or null`

          An optional model to filter by (e.g., 'gpt-4.1-mini-2025-04-14').

    - `type: "completions" (default: "completions")`

      The type of run data source. Always `completions`.

      - `"completions"`

    - `input_messages: optional TemplateInputMessages { template, type }  or ItemReferenceInputMessages { item_reference, type }`

      Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

      - `TemplateInputMessages object { template, type }`

        - `template: array of EasyInputMessage or EvalMessageObject { content, role, type }`

          A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

          - `EasyInputMessage object { content, role, phase, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputMessageContentList`

              Text, image, or file input to the model, used to generate a response.
              Can also contain previous assistant responses.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputMessageContentList = array of ResponseInputContent`

                A list of one or many input items to the model, containing different content
                types.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                  - `text: string`

                    The text input to the model.

                  - `type: "input_text" (default: "input_text")`

                    The type of the input item. Always `input_text`.

                    - `"input_text"`

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

                - `ResponseInputImage object { detail, type, file_id, 2 more }`

                  An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

                  - `detail: ImageDetail`

                    The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

                    - `"low"`

                    - `"high"`

                    - `"auto"`

                    - `"original"`

                  - `type: "input_image" (default: "input_image")`

                    The type of the input item. Always `input_image`.

                    - `"input_image"`

                  - `file_id: optional string or null`

                    The ID of the file to be sent to the model.

                  - `image_url: optional string or null`

                    The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

                    `format: uri`

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

                - `ResponseInputFile object { type, detail, file_data, 4 more }`

                  A file input to the model.

                  - `type: "input_file" (default: "input_file")`

                    The type of the input item. Always `input_file`.

                    - `"input_file"`

                  - `detail: optional "auto" or "low" or "high"`

                    The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

                    - `"auto"`

                    - `"low"`

                    - `"high"`

                  - `file_data: optional string`

                    The content of the file to be sent to the model.

                  - `file_id: optional string or null`

                    The ID of the file to be sent to the model.

                  - `file_url: optional string`

                    The URL of the file to be sent to the model.

                    `format: uri`

                  - `filename: optional string`

                    The name of the file to be sent to the model.

                  - `prompt_cache_breakpoint: optional object { mode, ttl }`

                    Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                    - `mode: "explicit" (default: "explicit")`

                      The breakpoint mode. Always `explicit`.

                      - `"explicit"`

                    - `ttl: optional "30m" or "12h"`

                      The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                      - `"30m"`

                      - `"12h"`

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `phase: optional "commentary" or "final_answer" or null`

              Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
              When sending follow-up requests, preserve the phase of every assistant message that includes it.
              Dropping the phase can degrade performance. User messages do not use this field.

              - `"commentary"`

              - `"final_answer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

          - `EvalMessageObject object { content, role, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

              Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                A text input to the model.

              - `OutputText object { text, type }`

                A text output from the model.

                - `text: string`

                  The text output from the model.

                - `type: "output_text"`

                  The type of the output text. Always `output_text`.

                  - `"output_text"`

              - `InputImage object { image_url, type, detail }`

                An image input block used within EvalItem content arrays.

                - `image_url: string`

                  The URL of the image input.

                  `format: uri`

                - `type: "input_image"`

                  The type of the image input. Always `input_image`.

                  - `"input_image"`

                - `detail: optional string`

                  The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

              - `ResponseInputAudio object { input_audio, type }`

                An audio input to the model.

                - `input_audio: object { data, format }`

                  - `data: string`

                    Base64-encoded audio data.

                  - `format: "mp3" or "wav"`

                    The format of the audio data. Currently supported formats are `mp3` and
                    `wav`.

                    - `"mp3"`

                    - `"wav"`

                - `type: "input_audio"`

                  The type of the input item. Always `input_audio`.

                  - `"input_audio"`

              - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                A list of inputs, each of which may be either an input text, output text, input
                image, or input audio object.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

        - `type: "template"`

          The type of input messages. Always `template`.

          - `"template"`

      - `ItemReferenceInputMessages object { item_reference, type }`

        - `item_reference: string`

          A reference to a variable in the `item` namespace. Ie, "item.input_trajectory"

        - `type: "item_reference"`

          The type of input messages. Always `item_reference`.

          - `"item_reference"`

    - `model: optional string`

      The model to use to sample outputs with the Chat Completions API.

    - `sampling_params: optional object { max_completion_tokens, reasoning_effort, response_format, 4 more }`

      - `max_completion_tokens: optional integer`

        The maximum number of tokens in the generated output.

      - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

        Controls how much the model reasons. Lower effort can reduce latency and
        reasoning token use. Supported values and defaults depend on the model
        and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
        `xhigh`, and `max`.

        The schema lists `medium` as the default. If you omit this field, the
        model's default can be `none`. If you need `medium`, set it explicitly
        when supported. A client that inserts `medium` can enable reasoning and
        cause the API to reject a custom `temperature` or `top_p`.

        When creating a response, use `reasoning.effort`. In Chat Completions,
        use `reasoning_effort`. The same model can accept `max` on Responses
        and reject it on Chat Completions. Chat Completions can reject an
        explicit `null`. See the
        [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `"none"`

        - `"minimal"`

        - `"low"`

        - `"medium"`

        - `"high"`

        - `"xhigh"`

        - `"max"`

      - `response_format: optional ResponseFormatText or ResponseFormatJSONSchema or ResponseFormatJSONObject`

        An object specifying the format that the model must output.

        Setting to `{ "type": "json_schema", "json_schema": {...} }` enables
        Structured Outputs which ensures the model will match your supplied JSON
        schema. Learn more in the [Structured Outputs
        guide](/api/docs/guides/structured-outputs).

        Setting to `{ "type": "json_object" }` enables the older JSON mode, which
        ensures the message the model generates is valid JSON. Using `json_schema`
        is preferred for models that support it.

        - `ResponseFormatText object { type }`

          Default response format. Used to generate text responses.

          - `type: "text"`

            The type of response format being defined. Always `text`.

            - `"text"`

        - `ResponseFormatJSONSchema object { json_schema, type }`

          JSON Schema response format. Used to generate structured JSON responses.
          Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

          - `json_schema: object { name, description, schema, strict }`

            Structured Outputs configuration options, including a JSON Schema.

            - `name: string`

              The name of the response format. Must be a-z, A-Z, 0-9, or contain
              underscores and dashes, with a maximum length of 64.

            - `description: optional string`

              A description of what the response format is for, used by the model to
              determine how to respond in the format.

            - `schema: optional map[unknown]`

              The schema for the response format, described as a JSON Schema object.
              Learn how to build JSON schemas [here](https://json-schema.org/).

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the output.
              If set to true, the model will always follow the exact schema defined
              in the `schema` field. Only a subset of JSON Schema is supported when
              `strict` is `true`. To learn more, read the [Structured Outputs
              guide](/api/docs/guides/structured-outputs).

          - `type: "json_schema"`

            The type of response format being defined. Always `json_schema`.

            - `"json_schema"`

        - `ResponseFormatJSONObject object { type }`

          JSON object response format. An older method of generating JSON responses.
          Using `json_schema` is recommended for models that support it. Note that the
          model will not generate JSON without a system or user message instructing it
          to do so.

          - `type: "json_object"`

            The type of response format being defined. Always `json_object`.

            - `"json_object"`

      - `seed: optional integer (default: 42)`

        A seed value to initialize the randomness, during sampling.

      - `temperature: optional number (default: 1)`

        A higher temperature increases randomness in the outputs.

      - `tools: optional array of ChatCompletionFunctionTool`

        A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported.

        - `function: FunctionDefinition`

          - `name: string`

            The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64.

          - `description: optional string`

            A description of what the function does, used by the model to choose when and how to call the function.

          - `parameters: optional FunctionParameters`

            The parameters the functions accepts, described as a JSON Schema object. See the [guide](/api/docs/guides/function-calling) for examples, and the [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format.

            Omitting `parameters` defines a function with an empty parameter list.

          - `strict: optional boolean or null (default: false)`

            Whether to enable strict schema adherence when generating the function call. If set to true, the model will follow the exact schema defined in the `parameters` field. Only a subset of JSON Schema is supported when `strict` is `true`. Learn more about Structured Outputs in the [function calling guide](/api/docs/guides/function-calling).

        - `type: "function"`

          The type of the tool. Currently, only `function` is supported.

          - `"function"`

      - `top_p: optional number (default: 1)`

        An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

  - `ResponsesRunDataSource object { source, type, input_messages, 2 more }`

    A ResponsesRunDataSource object describing a model sampling configuration.

    - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or EvalResponsesSource { type, created_after, created_before, 8 more }`

      Determines what populates the `item` namespace in this run's data source.

      - `EvalJSONLFileContentSource object { content, type }`

        - `content: array of object { item, sample }`

          The content of the jsonl file.

          - `item: map[unknown]`

          - `sample: optional map[unknown]`

        - `type: "file_content" (default: "file_content")`

          The type of jsonl source. Always `file_content`.

          - `"file_content"`

      - `EvalJSONLFileIDSource object { id, type }`

        - `id: string`

          The identifier of the file.

        - `type: "file_id" (default: "file_id")`

          The type of jsonl source. Always `file_id`.

          - `"file_id"`

      - `EvalResponsesSource object { type, created_after, created_before, 8 more }`

        A EvalResponsesSource object describing a run data source configuration.

        - `type: "responses"`

          The type of run data source. Always `responses`.

          - `"responses"`

        - `created_after: optional integer or null`

          Only include items created after this timestamp (inclusive). This is a query parameter used to select responses.

          `minimum: 0`

        - `created_before: optional integer or null`

          Only include items created before this timestamp (inclusive). This is a query parameter used to select responses.

          `minimum: 0`

        - `instructions_search: optional string or null`

          Optional string to search the 'instructions' field. This is a query parameter used to select responses.

        - `metadata: optional unknown or null`

          Metadata filter for the responses. This is a query parameter used to select responses.

        - `model: optional string or null`

          The name of the model to find responses for. This is a query parameter used to select responses.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `temperature: optional number or null`

          Sampling temperature. This is a query parameter used to select responses.

        - `tools: optional array of string or null`

          List of tool names. This is a query parameter used to select responses.

        - `top_p: optional number or null`

          Nucleus sampling parameter. This is a query parameter used to select responses.

        - `users: optional array of string or null`

          List of user identifiers. This is a query parameter used to select responses.

    - `type: "responses" (default: "responses")`

      The type of run data source. Always `responses`.

      - `"responses"`

    - `input_messages: optional InputMessagesTemplate { template, type }  or InputMessagesItemReference { item_reference, type }`

      Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

      - `InputMessagesTemplate object { template, type }`

        - `template: array of ChatMessage { content, role }  or EvalMessageObject { content, role, type }`

          A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

          - `ChatMessage object { content, role }`

            - `content: string`

              The content of the message.

            - `role: string`

              The role of the message (e.g. "system", "assistant", "user").

          - `EvalMessageObject object { content, role, type }`

            A message input to the model with a role indicating instruction following
            hierarchy. Instructions given with the `developer` or `system` role take
            precedence over instructions given with the `user` role. Messages with the
            `assistant` role are presumed to have been generated by the model in previous
            interactions.

            - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

              Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                A text input to the model.

              - `OutputText object { text, type }`

                A text output from the model.

                - `text: string`

                  The text output from the model.

                - `type: "output_text"`

                  The type of the output text. Always `output_text`.

                  - `"output_text"`

              - `InputImage object { image_url, type, detail }`

                An image input block used within EvalItem content arrays.

                - `image_url: string`

                  The URL of the image input.

                  `format: uri`

                - `type: "input_image"`

                  The type of the image input. Always `input_image`.

                  - `"input_image"`

                - `detail: optional string`

                  The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

              - `ResponseInputAudio object { input_audio, type }`

                An audio input to the model.

              - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                A list of inputs, each of which may be either an input text, output text, input
                image, or input audio object.

            - `role: "user" or "assistant" or "system" or "developer"`

              The role of the message input. One of `user`, `assistant`, `system`, or
              `developer`.

              - `"user"`

              - `"assistant"`

              - `"system"`

              - `"developer"`

            - `type: optional "message"`

              The type of the message input. Always `message`.

              - `"message"`

        - `type: "template"`

          The type of input messages. Always `template`.

          - `"template"`

      - `InputMessagesItemReference object { item_reference, type }`

        - `item_reference: string`

          A reference to a variable in the `item` namespace. Ie, "item.name"

        - `type: "item_reference"`

          The type of input messages. Always `item_reference`.

          - `"item_reference"`

    - `model: optional string`

      The model to use to sample outputs with the Responses API.

    - `sampling_params: optional object { max_completion_tokens, reasoning_effort, seed, 4 more }`

      - `max_completion_tokens: optional integer`

        The maximum number of tokens in the generated output.

      - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

        Controls how much the model reasons. Lower effort can reduce latency and
        reasoning token use. Supported values and defaults depend on the model
        and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
        `xhigh`, and `max`.

        The schema lists `medium` as the default. If you omit this field, the
        model's default can be `none`. If you need `medium`, set it explicitly
        when supported. A client that inserts `medium` can enable reasoning and
        cause the API to reject a custom `temperature` or `top_p`.

        When creating a response, use `reasoning.effort`. In Chat Completions,
        use `reasoning_effort`. The same model can accept `max` on Responses
        and reject it on Chat Completions. Chat Completions can reject an
        explicit `null`. See the
        [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

      - `seed: optional integer (default: 42)`

        A seed value to initialize the randomness, during sampling.

      - `temperature: optional number (default: 1)`

        A higher temperature increases randomness in the outputs.

      - `text: optional object { format }`

        Configuration options for a text response from the model. Can be plain
        text or structured JSON data. Learn more:

        - [Text inputs and outputs](/api/docs/guides/text)
        - [Structured Outputs](/api/docs/guides/structured-outputs)

        - `format: optional ResponseFormatTextConfig`

          An object specifying the format that the model must output.

          Configuring `{ "type": "json_schema" }` enables Structured Outputs,
          which ensures the model will match your supplied JSON schema. Learn more in the
          [Structured Outputs guide](/api/docs/guides/structured-outputs).

          The default format is `{ "type": "text" }` with no additional options.

          Setting to `{ "type": "json_object" }` enables the older JSON mode, which
          ensures the message the model generates is valid JSON. Using `json_schema`
          is preferred for models that support it.

          - `ResponseFormatText object { type }`

            Default response format. Used to generate text responses.

          - `ResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

            JSON Schema response format. Used to generate structured JSON responses.
            Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

            - `name: string`

              The name of the response format. Must be a-z, A-Z, 0-9, or contain
              underscores and dashes, with a maximum length of 64.

            - `schema: map[unknown]`

              The schema for the response format, described as a JSON Schema object.
              Learn how to build JSON schemas [here](https://json-schema.org/).

            - `type: "json_schema"`

              The type of response format being defined. Always `json_schema`.

              - `"json_schema"`

            - `description: optional string`

              A description of what the response format is for, used by the model to
              determine how to respond in the format.

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the output.
              If set to true, the model will always follow the exact schema defined
              in the `schema` field. Only a subset of JSON Schema is supported when
              `strict` is `true`. To learn more, read the [Structured Outputs
              guide](/api/docs/guides/structured-outputs).

          - `ResponseFormatJSONObject object { type }`

            JSON object response format. An older method of generating JSON responses.
            Using `json_schema` is recommended for models that support it. Note that the
            model will not generate JSON without a system or user message instructing it
            to do so.

      - `tools: optional array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 14 more`

        An array of tools the model may call while generating a response. You
        can specify which tool to use by setting the `tool_choice` parameter.

        The two categories of tools you can provide the model are:

        - **Built-in tools**: Tools that are provided by OpenAI that extend the
          model's capabilities, like [web search](/api/docs/guides/tools-web-search)
          or [file search](/api/docs/guides/tools-file-search). Learn more about
          [built-in tools](/api/docs/guides/tools).
        - **Function calls (custom tools)**: Functions that are defined by you,
          enabling the model to call your own code. Learn more about
          [function calling](/api/docs/guides/function-calling).

        - `Function object { name, parameters, strict, 6 more }`

          Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

          - `name: string`

            The name of the function to call.

          - `parameters: map[unknown] or null`

            A JSON schema object describing the parameters of the function.

          - `strict: boolean or null`

            Whether strict parameter validation is enforced for this function tool.

          - `type: "function" (default: "function")`

            The type of the function tool. Always `function`.

            - `"function"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            - `"direct"`

            - `"programmatic"`

          - `async: optional boolean`

          - `defer_loading: optional boolean`

            Whether this function is deferred and loaded via tool search.

          - `description: optional string or null`

            A description of the function. Used by the model to determine whether or not to call the function.

          - `output_schema: optional map[unknown] or null`

            A JSON schema object describing the JSON value encoded in string outputs for this function.

        - `FileSearch object { type, vector_store_ids, filters, 2 more }`

          A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

          - `type: "file_search" (default: "file_search")`

            The type of the file search tool. Always `file_search`.

            - `"file_search"`

          - `vector_store_ids: array of string`

            The IDs of the vector stores to search.

          - `filters: optional ComparisonFilter or CompoundFilter or null`

            A filter to apply.

            - `ComparisonFilter object { key, type, value }`

              A filter used to compare a specified attribute key to a given value using a defined comparison operation.

              - `key: string`

                The key to compare against the value.

              - `type: "eq" or "ne" or "gt" or 5 more (default: "eq")`

                Specifies the comparison operator: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin`.

                - `eq`: equals
                - `ne`: not equal
                - `gt`: greater than
                - `gte`: greater than or equal
                - `lt`: less than
                - `lte`: less than or equal
                - `in`: in
                - `nin`: not in

                - `"eq"`

                - `"ne"`

                - `"gt"`

                - `"gte"`

                - `"lt"`

                - `"lte"`

                - `"in"`

                - `"nin"`

              - `value: string or number or boolean or array of string or number`

                The value to compare against the attribute key; supports string, number, or boolean types.

                - `string`

                - `number`

                - `boolean`

                - `array of string or number`

                  - `string`

                  - `number`

            - `CompoundFilter object { filters, type }`

              Combine multiple filters using `and` or `or`.

              - `filters: array of ComparisonFilter or CompoundFilter`

                Array of filters to combine. Items can be `ComparisonFilter` or `CompoundFilter`.

                - `ComparisonFilter object { key, type, value }`

                  A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                - `CompoundFilter object { filters, type }`

                  Combine multiple filters using `and` or `or`.

              - `type: "and" or "or"`

                Type of operation: `and` or `or`.

                - `"and"`

                - `"or"`

          - `max_num_results: optional integer`

            The maximum number of results to return. This number should be between 1 and 50 inclusive.

          - `ranking_options: optional object { hybrid_search, ranker, score_threshold }`

            Ranking options for search.

            - `hybrid_search: optional object { embedding_weight, text_weight }`

              Weights that control how reciprocal rank fusion balances semantic embedding matches versus sparse keyword matches when hybrid search is enabled.

              - `embedding_weight: number`

                The weight of the embedding in the reciprocal ranking fusion.

              - `text_weight: number`

                The weight of the text in the reciprocal ranking fusion.

            - `ranker: optional "auto" or "default-2024-11-15"`

              The ranker to use for the file search.

              - `"auto"`

              - `"default-2024-11-15"`

            - `score_threshold: optional number`

              The score threshold for the file search, a number between 0 and 1. Numbers closer to 1 will attempt to return only the most relevant results, but may return fewer results.

        - `Computer object { type }`

          A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

          - `type: "computer" (default: "computer")`

            The type of the computer tool. Always `computer`.

            - `"computer"`

        - `ComputerUsePreview object { display_height, display_width, environment, type }`

          A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

          - `display_height: integer`

            The height of the computer display.

          - `display_width: integer`

            The width of the computer display.

          - `environment: "windows" or "mac" or "linux" or 2 more`

            The type of computer environment to control.

            - `"windows"`

            - `"mac"`

            - `"linux"`

            - `"ubuntu"`

            - `"browser"`

          - `type: "computer_use_preview" (default: "computer_use_preview")`

            The type of the computer use tool. Always `computer_use_preview`.

            - `"computer_use_preview"`

        - `WebSearch object { type, external_web_access, filters, 4 more }`

          Search the Internet for sources related to the prompt. Learn more about the
          [web search tool](/api/docs/guides/tools-web-search).

          - `type: "web_search" or "web_search_2025_08_26" (default: "web_search")`

            The type of the web search tool. One of `web_search` or `web_search_2025_08_26`.

            - `"web_search"`

            - `"web_search_2025_08_26"`

          - `external_web_access: optional boolean (default: true)`

            Allow live internet access for web search. Defaults to true when omitted. When false, the web search tool runs in offline/cache-only mode and will not fetch new external content.

          - `filters: optional object { allowed_domains }  or null`

            Filters for the search.

            - `allowed_domains: optional array of string or null (default: [])`

              Allowed domains for the search. If not provided, all domains are allowed.
              Subdomains of the provided domains are allowed as well.

              Example: `["pubmed.ncbi.nlm.nih.gov"]`

          - `image_settings: optional object { caption, max_results }`

            Image settings applied to web search.

            - `caption: optional boolean or null`

              Whether to include captions for image results.

            - `max_results: optional integer or null`

              The maximum number of image results to return.

              `minimum: 1`

          - `search_content_types: optional array of "text" or "image"`

            The content types to include in web search results.

            `minItems: 1`

            - `"text"`

            - `"image"`

          - `search_context_size: optional "low" or "medium" or "high" (default: "medium")`

            High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `user_location: optional object { city, country, region, 2 more }  or null`

            The approximate location of the user. If omitted or null, defaults to the
            United States. To avoid this fallback, pass `{"type": "approximate"}` without
            location fields. To localize results, provide the relevant location fields.

            - `city: optional string or null`

              Free text input for the city of the user, e.g. `San Francisco`.

            - `country: optional string or null`

              The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

            - `region: optional string or null`

              Free text input for the region of the user, e.g. `California`.

            - `timezone: optional string or null`

              The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

            - `type: optional "approximate" (default: "approximate")`

              The type of location approximation. Always `approximate`.

              - `"approximate"`

        - `Mcp object { server_label, type, allowed_callers, 9 more }`

          Give the model access to additional tools via remote Model Context Protocol
          (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

          - `server_label: string`

            A label for this MCP server, used to identify it in tool calls.

          - `type: "mcp"`

            The type of the MCP tool. Always `mcp`.

            - `"mcp"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `allowed_tools: optional array of string or McpToolFilter { read_only, tool_names }  or null`

            List of allowed tool names or a filter object.

            - `McpAllowedTools = array of string`

              A string array of allowed tool names

            - `McpToolFilter object { read_only, tool_names }`

              A filter object to specify which tools are allowed.

              - `read_only: optional boolean`

                Indicates whether or not a tool modifies data or is read-only. If an
                MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                it will match this filter.

              - `tool_names: optional array of string`

                List of allowed tool names.

          - `authorization: optional string`

            An OAuth access token that can be used with a remote MCP server, either
            with a custom MCP server URL or a service connector. Your application
            must handle the OAuth authorization flow and provide the token here.

          - `connector_id: optional "connector_dropbox" or "connector_gmail" or "connector_googlecalendar" or 5 more`

            Identifier for service connectors, like those available in ChatGPT. One of
            `server_url`, `connector_id`, or `tunnel_id` must be provided. Learn more
            about service connectors [here](/api/docs/guides/tools-connectors-mcp#connectors).

            This field is deprecated for models released after September 1, 2026.
            Use `server_url` to connect to a remote MCP server, or `tunnel_id` to
            connect through a Secure MCP Tunnel.

            Currently supported `connector_id` values are:

            - Dropbox: `connector_dropbox`
            - Gmail: `connector_gmail`
            - Google Calendar: `connector_googlecalendar`
            - Google Drive: `connector_googledrive`
            - Microsoft Teams: `connector_microsoftteams`
            - Outlook Calendar: `connector_outlookcalendar`
            - Outlook Email: `connector_outlookemail`
            - SharePoint: `connector_sharepoint`

            - `"connector_dropbox"`

            - `"connector_gmail"`

            - `"connector_googlecalendar"`

            - `"connector_googledrive"`

            - `"connector_microsoftteams"`

            - `"connector_outlookcalendar"`

            - `"connector_outlookemail"`

            - `"connector_sharepoint"`

          - `defer_loading: optional boolean`

            Whether this MCP tool is deferred and discovered via tool search.

          - `headers: optional map[string] or null`

            Optional HTTP headers to send to the MCP server. Use for authentication
            or other purposes.

          - `require_approval: optional McpToolApprovalFilter { always, never }  or "always" or "never" or null (default: "always")`

            Specify which of the MCP server's tools require approval.

            - `McpToolApprovalFilter object { always, never }`

              Specify which of the MCP server's tools require approval. Can be
              `always`, `never`, or a filter object associated with tools
              that require approval.

              - `always: optional object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

              - `never: optional object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

            - `McpToolApprovalSetting = "always" or "never"`

              Specify a single approval policy for all tools. One of `always` or
              `never`. When set to `always`, all tools will require approval. When
              set to `never`, all tools will not require approval.

              - `"always"`

              - `"never"`

          - `server_description: optional string`

            Optional description of the MCP server, used to provide more context.

          - `server_url: optional string`

            The URL for the MCP server. One of `server_url`, `connector_id`, or
            `tunnel_id` must be provided.

            `format: uri`

          - `tunnel_id: optional string`

            The Secure MCP Tunnel ID to use instead of a direct server URL. One of
            `server_url`, `connector_id`, or `tunnel_id` must be provided.

            `pattern: ^tunnel_[a-z0-9]{32}$`

        - `CodeInterpreter object { container, type, allowed_callers }`

          A tool that runs Python code to help generate a response to a prompt.

          - `container: string or CodeInterpreterToolAuto { type, file_ids, memory_limit, network_policy }`

            The code interpreter container. Can be a container ID or an object that
            specifies uploaded file IDs to make available to your code, along with an
            optional `memory_limit` setting.

            - `string`

              The container ID.

            - `CodeInterpreterToolAuto object { type, file_ids, memory_limit, network_policy }`

              Configuration for a code interpreter container. Optionally specify the IDs of the files to run the code on.

              - `type: "auto" (default: "auto")`

                Always `auto`.

                - `"auto"`

              - `file_ids: optional array of string`

                An optional list of uploaded files to make available to your code.

                `maxItems: 50`

              - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                The memory limit for the code interpreter container.

                - `"1g"`

                - `"4g"`

                - `"16g"`

                - `"64g"`

              - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `ContainerNetworkPolicyDisabled object { type }`

                  - `type: "disabled" (default: "disabled")`

                    Disable outbound network access. Always `disabled`.

                    - `"disabled"`

                - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                  - `allowed_domains: array of string`

                    A list of allowed domains when type is `allowlist`.

                    `minItems: 1`

                  - `type: "allowlist" (default: "allowlist")`

                    Allow outbound network access only to specified domains. Always `allowlist`.

                    - `"allowlist"`

                  - `domain_secrets: optional array of ContainerNetworkPolicyDomainSecret`

                    Optional domain-scoped secrets for allowlisted domains.

                    `minItems: 1`

                    - `domain: string`

                      The domain associated with the secret.

                      `minLength: 1`

                    - `name: string`

                      The name of the secret to inject for the domain.

                      `minLength: 1`

                    - `value: string`

                      The secret value to inject for the domain.

                      `minLength: 1`, `maxLength: 10485760`

          - `type: "code_interpreter"`

            The type of the code interpreter tool. Always `code_interpreter`.

            - `"code_interpreter"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

        - `Clock object { type }`

          - `type: "clock" (default: "clock")`

            The tool type. Always `clock`.

            - `"clock"`

        - `ProgrammaticToolCalling object { type }`

          - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

            The type of the tool. Always `programmatic_tool_calling`.

            - `"programmatic_tool_calling"`

        - `ImageGeneration object { type, action, background, 13 more }`

          A tool that generates images using the GPT image models.

          - `type: "image_generation"`

            The type of the image generation tool. Always `image_generation`.

            - `"image_generation"`

          - `action: optional "generate" or "edit" or "auto"`

            Whether to generate a new image or edit an existing image. Default: `auto`.

            - `"generate"`

            - `"edit"`

            - `"auto"`

          - `background: optional "transparent" or "opaque" or "auto" (default: "auto")`

            Choose `auto` (default), `opaque` or `transparent`. For transparent backgrounds,
            use a supported model such as GPT Image 2.6 Sunburst or Flare and set `output_format` to `png` or `webp`.

            - `"transparent"`

            - `"opaque"`

            - `"auto"`

          - `complexity: optional "low" or "medium" or "high"`

            Computation spent planning the image, independently of rendering quality.
            Overrides the outer response's `reasoning.effort` for image generation.
            When omitted, inherits a supported outer reasoning effort or uses the
            image model's configured default.
            For SVG output, controls the reference image, not the SVG author's
            reasoning.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `frame_count: optional integer (default: 9)`

            Number of GIF frames. Requires `output_format` to be `gif`. Default: 9.

            `minimum: 2`, `maximum: 16`

          - `frame_duration_ms: optional integer (default: 200)`

            Duration of each GIF frame in milliseconds, rounded to 10 ms.
            Requires `output_format` to be `gif`. Default: 200.

            `minimum: 20`, `maximum: 2000`

          - `input_fidelity: optional "high" or "low" or null`

            Legacy control for matching the style and features of input images. Omit this parameter for GPT Image 2 and later.

            - `"high"`

            - `"low"`

          - `input_image_mask: optional object { file_id, image_url }`

            Optional mask for inpainting. Contains `image_url`
            (string, optional) and `file_id` (string, optional).

            - `file_id: optional string`

              File ID for the mask image.

            - `image_url: optional string`

              Base64-encoded mask image.

          - `model: optional string or "gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

            Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
            The default is `gpt-image-2.6-sunburst`.

            - `string`

            - `"gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

              Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
              The default is `gpt-image-2.6-sunburst`.

              - `"gpt-image-2.6-sunburst"`

              - `"gpt-image-2.5-sunburst"`

              - `"gpt-image-2.5-sunburst-2026-09-08"`

              - `"gpt-image-2.5-flare"`

              - `"gpt-image-2.5-flare-2026-09-08"`

              - `"gpt-image-2.6-flare"`

          - `moderation: optional "auto" or "low" (default: "auto")`

            Moderation level for the generated image. Default: `auto`.

            - `"auto"`

            - `"low"`

          - `output_compression: optional integer (default: 100)`

            Compression level for the output image. Default: 100.

            `minimum: 0`, `maximum: 100`

          - `output_format: optional "png" or "webp" or "jpeg" or 2 more (default: "png")`

            The output format of the generated image. One of `png`, `webp`, `jpeg`,
            `gif`, or `svg`. Default: `png`. GIF and SVG output require a model
            that supports the selected format. GIF output does not support
            partial image streaming (`partial_images` greater than `0`),
            `input_image_mask`, or custom `output_compression`.
            Responses lifecycle events can still be streamed for GIF output.

            - `"png"`

            - `"webp"`

            - `"jpeg"`

            - `"gif"`

            - `"svg"`

          - `partial_images: optional integer (default: 0)`

            Number of partial images to generate in streaming mode, from 0 (default value) to 3.

            `minimum: 0`, `maximum: 3`

          - `quality: optional "low" or "medium" or "high" or 3 more (default: "auto")`

            Output quality defaults to `auto`. Choose `low`, `medium`, or `high`.
            GPT Image 2.6 and 2.5 Sunburst and Flare also support `xhigh` and `max`.

            - `"low"`

            - `"medium"`

            - `"high"`

            - `"xhigh"`

            - `"max"`

            - `"auto"`

          - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

            Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
            Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
            The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
            until their scheduled shutdown on February 10, 2027.
            Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
            between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
            resolutions above `2560x1440` are experimental.

            - `string`

            - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

              Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
              Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
              The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
              until their scheduled shutdown on February 10, 2027.
              Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
              between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
              resolutions above `2560x1440` are experimental.

              - `"1024x1024"`

              - `"1024x1536"`

              - `"1536x1024"`

              - `"auto"`

          - `svg: optional object { model, reasoning }`

            SVG author model settings. Requires `output_format` to be `svg`.
            When SVG model selection is enabled, omitting this object uses the
            outer response model. Otherwise, the default SVG author is used and
            explicit model overrides are unavailable.

            - `model: optional string`

              `minLength: 1`

            - `reasoning: optional object { effort }  or null`

              Reasoning effort for SVG authoring. When omitted, uses the author model's default in both Images and Responses.

              - `effort: optional "none" or "minimal" or "low" or 4 more`

                Controls how much effort the model should spend on reasoning for this request.

                - `"none"`

                - `"minimal"`

                - `"low"`

                - `"medium"`

                - `"high"`

                - `"xhigh"`

                - `"max"`

        - `Shell object { type, allowed_callers, environment }`

          A tool that allows the model to execute shell commands.

          - `type: "shell" (default: "shell")`

            The type of the shell tool. Always `shell`.

            - `"shell"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `environment: optional ContainerAuto or LocalEnvironment or ContainerReference or null`

            - `ContainerAuto object { type, file_ids, memory_limit, 2 more }`

              - `type: "container_auto" (default: "container_auto")`

                Automatically creates a container for this request

                - `"container_auto"`

              - `file_ids: optional array of string`

                An optional list of uploaded files to make available to your code.

                `maxItems: 50`

              - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                The memory limit for the container.

                - `"1g"`

                - `"4g"`

                - `"16g"`

                - `"64g"`

              - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `ContainerNetworkPolicyDisabled object { type }`

                - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

              - `skills: optional array of SkillReference or InlineSkill`

                An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                `maxItems: 200`

                - `SkillReference object { skill_id, type, version }`

                  - `skill_id: string`

                    The ID of the referenced skill.

                    `minLength: 1`, `maxLength: 64`

                  - `type: "skill_reference" (default: "skill_reference")`

                    References a skill created with the /v1/skills endpoint.

                    - `"skill_reference"`

                  - `version: optional string`

                    Optional skill version. Use a positive integer or 'latest'. Omit for default.

                - `InlineSkill object { description, name, source, type }`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `source: InlineSkillSource`

                    Inline skill payload

                    - `data: string`

                      Base64-encoded skill zip bundle.

                      `minLength: 1`, `maxLength: 70254592`

                    - `media_type: "application/zip" (default: "application/zip")`

                      The media type of the inline skill payload. Must be `application/zip`.

                      - `"application/zip"`

                    - `type: "base64" (default: "base64")`

                      The type of the inline skill source. Must be `base64`.

                      - `"base64"`

                  - `type: "inline" (default: "inline")`

                    Defines an inline skill for this request.

                    - `"inline"`

            - `LocalEnvironment object { type, skills }`

              - `type: "local" (default: "local")`

                Use a local computer environment.

                - `"local"`

              - `skills: optional array of LocalSkill`

                An optional list of skills.

                `maxItems: 200`

                - `description: string`

                  The description of the skill.

                - `name: string`

                  The name of the skill.

                - `path: string`

                  The path to the directory containing the skill.

            - `ContainerReference object { container_id, type }`

              - `container_id: string`

                The ID of the referenced container.

              - `type: "container_reference" (default: "container_reference")`

                References a container created with the /v1/containers endpoint

                - `"container_reference"`

        - `Custom object { name, type, allowed_callers, 4 more }`

          A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

          - `name: string`

            The name of the custom tool, used to identify it in tool calls.

          - `type: "custom" (default: "custom")`

            The type of the custom tool. Always `custom`.

            - `"custom"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

          - `async: optional boolean`

            Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

          - `defer_loading: optional boolean`

            Whether this tool should be deferred and discovered via tool search.

          - `description: optional string`

            Optional description of the custom tool, used to provide more context.

          - `format: optional CustomToolInputFormat`

            The input format for the custom tool. Default is unconstrained text.

            - `Text object { type }`

              Unconstrained free-form text.

              - `type: "text" (default: "text")`

                Unconstrained text format. Always `text`.

                - `"text"`

            - `Grammar object { definition, syntax, type }`

              A grammar defined by the user.

              - `definition: string`

                The grammar definition.

              - `syntax: "lark" or "regex"`

                The syntax of the grammar definition. One of `lark` or `regex`.

                - `"lark"`

                - `"regex"`

              - `type: "grammar" (default: "grammar")`

                Grammar format. Always `grammar`.

                - `"grammar"`

        - `Namespace object { description, name, tools, type }`

          Groups function/custom tools under a shared namespace.

          - `description: string`

            A description of the namespace shown to the model.

          - `name: string`

            The namespace name used in tool calls (for example, `crm`).

            `minLength: 1`

          - `tools: array of Function { name, type, allowed_callers, 6 more }  or Custom { name, type, allowed_callers, 4 more }`

            The function/custom tools available inside this namespace.

            `minItems: 1`

            - `Function object { name, type, allowed_callers, 6 more }`

              - `name: string`

                `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

              - `type: "function" (default: "function")`

                - `"function"`

              - `allowed_callers: optional array of "direct" or "programmatic" or null`

                The tool invocation context(s).

                `minItems: 1`

                - `"direct"`

                - `"programmatic"`

              - `async: optional boolean`

                Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

              - `defer_loading: optional boolean`

                Whether this function should be deferred and discovered via tool search.

              - `description: optional string or null`

              - `output_schema: optional map[unknown] or null`

                A JSON Schema describing the JSON value encoded in string outputs for this function tool. This does not describe content-array outputs.

              - `parameters: optional unknown or null`

              - `strict: optional boolean or null`

                Whether to enforce strict parameter validation. If omitted, Responses attempts to use strict validation when the schema is compatible, and falls back to non-strict validation otherwise.

            - `Custom object { name, type, allowed_callers, 4 more }`

              A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

              - `name: string`

                The name of the custom tool, used to identify it in tool calls.

              - `type: "custom" (default: "custom")`

                The type of the custom tool. Always `custom`.

                - `"custom"`

              - `allowed_callers: optional array of "direct" or "programmatic" or null`

                The tool invocation context(s).

                `minItems: 1`

                - `"direct"`

                - `"programmatic"`

              - `async: optional boolean`

                Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

              - `defer_loading: optional boolean`

                Whether this tool should be deferred and discovered via tool search.

              - `description: optional string`

                Optional description of the custom tool, used to provide more context.

              - `format: optional CustomToolInputFormat`

                The input format for the custom tool. Default is unconstrained text.

          - `type: "namespace" (default: "namespace")`

            The type of the tool. Always `namespace`.

            - `"namespace"`

        - `ToolSearch object { type, description, execution, parameters }`

          Hosted or BYOT tool search configuration for deferred tools.

          - `type: "tool_search" (default: "tool_search")`

            The type of the tool. Always `tool_search`.

            - `"tool_search"`

          - `description: optional string or null`

            Description shown to the model for a client-executed tool search tool.

          - `execution: optional "server" or "client"`

            Whether tool search is executed by the server or by the client.

            - `"server"`

            - `"client"`

          - `parameters: optional unknown or null`

            Parameter schema for a client-executed tool search tool.

        - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

          This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

          - `type: "web_search_preview" or "web_search_preview_2025_03_11" (default: "web_search_preview")`

            The type of the web search tool. One of `web_search_preview` or `web_search_preview_2025_03_11`.

            - `"web_search_preview"`

            - `"web_search_preview_2025_03_11"`

          - `search_content_types: optional array of "text" or "image"`

            Response only. Omit this field when using `web_search_preview` or `web_search_preview_2025_03_11`. To choose which content types to search, use `web_search`.

            - `"text"`

            - `"image"`

          - `search_context_size: optional "low" or "medium" or "high"`

            High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

            - `"low"`

            - `"medium"`

            - `"high"`

          - `user_location: optional object { type, city, country, 2 more }  or null`

            The approximate location of the user. If omitted or null, defaults to the United States. To avoid this fallback, pass `{"type": "approximate"}` without location fields. To localize results, provide the relevant location fields.

            - `type: "approximate" (default: "approximate")`

              The type of location approximation. Always `approximate`.

              - `"approximate"`

            - `city: optional string or null`

              Free text input for the city of the user, e.g. `San Francisco`.

            - `country: optional string or null`

              The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

            - `region: optional string or null`

              Free text input for the region of the user, e.g. `California`.

            - `timezone: optional string or null`

              The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

        - `ApplyPatch object { type, allowed_callers }`

          Allows the assistant to create, delete, or update files using unified diffs.

          - `type: "apply_patch" (default: "apply_patch")`

            The type of the tool. Always `apply_patch`.

            - `"apply_patch"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

        - `VideoRead object { execution, type }`

          Reads metadata, frames, and audio from video references in user messages. Supply this tool once. Set `execution` on the tool and each new reference to the same value. With `server`, supply a Files API `file_id` on the reference. The service performs reads and includes calls and their outputs in the response. With `client`, supply a local `video_id` and fulfill the returned calls.
          Hosted reads require unrestricted processing and cannot be combined with tools that require a client handoff. In the beta Responses API, hosted reads also cannot be combined with `multi_agent.enabled: true`. Both modes support response creation and compaction. Neither mode supports Conversations, signed assistant history, or input token counting. Background requests require `store: false` and inline history without `previous_response_id`.
          For client reads with `store: true`, send the matching tool outputs with `previous_response_id` set to the response that requested them. With stateless HTTP, replay prior input and response items in order before appending the tool outputs. For hosted replay, include the original video reference and completed calls with their matching results in order. On a WebSocket connection, use `previous_response_id` on that same connection to continue an unstored response.
          The combined inline image and audio data in `input`, including data URL prefixes and encoded bytes, must be less than 512 MiB per request.

          - `execution: "client" or "server"`

            Where to read the video source.

            - `"client"`

            - `"server"`

          - `type: "video_read" (default: "video_read")`

            The tool type. Always `video_read`.

            - `"video_read"`

      - `top_p: optional number (default: 1)`

        An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

- `error: EvalAPIError or null`

  An object representing an error response from the Eval API.

  - `code: string`

    The error code.

  - `message: string`

    The error message.

- `eval_id: string`

  The identifier of the associated evaluation.

- `metadata: Metadata or null`

  Set of 16 key-value pairs that can be attached to an object. This can be
  useful for storing additional information about the object in a structured
  format.

  Keys are strings with a maximum length of 64 characters. Values are strings
  with a maximum length of 512 characters.

- `model: string or null`

  The model that is evaluated, if applicable.

- `name: string or null`

  The name of the evaluation run.

- `object: "eval.run" (default: "eval.run")`

  The type of the object. Always "eval.run".

  - `"eval.run"`

- `per_model_usage: array of object { cached_tokens, completion_tokens, invocation_count, 3 more }  or null`

  Usage statistics for each model during the evaluation run.

  - `cached_tokens: integer`

    The number of tokens retrieved from cache.

  - `completion_tokens: integer`

    The number of completion tokens generated.

  - `invocation_count: integer`

    The number of invocations.

  - `model_name: string`

    The name of the model.

  - `prompt_tokens: integer`

    The number of prompt tokens used.

  - `total_tokens: integer`

    The total number of tokens used.

- `per_testing_criteria_results: array of object { failed, passed, testing_criteria }  or null`

  Results per testing criteria applied during the evaluation run.

  - `failed: integer`

    Number of tests failed for this criteria.

  - `passed: integer`

    Number of tests passed for this criteria.

  - `testing_criteria: string`

    A description of the testing criteria.

- `report_url: string`

  The URL to the rendered evaluation run report on the UI dashboard.

  `format: uri`

- `result_counts: object { errored, failed, passed, total }`

  Counters summarizing the outcomes of the evaluation run.

  - `errored: integer`

    Number of output items that resulted in an error.

  - `failed: integer`

    Number of output items that failed to pass the evaluation.

  - `passed: integer`

    Number of output items that passed the evaluation.

  - `total: integer`

    Total number of executed output items.

- `status: string`

  The status of the evaluation run.

## Domain Types

### Create Eval Completions Run Data Source

- `CreateEvalCompletionsRunDataSource object { source, type, input_messages, 2 more }`

  A CompletionsRunDataSource object describing a model sampling configuration.

  - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or StoredCompletionsRunDataSource { type, created_after, created_before, 3 more }`

    Determines what populates the `item` namespace in this run's data source.

    - `EvalJSONLFileContentSource object { content, type }`

      - `content: array of object { item, sample }`

        The content of the jsonl file.

        - `item: map[unknown]`

        - `sample: optional map[unknown]`

      - `type: "file_content" (default: "file_content")`

        The type of jsonl source. Always `file_content`.

        - `"file_content"`

    - `EvalJSONLFileIDSource object { id, type }`

      - `id: string`

        The identifier of the file.

      - `type: "file_id" (default: "file_id")`

        The type of jsonl source. Always `file_id`.

        - `"file_id"`

    - `StoredCompletionsRunDataSource object { type, created_after, created_before, 3 more }`

      A StoredCompletionsRunDataSource configuration describing a set of filters

      - `type: "stored_completions" (default: "stored_completions")`

        The type of source. Always `stored_completions`.

        - `"stored_completions"`

      - `created_after: optional integer or null`

        An optional Unix timestamp to filter items created after this time.

      - `created_before: optional integer or null`

        An optional Unix timestamp to filter items created before this time.

      - `limit: optional integer or null`

        An optional maximum number of items to return.

      - `metadata: optional Metadata or null`

        Set of 16 key-value pairs that can be attached to an object. This can be
        useful for storing additional information about the object in a structured
        format.

        Keys are strings with a maximum length of 64 characters. Values are strings
        with a maximum length of 512 characters.

      - `model: optional string or null`

        An optional model to filter by (e.g., 'gpt-4.1-mini-2025-04-14').

  - `type: "completions" (default: "completions")`

    The type of run data source. Always `completions`.

    - `"completions"`

  - `input_messages: optional TemplateInputMessages { template, type }  or ItemReferenceInputMessages { item_reference, type }`

    Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

    - `TemplateInputMessages object { template, type }`

      - `template: array of EasyInputMessage or EvalMessageObject { content, role, type }`

        A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

        - `EasyInputMessage object { content, role, phase, type }`

          A message input to the model with a role indicating instruction following
          hierarchy. Instructions given with the `developer` or `system` role take
          precedence over instructions given with the `user` role. Messages with the
          `assistant` role are presumed to have been generated by the model in previous
          interactions.

          - `content: string or ResponseInputMessageContentList`

            Text, image, or file input to the model, used to generate a response.
            Can also contain previous assistant responses.

            - `TextInput = string`

              A text input to the model.

            - `ResponseInputMessageContentList = array of ResponseInputContent`

              A list of one or many input items to the model, containing different content
              types.

              - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                A text input to the model.

                - `text: string`

                  The text input to the model.

                - `type: "input_text" (default: "input_text")`

                  The type of the input item. Always `input_text`.

                  - `"input_text"`

                - `prompt_cache_breakpoint: optional object { mode, ttl }`

                  Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                  - `mode: "explicit" (default: "explicit")`

                    The breakpoint mode. Always `explicit`.

                    - `"explicit"`

                  - `ttl: optional "30m" or "12h"`

                    The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                    - `"30m"`

                    - `"12h"`

              - `ResponseInputImage object { detail, type, file_id, 2 more }`

                An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

                - `detail: ImageDetail`

                  The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

                  - `"low"`

                  - `"high"`

                  - `"auto"`

                  - `"original"`

                - `type: "input_image" (default: "input_image")`

                  The type of the input item. Always `input_image`.

                  - `"input_image"`

                - `file_id: optional string or null`

                  The ID of the file to be sent to the model.

                - `image_url: optional string or null`

                  The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

                  `format: uri`

                - `prompt_cache_breakpoint: optional object { mode, ttl }`

                  Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                  - `mode: "explicit" (default: "explicit")`

                    The breakpoint mode. Always `explicit`.

                    - `"explicit"`

                  - `ttl: optional "30m" or "12h"`

                    The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                    - `"30m"`

                    - `"12h"`

              - `ResponseInputFile object { type, detail, file_data, 4 more }`

                A file input to the model.

                - `type: "input_file" (default: "input_file")`

                  The type of the input item. Always `input_file`.

                  - `"input_file"`

                - `detail: optional "auto" or "low" or "high"`

                  The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

                  - `"auto"`

                  - `"low"`

                  - `"high"`

                - `file_data: optional string`

                  The content of the file to be sent to the model.

                - `file_id: optional string or null`

                  The ID of the file to be sent to the model.

                - `file_url: optional string`

                  The URL of the file to be sent to the model.

                  `format: uri`

                - `filename: optional string`

                  The name of the file to be sent to the model.

                - `prompt_cache_breakpoint: optional object { mode, ttl }`

                  Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                  - `mode: "explicit" (default: "explicit")`

                    The breakpoint mode. Always `explicit`.

                    - `"explicit"`

                  - `ttl: optional "30m" or "12h"`

                    The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                    - `"30m"`

                    - `"12h"`

          - `role: "user" or "assistant" or "system" or "developer"`

            The role of the message input. One of `user`, `assistant`, `system`, or
            `developer`.

            - `"user"`

            - `"assistant"`

            - `"system"`

            - `"developer"`

          - `phase: optional "commentary" or "final_answer" or null`

            Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
            When sending follow-up requests, preserve the phase of every assistant message that includes it.
            Dropping the phase can degrade performance. User messages do not use this field.

            - `"commentary"`

            - `"final_answer"`

          - `type: optional "message"`

            The type of the message input. Always `message`.

            - `"message"`

        - `EvalMessageObject object { content, role, type }`

          A message input to the model with a role indicating instruction following
          hierarchy. Instructions given with the `developer` or `system` role take
          precedence over instructions given with the `user` role. Messages with the
          `assistant` role are presumed to have been generated by the model in previous
          interactions.

          - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

            Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

            - `TextInput = string`

              A text input to the model.

            - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

              A text input to the model.

            - `OutputText object { text, type }`

              A text output from the model.

              - `text: string`

                The text output from the model.

              - `type: "output_text"`

                The type of the output text. Always `output_text`.

                - `"output_text"`

            - `InputImage object { image_url, type, detail }`

              An image input block used within EvalItem content arrays.

              - `image_url: string`

                The URL of the image input.

                `format: uri`

              - `type: "input_image"`

                The type of the image input. Always `input_image`.

                - `"input_image"`

              - `detail: optional string`

                The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

            - `ResponseInputAudio object { input_audio, type }`

              An audio input to the model.

              - `input_audio: object { data, format }`

                - `data: string`

                  Base64-encoded audio data.

                - `format: "mp3" or "wav"`

                  The format of the audio data. Currently supported formats are `mp3` and
                  `wav`.

                  - `"mp3"`

                  - `"wav"`

              - `type: "input_audio"`

                The type of the input item. Always `input_audio`.

                - `"input_audio"`

            - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

              A list of inputs, each of which may be either an input text, output text, input
              image, or input audio object.

              - `TextInput = string`

                A text input to the model.

              - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                A text input to the model.

              - `OutputText object { text, type }`

                A text output from the model.

                - `text: string`

                  The text output from the model.

                - `type: "output_text"`

                  The type of the output text. Always `output_text`.

                  - `"output_text"`

              - `InputImage object { image_url, type, detail }`

                An image input block used within EvalItem content arrays.

                - `image_url: string`

                  The URL of the image input.

                  `format: uri`

                - `type: "input_image"`

                  The type of the image input. Always `input_image`.

                  - `"input_image"`

                - `detail: optional string`

                  The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

              - `ResponseInputAudio object { input_audio, type }`

                An audio input to the model.

          - `role: "user" or "assistant" or "system" or "developer"`

            The role of the message input. One of `user`, `assistant`, `system`, or
            `developer`.

            - `"user"`

            - `"assistant"`

            - `"system"`

            - `"developer"`

          - `type: optional "message"`

            The type of the message input. Always `message`.

            - `"message"`

      - `type: "template"`

        The type of input messages. Always `template`.

        - `"template"`

    - `ItemReferenceInputMessages object { item_reference, type }`

      - `item_reference: string`

        A reference to a variable in the `item` namespace. Ie, "item.input_trajectory"

      - `type: "item_reference"`

        The type of input messages. Always `item_reference`.

        - `"item_reference"`

  - `model: optional string`

    The model to use to sample outputs with the Chat Completions API.

  - `sampling_params: optional object { max_completion_tokens, reasoning_effort, response_format, 4 more }`

    - `max_completion_tokens: optional integer`

      The maximum number of tokens in the generated output.

    - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

      Controls how much the model reasons. Lower effort can reduce latency and
      reasoning token use. Supported values and defaults depend on the model
      and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
      `xhigh`, and `max`.

      The schema lists `medium` as the default. If you omit this field, the
      model's default can be `none`. If you need `medium`, set it explicitly
      when supported. A client that inserts `medium` can enable reasoning and
      cause the API to reject a custom `temperature` or `top_p`.

      When creating a response, use `reasoning.effort`. In Chat Completions,
      use `reasoning_effort`. The same model can accept `max` on Responses
      and reject it on Chat Completions. Chat Completions can reject an
      explicit `null`. See the
      [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

      - `"none"`

      - `"minimal"`

      - `"low"`

      - `"medium"`

      - `"high"`

      - `"xhigh"`

      - `"max"`

    - `response_format: optional ResponseFormatText or ResponseFormatJSONSchema or ResponseFormatJSONObject`

      An object specifying the format that the model must output.

      Setting to `{ "type": "json_schema", "json_schema": {...} }` enables
      Structured Outputs which ensures the model will match your supplied JSON
      schema. Learn more in the [Structured Outputs
      guide](/api/docs/guides/structured-outputs).

      Setting to `{ "type": "json_object" }` enables the older JSON mode, which
      ensures the message the model generates is valid JSON. Using `json_schema`
      is preferred for models that support it.

      - `ResponseFormatText object { type }`

        Default response format. Used to generate text responses.

        - `type: "text"`

          The type of response format being defined. Always `text`.

          - `"text"`

      - `ResponseFormatJSONSchema object { json_schema, type }`

        JSON Schema response format. Used to generate structured JSON responses.
        Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

        - `json_schema: object { name, description, schema, strict }`

          Structured Outputs configuration options, including a JSON Schema.

          - `name: string`

            The name of the response format. Must be a-z, A-Z, 0-9, or contain
            underscores and dashes, with a maximum length of 64.

          - `description: optional string`

            A description of what the response format is for, used by the model to
            determine how to respond in the format.

          - `schema: optional map[unknown]`

            The schema for the response format, described as a JSON Schema object.
            Learn how to build JSON schemas [here](https://json-schema.org/).

          - `strict: optional boolean or null (default: false)`

            Whether to enable strict schema adherence when generating the output.
            If set to true, the model will always follow the exact schema defined
            in the `schema` field. Only a subset of JSON Schema is supported when
            `strict` is `true`. To learn more, read the [Structured Outputs
            guide](/api/docs/guides/structured-outputs).

        - `type: "json_schema"`

          The type of response format being defined. Always `json_schema`.

          - `"json_schema"`

      - `ResponseFormatJSONObject object { type }`

        JSON object response format. An older method of generating JSON responses.
        Using `json_schema` is recommended for models that support it. Note that the
        model will not generate JSON without a system or user message instructing it
        to do so.

        - `type: "json_object"`

          The type of response format being defined. Always `json_object`.

          - `"json_object"`

    - `seed: optional integer (default: 42)`

      A seed value to initialize the randomness, during sampling.

    - `temperature: optional number (default: 1)`

      A higher temperature increases randomness in the outputs.

    - `tools: optional array of ChatCompletionFunctionTool`

      A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported.

      - `function: FunctionDefinition`

        - `name: string`

          The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64.

        - `description: optional string`

          A description of what the function does, used by the model to choose when and how to call the function.

        - `parameters: optional FunctionParameters`

          The parameters the functions accepts, described as a JSON Schema object. See the [guide](/api/docs/guides/function-calling) for examples, and the [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format.

          Omitting `parameters` defines a function with an empty parameter list.

        - `strict: optional boolean or null (default: false)`

          Whether to enable strict schema adherence when generating the function call. If set to true, the model will follow the exact schema defined in the `parameters` field. Only a subset of JSON Schema is supported when `strict` is `true`. Learn more about Structured Outputs in the [function calling guide](/api/docs/guides/function-calling).

      - `type: "function"`

        The type of the tool. Currently, only `function` is supported.

        - `"function"`

    - `top_p: optional number (default: 1)`

      An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

### Create Eval JSONL Run Data Source

- `CreateEvalJSONLRunDataSource object { source, type }`

  A JsonlRunDataSource object with that specifies a JSONL file that matches the eval

  - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }`

    Determines what populates the `item` namespace in the data source.

    - `EvalJSONLFileContentSource object { content, type }`

      - `content: array of object { item, sample }`

        The content of the jsonl file.

        - `item: map[unknown]`

        - `sample: optional map[unknown]`

      - `type: "file_content" (default: "file_content")`

        The type of jsonl source. Always `file_content`.

        - `"file_content"`

    - `EvalJSONLFileIDSource object { id, type }`

      - `id: string`

        The identifier of the file.

      - `type: "file_id" (default: "file_id")`

        The type of jsonl source. Always `file_id`.

        - `"file_id"`

  - `type: "jsonl" (default: "jsonl")`

    The type of data source. Always `jsonl`.

    - `"jsonl"`

### Eval API Error

- `EvalAPIError object { code, message }`

  An object representing an error response from the Eval API.

  - `code: string`

    The error code.

  - `message: string`

    The error message.

### Run Cancel Response

- `RunCancelResponse object { id, created_at, data_source, 11 more }`

  A schema representing an evaluation run.

  - `id: string`

    Unique identifier for the evaluation run.

  - `created_at: integer`

    Unix timestamp (in seconds) when the evaluation run was created.

    `format: unixtime`

  - `data_source: CreateEvalJSONLRunDataSource or CreateEvalCompletionsRunDataSource or ResponsesRunDataSource { source, type, input_messages, 2 more }`

    Information about the run's data source.

    - `CreateEvalJSONLRunDataSource object { source, type }`

      A JsonlRunDataSource object with that specifies a JSONL file that matches the eval

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }`

        Determines what populates the `item` namespace in the data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

      - `type: "jsonl" (default: "jsonl")`

        The type of data source. Always `jsonl`.

        - `"jsonl"`

    - `CreateEvalCompletionsRunDataSource object { source, type, input_messages, 2 more }`

      A CompletionsRunDataSource object describing a model sampling configuration.

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or StoredCompletionsRunDataSource { type, created_after, created_before, 3 more }`

        Determines what populates the `item` namespace in this run's data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

        - `StoredCompletionsRunDataSource object { type, created_after, created_before, 3 more }`

          A StoredCompletionsRunDataSource configuration describing a set of filters

          - `type: "stored_completions" (default: "stored_completions")`

            The type of source. Always `stored_completions`.

            - `"stored_completions"`

          - `created_after: optional integer or null`

            An optional Unix timestamp to filter items created after this time.

          - `created_before: optional integer or null`

            An optional Unix timestamp to filter items created before this time.

          - `limit: optional integer or null`

            An optional maximum number of items to return.

          - `metadata: optional Metadata or null`

            Set of 16 key-value pairs that can be attached to an object. This can be
            useful for storing additional information about the object in a structured
            format.

            Keys are strings with a maximum length of 64 characters. Values are strings
            with a maximum length of 512 characters.

          - `model: optional string or null`

            An optional model to filter by (e.g., 'gpt-4.1-mini-2025-04-14').

      - `type: "completions" (default: "completions")`

        The type of run data source. Always `completions`.

        - `"completions"`

      - `input_messages: optional TemplateInputMessages { template, type }  or ItemReferenceInputMessages { item_reference, type }`

        Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

        - `TemplateInputMessages object { template, type }`

          - `template: array of EasyInputMessage or EvalMessageObject { content, role, type }`

            A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

            - `EasyInputMessage object { content, role, phase, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputMessageContentList`

                Text, image, or file input to the model, used to generate a response.
                Can also contain previous assistant responses.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputMessageContentList = array of ResponseInputContent`

                  A list of one or many input items to the model, containing different content
                  types.

                  - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                    A text input to the model.

                    - `text: string`

                      The text input to the model.

                    - `type: "input_text" (default: "input_text")`

                      The type of the input item. Always `input_text`.

                      - `"input_text"`

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

                  - `ResponseInputImage object { detail, type, file_id, 2 more }`

                    An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

                    - `detail: ImageDetail`

                      The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

                      - `"low"`

                      - `"high"`

                      - `"auto"`

                      - `"original"`

                    - `type: "input_image" (default: "input_image")`

                      The type of the input item. Always `input_image`.

                      - `"input_image"`

                    - `file_id: optional string or null`

                      The ID of the file to be sent to the model.

                    - `image_url: optional string or null`

                      The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

                      `format: uri`

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

                  - `ResponseInputFile object { type, detail, file_data, 4 more }`

                    A file input to the model.

                    - `type: "input_file" (default: "input_file")`

                      The type of the input item. Always `input_file`.

                      - `"input_file"`

                    - `detail: optional "auto" or "low" or "high"`

                      The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

                      - `"auto"`

                      - `"low"`

                      - `"high"`

                    - `file_data: optional string`

                      The content of the file to be sent to the model.

                    - `file_id: optional string or null`

                      The ID of the file to be sent to the model.

                    - `file_url: optional string`

                      The URL of the file to be sent to the model.

                      `format: uri`

                    - `filename: optional string`

                      The name of the file to be sent to the model.

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `phase: optional "commentary" or "final_answer" or null`

                Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
                When sending follow-up requests, preserve the phase of every assistant message that includes it.
                Dropping the phase can degrade performance. User messages do not use this field.

                - `"commentary"`

                - `"final_answer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

            - `EvalMessageObject object { content, role, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

                Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

                  - `input_audio: object { data, format }`

                    - `data: string`

                      Base64-encoded audio data.

                    - `format: "mp3" or "wav"`

                      The format of the audio data. Currently supported formats are `mp3` and
                      `wav`.

                      - `"mp3"`

                      - `"wav"`

                  - `type: "input_audio"`

                    The type of the input item. Always `input_audio`.

                    - `"input_audio"`

                - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                  A list of inputs, each of which may be either an input text, output text, input
                  image, or input audio object.

                  - `TextInput = string`

                    A text input to the model.

                  - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                    A text input to the model.

                  - `OutputText object { text, type }`

                    A text output from the model.

                    - `text: string`

                      The text output from the model.

                    - `type: "output_text"`

                      The type of the output text. Always `output_text`.

                      - `"output_text"`

                  - `InputImage object { image_url, type, detail }`

                    An image input block used within EvalItem content arrays.

                    - `image_url: string`

                      The URL of the image input.

                      `format: uri`

                    - `type: "input_image"`

                      The type of the image input. Always `input_image`.

                      - `"input_image"`

                    - `detail: optional string`

                      The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                  - `ResponseInputAudio object { input_audio, type }`

                    An audio input to the model.

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

          - `type: "template"`

            The type of input messages. Always `template`.

            - `"template"`

        - `ItemReferenceInputMessages object { item_reference, type }`

          - `item_reference: string`

            A reference to a variable in the `item` namespace. Ie, "item.input_trajectory"

          - `type: "item_reference"`

            The type of input messages. Always `item_reference`.

            - `"item_reference"`

      - `model: optional string`

        The model to use to sample outputs with the Chat Completions API.

      - `sampling_params: optional object { max_completion_tokens, reasoning_effort, response_format, 4 more }`

        - `max_completion_tokens: optional integer`

          The maximum number of tokens in the generated output.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

          - `"none"`

          - `"minimal"`

          - `"low"`

          - `"medium"`

          - `"high"`

          - `"xhigh"`

          - `"max"`

        - `response_format: optional ResponseFormatText or ResponseFormatJSONSchema or ResponseFormatJSONObject`

          An object specifying the format that the model must output.

          Setting to `{ "type": "json_schema", "json_schema": {...} }` enables
          Structured Outputs which ensures the model will match your supplied JSON
          schema. Learn more in the [Structured Outputs
          guide](/api/docs/guides/structured-outputs).

          Setting to `{ "type": "json_object" }` enables the older JSON mode, which
          ensures the message the model generates is valid JSON. Using `json_schema`
          is preferred for models that support it.

          - `ResponseFormatText object { type }`

            Default response format. Used to generate text responses.

            - `type: "text"`

              The type of response format being defined. Always `text`.

              - `"text"`

          - `ResponseFormatJSONSchema object { json_schema, type }`

            JSON Schema response format. Used to generate structured JSON responses.
            Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

            - `json_schema: object { name, description, schema, strict }`

              Structured Outputs configuration options, including a JSON Schema.

              - `name: string`

                The name of the response format. Must be a-z, A-Z, 0-9, or contain
                underscores and dashes, with a maximum length of 64.

              - `description: optional string`

                A description of what the response format is for, used by the model to
                determine how to respond in the format.

              - `schema: optional map[unknown]`

                The schema for the response format, described as a JSON Schema object.
                Learn how to build JSON schemas [here](https://json-schema.org/).

              - `strict: optional boolean or null (default: false)`

                Whether to enable strict schema adherence when generating the output.
                If set to true, the model will always follow the exact schema defined
                in the `schema` field. Only a subset of JSON Schema is supported when
                `strict` is `true`. To learn more, read the [Structured Outputs
                guide](/api/docs/guides/structured-outputs).

            - `type: "json_schema"`

              The type of response format being defined. Always `json_schema`.

              - `"json_schema"`

          - `ResponseFormatJSONObject object { type }`

            JSON object response format. An older method of generating JSON responses.
            Using `json_schema` is recommended for models that support it. Note that the
            model will not generate JSON without a system or user message instructing it
            to do so.

            - `type: "json_object"`

              The type of response format being defined. Always `json_object`.

              - `"json_object"`

        - `seed: optional integer (default: 42)`

          A seed value to initialize the randomness, during sampling.

        - `temperature: optional number (default: 1)`

          A higher temperature increases randomness in the outputs.

        - `tools: optional array of ChatCompletionFunctionTool`

          A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported.

          - `function: FunctionDefinition`

            - `name: string`

              The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64.

            - `description: optional string`

              A description of what the function does, used by the model to choose when and how to call the function.

            - `parameters: optional FunctionParameters`

              The parameters the functions accepts, described as a JSON Schema object. See the [guide](/api/docs/guides/function-calling) for examples, and the [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format.

              Omitting `parameters` defines a function with an empty parameter list.

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the function call. If set to true, the model will follow the exact schema defined in the `parameters` field. Only a subset of JSON Schema is supported when `strict` is `true`. Learn more about Structured Outputs in the [function calling guide](/api/docs/guides/function-calling).

          - `type: "function"`

            The type of the tool. Currently, only `function` is supported.

            - `"function"`

        - `top_p: optional number (default: 1)`

          An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

    - `ResponsesRunDataSource object { source, type, input_messages, 2 more }`

      A ResponsesRunDataSource object describing a model sampling configuration.

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or EvalResponsesSource { type, created_after, created_before, 8 more }`

        Determines what populates the `item` namespace in this run's data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

        - `EvalResponsesSource object { type, created_after, created_before, 8 more }`

          A EvalResponsesSource object describing a run data source configuration.

          - `type: "responses"`

            The type of run data source. Always `responses`.

            - `"responses"`

          - `created_after: optional integer or null`

            Only include items created after this timestamp (inclusive). This is a query parameter used to select responses.

            `minimum: 0`

          - `created_before: optional integer or null`

            Only include items created before this timestamp (inclusive). This is a query parameter used to select responses.

            `minimum: 0`

          - `instructions_search: optional string or null`

            Optional string to search the 'instructions' field. This is a query parameter used to select responses.

          - `metadata: optional unknown or null`

            Metadata filter for the responses. This is a query parameter used to select responses.

          - `model: optional string or null`

            The name of the model to find responses for. This is a query parameter used to select responses.

          - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

            Controls how much the model reasons. Lower effort can reduce latency and
            reasoning token use. Supported values and defaults depend on the model
            and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
            `xhigh`, and `max`.

            The schema lists `medium` as the default. If you omit this field, the
            model's default can be `none`. If you need `medium`, set it explicitly
            when supported. A client that inserts `medium` can enable reasoning and
            cause the API to reject a custom `temperature` or `top_p`.

            When creating a response, use `reasoning.effort`. In Chat Completions,
            use `reasoning_effort`. The same model can accept `max` on Responses
            and reject it on Chat Completions. Chat Completions can reject an
            explicit `null`. See the
            [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

          - `temperature: optional number or null`

            Sampling temperature. This is a query parameter used to select responses.

          - `tools: optional array of string or null`

            List of tool names. This is a query parameter used to select responses.

          - `top_p: optional number or null`

            Nucleus sampling parameter. This is a query parameter used to select responses.

          - `users: optional array of string or null`

            List of user identifiers. This is a query parameter used to select responses.

      - `type: "responses" (default: "responses")`

        The type of run data source. Always `responses`.

        - `"responses"`

      - `input_messages: optional InputMessagesTemplate { template, type }  or InputMessagesItemReference { item_reference, type }`

        Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

        - `InputMessagesTemplate object { template, type }`

          - `template: array of ChatMessage { content, role }  or EvalMessageObject { content, role, type }`

            A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

            - `ChatMessage object { content, role }`

              - `content: string`

                The content of the message.

              - `role: string`

                The role of the message (e.g. "system", "assistant", "user").

            - `EvalMessageObject object { content, role, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

                Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

                - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                  A list of inputs, each of which may be either an input text, output text, input
                  image, or input audio object.

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

          - `type: "template"`

            The type of input messages. Always `template`.

            - `"template"`

        - `InputMessagesItemReference object { item_reference, type }`

          - `item_reference: string`

            A reference to a variable in the `item` namespace. Ie, "item.name"

          - `type: "item_reference"`

            The type of input messages. Always `item_reference`.

            - `"item_reference"`

      - `model: optional string`

        The model to use to sample outputs with the Responses API.

      - `sampling_params: optional object { max_completion_tokens, reasoning_effort, seed, 4 more }`

        - `max_completion_tokens: optional integer`

          The maximum number of tokens in the generated output.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `seed: optional integer (default: 42)`

          A seed value to initialize the randomness, during sampling.

        - `temperature: optional number (default: 1)`

          A higher temperature increases randomness in the outputs.

        - `text: optional object { format }`

          Configuration options for a text response from the model. Can be plain
          text or structured JSON data. Learn more:

          - [Text inputs and outputs](/api/docs/guides/text)
          - [Structured Outputs](/api/docs/guides/structured-outputs)

          - `format: optional ResponseFormatTextConfig`

            An object specifying the format that the model must output.

            Configuring `{ "type": "json_schema" }` enables Structured Outputs,
            which ensures the model will match your supplied JSON schema. Learn more in the
            [Structured Outputs guide](/api/docs/guides/structured-outputs).

            The default format is `{ "type": "text" }` with no additional options.

            Setting to `{ "type": "json_object" }` enables the older JSON mode, which
            ensures the message the model generates is valid JSON. Using `json_schema`
            is preferred for models that support it.

            - `ResponseFormatText object { type }`

              Default response format. Used to generate text responses.

            - `ResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

              JSON Schema response format. Used to generate structured JSON responses.
              Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

              - `name: string`

                The name of the response format. Must be a-z, A-Z, 0-9, or contain
                underscores and dashes, with a maximum length of 64.

              - `schema: map[unknown]`

                The schema for the response format, described as a JSON Schema object.
                Learn how to build JSON schemas [here](https://json-schema.org/).

              - `type: "json_schema"`

                The type of response format being defined. Always `json_schema`.

                - `"json_schema"`

              - `description: optional string`

                A description of what the response format is for, used by the model to
                determine how to respond in the format.

              - `strict: optional boolean or null (default: false)`

                Whether to enable strict schema adherence when generating the output.
                If set to true, the model will always follow the exact schema defined
                in the `schema` field. Only a subset of JSON Schema is supported when
                `strict` is `true`. To learn more, read the [Structured Outputs
                guide](/api/docs/guides/structured-outputs).

            - `ResponseFormatJSONObject object { type }`

              JSON object response format. An older method of generating JSON responses.
              Using `json_schema` is recommended for models that support it. Note that the
              model will not generate JSON without a system or user message instructing it
              to do so.

        - `tools: optional array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 14 more`

          An array of tools the model may call while generating a response. You
          can specify which tool to use by setting the `tool_choice` parameter.

          The two categories of tools you can provide the model are:

          - **Built-in tools**: Tools that are provided by OpenAI that extend the
            model's capabilities, like [web search](/api/docs/guides/tools-web-search)
            or [file search](/api/docs/guides/tools-file-search). Learn more about
            [built-in tools](/api/docs/guides/tools).
          - **Function calls (custom tools)**: Functions that are defined by you,
            enabling the model to call your own code. Learn more about
            [function calling](/api/docs/guides/function-calling).

          - `Function object { name, parameters, strict, 6 more }`

            Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

            - `name: string`

              The name of the function to call.

            - `parameters: map[unknown] or null`

              A JSON schema object describing the parameters of the function.

            - `strict: boolean or null`

              Whether strict parameter validation is enforced for this function tool.

            - `type: "function" (default: "function")`

              The type of the function tool. Always `function`.

              - `"function"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              - `"direct"`

              - `"programmatic"`

            - `async: optional boolean`

            - `defer_loading: optional boolean`

              Whether this function is deferred and loaded via tool search.

            - `description: optional string or null`

              A description of the function. Used by the model to determine whether or not to call the function.

            - `output_schema: optional map[unknown] or null`

              A JSON schema object describing the JSON value encoded in string outputs for this function.

          - `FileSearch object { type, vector_store_ids, filters, 2 more }`

            A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

            - `type: "file_search" (default: "file_search")`

              The type of the file search tool. Always `file_search`.

              - `"file_search"`

            - `vector_store_ids: array of string`

              The IDs of the vector stores to search.

            - `filters: optional ComparisonFilter or CompoundFilter or null`

              A filter to apply.

              - `ComparisonFilter object { key, type, value }`

                A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                - `key: string`

                  The key to compare against the value.

                - `type: "eq" or "ne" or "gt" or 5 more (default: "eq")`

                  Specifies the comparison operator: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin`.

                  - `eq`: equals
                  - `ne`: not equal
                  - `gt`: greater than
                  - `gte`: greater than or equal
                  - `lt`: less than
                  - `lte`: less than or equal
                  - `in`: in
                  - `nin`: not in

                  - `"eq"`

                  - `"ne"`

                  - `"gt"`

                  - `"gte"`

                  - `"lt"`

                  - `"lte"`

                  - `"in"`

                  - `"nin"`

                - `value: string or number or boolean or array of string or number`

                  The value to compare against the attribute key; supports string, number, or boolean types.

                  - `string`

                  - `number`

                  - `boolean`

                  - `array of string or number`

                    - `string`

                    - `number`

              - `CompoundFilter object { filters, type }`

                Combine multiple filters using `and` or `or`.

                - `filters: array of ComparisonFilter or CompoundFilter`

                  Array of filters to combine. Items can be `ComparisonFilter` or `CompoundFilter`.

                  - `ComparisonFilter object { key, type, value }`

                    A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                  - `CompoundFilter object { filters, type }`

                    Combine multiple filters using `and` or `or`.

                - `type: "and" or "or"`

                  Type of operation: `and` or `or`.

                  - `"and"`

                  - `"or"`

            - `max_num_results: optional integer`

              The maximum number of results to return. This number should be between 1 and 50 inclusive.

            - `ranking_options: optional object { hybrid_search, ranker, score_threshold }`

              Ranking options for search.

              - `hybrid_search: optional object { embedding_weight, text_weight }`

                Weights that control how reciprocal rank fusion balances semantic embedding matches versus sparse keyword matches when hybrid search is enabled.

                - `embedding_weight: number`

                  The weight of the embedding in the reciprocal ranking fusion.

                - `text_weight: number`

                  The weight of the text in the reciprocal ranking fusion.

              - `ranker: optional "auto" or "default-2024-11-15"`

                The ranker to use for the file search.

                - `"auto"`

                - `"default-2024-11-15"`

              - `score_threshold: optional number`

                The score threshold for the file search, a number between 0 and 1. Numbers closer to 1 will attempt to return only the most relevant results, but may return fewer results.

          - `Computer object { type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

            - `type: "computer" (default: "computer")`

              The type of the computer tool. Always `computer`.

              - `"computer"`

          - `ComputerUsePreview object { display_height, display_width, environment, type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

            - `display_height: integer`

              The height of the computer display.

            - `display_width: integer`

              The width of the computer display.

            - `environment: "windows" or "mac" or "linux" or 2 more`

              The type of computer environment to control.

              - `"windows"`

              - `"mac"`

              - `"linux"`

              - `"ubuntu"`

              - `"browser"`

            - `type: "computer_use_preview" (default: "computer_use_preview")`

              The type of the computer use tool. Always `computer_use_preview`.

              - `"computer_use_preview"`

          - `WebSearch object { type, external_web_access, filters, 4 more }`

            Search the Internet for sources related to the prompt. Learn more about the
            [web search tool](/api/docs/guides/tools-web-search).

            - `type: "web_search" or "web_search_2025_08_26" (default: "web_search")`

              The type of the web search tool. One of `web_search` or `web_search_2025_08_26`.

              - `"web_search"`

              - `"web_search_2025_08_26"`

            - `external_web_access: optional boolean (default: true)`

              Allow live internet access for web search. Defaults to true when omitted. When false, the web search tool runs in offline/cache-only mode and will not fetch new external content.

            - `filters: optional object { allowed_domains }  or null`

              Filters for the search.

              - `allowed_domains: optional array of string or null (default: [])`

                Allowed domains for the search. If not provided, all domains are allowed.
                Subdomains of the provided domains are allowed as well.

                Example: `["pubmed.ncbi.nlm.nih.gov"]`

            - `image_settings: optional object { caption, max_results }`

              Image settings applied to web search.

              - `caption: optional boolean or null`

                Whether to include captions for image results.

              - `max_results: optional integer or null`

                The maximum number of image results to return.

                `minimum: 1`

            - `search_content_types: optional array of "text" or "image"`

              The content types to include in web search results.

              `minItems: 1`

              - `"text"`

              - `"image"`

            - `search_context_size: optional "low" or "medium" or "high" (default: "medium")`

              High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `user_location: optional object { city, country, region, 2 more }  or null`

              The approximate location of the user. If omitted or null, defaults to the
              United States. To avoid this fallback, pass `{"type": "approximate"}` without
              location fields. To localize results, provide the relevant location fields.

              - `city: optional string or null`

                Free text input for the city of the user, e.g. `San Francisco`.

              - `country: optional string or null`

                The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

              - `region: optional string or null`

                Free text input for the region of the user, e.g. `California`.

              - `timezone: optional string or null`

                The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

              - `type: optional "approximate" (default: "approximate")`

                The type of location approximation. Always `approximate`.

                - `"approximate"`

          - `Mcp object { server_label, type, allowed_callers, 9 more }`

            Give the model access to additional tools via remote Model Context Protocol
            (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

            - `server_label: string`

              A label for this MCP server, used to identify it in tool calls.

            - `type: "mcp"`

              The type of the MCP tool. Always `mcp`.

              - `"mcp"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `allowed_tools: optional array of string or McpToolFilter { read_only, tool_names }  or null`

              List of allowed tool names or a filter object.

              - `McpAllowedTools = array of string`

                A string array of allowed tool names

              - `McpToolFilter object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

            - `authorization: optional string`

              An OAuth access token that can be used with a remote MCP server, either
              with a custom MCP server URL or a service connector. Your application
              must handle the OAuth authorization flow and provide the token here.

            - `connector_id: optional "connector_dropbox" or "connector_gmail" or "connector_googlecalendar" or 5 more`

              Identifier for service connectors, like those available in ChatGPT. One of
              `server_url`, `connector_id`, or `tunnel_id` must be provided. Learn more
              about service connectors [here](/api/docs/guides/tools-connectors-mcp#connectors).

              This field is deprecated for models released after September 1, 2026.
              Use `server_url` to connect to a remote MCP server, or `tunnel_id` to
              connect through a Secure MCP Tunnel.

              Currently supported `connector_id` values are:

              - Dropbox: `connector_dropbox`
              - Gmail: `connector_gmail`
              - Google Calendar: `connector_googlecalendar`
              - Google Drive: `connector_googledrive`
              - Microsoft Teams: `connector_microsoftteams`
              - Outlook Calendar: `connector_outlookcalendar`
              - Outlook Email: `connector_outlookemail`
              - SharePoint: `connector_sharepoint`

              - `"connector_dropbox"`

              - `"connector_gmail"`

              - `"connector_googlecalendar"`

              - `"connector_googledrive"`

              - `"connector_microsoftteams"`

              - `"connector_outlookcalendar"`

              - `"connector_outlookemail"`

              - `"connector_sharepoint"`

            - `defer_loading: optional boolean`

              Whether this MCP tool is deferred and discovered via tool search.

            - `headers: optional map[string] or null`

              Optional HTTP headers to send to the MCP server. Use for authentication
              or other purposes.

            - `require_approval: optional McpToolApprovalFilter { always, never }  or "always" or "never" or null (default: "always")`

              Specify which of the MCP server's tools require approval.

              - `McpToolApprovalFilter object { always, never }`

                Specify which of the MCP server's tools require approval. Can be
                `always`, `never`, or a filter object associated with tools
                that require approval.

                - `always: optional object { read_only, tool_names }`

                  A filter object to specify which tools are allowed.

                  - `read_only: optional boolean`

                    Indicates whether or not a tool modifies data or is read-only. If an
                    MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                    it will match this filter.

                  - `tool_names: optional array of string`

                    List of allowed tool names.

                - `never: optional object { read_only, tool_names }`

                  A filter object to specify which tools are allowed.

                  - `read_only: optional boolean`

                    Indicates whether or not a tool modifies data or is read-only. If an
                    MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                    it will match this filter.

                  - `tool_names: optional array of string`

                    List of allowed tool names.

              - `McpToolApprovalSetting = "always" or "never"`

                Specify a single approval policy for all tools. One of `always` or
                `never`. When set to `always`, all tools will require approval. When
                set to `never`, all tools will not require approval.

                - `"always"`

                - `"never"`

            - `server_description: optional string`

              Optional description of the MCP server, used to provide more context.

            - `server_url: optional string`

              The URL for the MCP server. One of `server_url`, `connector_id`, or
              `tunnel_id` must be provided.

              `format: uri`

            - `tunnel_id: optional string`

              The Secure MCP Tunnel ID to use instead of a direct server URL. One of
              `server_url`, `connector_id`, or `tunnel_id` must be provided.

              `pattern: ^tunnel_[a-z0-9]{32}$`

          - `CodeInterpreter object { container, type, allowed_callers }`

            A tool that runs Python code to help generate a response to a prompt.

            - `container: string or CodeInterpreterToolAuto { type, file_ids, memory_limit, network_policy }`

              The code interpreter container. Can be a container ID or an object that
              specifies uploaded file IDs to make available to your code, along with an
              optional `memory_limit` setting.

              - `string`

                The container ID.

              - `CodeInterpreterToolAuto object { type, file_ids, memory_limit, network_policy }`

                Configuration for a code interpreter container. Optionally specify the IDs of the files to run the code on.

                - `type: "auto" (default: "auto")`

                  Always `auto`.

                  - `"auto"`

                - `file_ids: optional array of string`

                  An optional list of uploaded files to make available to your code.

                  `maxItems: 50`

                - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                  The memory limit for the code interpreter container.

                  - `"1g"`

                  - `"4g"`

                  - `"16g"`

                  - `"64g"`

                - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `ContainerNetworkPolicyDisabled object { type }`

                    - `type: "disabled" (default: "disabled")`

                      Disable outbound network access. Always `disabled`.

                      - `"disabled"`

                  - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                    - `allowed_domains: array of string`

                      A list of allowed domains when type is `allowlist`.

                      `minItems: 1`

                    - `type: "allowlist" (default: "allowlist")`

                      Allow outbound network access only to specified domains. Always `allowlist`.

                      - `"allowlist"`

                    - `domain_secrets: optional array of ContainerNetworkPolicyDomainSecret`

                      Optional domain-scoped secrets for allowlisted domains.

                      `minItems: 1`

                      - `domain: string`

                        The domain associated with the secret.

                        `minLength: 1`

                      - `name: string`

                        The name of the secret to inject for the domain.

                        `minLength: 1`

                      - `value: string`

                        The secret value to inject for the domain.

                        `minLength: 1`, `maxLength: 10485760`

            - `type: "code_interpreter"`

              The type of the code interpreter tool. Always `code_interpreter`.

              - `"code_interpreter"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

          - `Clock object { type }`

            - `type: "clock" (default: "clock")`

              The tool type. Always `clock`.

              - `"clock"`

          - `ProgrammaticToolCalling object { type }`

            - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

              The type of the tool. Always `programmatic_tool_calling`.

              - `"programmatic_tool_calling"`

          - `ImageGeneration object { type, action, background, 13 more }`

            A tool that generates images using the GPT image models.

            - `type: "image_generation"`

              The type of the image generation tool. Always `image_generation`.

              - `"image_generation"`

            - `action: optional "generate" or "edit" or "auto"`

              Whether to generate a new image or edit an existing image. Default: `auto`.

              - `"generate"`

              - `"edit"`

              - `"auto"`

            - `background: optional "transparent" or "opaque" or "auto" (default: "auto")`

              Choose `auto` (default), `opaque` or `transparent`. For transparent backgrounds,
              use a supported model such as GPT Image 2.6 Sunburst or Flare and set `output_format` to `png` or `webp`.

              - `"transparent"`

              - `"opaque"`

              - `"auto"`

            - `complexity: optional "low" or "medium" or "high"`

              Computation spent planning the image, independently of rendering quality.
              Overrides the outer response's `reasoning.effort` for image generation.
              When omitted, inherits a supported outer reasoning effort or uses the
              image model's configured default.
              For SVG output, controls the reference image, not the SVG author's
              reasoning.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `frame_count: optional integer (default: 9)`

              Number of GIF frames. Requires `output_format` to be `gif`. Default: 9.

              `minimum: 2`, `maximum: 16`

            - `frame_duration_ms: optional integer (default: 200)`

              Duration of each GIF frame in milliseconds, rounded to 10 ms.
              Requires `output_format` to be `gif`. Default: 200.

              `minimum: 20`, `maximum: 2000`

            - `input_fidelity: optional "high" or "low" or null`

              Legacy control for matching the style and features of input images. Omit this parameter for GPT Image 2 and later.

              - `"high"`

              - `"low"`

            - `input_image_mask: optional object { file_id, image_url }`

              Optional mask for inpainting. Contains `image_url`
              (string, optional) and `file_id` (string, optional).

              - `file_id: optional string`

                File ID for the mask image.

              - `image_url: optional string`

                Base64-encoded mask image.

            - `model: optional string or "gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

              Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
              The default is `gpt-image-2.6-sunburst`.

              - `string`

              - `"gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

                Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
                The default is `gpt-image-2.6-sunburst`.

                - `"gpt-image-2.6-sunburst"`

                - `"gpt-image-2.5-sunburst"`

                - `"gpt-image-2.5-sunburst-2026-09-08"`

                - `"gpt-image-2.5-flare"`

                - `"gpt-image-2.5-flare-2026-09-08"`

                - `"gpt-image-2.6-flare"`

            - `moderation: optional "auto" or "low" (default: "auto")`

              Moderation level for the generated image. Default: `auto`.

              - `"auto"`

              - `"low"`

            - `output_compression: optional integer (default: 100)`

              Compression level for the output image. Default: 100.

              `minimum: 0`, `maximum: 100`

            - `output_format: optional "png" or "webp" or "jpeg" or 2 more (default: "png")`

              The output format of the generated image. One of `png`, `webp`, `jpeg`,
              `gif`, or `svg`. Default: `png`. GIF and SVG output require a model
              that supports the selected format. GIF output does not support
              partial image streaming (`partial_images` greater than `0`),
              `input_image_mask`, or custom `output_compression`.
              Responses lifecycle events can still be streamed for GIF output.

              - `"png"`

              - `"webp"`

              - `"jpeg"`

              - `"gif"`

              - `"svg"`

            - `partial_images: optional integer (default: 0)`

              Number of partial images to generate in streaming mode, from 0 (default value) to 3.

              `minimum: 0`, `maximum: 3`

            - `quality: optional "low" or "medium" or "high" or 3 more (default: "auto")`

              Output quality defaults to `auto`. Choose `low`, `medium`, or `high`.
              GPT Image 2.6 and 2.5 Sunburst and Flare also support `xhigh` and `max`.

              - `"low"`

              - `"medium"`

              - `"high"`

              - `"xhigh"`

              - `"max"`

              - `"auto"`

            - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

              Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
              Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
              The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
              until their scheduled shutdown on February 10, 2027.
              Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
              between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
              resolutions above `2560x1440` are experimental.

              - `string`

              - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

                Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
                Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
                The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
                until their scheduled shutdown on February 10, 2027.
                Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
                between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
                resolutions above `2560x1440` are experimental.

                - `"1024x1024"`

                - `"1024x1536"`

                - `"1536x1024"`

                - `"auto"`

            - `svg: optional object { model, reasoning }`

              SVG author model settings. Requires `output_format` to be `svg`.
              When SVG model selection is enabled, omitting this object uses the
              outer response model. Otherwise, the default SVG author is used and
              explicit model overrides are unavailable.

              - `model: optional string`

                `minLength: 1`

              - `reasoning: optional object { effort }  or null`

                Reasoning effort for SVG authoring. When omitted, uses the author model's default in both Images and Responses.

                - `effort: optional "none" or "minimal" or "low" or 4 more`

                  Controls how much effort the model should spend on reasoning for this request.

                  - `"none"`

                  - `"minimal"`

                  - `"low"`

                  - `"medium"`

                  - `"high"`

                  - `"xhigh"`

                  - `"max"`

          - `Shell object { type, allowed_callers, environment }`

            A tool that allows the model to execute shell commands.

            - `type: "shell" (default: "shell")`

              The type of the shell tool. Always `shell`.

              - `"shell"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `environment: optional ContainerAuto or LocalEnvironment or ContainerReference or null`

              - `ContainerAuto object { type, file_ids, memory_limit, 2 more }`

                - `type: "container_auto" (default: "container_auto")`

                  Automatically creates a container for this request

                  - `"container_auto"`

                - `file_ids: optional array of string`

                  An optional list of uploaded files to make available to your code.

                  `maxItems: 50`

                - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                  The memory limit for the container.

                  - `"1g"`

                  - `"4g"`

                  - `"16g"`

                  - `"64g"`

                - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `ContainerNetworkPolicyDisabled object { type }`

                  - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                - `skills: optional array of SkillReference or InlineSkill`

                  An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                  `maxItems: 200`

                  - `SkillReference object { skill_id, type, version }`

                    - `skill_id: string`

                      The ID of the referenced skill.

                      `minLength: 1`, `maxLength: 64`

                    - `type: "skill_reference" (default: "skill_reference")`

                      References a skill created with the /v1/skills endpoint.

                      - `"skill_reference"`

                    - `version: optional string`

                      Optional skill version. Use a positive integer or 'latest'. Omit for default.

                  - `InlineSkill object { description, name, source, type }`

                    - `description: string`

                      The description of the skill.

                    - `name: string`

                      The name of the skill.

                    - `source: InlineSkillSource`

                      Inline skill payload

                      - `data: string`

                        Base64-encoded skill zip bundle.

                        `minLength: 1`, `maxLength: 70254592`

                      - `media_type: "application/zip" (default: "application/zip")`

                        The media type of the inline skill payload. Must be `application/zip`.

                        - `"application/zip"`

                      - `type: "base64" (default: "base64")`

                        The type of the inline skill source. Must be `base64`.

                        - `"base64"`

                    - `type: "inline" (default: "inline")`

                      Defines an inline skill for this request.

                      - `"inline"`

              - `LocalEnvironment object { type, skills }`

                - `type: "local" (default: "local")`

                  Use a local computer environment.

                  - `"local"`

                - `skills: optional array of LocalSkill`

                  An optional list of skills.

                  `maxItems: 200`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `path: string`

                    The path to the directory containing the skill.

              - `ContainerReference object { container_id, type }`

                - `container_id: string`

                  The ID of the referenced container.

                - `type: "container_reference" (default: "container_reference")`

                  References a container created with the /v1/containers endpoint

                  - `"container_reference"`

          - `Custom object { name, type, allowed_callers, 4 more }`

            A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

            - `name: string`

              The name of the custom tool, used to identify it in tool calls.

            - `type: "custom" (default: "custom")`

              The type of the custom tool. Always `custom`.

              - `"custom"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `async: optional boolean`

              Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

            - `defer_loading: optional boolean`

              Whether this tool should be deferred and discovered via tool search.

            - `description: optional string`

              Optional description of the custom tool, used to provide more context.

            - `format: optional CustomToolInputFormat`

              The input format for the custom tool. Default is unconstrained text.

              - `Text object { type }`

                Unconstrained free-form text.

                - `type: "text" (default: "text")`

                  Unconstrained text format. Always `text`.

                  - `"text"`

              - `Grammar object { definition, syntax, type }`

                A grammar defined by the user.

                - `definition: string`

                  The grammar definition.

                - `syntax: "lark" or "regex"`

                  The syntax of the grammar definition. One of `lark` or `regex`.

                  - `"lark"`

                  - `"regex"`

                - `type: "grammar" (default: "grammar")`

                  Grammar format. Always `grammar`.

                  - `"grammar"`

          - `Namespace object { description, name, tools, type }`

            Groups function/custom tools under a shared namespace.

            - `description: string`

              A description of the namespace shown to the model.

            - `name: string`

              The namespace name used in tool calls (for example, `crm`).

              `minLength: 1`

            - `tools: array of Function { name, type, allowed_callers, 6 more }  or Custom { name, type, allowed_callers, 4 more }`

              The function/custom tools available inside this namespace.

              `minItems: 1`

              - `Function object { name, type, allowed_callers, 6 more }`

                - `name: string`

                  `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

                - `type: "function" (default: "function")`

                  - `"function"`

                - `allowed_callers: optional array of "direct" or "programmatic" or null`

                  The tool invocation context(s).

                  `minItems: 1`

                  - `"direct"`

                  - `"programmatic"`

                - `async: optional boolean`

                  Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

                - `defer_loading: optional boolean`

                  Whether this function should be deferred and discovered via tool search.

                - `description: optional string or null`

                - `output_schema: optional map[unknown] or null`

                  A JSON Schema describing the JSON value encoded in string outputs for this function tool. This does not describe content-array outputs.

                - `parameters: optional unknown or null`

                - `strict: optional boolean or null`

                  Whether to enforce strict parameter validation. If omitted, Responses attempts to use strict validation when the schema is compatible, and falls back to non-strict validation otherwise.

              - `Custom object { name, type, allowed_callers, 4 more }`

                A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

                - `name: string`

                  The name of the custom tool, used to identify it in tool calls.

                - `type: "custom" (default: "custom")`

                  The type of the custom tool. Always `custom`.

                  - `"custom"`

                - `allowed_callers: optional array of "direct" or "programmatic" or null`

                  The tool invocation context(s).

                  `minItems: 1`

                  - `"direct"`

                  - `"programmatic"`

                - `async: optional boolean`

                  Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

                - `defer_loading: optional boolean`

                  Whether this tool should be deferred and discovered via tool search.

                - `description: optional string`

                  Optional description of the custom tool, used to provide more context.

                - `format: optional CustomToolInputFormat`

                  The input format for the custom tool. Default is unconstrained text.

            - `type: "namespace" (default: "namespace")`

              The type of the tool. Always `namespace`.

              - `"namespace"`

          - `ToolSearch object { type, description, execution, parameters }`

            Hosted or BYOT tool search configuration for deferred tools.

            - `type: "tool_search" (default: "tool_search")`

              The type of the tool. Always `tool_search`.

              - `"tool_search"`

            - `description: optional string or null`

              Description shown to the model for a client-executed tool search tool.

            - `execution: optional "server" or "client"`

              Whether tool search is executed by the server or by the client.

              - `"server"`

              - `"client"`

            - `parameters: optional unknown or null`

              Parameter schema for a client-executed tool search tool.

          - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

            This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

            - `type: "web_search_preview" or "web_search_preview_2025_03_11" (default: "web_search_preview")`

              The type of the web search tool. One of `web_search_preview` or `web_search_preview_2025_03_11`.

              - `"web_search_preview"`

              - `"web_search_preview_2025_03_11"`

            - `search_content_types: optional array of "text" or "image"`

              Response only. Omit this field when using `web_search_preview` or `web_search_preview_2025_03_11`. To choose which content types to search, use `web_search`.

              - `"text"`

              - `"image"`

            - `search_context_size: optional "low" or "medium" or "high"`

              High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `user_location: optional object { type, city, country, 2 more }  or null`

              The approximate location of the user. If omitted or null, defaults to the United States. To avoid this fallback, pass `{"type": "approximate"}` without location fields. To localize results, provide the relevant location fields.

              - `type: "approximate" (default: "approximate")`

                The type of location approximation. Always `approximate`.

                - `"approximate"`

              - `city: optional string or null`

                Free text input for the city of the user, e.g. `San Francisco`.

              - `country: optional string or null`

                The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

              - `region: optional string or null`

                Free text input for the region of the user, e.g. `California`.

              - `timezone: optional string or null`

                The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

          - `ApplyPatch object { type, allowed_callers }`

            Allows the assistant to create, delete, or update files using unified diffs.

            - `type: "apply_patch" (default: "apply_patch")`

              The type of the tool. Always `apply_patch`.

              - `"apply_patch"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

          - `VideoRead object { execution, type }`

            Reads metadata, frames, and audio from video references in user messages. Supply this tool once. Set `execution` on the tool and each new reference to the same value. With `server`, supply a Files API `file_id` on the reference. The service performs reads and includes calls and their outputs in the response. With `client`, supply a local `video_id` and fulfill the returned calls.
            Hosted reads require unrestricted processing and cannot be combined with tools that require a client handoff. In the beta Responses API, hosted reads also cannot be combined with `multi_agent.enabled: true`. Both modes support response creation and compaction. Neither mode supports Conversations, signed assistant history, or input token counting. Background requests require `store: false` and inline history without `previous_response_id`.
            For client reads with `store: true`, send the matching tool outputs with `previous_response_id` set to the response that requested them. With stateless HTTP, replay prior input and response items in order before appending the tool outputs. For hosted replay, include the original video reference and completed calls with their matching results in order. On a WebSocket connection, use `previous_response_id` on that same connection to continue an unstored response.
            The combined inline image and audio data in `input`, including data URL prefixes and encoded bytes, must be less than 512 MiB per request.

            - `execution: "client" or "server"`

              Where to read the video source.

              - `"client"`

              - `"server"`

            - `type: "video_read" (default: "video_read")`

              The tool type. Always `video_read`.

              - `"video_read"`

        - `top_p: optional number (default: 1)`

          An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

  - `error: EvalAPIError or null`

    An object representing an error response from the Eval API.

    - `code: string`

      The error code.

    - `message: string`

      The error message.

  - `eval_id: string`

    The identifier of the associated evaluation.

  - `metadata: Metadata or null`

    Set of 16 key-value pairs that can be attached to an object. This can be
    useful for storing additional information about the object in a structured
    format.

    Keys are strings with a maximum length of 64 characters. Values are strings
    with a maximum length of 512 characters.

  - `model: string or null`

    The model that is evaluated, if applicable.

  - `name: string or null`

    The name of the evaluation run.

  - `object: "eval.run" (default: "eval.run")`

    The type of the object. Always "eval.run".

    - `"eval.run"`

  - `per_model_usage: array of object { cached_tokens, completion_tokens, invocation_count, 3 more }  or null`

    Usage statistics for each model during the evaluation run.

    - `cached_tokens: integer`

      The number of tokens retrieved from cache.

    - `completion_tokens: integer`

      The number of completion tokens generated.

    - `invocation_count: integer`

      The number of invocations.

    - `model_name: string`

      The name of the model.

    - `prompt_tokens: integer`

      The number of prompt tokens used.

    - `total_tokens: integer`

      The total number of tokens used.

  - `per_testing_criteria_results: array of object { failed, passed, testing_criteria }  or null`

    Results per testing criteria applied during the evaluation run.

    - `failed: integer`

      Number of tests failed for this criteria.

    - `passed: integer`

      Number of tests passed for this criteria.

    - `testing_criteria: string`

      A description of the testing criteria.

  - `report_url: string`

    The URL to the rendered evaluation run report on the UI dashboard.

    `format: uri`

  - `result_counts: object { errored, failed, passed, total }`

    Counters summarizing the outcomes of the evaluation run.

    - `errored: integer`

      Number of output items that resulted in an error.

    - `failed: integer`

      Number of output items that failed to pass the evaluation.

    - `passed: integer`

      Number of output items that passed the evaluation.

    - `total: integer`

      Total number of executed output items.

  - `status: string`

    The status of the evaluation run.

### Run Create Response

- `RunCreateResponse object { id, created_at, data_source, 11 more }`

  A schema representing an evaluation run.

  - `id: string`

    Unique identifier for the evaluation run.

  - `created_at: integer`

    Unix timestamp (in seconds) when the evaluation run was created.

    `format: unixtime`

  - `data_source: CreateEvalJSONLRunDataSource or CreateEvalCompletionsRunDataSource or ResponsesRunDataSource { source, type, input_messages, 2 more }`

    Information about the run's data source.

    - `CreateEvalJSONLRunDataSource object { source, type }`

      A JsonlRunDataSource object with that specifies a JSONL file that matches the eval

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }`

        Determines what populates the `item` namespace in the data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

      - `type: "jsonl" (default: "jsonl")`

        The type of data source. Always `jsonl`.

        - `"jsonl"`

    - `CreateEvalCompletionsRunDataSource object { source, type, input_messages, 2 more }`

      A CompletionsRunDataSource object describing a model sampling configuration.

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or StoredCompletionsRunDataSource { type, created_after, created_before, 3 more }`

        Determines what populates the `item` namespace in this run's data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

        - `StoredCompletionsRunDataSource object { type, created_after, created_before, 3 more }`

          A StoredCompletionsRunDataSource configuration describing a set of filters

          - `type: "stored_completions" (default: "stored_completions")`

            The type of source. Always `stored_completions`.

            - `"stored_completions"`

          - `created_after: optional integer or null`

            An optional Unix timestamp to filter items created after this time.

          - `created_before: optional integer or null`

            An optional Unix timestamp to filter items created before this time.

          - `limit: optional integer or null`

            An optional maximum number of items to return.

          - `metadata: optional Metadata or null`

            Set of 16 key-value pairs that can be attached to an object. This can be
            useful for storing additional information about the object in a structured
            format.

            Keys are strings with a maximum length of 64 characters. Values are strings
            with a maximum length of 512 characters.

          - `model: optional string or null`

            An optional model to filter by (e.g., 'gpt-4.1-mini-2025-04-14').

      - `type: "completions" (default: "completions")`

        The type of run data source. Always `completions`.

        - `"completions"`

      - `input_messages: optional TemplateInputMessages { template, type }  or ItemReferenceInputMessages { item_reference, type }`

        Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

        - `TemplateInputMessages object { template, type }`

          - `template: array of EasyInputMessage or EvalMessageObject { content, role, type }`

            A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

            - `EasyInputMessage object { content, role, phase, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputMessageContentList`

                Text, image, or file input to the model, used to generate a response.
                Can also contain previous assistant responses.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputMessageContentList = array of ResponseInputContent`

                  A list of one or many input items to the model, containing different content
                  types.

                  - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                    A text input to the model.

                    - `text: string`

                      The text input to the model.

                    - `type: "input_text" (default: "input_text")`

                      The type of the input item. Always `input_text`.

                      - `"input_text"`

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

                  - `ResponseInputImage object { detail, type, file_id, 2 more }`

                    An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

                    - `detail: ImageDetail`

                      The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

                      - `"low"`

                      - `"high"`

                      - `"auto"`

                      - `"original"`

                    - `type: "input_image" (default: "input_image")`

                      The type of the input item. Always `input_image`.

                      - `"input_image"`

                    - `file_id: optional string or null`

                      The ID of the file to be sent to the model.

                    - `image_url: optional string or null`

                      The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

                      `format: uri`

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

                  - `ResponseInputFile object { type, detail, file_data, 4 more }`

                    A file input to the model.

                    - `type: "input_file" (default: "input_file")`

                      The type of the input item. Always `input_file`.

                      - `"input_file"`

                    - `detail: optional "auto" or "low" or "high"`

                      The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

                      - `"auto"`

                      - `"low"`

                      - `"high"`

                    - `file_data: optional string`

                      The content of the file to be sent to the model.

                    - `file_id: optional string or null`

                      The ID of the file to be sent to the model.

                    - `file_url: optional string`

                      The URL of the file to be sent to the model.

                      `format: uri`

                    - `filename: optional string`

                      The name of the file to be sent to the model.

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `phase: optional "commentary" or "final_answer" or null`

                Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
                When sending follow-up requests, preserve the phase of every assistant message that includes it.
                Dropping the phase can degrade performance. User messages do not use this field.

                - `"commentary"`

                - `"final_answer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

            - `EvalMessageObject object { content, role, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

                Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

                  - `input_audio: object { data, format }`

                    - `data: string`

                      Base64-encoded audio data.

                    - `format: "mp3" or "wav"`

                      The format of the audio data. Currently supported formats are `mp3` and
                      `wav`.

                      - `"mp3"`

                      - `"wav"`

                  - `type: "input_audio"`

                    The type of the input item. Always `input_audio`.

                    - `"input_audio"`

                - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                  A list of inputs, each of which may be either an input text, output text, input
                  image, or input audio object.

                  - `TextInput = string`

                    A text input to the model.

                  - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                    A text input to the model.

                  - `OutputText object { text, type }`

                    A text output from the model.

                    - `text: string`

                      The text output from the model.

                    - `type: "output_text"`

                      The type of the output text. Always `output_text`.

                      - `"output_text"`

                  - `InputImage object { image_url, type, detail }`

                    An image input block used within EvalItem content arrays.

                    - `image_url: string`

                      The URL of the image input.

                      `format: uri`

                    - `type: "input_image"`

                      The type of the image input. Always `input_image`.

                      - `"input_image"`

                    - `detail: optional string`

                      The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                  - `ResponseInputAudio object { input_audio, type }`

                    An audio input to the model.

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

          - `type: "template"`

            The type of input messages. Always `template`.

            - `"template"`

        - `ItemReferenceInputMessages object { item_reference, type }`

          - `item_reference: string`

            A reference to a variable in the `item` namespace. Ie, "item.input_trajectory"

          - `type: "item_reference"`

            The type of input messages. Always `item_reference`.

            - `"item_reference"`

      - `model: optional string`

        The model to use to sample outputs with the Chat Completions API.

      - `sampling_params: optional object { max_completion_tokens, reasoning_effort, response_format, 4 more }`

        - `max_completion_tokens: optional integer`

          The maximum number of tokens in the generated output.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

          - `"none"`

          - `"minimal"`

          - `"low"`

          - `"medium"`

          - `"high"`

          - `"xhigh"`

          - `"max"`

        - `response_format: optional ResponseFormatText or ResponseFormatJSONSchema or ResponseFormatJSONObject`

          An object specifying the format that the model must output.

          Setting to `{ "type": "json_schema", "json_schema": {...} }` enables
          Structured Outputs which ensures the model will match your supplied JSON
          schema. Learn more in the [Structured Outputs
          guide](/api/docs/guides/structured-outputs).

          Setting to `{ "type": "json_object" }` enables the older JSON mode, which
          ensures the message the model generates is valid JSON. Using `json_schema`
          is preferred for models that support it.

          - `ResponseFormatText object { type }`

            Default response format. Used to generate text responses.

            - `type: "text"`

              The type of response format being defined. Always `text`.

              - `"text"`

          - `ResponseFormatJSONSchema object { json_schema, type }`

            JSON Schema response format. Used to generate structured JSON responses.
            Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

            - `json_schema: object { name, description, schema, strict }`

              Structured Outputs configuration options, including a JSON Schema.

              - `name: string`

                The name of the response format. Must be a-z, A-Z, 0-9, or contain
                underscores and dashes, with a maximum length of 64.

              - `description: optional string`

                A description of what the response format is for, used by the model to
                determine how to respond in the format.

              - `schema: optional map[unknown]`

                The schema for the response format, described as a JSON Schema object.
                Learn how to build JSON schemas [here](https://json-schema.org/).

              - `strict: optional boolean or null (default: false)`

                Whether to enable strict schema adherence when generating the output.
                If set to true, the model will always follow the exact schema defined
                in the `schema` field. Only a subset of JSON Schema is supported when
                `strict` is `true`. To learn more, read the [Structured Outputs
                guide](/api/docs/guides/structured-outputs).

            - `type: "json_schema"`

              The type of response format being defined. Always `json_schema`.

              - `"json_schema"`

          - `ResponseFormatJSONObject object { type }`

            JSON object response format. An older method of generating JSON responses.
            Using `json_schema` is recommended for models that support it. Note that the
            model will not generate JSON without a system or user message instructing it
            to do so.

            - `type: "json_object"`

              The type of response format being defined. Always `json_object`.

              - `"json_object"`

        - `seed: optional integer (default: 42)`

          A seed value to initialize the randomness, during sampling.

        - `temperature: optional number (default: 1)`

          A higher temperature increases randomness in the outputs.

        - `tools: optional array of ChatCompletionFunctionTool`

          A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported.

          - `function: FunctionDefinition`

            - `name: string`

              The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64.

            - `description: optional string`

              A description of what the function does, used by the model to choose when and how to call the function.

            - `parameters: optional FunctionParameters`

              The parameters the functions accepts, described as a JSON Schema object. See the [guide](/api/docs/guides/function-calling) for examples, and the [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format.

              Omitting `parameters` defines a function with an empty parameter list.

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the function call. If set to true, the model will follow the exact schema defined in the `parameters` field. Only a subset of JSON Schema is supported when `strict` is `true`. Learn more about Structured Outputs in the [function calling guide](/api/docs/guides/function-calling).

          - `type: "function"`

            The type of the tool. Currently, only `function` is supported.

            - `"function"`

        - `top_p: optional number (default: 1)`

          An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

    - `ResponsesRunDataSource object { source, type, input_messages, 2 more }`

      A ResponsesRunDataSource object describing a model sampling configuration.

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or EvalResponsesSource { type, created_after, created_before, 8 more }`

        Determines what populates the `item` namespace in this run's data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

        - `EvalResponsesSource object { type, created_after, created_before, 8 more }`

          A EvalResponsesSource object describing a run data source configuration.

          - `type: "responses"`

            The type of run data source. Always `responses`.

            - `"responses"`

          - `created_after: optional integer or null`

            Only include items created after this timestamp (inclusive). This is a query parameter used to select responses.

            `minimum: 0`

          - `created_before: optional integer or null`

            Only include items created before this timestamp (inclusive). This is a query parameter used to select responses.

            `minimum: 0`

          - `instructions_search: optional string or null`

            Optional string to search the 'instructions' field. This is a query parameter used to select responses.

          - `metadata: optional unknown or null`

            Metadata filter for the responses. This is a query parameter used to select responses.

          - `model: optional string or null`

            The name of the model to find responses for. This is a query parameter used to select responses.

          - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

            Controls how much the model reasons. Lower effort can reduce latency and
            reasoning token use. Supported values and defaults depend on the model
            and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
            `xhigh`, and `max`.

            The schema lists `medium` as the default. If you omit this field, the
            model's default can be `none`. If you need `medium`, set it explicitly
            when supported. A client that inserts `medium` can enable reasoning and
            cause the API to reject a custom `temperature` or `top_p`.

            When creating a response, use `reasoning.effort`. In Chat Completions,
            use `reasoning_effort`. The same model can accept `max` on Responses
            and reject it on Chat Completions. Chat Completions can reject an
            explicit `null`. See the
            [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

          - `temperature: optional number or null`

            Sampling temperature. This is a query parameter used to select responses.

          - `tools: optional array of string or null`

            List of tool names. This is a query parameter used to select responses.

          - `top_p: optional number or null`

            Nucleus sampling parameter. This is a query parameter used to select responses.

          - `users: optional array of string or null`

            List of user identifiers. This is a query parameter used to select responses.

      - `type: "responses" (default: "responses")`

        The type of run data source. Always `responses`.

        - `"responses"`

      - `input_messages: optional InputMessagesTemplate { template, type }  or InputMessagesItemReference { item_reference, type }`

        Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

        - `InputMessagesTemplate object { template, type }`

          - `template: array of ChatMessage { content, role }  or EvalMessageObject { content, role, type }`

            A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

            - `ChatMessage object { content, role }`

              - `content: string`

                The content of the message.

              - `role: string`

                The role of the message (e.g. "system", "assistant", "user").

            - `EvalMessageObject object { content, role, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

                Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

                - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                  A list of inputs, each of which may be either an input text, output text, input
                  image, or input audio object.

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

          - `type: "template"`

            The type of input messages. Always `template`.

            - `"template"`

        - `InputMessagesItemReference object { item_reference, type }`

          - `item_reference: string`

            A reference to a variable in the `item` namespace. Ie, "item.name"

          - `type: "item_reference"`

            The type of input messages. Always `item_reference`.

            - `"item_reference"`

      - `model: optional string`

        The model to use to sample outputs with the Responses API.

      - `sampling_params: optional object { max_completion_tokens, reasoning_effort, seed, 4 more }`

        - `max_completion_tokens: optional integer`

          The maximum number of tokens in the generated output.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `seed: optional integer (default: 42)`

          A seed value to initialize the randomness, during sampling.

        - `temperature: optional number (default: 1)`

          A higher temperature increases randomness in the outputs.

        - `text: optional object { format }`

          Configuration options for a text response from the model. Can be plain
          text or structured JSON data. Learn more:

          - [Text inputs and outputs](/api/docs/guides/text)
          - [Structured Outputs](/api/docs/guides/structured-outputs)

          - `format: optional ResponseFormatTextConfig`

            An object specifying the format that the model must output.

            Configuring `{ "type": "json_schema" }` enables Structured Outputs,
            which ensures the model will match your supplied JSON schema. Learn more in the
            [Structured Outputs guide](/api/docs/guides/structured-outputs).

            The default format is `{ "type": "text" }` with no additional options.

            Setting to `{ "type": "json_object" }` enables the older JSON mode, which
            ensures the message the model generates is valid JSON. Using `json_schema`
            is preferred for models that support it.

            - `ResponseFormatText object { type }`

              Default response format. Used to generate text responses.

            - `ResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

              JSON Schema response format. Used to generate structured JSON responses.
              Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

              - `name: string`

                The name of the response format. Must be a-z, A-Z, 0-9, or contain
                underscores and dashes, with a maximum length of 64.

              - `schema: map[unknown]`

                The schema for the response format, described as a JSON Schema object.
                Learn how to build JSON schemas [here](https://json-schema.org/).

              - `type: "json_schema"`

                The type of response format being defined. Always `json_schema`.

                - `"json_schema"`

              - `description: optional string`

                A description of what the response format is for, used by the model to
                determine how to respond in the format.

              - `strict: optional boolean or null (default: false)`

                Whether to enable strict schema adherence when generating the output.
                If set to true, the model will always follow the exact schema defined
                in the `schema` field. Only a subset of JSON Schema is supported when
                `strict` is `true`. To learn more, read the [Structured Outputs
                guide](/api/docs/guides/structured-outputs).

            - `ResponseFormatJSONObject object { type }`

              JSON object response format. An older method of generating JSON responses.
              Using `json_schema` is recommended for models that support it. Note that the
              model will not generate JSON without a system or user message instructing it
              to do so.

        - `tools: optional array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 14 more`

          An array of tools the model may call while generating a response. You
          can specify which tool to use by setting the `tool_choice` parameter.

          The two categories of tools you can provide the model are:

          - **Built-in tools**: Tools that are provided by OpenAI that extend the
            model's capabilities, like [web search](/api/docs/guides/tools-web-search)
            or [file search](/api/docs/guides/tools-file-search). Learn more about
            [built-in tools](/api/docs/guides/tools).
          - **Function calls (custom tools)**: Functions that are defined by you,
            enabling the model to call your own code. Learn more about
            [function calling](/api/docs/guides/function-calling).

          - `Function object { name, parameters, strict, 6 more }`

            Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

            - `name: string`

              The name of the function to call.

            - `parameters: map[unknown] or null`

              A JSON schema object describing the parameters of the function.

            - `strict: boolean or null`

              Whether strict parameter validation is enforced for this function tool.

            - `type: "function" (default: "function")`

              The type of the function tool. Always `function`.

              - `"function"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              - `"direct"`

              - `"programmatic"`

            - `async: optional boolean`

            - `defer_loading: optional boolean`

              Whether this function is deferred and loaded via tool search.

            - `description: optional string or null`

              A description of the function. Used by the model to determine whether or not to call the function.

            - `output_schema: optional map[unknown] or null`

              A JSON schema object describing the JSON value encoded in string outputs for this function.

          - `FileSearch object { type, vector_store_ids, filters, 2 more }`

            A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

            - `type: "file_search" (default: "file_search")`

              The type of the file search tool. Always `file_search`.

              - `"file_search"`

            - `vector_store_ids: array of string`

              The IDs of the vector stores to search.

            - `filters: optional ComparisonFilter or CompoundFilter or null`

              A filter to apply.

              - `ComparisonFilter object { key, type, value }`

                A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                - `key: string`

                  The key to compare against the value.

                - `type: "eq" or "ne" or "gt" or 5 more (default: "eq")`

                  Specifies the comparison operator: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin`.

                  - `eq`: equals
                  - `ne`: not equal
                  - `gt`: greater than
                  - `gte`: greater than or equal
                  - `lt`: less than
                  - `lte`: less than or equal
                  - `in`: in
                  - `nin`: not in

                  - `"eq"`

                  - `"ne"`

                  - `"gt"`

                  - `"gte"`

                  - `"lt"`

                  - `"lte"`

                  - `"in"`

                  - `"nin"`

                - `value: string or number or boolean or array of string or number`

                  The value to compare against the attribute key; supports string, number, or boolean types.

                  - `string`

                  - `number`

                  - `boolean`

                  - `array of string or number`

                    - `string`

                    - `number`

              - `CompoundFilter object { filters, type }`

                Combine multiple filters using `and` or `or`.

                - `filters: array of ComparisonFilter or CompoundFilter`

                  Array of filters to combine. Items can be `ComparisonFilter` or `CompoundFilter`.

                  - `ComparisonFilter object { key, type, value }`

                    A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                  - `CompoundFilter object { filters, type }`

                    Combine multiple filters using `and` or `or`.

                - `type: "and" or "or"`

                  Type of operation: `and` or `or`.

                  - `"and"`

                  - `"or"`

            - `max_num_results: optional integer`

              The maximum number of results to return. This number should be between 1 and 50 inclusive.

            - `ranking_options: optional object { hybrid_search, ranker, score_threshold }`

              Ranking options for search.

              - `hybrid_search: optional object { embedding_weight, text_weight }`

                Weights that control how reciprocal rank fusion balances semantic embedding matches versus sparse keyword matches when hybrid search is enabled.

                - `embedding_weight: number`

                  The weight of the embedding in the reciprocal ranking fusion.

                - `text_weight: number`

                  The weight of the text in the reciprocal ranking fusion.

              - `ranker: optional "auto" or "default-2024-11-15"`

                The ranker to use for the file search.

                - `"auto"`

                - `"default-2024-11-15"`

              - `score_threshold: optional number`

                The score threshold for the file search, a number between 0 and 1. Numbers closer to 1 will attempt to return only the most relevant results, but may return fewer results.

          - `Computer object { type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

            - `type: "computer" (default: "computer")`

              The type of the computer tool. Always `computer`.

              - `"computer"`

          - `ComputerUsePreview object { display_height, display_width, environment, type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

            - `display_height: integer`

              The height of the computer display.

            - `display_width: integer`

              The width of the computer display.

            - `environment: "windows" or "mac" or "linux" or 2 more`

              The type of computer environment to control.

              - `"windows"`

              - `"mac"`

              - `"linux"`

              - `"ubuntu"`

              - `"browser"`

            - `type: "computer_use_preview" (default: "computer_use_preview")`

              The type of the computer use tool. Always `computer_use_preview`.

              - `"computer_use_preview"`

          - `WebSearch object { type, external_web_access, filters, 4 more }`

            Search the Internet for sources related to the prompt. Learn more about the
            [web search tool](/api/docs/guides/tools-web-search).

            - `type: "web_search" or "web_search_2025_08_26" (default: "web_search")`

              The type of the web search tool. One of `web_search` or `web_search_2025_08_26`.

              - `"web_search"`

              - `"web_search_2025_08_26"`

            - `external_web_access: optional boolean (default: true)`

              Allow live internet access for web search. Defaults to true when omitted. When false, the web search tool runs in offline/cache-only mode and will not fetch new external content.

            - `filters: optional object { allowed_domains }  or null`

              Filters for the search.

              - `allowed_domains: optional array of string or null (default: [])`

                Allowed domains for the search. If not provided, all domains are allowed.
                Subdomains of the provided domains are allowed as well.

                Example: `["pubmed.ncbi.nlm.nih.gov"]`

            - `image_settings: optional object { caption, max_results }`

              Image settings applied to web search.

              - `caption: optional boolean or null`

                Whether to include captions for image results.

              - `max_results: optional integer or null`

                The maximum number of image results to return.

                `minimum: 1`

            - `search_content_types: optional array of "text" or "image"`

              The content types to include in web search results.

              `minItems: 1`

              - `"text"`

              - `"image"`

            - `search_context_size: optional "low" or "medium" or "high" (default: "medium")`

              High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `user_location: optional object { city, country, region, 2 more }  or null`

              The approximate location of the user. If omitted or null, defaults to the
              United States. To avoid this fallback, pass `{"type": "approximate"}` without
              location fields. To localize results, provide the relevant location fields.

              - `city: optional string or null`

                Free text input for the city of the user, e.g. `San Francisco`.

              - `country: optional string or null`

                The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

              - `region: optional string or null`

                Free text input for the region of the user, e.g. `California`.

              - `timezone: optional string or null`

                The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

              - `type: optional "approximate" (default: "approximate")`

                The type of location approximation. Always `approximate`.

                - `"approximate"`

          - `Mcp object { server_label, type, allowed_callers, 9 more }`

            Give the model access to additional tools via remote Model Context Protocol
            (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

            - `server_label: string`

              A label for this MCP server, used to identify it in tool calls.

            - `type: "mcp"`

              The type of the MCP tool. Always `mcp`.

              - `"mcp"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `allowed_tools: optional array of string or McpToolFilter { read_only, tool_names }  or null`

              List of allowed tool names or a filter object.

              - `McpAllowedTools = array of string`

                A string array of allowed tool names

              - `McpToolFilter object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

            - `authorization: optional string`

              An OAuth access token that can be used with a remote MCP server, either
              with a custom MCP server URL or a service connector. Your application
              must handle the OAuth authorization flow and provide the token here.

            - `connector_id: optional "connector_dropbox" or "connector_gmail" or "connector_googlecalendar" or 5 more`

              Identifier for service connectors, like those available in ChatGPT. One of
              `server_url`, `connector_id`, or `tunnel_id` must be provided. Learn more
              about service connectors [here](/api/docs/guides/tools-connectors-mcp#connectors).

              This field is deprecated for models released after September 1, 2026.
              Use `server_url` to connect to a remote MCP server, or `tunnel_id` to
              connect through a Secure MCP Tunnel.

              Currently supported `connector_id` values are:

              - Dropbox: `connector_dropbox`
              - Gmail: `connector_gmail`
              - Google Calendar: `connector_googlecalendar`
              - Google Drive: `connector_googledrive`
              - Microsoft Teams: `connector_microsoftteams`
              - Outlook Calendar: `connector_outlookcalendar`
              - Outlook Email: `connector_outlookemail`
              - SharePoint: `connector_sharepoint`

              - `"connector_dropbox"`

              - `"connector_gmail"`

              - `"connector_googlecalendar"`

              - `"connector_googledrive"`

              - `"connector_microsoftteams"`

              - `"connector_outlookcalendar"`

              - `"connector_outlookemail"`

              - `"connector_sharepoint"`

            - `defer_loading: optional boolean`

              Whether this MCP tool is deferred and discovered via tool search.

            - `headers: optional map[string] or null`

              Optional HTTP headers to send to the MCP server. Use for authentication
              or other purposes.

            - `require_approval: optional McpToolApprovalFilter { always, never }  or "always" or "never" or null (default: "always")`

              Specify which of the MCP server's tools require approval.

              - `McpToolApprovalFilter object { always, never }`

                Specify which of the MCP server's tools require approval. Can be
                `always`, `never`, or a filter object associated with tools
                that require approval.

                - `always: optional object { read_only, tool_names }`

                  A filter object to specify which tools are allowed.

                  - `read_only: optional boolean`

                    Indicates whether or not a tool modifies data or is read-only. If an
                    MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                    it will match this filter.

                  - `tool_names: optional array of string`

                    List of allowed tool names.

                - `never: optional object { read_only, tool_names }`

                  A filter object to specify which tools are allowed.

                  - `read_only: optional boolean`

                    Indicates whether or not a tool modifies data or is read-only. If an
                    MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                    it will match this filter.

                  - `tool_names: optional array of string`

                    List of allowed tool names.

              - `McpToolApprovalSetting = "always" or "never"`

                Specify a single approval policy for all tools. One of `always` or
                `never`. When set to `always`, all tools will require approval. When
                set to `never`, all tools will not require approval.

                - `"always"`

                - `"never"`

            - `server_description: optional string`

              Optional description of the MCP server, used to provide more context.

            - `server_url: optional string`

              The URL for the MCP server. One of `server_url`, `connector_id`, or
              `tunnel_id` must be provided.

              `format: uri`

            - `tunnel_id: optional string`

              The Secure MCP Tunnel ID to use instead of a direct server URL. One of
              `server_url`, `connector_id`, or `tunnel_id` must be provided.

              `pattern: ^tunnel_[a-z0-9]{32}$`

          - `CodeInterpreter object { container, type, allowed_callers }`

            A tool that runs Python code to help generate a response to a prompt.

            - `container: string or CodeInterpreterToolAuto { type, file_ids, memory_limit, network_policy }`

              The code interpreter container. Can be a container ID or an object that
              specifies uploaded file IDs to make available to your code, along with an
              optional `memory_limit` setting.

              - `string`

                The container ID.

              - `CodeInterpreterToolAuto object { type, file_ids, memory_limit, network_policy }`

                Configuration for a code interpreter container. Optionally specify the IDs of the files to run the code on.

                - `type: "auto" (default: "auto")`

                  Always `auto`.

                  - `"auto"`

                - `file_ids: optional array of string`

                  An optional list of uploaded files to make available to your code.

                  `maxItems: 50`

                - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                  The memory limit for the code interpreter container.

                  - `"1g"`

                  - `"4g"`

                  - `"16g"`

                  - `"64g"`

                - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `ContainerNetworkPolicyDisabled object { type }`

                    - `type: "disabled" (default: "disabled")`

                      Disable outbound network access. Always `disabled`.

                      - `"disabled"`

                  - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                    - `allowed_domains: array of string`

                      A list of allowed domains when type is `allowlist`.

                      `minItems: 1`

                    - `type: "allowlist" (default: "allowlist")`

                      Allow outbound network access only to specified domains. Always `allowlist`.

                      - `"allowlist"`

                    - `domain_secrets: optional array of ContainerNetworkPolicyDomainSecret`

                      Optional domain-scoped secrets for allowlisted domains.

                      `minItems: 1`

                      - `domain: string`

                        The domain associated with the secret.

                        `minLength: 1`

                      - `name: string`

                        The name of the secret to inject for the domain.

                        `minLength: 1`

                      - `value: string`

                        The secret value to inject for the domain.

                        `minLength: 1`, `maxLength: 10485760`

            - `type: "code_interpreter"`

              The type of the code interpreter tool. Always `code_interpreter`.

              - `"code_interpreter"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

          - `Clock object { type }`

            - `type: "clock" (default: "clock")`

              The tool type. Always `clock`.

              - `"clock"`

          - `ProgrammaticToolCalling object { type }`

            - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

              The type of the tool. Always `programmatic_tool_calling`.

              - `"programmatic_tool_calling"`

          - `ImageGeneration object { type, action, background, 13 more }`

            A tool that generates images using the GPT image models.

            - `type: "image_generation"`

              The type of the image generation tool. Always `image_generation`.

              - `"image_generation"`

            - `action: optional "generate" or "edit" or "auto"`

              Whether to generate a new image or edit an existing image. Default: `auto`.

              - `"generate"`

              - `"edit"`

              - `"auto"`

            - `background: optional "transparent" or "opaque" or "auto" (default: "auto")`

              Choose `auto` (default), `opaque` or `transparent`. For transparent backgrounds,
              use a supported model such as GPT Image 2.6 Sunburst or Flare and set `output_format` to `png` or `webp`.

              - `"transparent"`

              - `"opaque"`

              - `"auto"`

            - `complexity: optional "low" or "medium" or "high"`

              Computation spent planning the image, independently of rendering quality.
              Overrides the outer response's `reasoning.effort` for image generation.
              When omitted, inherits a supported outer reasoning effort or uses the
              image model's configured default.
              For SVG output, controls the reference image, not the SVG author's
              reasoning.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `frame_count: optional integer (default: 9)`

              Number of GIF frames. Requires `output_format` to be `gif`. Default: 9.

              `minimum: 2`, `maximum: 16`

            - `frame_duration_ms: optional integer (default: 200)`

              Duration of each GIF frame in milliseconds, rounded to 10 ms.
              Requires `output_format` to be `gif`. Default: 200.

              `minimum: 20`, `maximum: 2000`

            - `input_fidelity: optional "high" or "low" or null`

              Legacy control for matching the style and features of input images. Omit this parameter for GPT Image 2 and later.

              - `"high"`

              - `"low"`

            - `input_image_mask: optional object { file_id, image_url }`

              Optional mask for inpainting. Contains `image_url`
              (string, optional) and `file_id` (string, optional).

              - `file_id: optional string`

                File ID for the mask image.

              - `image_url: optional string`

                Base64-encoded mask image.

            - `model: optional string or "gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

              Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
              The default is `gpt-image-2.6-sunburst`.

              - `string`

              - `"gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

                Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
                The default is `gpt-image-2.6-sunburst`.

                - `"gpt-image-2.6-sunburst"`

                - `"gpt-image-2.5-sunburst"`

                - `"gpt-image-2.5-sunburst-2026-09-08"`

                - `"gpt-image-2.5-flare"`

                - `"gpt-image-2.5-flare-2026-09-08"`

                - `"gpt-image-2.6-flare"`

            - `moderation: optional "auto" or "low" (default: "auto")`

              Moderation level for the generated image. Default: `auto`.

              - `"auto"`

              - `"low"`

            - `output_compression: optional integer (default: 100)`

              Compression level for the output image. Default: 100.

              `minimum: 0`, `maximum: 100`

            - `output_format: optional "png" or "webp" or "jpeg" or 2 more (default: "png")`

              The output format of the generated image. One of `png`, `webp`, `jpeg`,
              `gif`, or `svg`. Default: `png`. GIF and SVG output require a model
              that supports the selected format. GIF output does not support
              partial image streaming (`partial_images` greater than `0`),
              `input_image_mask`, or custom `output_compression`.
              Responses lifecycle events can still be streamed for GIF output.

              - `"png"`

              - `"webp"`

              - `"jpeg"`

              - `"gif"`

              - `"svg"`

            - `partial_images: optional integer (default: 0)`

              Number of partial images to generate in streaming mode, from 0 (default value) to 3.

              `minimum: 0`, `maximum: 3`

            - `quality: optional "low" or "medium" or "high" or 3 more (default: "auto")`

              Output quality defaults to `auto`. Choose `low`, `medium`, or `high`.
              GPT Image 2.6 and 2.5 Sunburst and Flare also support `xhigh` and `max`.

              - `"low"`

              - `"medium"`

              - `"high"`

              - `"xhigh"`

              - `"max"`

              - `"auto"`

            - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

              Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
              Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
              The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
              until their scheduled shutdown on February 10, 2027.
              Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
              between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
              resolutions above `2560x1440` are experimental.

              - `string`

              - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

                Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
                Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
                The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
                until their scheduled shutdown on February 10, 2027.
                Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
                between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
                resolutions above `2560x1440` are experimental.

                - `"1024x1024"`

                - `"1024x1536"`

                - `"1536x1024"`

                - `"auto"`

            - `svg: optional object { model, reasoning }`

              SVG author model settings. Requires `output_format` to be `svg`.
              When SVG model selection is enabled, omitting this object uses the
              outer response model. Otherwise, the default SVG author is used and
              explicit model overrides are unavailable.

              - `model: optional string`

                `minLength: 1`

              - `reasoning: optional object { effort }  or null`

                Reasoning effort for SVG authoring. When omitted, uses the author model's default in both Images and Responses.

                - `effort: optional "none" or "minimal" or "low" or 4 more`

                  Controls how much effort the model should spend on reasoning for this request.

                  - `"none"`

                  - `"minimal"`

                  - `"low"`

                  - `"medium"`

                  - `"high"`

                  - `"xhigh"`

                  - `"max"`

          - `Shell object { type, allowed_callers, environment }`

            A tool that allows the model to execute shell commands.

            - `type: "shell" (default: "shell")`

              The type of the shell tool. Always `shell`.

              - `"shell"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `environment: optional ContainerAuto or LocalEnvironment or ContainerReference or null`

              - `ContainerAuto object { type, file_ids, memory_limit, 2 more }`

                - `type: "container_auto" (default: "container_auto")`

                  Automatically creates a container for this request

                  - `"container_auto"`

                - `file_ids: optional array of string`

                  An optional list of uploaded files to make available to your code.

                  `maxItems: 50`

                - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                  The memory limit for the container.

                  - `"1g"`

                  - `"4g"`

                  - `"16g"`

                  - `"64g"`

                - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `ContainerNetworkPolicyDisabled object { type }`

                  - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                - `skills: optional array of SkillReference or InlineSkill`

                  An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                  `maxItems: 200`

                  - `SkillReference object { skill_id, type, version }`

                    - `skill_id: string`

                      The ID of the referenced skill.

                      `minLength: 1`, `maxLength: 64`

                    - `type: "skill_reference" (default: "skill_reference")`

                      References a skill created with the /v1/skills endpoint.

                      - `"skill_reference"`

                    - `version: optional string`

                      Optional skill version. Use a positive integer or 'latest'. Omit for default.

                  - `InlineSkill object { description, name, source, type }`

                    - `description: string`

                      The description of the skill.

                    - `name: string`

                      The name of the skill.

                    - `source: InlineSkillSource`

                      Inline skill payload

                      - `data: string`

                        Base64-encoded skill zip bundle.

                        `minLength: 1`, `maxLength: 70254592`

                      - `media_type: "application/zip" (default: "application/zip")`

                        The media type of the inline skill payload. Must be `application/zip`.

                        - `"application/zip"`

                      - `type: "base64" (default: "base64")`

                        The type of the inline skill source. Must be `base64`.

                        - `"base64"`

                    - `type: "inline" (default: "inline")`

                      Defines an inline skill for this request.

                      - `"inline"`

              - `LocalEnvironment object { type, skills }`

                - `type: "local" (default: "local")`

                  Use a local computer environment.

                  - `"local"`

                - `skills: optional array of LocalSkill`

                  An optional list of skills.

                  `maxItems: 200`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `path: string`

                    The path to the directory containing the skill.

              - `ContainerReference object { container_id, type }`

                - `container_id: string`

                  The ID of the referenced container.

                - `type: "container_reference" (default: "container_reference")`

                  References a container created with the /v1/containers endpoint

                  - `"container_reference"`

          - `Custom object { name, type, allowed_callers, 4 more }`

            A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

            - `name: string`

              The name of the custom tool, used to identify it in tool calls.

            - `type: "custom" (default: "custom")`

              The type of the custom tool. Always `custom`.

              - `"custom"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `async: optional boolean`

              Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

            - `defer_loading: optional boolean`

              Whether this tool should be deferred and discovered via tool search.

            - `description: optional string`

              Optional description of the custom tool, used to provide more context.

            - `format: optional CustomToolInputFormat`

              The input format for the custom tool. Default is unconstrained text.

              - `Text object { type }`

                Unconstrained free-form text.

                - `type: "text" (default: "text")`

                  Unconstrained text format. Always `text`.

                  - `"text"`

              - `Grammar object { definition, syntax, type }`

                A grammar defined by the user.

                - `definition: string`

                  The grammar definition.

                - `syntax: "lark" or "regex"`

                  The syntax of the grammar definition. One of `lark` or `regex`.

                  - `"lark"`

                  - `"regex"`

                - `type: "grammar" (default: "grammar")`

                  Grammar format. Always `grammar`.

                  - `"grammar"`

          - `Namespace object { description, name, tools, type }`

            Groups function/custom tools under a shared namespace.

            - `description: string`

              A description of the namespace shown to the model.

            - `name: string`

              The namespace name used in tool calls (for example, `crm`).

              `minLength: 1`

            - `tools: array of Function { name, type, allowed_callers, 6 more }  or Custom { name, type, allowed_callers, 4 more }`

              The function/custom tools available inside this namespace.

              `minItems: 1`

              - `Function object { name, type, allowed_callers, 6 more }`

                - `name: string`

                  `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

                - `type: "function" (default: "function")`

                  - `"function"`

                - `allowed_callers: optional array of "direct" or "programmatic" or null`

                  The tool invocation context(s).

                  `minItems: 1`

                  - `"direct"`

                  - `"programmatic"`

                - `async: optional boolean`

                  Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

                - `defer_loading: optional boolean`

                  Whether this function should be deferred and discovered via tool search.

                - `description: optional string or null`

                - `output_schema: optional map[unknown] or null`

                  A JSON Schema describing the JSON value encoded in string outputs for this function tool. This does not describe content-array outputs.

                - `parameters: optional unknown or null`

                - `strict: optional boolean or null`

                  Whether to enforce strict parameter validation. If omitted, Responses attempts to use strict validation when the schema is compatible, and falls back to non-strict validation otherwise.

              - `Custom object { name, type, allowed_callers, 4 more }`

                A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

                - `name: string`

                  The name of the custom tool, used to identify it in tool calls.

                - `type: "custom" (default: "custom")`

                  The type of the custom tool. Always `custom`.

                  - `"custom"`

                - `allowed_callers: optional array of "direct" or "programmatic" or null`

                  The tool invocation context(s).

                  `minItems: 1`

                  - `"direct"`

                  - `"programmatic"`

                - `async: optional boolean`

                  Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

                - `defer_loading: optional boolean`

                  Whether this tool should be deferred and discovered via tool search.

                - `description: optional string`

                  Optional description of the custom tool, used to provide more context.

                - `format: optional CustomToolInputFormat`

                  The input format for the custom tool. Default is unconstrained text.

            - `type: "namespace" (default: "namespace")`

              The type of the tool. Always `namespace`.

              - `"namespace"`

          - `ToolSearch object { type, description, execution, parameters }`

            Hosted or BYOT tool search configuration for deferred tools.

            - `type: "tool_search" (default: "tool_search")`

              The type of the tool. Always `tool_search`.

              - `"tool_search"`

            - `description: optional string or null`

              Description shown to the model for a client-executed tool search tool.

            - `execution: optional "server" or "client"`

              Whether tool search is executed by the server or by the client.

              - `"server"`

              - `"client"`

            - `parameters: optional unknown or null`

              Parameter schema for a client-executed tool search tool.

          - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

            This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

            - `type: "web_search_preview" or "web_search_preview_2025_03_11" (default: "web_search_preview")`

              The type of the web search tool. One of `web_search_preview` or `web_search_preview_2025_03_11`.

              - `"web_search_preview"`

              - `"web_search_preview_2025_03_11"`

            - `search_content_types: optional array of "text" or "image"`

              Response only. Omit this field when using `web_search_preview` or `web_search_preview_2025_03_11`. To choose which content types to search, use `web_search`.

              - `"text"`

              - `"image"`

            - `search_context_size: optional "low" or "medium" or "high"`

              High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `user_location: optional object { type, city, country, 2 more }  or null`

              The approximate location of the user. If omitted or null, defaults to the United States. To avoid this fallback, pass `{"type": "approximate"}` without location fields. To localize results, provide the relevant location fields.

              - `type: "approximate" (default: "approximate")`

                The type of location approximation. Always `approximate`.

                - `"approximate"`

              - `city: optional string or null`

                Free text input for the city of the user, e.g. `San Francisco`.

              - `country: optional string or null`

                The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

              - `region: optional string or null`

                Free text input for the region of the user, e.g. `California`.

              - `timezone: optional string or null`

                The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

          - `ApplyPatch object { type, allowed_callers }`

            Allows the assistant to create, delete, or update files using unified diffs.

            - `type: "apply_patch" (default: "apply_patch")`

              The type of the tool. Always `apply_patch`.

              - `"apply_patch"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

          - `VideoRead object { execution, type }`

            Reads metadata, frames, and audio from video references in user messages. Supply this tool once. Set `execution` on the tool and each new reference to the same value. With `server`, supply a Files API `file_id` on the reference. The service performs reads and includes calls and their outputs in the response. With `client`, supply a local `video_id` and fulfill the returned calls.
            Hosted reads require unrestricted processing and cannot be combined with tools that require a client handoff. In the beta Responses API, hosted reads also cannot be combined with `multi_agent.enabled: true`. Both modes support response creation and compaction. Neither mode supports Conversations, signed assistant history, or input token counting. Background requests require `store: false` and inline history without `previous_response_id`.
            For client reads with `store: true`, send the matching tool outputs with `previous_response_id` set to the response that requested them. With stateless HTTP, replay prior input and response items in order before appending the tool outputs. For hosted replay, include the original video reference and completed calls with their matching results in order. On a WebSocket connection, use `previous_response_id` on that same connection to continue an unstored response.
            The combined inline image and audio data in `input`, including data URL prefixes and encoded bytes, must be less than 512 MiB per request.

            - `execution: "client" or "server"`

              Where to read the video source.

              - `"client"`

              - `"server"`

            - `type: "video_read" (default: "video_read")`

              The tool type. Always `video_read`.

              - `"video_read"`

        - `top_p: optional number (default: 1)`

          An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

  - `error: EvalAPIError or null`

    An object representing an error response from the Eval API.

    - `code: string`

      The error code.

    - `message: string`

      The error message.

  - `eval_id: string`

    The identifier of the associated evaluation.

  - `metadata: Metadata or null`

    Set of 16 key-value pairs that can be attached to an object. This can be
    useful for storing additional information about the object in a structured
    format.

    Keys are strings with a maximum length of 64 characters. Values are strings
    with a maximum length of 512 characters.

  - `model: string or null`

    The model that is evaluated, if applicable.

  - `name: string or null`

    The name of the evaluation run.

  - `object: "eval.run" (default: "eval.run")`

    The type of the object. Always "eval.run".

    - `"eval.run"`

  - `per_model_usage: array of object { cached_tokens, completion_tokens, invocation_count, 3 more }  or null`

    Usage statistics for each model during the evaluation run.

    - `cached_tokens: integer`

      The number of tokens retrieved from cache.

    - `completion_tokens: integer`

      The number of completion tokens generated.

    - `invocation_count: integer`

      The number of invocations.

    - `model_name: string`

      The name of the model.

    - `prompt_tokens: integer`

      The number of prompt tokens used.

    - `total_tokens: integer`

      The total number of tokens used.

  - `per_testing_criteria_results: array of object { failed, passed, testing_criteria }  or null`

    Results per testing criteria applied during the evaluation run.

    - `failed: integer`

      Number of tests failed for this criteria.

    - `passed: integer`

      Number of tests passed for this criteria.

    - `testing_criteria: string`

      A description of the testing criteria.

  - `report_url: string`

    The URL to the rendered evaluation run report on the UI dashboard.

    `format: uri`

  - `result_counts: object { errored, failed, passed, total }`

    Counters summarizing the outcomes of the evaluation run.

    - `errored: integer`

      Number of output items that resulted in an error.

    - `failed: integer`

      Number of output items that failed to pass the evaluation.

    - `passed: integer`

      Number of output items that passed the evaluation.

    - `total: integer`

      Total number of executed output items.

  - `status: string`

    The status of the evaluation run.

### Run Delete Response

- `RunDeleteResponse object { deleted, object, run_id }`

  - `deleted: optional boolean`

  - `object: optional string`

  - `run_id: optional string`

### Run List Response

- `RunListResponse object { id, created_at, data_source, 11 more }`

  A schema representing an evaluation run.

  - `id: string`

    Unique identifier for the evaluation run.

  - `created_at: integer`

    Unix timestamp (in seconds) when the evaluation run was created.

    `format: unixtime`

  - `data_source: CreateEvalJSONLRunDataSource or CreateEvalCompletionsRunDataSource or ResponsesRunDataSource { source, type, input_messages, 2 more }`

    Information about the run's data source.

    - `CreateEvalJSONLRunDataSource object { source, type }`

      A JsonlRunDataSource object with that specifies a JSONL file that matches the eval

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }`

        Determines what populates the `item` namespace in the data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

      - `type: "jsonl" (default: "jsonl")`

        The type of data source. Always `jsonl`.

        - `"jsonl"`

    - `CreateEvalCompletionsRunDataSource object { source, type, input_messages, 2 more }`

      A CompletionsRunDataSource object describing a model sampling configuration.

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or StoredCompletionsRunDataSource { type, created_after, created_before, 3 more }`

        Determines what populates the `item` namespace in this run's data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

        - `StoredCompletionsRunDataSource object { type, created_after, created_before, 3 more }`

          A StoredCompletionsRunDataSource configuration describing a set of filters

          - `type: "stored_completions" (default: "stored_completions")`

            The type of source. Always `stored_completions`.

            - `"stored_completions"`

          - `created_after: optional integer or null`

            An optional Unix timestamp to filter items created after this time.

          - `created_before: optional integer or null`

            An optional Unix timestamp to filter items created before this time.

          - `limit: optional integer or null`

            An optional maximum number of items to return.

          - `metadata: optional Metadata or null`

            Set of 16 key-value pairs that can be attached to an object. This can be
            useful for storing additional information about the object in a structured
            format.

            Keys are strings with a maximum length of 64 characters. Values are strings
            with a maximum length of 512 characters.

          - `model: optional string or null`

            An optional model to filter by (e.g., 'gpt-4.1-mini-2025-04-14').

      - `type: "completions" (default: "completions")`

        The type of run data source. Always `completions`.

        - `"completions"`

      - `input_messages: optional TemplateInputMessages { template, type }  or ItemReferenceInputMessages { item_reference, type }`

        Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

        - `TemplateInputMessages object { template, type }`

          - `template: array of EasyInputMessage or EvalMessageObject { content, role, type }`

            A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

            - `EasyInputMessage object { content, role, phase, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputMessageContentList`

                Text, image, or file input to the model, used to generate a response.
                Can also contain previous assistant responses.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputMessageContentList = array of ResponseInputContent`

                  A list of one or many input items to the model, containing different content
                  types.

                  - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                    A text input to the model.

                    - `text: string`

                      The text input to the model.

                    - `type: "input_text" (default: "input_text")`

                      The type of the input item. Always `input_text`.

                      - `"input_text"`

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

                  - `ResponseInputImage object { detail, type, file_id, 2 more }`

                    An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

                    - `detail: ImageDetail`

                      The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

                      - `"low"`

                      - `"high"`

                      - `"auto"`

                      - `"original"`

                    - `type: "input_image" (default: "input_image")`

                      The type of the input item. Always `input_image`.

                      - `"input_image"`

                    - `file_id: optional string or null`

                      The ID of the file to be sent to the model.

                    - `image_url: optional string or null`

                      The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

                      `format: uri`

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

                  - `ResponseInputFile object { type, detail, file_data, 4 more }`

                    A file input to the model.

                    - `type: "input_file" (default: "input_file")`

                      The type of the input item. Always `input_file`.

                      - `"input_file"`

                    - `detail: optional "auto" or "low" or "high"`

                      The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

                      - `"auto"`

                      - `"low"`

                      - `"high"`

                    - `file_data: optional string`

                      The content of the file to be sent to the model.

                    - `file_id: optional string or null`

                      The ID of the file to be sent to the model.

                    - `file_url: optional string`

                      The URL of the file to be sent to the model.

                      `format: uri`

                    - `filename: optional string`

                      The name of the file to be sent to the model.

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `phase: optional "commentary" or "final_answer" or null`

                Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
                When sending follow-up requests, preserve the phase of every assistant message that includes it.
                Dropping the phase can degrade performance. User messages do not use this field.

                - `"commentary"`

                - `"final_answer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

            - `EvalMessageObject object { content, role, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

                Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

                  - `input_audio: object { data, format }`

                    - `data: string`

                      Base64-encoded audio data.

                    - `format: "mp3" or "wav"`

                      The format of the audio data. Currently supported formats are `mp3` and
                      `wav`.

                      - `"mp3"`

                      - `"wav"`

                  - `type: "input_audio"`

                    The type of the input item. Always `input_audio`.

                    - `"input_audio"`

                - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                  A list of inputs, each of which may be either an input text, output text, input
                  image, or input audio object.

                  - `TextInput = string`

                    A text input to the model.

                  - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                    A text input to the model.

                  - `OutputText object { text, type }`

                    A text output from the model.

                    - `text: string`

                      The text output from the model.

                    - `type: "output_text"`

                      The type of the output text. Always `output_text`.

                      - `"output_text"`

                  - `InputImage object { image_url, type, detail }`

                    An image input block used within EvalItem content arrays.

                    - `image_url: string`

                      The URL of the image input.

                      `format: uri`

                    - `type: "input_image"`

                      The type of the image input. Always `input_image`.

                      - `"input_image"`

                    - `detail: optional string`

                      The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                  - `ResponseInputAudio object { input_audio, type }`

                    An audio input to the model.

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

          - `type: "template"`

            The type of input messages. Always `template`.

            - `"template"`

        - `ItemReferenceInputMessages object { item_reference, type }`

          - `item_reference: string`

            A reference to a variable in the `item` namespace. Ie, "item.input_trajectory"

          - `type: "item_reference"`

            The type of input messages. Always `item_reference`.

            - `"item_reference"`

      - `model: optional string`

        The model to use to sample outputs with the Chat Completions API.

      - `sampling_params: optional object { max_completion_tokens, reasoning_effort, response_format, 4 more }`

        - `max_completion_tokens: optional integer`

          The maximum number of tokens in the generated output.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

          - `"none"`

          - `"minimal"`

          - `"low"`

          - `"medium"`

          - `"high"`

          - `"xhigh"`

          - `"max"`

        - `response_format: optional ResponseFormatText or ResponseFormatJSONSchema or ResponseFormatJSONObject`

          An object specifying the format that the model must output.

          Setting to `{ "type": "json_schema", "json_schema": {...} }` enables
          Structured Outputs which ensures the model will match your supplied JSON
          schema. Learn more in the [Structured Outputs
          guide](/api/docs/guides/structured-outputs).

          Setting to `{ "type": "json_object" }` enables the older JSON mode, which
          ensures the message the model generates is valid JSON. Using `json_schema`
          is preferred for models that support it.

          - `ResponseFormatText object { type }`

            Default response format. Used to generate text responses.

            - `type: "text"`

              The type of response format being defined. Always `text`.

              - `"text"`

          - `ResponseFormatJSONSchema object { json_schema, type }`

            JSON Schema response format. Used to generate structured JSON responses.
            Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

            - `json_schema: object { name, description, schema, strict }`

              Structured Outputs configuration options, including a JSON Schema.

              - `name: string`

                The name of the response format. Must be a-z, A-Z, 0-9, or contain
                underscores and dashes, with a maximum length of 64.

              - `description: optional string`

                A description of what the response format is for, used by the model to
                determine how to respond in the format.

              - `schema: optional map[unknown]`

                The schema for the response format, described as a JSON Schema object.
                Learn how to build JSON schemas [here](https://json-schema.org/).

              - `strict: optional boolean or null (default: false)`

                Whether to enable strict schema adherence when generating the output.
                If set to true, the model will always follow the exact schema defined
                in the `schema` field. Only a subset of JSON Schema is supported when
                `strict` is `true`. To learn more, read the [Structured Outputs
                guide](/api/docs/guides/structured-outputs).

            - `type: "json_schema"`

              The type of response format being defined. Always `json_schema`.

              - `"json_schema"`

          - `ResponseFormatJSONObject object { type }`

            JSON object response format. An older method of generating JSON responses.
            Using `json_schema` is recommended for models that support it. Note that the
            model will not generate JSON without a system or user message instructing it
            to do so.

            - `type: "json_object"`

              The type of response format being defined. Always `json_object`.

              - `"json_object"`

        - `seed: optional integer (default: 42)`

          A seed value to initialize the randomness, during sampling.

        - `temperature: optional number (default: 1)`

          A higher temperature increases randomness in the outputs.

        - `tools: optional array of ChatCompletionFunctionTool`

          A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported.

          - `function: FunctionDefinition`

            - `name: string`

              The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64.

            - `description: optional string`

              A description of what the function does, used by the model to choose when and how to call the function.

            - `parameters: optional FunctionParameters`

              The parameters the functions accepts, described as a JSON Schema object. See the [guide](/api/docs/guides/function-calling) for examples, and the [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format.

              Omitting `parameters` defines a function with an empty parameter list.

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the function call. If set to true, the model will follow the exact schema defined in the `parameters` field. Only a subset of JSON Schema is supported when `strict` is `true`. Learn more about Structured Outputs in the [function calling guide](/api/docs/guides/function-calling).

          - `type: "function"`

            The type of the tool. Currently, only `function` is supported.

            - `"function"`

        - `top_p: optional number (default: 1)`

          An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

    - `ResponsesRunDataSource object { source, type, input_messages, 2 more }`

      A ResponsesRunDataSource object describing a model sampling configuration.

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or EvalResponsesSource { type, created_after, created_before, 8 more }`

        Determines what populates the `item` namespace in this run's data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

        - `EvalResponsesSource object { type, created_after, created_before, 8 more }`

          A EvalResponsesSource object describing a run data source configuration.

          - `type: "responses"`

            The type of run data source. Always `responses`.

            - `"responses"`

          - `created_after: optional integer or null`

            Only include items created after this timestamp (inclusive). This is a query parameter used to select responses.

            `minimum: 0`

          - `created_before: optional integer or null`

            Only include items created before this timestamp (inclusive). This is a query parameter used to select responses.

            `minimum: 0`

          - `instructions_search: optional string or null`

            Optional string to search the 'instructions' field. This is a query parameter used to select responses.

          - `metadata: optional unknown or null`

            Metadata filter for the responses. This is a query parameter used to select responses.

          - `model: optional string or null`

            The name of the model to find responses for. This is a query parameter used to select responses.

          - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

            Controls how much the model reasons. Lower effort can reduce latency and
            reasoning token use. Supported values and defaults depend on the model
            and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
            `xhigh`, and `max`.

            The schema lists `medium` as the default. If you omit this field, the
            model's default can be `none`. If you need `medium`, set it explicitly
            when supported. A client that inserts `medium` can enable reasoning and
            cause the API to reject a custom `temperature` or `top_p`.

            When creating a response, use `reasoning.effort`. In Chat Completions,
            use `reasoning_effort`. The same model can accept `max` on Responses
            and reject it on Chat Completions. Chat Completions can reject an
            explicit `null`. See the
            [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

          - `temperature: optional number or null`

            Sampling temperature. This is a query parameter used to select responses.

          - `tools: optional array of string or null`

            List of tool names. This is a query parameter used to select responses.

          - `top_p: optional number or null`

            Nucleus sampling parameter. This is a query parameter used to select responses.

          - `users: optional array of string or null`

            List of user identifiers. This is a query parameter used to select responses.

      - `type: "responses" (default: "responses")`

        The type of run data source. Always `responses`.

        - `"responses"`

      - `input_messages: optional InputMessagesTemplate { template, type }  or InputMessagesItemReference { item_reference, type }`

        Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

        - `InputMessagesTemplate object { template, type }`

          - `template: array of ChatMessage { content, role }  or EvalMessageObject { content, role, type }`

            A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

            - `ChatMessage object { content, role }`

              - `content: string`

                The content of the message.

              - `role: string`

                The role of the message (e.g. "system", "assistant", "user").

            - `EvalMessageObject object { content, role, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

                Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

                - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                  A list of inputs, each of which may be either an input text, output text, input
                  image, or input audio object.

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

          - `type: "template"`

            The type of input messages. Always `template`.

            - `"template"`

        - `InputMessagesItemReference object { item_reference, type }`

          - `item_reference: string`

            A reference to a variable in the `item` namespace. Ie, "item.name"

          - `type: "item_reference"`

            The type of input messages. Always `item_reference`.

            - `"item_reference"`

      - `model: optional string`

        The model to use to sample outputs with the Responses API.

      - `sampling_params: optional object { max_completion_tokens, reasoning_effort, seed, 4 more }`

        - `max_completion_tokens: optional integer`

          The maximum number of tokens in the generated output.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `seed: optional integer (default: 42)`

          A seed value to initialize the randomness, during sampling.

        - `temperature: optional number (default: 1)`

          A higher temperature increases randomness in the outputs.

        - `text: optional object { format }`

          Configuration options for a text response from the model. Can be plain
          text or structured JSON data. Learn more:

          - [Text inputs and outputs](/api/docs/guides/text)
          - [Structured Outputs](/api/docs/guides/structured-outputs)

          - `format: optional ResponseFormatTextConfig`

            An object specifying the format that the model must output.

            Configuring `{ "type": "json_schema" }` enables Structured Outputs,
            which ensures the model will match your supplied JSON schema. Learn more in the
            [Structured Outputs guide](/api/docs/guides/structured-outputs).

            The default format is `{ "type": "text" }` with no additional options.

            Setting to `{ "type": "json_object" }` enables the older JSON mode, which
            ensures the message the model generates is valid JSON. Using `json_schema`
            is preferred for models that support it.

            - `ResponseFormatText object { type }`

              Default response format. Used to generate text responses.

            - `ResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

              JSON Schema response format. Used to generate structured JSON responses.
              Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

              - `name: string`

                The name of the response format. Must be a-z, A-Z, 0-9, or contain
                underscores and dashes, with a maximum length of 64.

              - `schema: map[unknown]`

                The schema for the response format, described as a JSON Schema object.
                Learn how to build JSON schemas [here](https://json-schema.org/).

              - `type: "json_schema"`

                The type of response format being defined. Always `json_schema`.

                - `"json_schema"`

              - `description: optional string`

                A description of what the response format is for, used by the model to
                determine how to respond in the format.

              - `strict: optional boolean or null (default: false)`

                Whether to enable strict schema adherence when generating the output.
                If set to true, the model will always follow the exact schema defined
                in the `schema` field. Only a subset of JSON Schema is supported when
                `strict` is `true`. To learn more, read the [Structured Outputs
                guide](/api/docs/guides/structured-outputs).

            - `ResponseFormatJSONObject object { type }`

              JSON object response format. An older method of generating JSON responses.
              Using `json_schema` is recommended for models that support it. Note that the
              model will not generate JSON without a system or user message instructing it
              to do so.

        - `tools: optional array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 14 more`

          An array of tools the model may call while generating a response. You
          can specify which tool to use by setting the `tool_choice` parameter.

          The two categories of tools you can provide the model are:

          - **Built-in tools**: Tools that are provided by OpenAI that extend the
            model's capabilities, like [web search](/api/docs/guides/tools-web-search)
            or [file search](/api/docs/guides/tools-file-search). Learn more about
            [built-in tools](/api/docs/guides/tools).
          - **Function calls (custom tools)**: Functions that are defined by you,
            enabling the model to call your own code. Learn more about
            [function calling](/api/docs/guides/function-calling).

          - `Function object { name, parameters, strict, 6 more }`

            Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

            - `name: string`

              The name of the function to call.

            - `parameters: map[unknown] or null`

              A JSON schema object describing the parameters of the function.

            - `strict: boolean or null`

              Whether strict parameter validation is enforced for this function tool.

            - `type: "function" (default: "function")`

              The type of the function tool. Always `function`.

              - `"function"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              - `"direct"`

              - `"programmatic"`

            - `async: optional boolean`

            - `defer_loading: optional boolean`

              Whether this function is deferred and loaded via tool search.

            - `description: optional string or null`

              A description of the function. Used by the model to determine whether or not to call the function.

            - `output_schema: optional map[unknown] or null`

              A JSON schema object describing the JSON value encoded in string outputs for this function.

          - `FileSearch object { type, vector_store_ids, filters, 2 more }`

            A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

            - `type: "file_search" (default: "file_search")`

              The type of the file search tool. Always `file_search`.

              - `"file_search"`

            - `vector_store_ids: array of string`

              The IDs of the vector stores to search.

            - `filters: optional ComparisonFilter or CompoundFilter or null`

              A filter to apply.

              - `ComparisonFilter object { key, type, value }`

                A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                - `key: string`

                  The key to compare against the value.

                - `type: "eq" or "ne" or "gt" or 5 more (default: "eq")`

                  Specifies the comparison operator: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin`.

                  - `eq`: equals
                  - `ne`: not equal
                  - `gt`: greater than
                  - `gte`: greater than or equal
                  - `lt`: less than
                  - `lte`: less than or equal
                  - `in`: in
                  - `nin`: not in

                  - `"eq"`

                  - `"ne"`

                  - `"gt"`

                  - `"gte"`

                  - `"lt"`

                  - `"lte"`

                  - `"in"`

                  - `"nin"`

                - `value: string or number or boolean or array of string or number`

                  The value to compare against the attribute key; supports string, number, or boolean types.

                  - `string`

                  - `number`

                  - `boolean`

                  - `array of string or number`

                    - `string`

                    - `number`

              - `CompoundFilter object { filters, type }`

                Combine multiple filters using `and` or `or`.

                - `filters: array of ComparisonFilter or CompoundFilter`

                  Array of filters to combine. Items can be `ComparisonFilter` or `CompoundFilter`.

                  - `ComparisonFilter object { key, type, value }`

                    A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                  - `CompoundFilter object { filters, type }`

                    Combine multiple filters using `and` or `or`.

                - `type: "and" or "or"`

                  Type of operation: `and` or `or`.

                  - `"and"`

                  - `"or"`

            - `max_num_results: optional integer`

              The maximum number of results to return. This number should be between 1 and 50 inclusive.

            - `ranking_options: optional object { hybrid_search, ranker, score_threshold }`

              Ranking options for search.

              - `hybrid_search: optional object { embedding_weight, text_weight }`

                Weights that control how reciprocal rank fusion balances semantic embedding matches versus sparse keyword matches when hybrid search is enabled.

                - `embedding_weight: number`

                  The weight of the embedding in the reciprocal ranking fusion.

                - `text_weight: number`

                  The weight of the text in the reciprocal ranking fusion.

              - `ranker: optional "auto" or "default-2024-11-15"`

                The ranker to use for the file search.

                - `"auto"`

                - `"default-2024-11-15"`

              - `score_threshold: optional number`

                The score threshold for the file search, a number between 0 and 1. Numbers closer to 1 will attempt to return only the most relevant results, but may return fewer results.

          - `Computer object { type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

            - `type: "computer" (default: "computer")`

              The type of the computer tool. Always `computer`.

              - `"computer"`

          - `ComputerUsePreview object { display_height, display_width, environment, type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

            - `display_height: integer`

              The height of the computer display.

            - `display_width: integer`

              The width of the computer display.

            - `environment: "windows" or "mac" or "linux" or 2 more`

              The type of computer environment to control.

              - `"windows"`

              - `"mac"`

              - `"linux"`

              - `"ubuntu"`

              - `"browser"`

            - `type: "computer_use_preview" (default: "computer_use_preview")`

              The type of the computer use tool. Always `computer_use_preview`.

              - `"computer_use_preview"`

          - `WebSearch object { type, external_web_access, filters, 4 more }`

            Search the Internet for sources related to the prompt. Learn more about the
            [web search tool](/api/docs/guides/tools-web-search).

            - `type: "web_search" or "web_search_2025_08_26" (default: "web_search")`

              The type of the web search tool. One of `web_search` or `web_search_2025_08_26`.

              - `"web_search"`

              - `"web_search_2025_08_26"`

            - `external_web_access: optional boolean (default: true)`

              Allow live internet access for web search. Defaults to true when omitted. When false, the web search tool runs in offline/cache-only mode and will not fetch new external content.

            - `filters: optional object { allowed_domains }  or null`

              Filters for the search.

              - `allowed_domains: optional array of string or null (default: [])`

                Allowed domains for the search. If not provided, all domains are allowed.
                Subdomains of the provided domains are allowed as well.

                Example: `["pubmed.ncbi.nlm.nih.gov"]`

            - `image_settings: optional object { caption, max_results }`

              Image settings applied to web search.

              - `caption: optional boolean or null`

                Whether to include captions for image results.

              - `max_results: optional integer or null`

                The maximum number of image results to return.

                `minimum: 1`

            - `search_content_types: optional array of "text" or "image"`

              The content types to include in web search results.

              `minItems: 1`

              - `"text"`

              - `"image"`

            - `search_context_size: optional "low" or "medium" or "high" (default: "medium")`

              High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `user_location: optional object { city, country, region, 2 more }  or null`

              The approximate location of the user. If omitted or null, defaults to the
              United States. To avoid this fallback, pass `{"type": "approximate"}` without
              location fields. To localize results, provide the relevant location fields.

              - `city: optional string or null`

                Free text input for the city of the user, e.g. `San Francisco`.

              - `country: optional string or null`

                The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

              - `region: optional string or null`

                Free text input for the region of the user, e.g. `California`.

              - `timezone: optional string or null`

                The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

              - `type: optional "approximate" (default: "approximate")`

                The type of location approximation. Always `approximate`.

                - `"approximate"`

          - `Mcp object { server_label, type, allowed_callers, 9 more }`

            Give the model access to additional tools via remote Model Context Protocol
            (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

            - `server_label: string`

              A label for this MCP server, used to identify it in tool calls.

            - `type: "mcp"`

              The type of the MCP tool. Always `mcp`.

              - `"mcp"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `allowed_tools: optional array of string or McpToolFilter { read_only, tool_names }  or null`

              List of allowed tool names or a filter object.

              - `McpAllowedTools = array of string`

                A string array of allowed tool names

              - `McpToolFilter object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

            - `authorization: optional string`

              An OAuth access token that can be used with a remote MCP server, either
              with a custom MCP server URL or a service connector. Your application
              must handle the OAuth authorization flow and provide the token here.

            - `connector_id: optional "connector_dropbox" or "connector_gmail" or "connector_googlecalendar" or 5 more`

              Identifier for service connectors, like those available in ChatGPT. One of
              `server_url`, `connector_id`, or `tunnel_id` must be provided. Learn more
              about service connectors [here](/api/docs/guides/tools-connectors-mcp#connectors).

              This field is deprecated for models released after September 1, 2026.
              Use `server_url` to connect to a remote MCP server, or `tunnel_id` to
              connect through a Secure MCP Tunnel.

              Currently supported `connector_id` values are:

              - Dropbox: `connector_dropbox`
              - Gmail: `connector_gmail`
              - Google Calendar: `connector_googlecalendar`
              - Google Drive: `connector_googledrive`
              - Microsoft Teams: `connector_microsoftteams`
              - Outlook Calendar: `connector_outlookcalendar`
              - Outlook Email: `connector_outlookemail`
              - SharePoint: `connector_sharepoint`

              - `"connector_dropbox"`

              - `"connector_gmail"`

              - `"connector_googlecalendar"`

              - `"connector_googledrive"`

              - `"connector_microsoftteams"`

              - `"connector_outlookcalendar"`

              - `"connector_outlookemail"`

              - `"connector_sharepoint"`

            - `defer_loading: optional boolean`

              Whether this MCP tool is deferred and discovered via tool search.

            - `headers: optional map[string] or null`

              Optional HTTP headers to send to the MCP server. Use for authentication
              or other purposes.

            - `require_approval: optional McpToolApprovalFilter { always, never }  or "always" or "never" or null (default: "always")`

              Specify which of the MCP server's tools require approval.

              - `McpToolApprovalFilter object { always, never }`

                Specify which of the MCP server's tools require approval. Can be
                `always`, `never`, or a filter object associated with tools
                that require approval.

                - `always: optional object { read_only, tool_names }`

                  A filter object to specify which tools are allowed.

                  - `read_only: optional boolean`

                    Indicates whether or not a tool modifies data or is read-only. If an
                    MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                    it will match this filter.

                  - `tool_names: optional array of string`

                    List of allowed tool names.

                - `never: optional object { read_only, tool_names }`

                  A filter object to specify which tools are allowed.

                  - `read_only: optional boolean`

                    Indicates whether or not a tool modifies data or is read-only. If an
                    MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                    it will match this filter.

                  - `tool_names: optional array of string`

                    List of allowed tool names.

              - `McpToolApprovalSetting = "always" or "never"`

                Specify a single approval policy for all tools. One of `always` or
                `never`. When set to `always`, all tools will require approval. When
                set to `never`, all tools will not require approval.

                - `"always"`

                - `"never"`

            - `server_description: optional string`

              Optional description of the MCP server, used to provide more context.

            - `server_url: optional string`

              The URL for the MCP server. One of `server_url`, `connector_id`, or
              `tunnel_id` must be provided.

              `format: uri`

            - `tunnel_id: optional string`

              The Secure MCP Tunnel ID to use instead of a direct server URL. One of
              `server_url`, `connector_id`, or `tunnel_id` must be provided.

              `pattern: ^tunnel_[a-z0-9]{32}$`

          - `CodeInterpreter object { container, type, allowed_callers }`

            A tool that runs Python code to help generate a response to a prompt.

            - `container: string or CodeInterpreterToolAuto { type, file_ids, memory_limit, network_policy }`

              The code interpreter container. Can be a container ID or an object that
              specifies uploaded file IDs to make available to your code, along with an
              optional `memory_limit` setting.

              - `string`

                The container ID.

              - `CodeInterpreterToolAuto object { type, file_ids, memory_limit, network_policy }`

                Configuration for a code interpreter container. Optionally specify the IDs of the files to run the code on.

                - `type: "auto" (default: "auto")`

                  Always `auto`.

                  - `"auto"`

                - `file_ids: optional array of string`

                  An optional list of uploaded files to make available to your code.

                  `maxItems: 50`

                - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                  The memory limit for the code interpreter container.

                  - `"1g"`

                  - `"4g"`

                  - `"16g"`

                  - `"64g"`

                - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `ContainerNetworkPolicyDisabled object { type }`

                    - `type: "disabled" (default: "disabled")`

                      Disable outbound network access. Always `disabled`.

                      - `"disabled"`

                  - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                    - `allowed_domains: array of string`

                      A list of allowed domains when type is `allowlist`.

                      `minItems: 1`

                    - `type: "allowlist" (default: "allowlist")`

                      Allow outbound network access only to specified domains. Always `allowlist`.

                      - `"allowlist"`

                    - `domain_secrets: optional array of ContainerNetworkPolicyDomainSecret`

                      Optional domain-scoped secrets for allowlisted domains.

                      `minItems: 1`

                      - `domain: string`

                        The domain associated with the secret.

                        `minLength: 1`

                      - `name: string`

                        The name of the secret to inject for the domain.

                        `minLength: 1`

                      - `value: string`

                        The secret value to inject for the domain.

                        `minLength: 1`, `maxLength: 10485760`

            - `type: "code_interpreter"`

              The type of the code interpreter tool. Always `code_interpreter`.

              - `"code_interpreter"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

          - `Clock object { type }`

            - `type: "clock" (default: "clock")`

              The tool type. Always `clock`.

              - `"clock"`

          - `ProgrammaticToolCalling object { type }`

            - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

              The type of the tool. Always `programmatic_tool_calling`.

              - `"programmatic_tool_calling"`

          - `ImageGeneration object { type, action, background, 13 more }`

            A tool that generates images using the GPT image models.

            - `type: "image_generation"`

              The type of the image generation tool. Always `image_generation`.

              - `"image_generation"`

            - `action: optional "generate" or "edit" or "auto"`

              Whether to generate a new image or edit an existing image. Default: `auto`.

              - `"generate"`

              - `"edit"`

              - `"auto"`

            - `background: optional "transparent" or "opaque" or "auto" (default: "auto")`

              Choose `auto` (default), `opaque` or `transparent`. For transparent backgrounds,
              use a supported model such as GPT Image 2.6 Sunburst or Flare and set `output_format` to `png` or `webp`.

              - `"transparent"`

              - `"opaque"`

              - `"auto"`

            - `complexity: optional "low" or "medium" or "high"`

              Computation spent planning the image, independently of rendering quality.
              Overrides the outer response's `reasoning.effort` for image generation.
              When omitted, inherits a supported outer reasoning effort or uses the
              image model's configured default.
              For SVG output, controls the reference image, not the SVG author's
              reasoning.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `frame_count: optional integer (default: 9)`

              Number of GIF frames. Requires `output_format` to be `gif`. Default: 9.

              `minimum: 2`, `maximum: 16`

            - `frame_duration_ms: optional integer (default: 200)`

              Duration of each GIF frame in milliseconds, rounded to 10 ms.
              Requires `output_format` to be `gif`. Default: 200.

              `minimum: 20`, `maximum: 2000`

            - `input_fidelity: optional "high" or "low" or null`

              Legacy control for matching the style and features of input images. Omit this parameter for GPT Image 2 and later.

              - `"high"`

              - `"low"`

            - `input_image_mask: optional object { file_id, image_url }`

              Optional mask for inpainting. Contains `image_url`
              (string, optional) and `file_id` (string, optional).

              - `file_id: optional string`

                File ID for the mask image.

              - `image_url: optional string`

                Base64-encoded mask image.

            - `model: optional string or "gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

              Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
              The default is `gpt-image-2.6-sunburst`.

              - `string`

              - `"gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

                Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
                The default is `gpt-image-2.6-sunburst`.

                - `"gpt-image-2.6-sunburst"`

                - `"gpt-image-2.5-sunburst"`

                - `"gpt-image-2.5-sunburst-2026-09-08"`

                - `"gpt-image-2.5-flare"`

                - `"gpt-image-2.5-flare-2026-09-08"`

                - `"gpt-image-2.6-flare"`

            - `moderation: optional "auto" or "low" (default: "auto")`

              Moderation level for the generated image. Default: `auto`.

              - `"auto"`

              - `"low"`

            - `output_compression: optional integer (default: 100)`

              Compression level for the output image. Default: 100.

              `minimum: 0`, `maximum: 100`

            - `output_format: optional "png" or "webp" or "jpeg" or 2 more (default: "png")`

              The output format of the generated image. One of `png`, `webp`, `jpeg`,
              `gif`, or `svg`. Default: `png`. GIF and SVG output require a model
              that supports the selected format. GIF output does not support
              partial image streaming (`partial_images` greater than `0`),
              `input_image_mask`, or custom `output_compression`.
              Responses lifecycle events can still be streamed for GIF output.

              - `"png"`

              - `"webp"`

              - `"jpeg"`

              - `"gif"`

              - `"svg"`

            - `partial_images: optional integer (default: 0)`

              Number of partial images to generate in streaming mode, from 0 (default value) to 3.

              `minimum: 0`, `maximum: 3`

            - `quality: optional "low" or "medium" or "high" or 3 more (default: "auto")`

              Output quality defaults to `auto`. Choose `low`, `medium`, or `high`.
              GPT Image 2.6 and 2.5 Sunburst and Flare also support `xhigh` and `max`.

              - `"low"`

              - `"medium"`

              - `"high"`

              - `"xhigh"`

              - `"max"`

              - `"auto"`

            - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

              Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
              Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
              The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
              until their scheduled shutdown on February 10, 2027.
              Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
              between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
              resolutions above `2560x1440` are experimental.

              - `string`

              - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

                Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
                Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
                The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
                until their scheduled shutdown on February 10, 2027.
                Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
                between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
                resolutions above `2560x1440` are experimental.

                - `"1024x1024"`

                - `"1024x1536"`

                - `"1536x1024"`

                - `"auto"`

            - `svg: optional object { model, reasoning }`

              SVG author model settings. Requires `output_format` to be `svg`.
              When SVG model selection is enabled, omitting this object uses the
              outer response model. Otherwise, the default SVG author is used and
              explicit model overrides are unavailable.

              - `model: optional string`

                `minLength: 1`

              - `reasoning: optional object { effort }  or null`

                Reasoning effort for SVG authoring. When omitted, uses the author model's default in both Images and Responses.

                - `effort: optional "none" or "minimal" or "low" or 4 more`

                  Controls how much effort the model should spend on reasoning for this request.

                  - `"none"`

                  - `"minimal"`

                  - `"low"`

                  - `"medium"`

                  - `"high"`

                  - `"xhigh"`

                  - `"max"`

          - `Shell object { type, allowed_callers, environment }`

            A tool that allows the model to execute shell commands.

            - `type: "shell" (default: "shell")`

              The type of the shell tool. Always `shell`.

              - `"shell"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `environment: optional ContainerAuto or LocalEnvironment or ContainerReference or null`

              - `ContainerAuto object { type, file_ids, memory_limit, 2 more }`

                - `type: "container_auto" (default: "container_auto")`

                  Automatically creates a container for this request

                  - `"container_auto"`

                - `file_ids: optional array of string`

                  An optional list of uploaded files to make available to your code.

                  `maxItems: 50`

                - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                  The memory limit for the container.

                  - `"1g"`

                  - `"4g"`

                  - `"16g"`

                  - `"64g"`

                - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `ContainerNetworkPolicyDisabled object { type }`

                  - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                - `skills: optional array of SkillReference or InlineSkill`

                  An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                  `maxItems: 200`

                  - `SkillReference object { skill_id, type, version }`

                    - `skill_id: string`

                      The ID of the referenced skill.

                      `minLength: 1`, `maxLength: 64`

                    - `type: "skill_reference" (default: "skill_reference")`

                      References a skill created with the /v1/skills endpoint.

                      - `"skill_reference"`

                    - `version: optional string`

                      Optional skill version. Use a positive integer or 'latest'. Omit for default.

                  - `InlineSkill object { description, name, source, type }`

                    - `description: string`

                      The description of the skill.

                    - `name: string`

                      The name of the skill.

                    - `source: InlineSkillSource`

                      Inline skill payload

                      - `data: string`

                        Base64-encoded skill zip bundle.

                        `minLength: 1`, `maxLength: 70254592`

                      - `media_type: "application/zip" (default: "application/zip")`

                        The media type of the inline skill payload. Must be `application/zip`.

                        - `"application/zip"`

                      - `type: "base64" (default: "base64")`

                        The type of the inline skill source. Must be `base64`.

                        - `"base64"`

                    - `type: "inline" (default: "inline")`

                      Defines an inline skill for this request.

                      - `"inline"`

              - `LocalEnvironment object { type, skills }`

                - `type: "local" (default: "local")`

                  Use a local computer environment.

                  - `"local"`

                - `skills: optional array of LocalSkill`

                  An optional list of skills.

                  `maxItems: 200`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `path: string`

                    The path to the directory containing the skill.

              - `ContainerReference object { container_id, type }`

                - `container_id: string`

                  The ID of the referenced container.

                - `type: "container_reference" (default: "container_reference")`

                  References a container created with the /v1/containers endpoint

                  - `"container_reference"`

          - `Custom object { name, type, allowed_callers, 4 more }`

            A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

            - `name: string`

              The name of the custom tool, used to identify it in tool calls.

            - `type: "custom" (default: "custom")`

              The type of the custom tool. Always `custom`.

              - `"custom"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `async: optional boolean`

              Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

            - `defer_loading: optional boolean`

              Whether this tool should be deferred and discovered via tool search.

            - `description: optional string`

              Optional description of the custom tool, used to provide more context.

            - `format: optional CustomToolInputFormat`

              The input format for the custom tool. Default is unconstrained text.

              - `Text object { type }`

                Unconstrained free-form text.

                - `type: "text" (default: "text")`

                  Unconstrained text format. Always `text`.

                  - `"text"`

              - `Grammar object { definition, syntax, type }`

                A grammar defined by the user.

                - `definition: string`

                  The grammar definition.

                - `syntax: "lark" or "regex"`

                  The syntax of the grammar definition. One of `lark` or `regex`.

                  - `"lark"`

                  - `"regex"`

                - `type: "grammar" (default: "grammar")`

                  Grammar format. Always `grammar`.

                  - `"grammar"`

          - `Namespace object { description, name, tools, type }`

            Groups function/custom tools under a shared namespace.

            - `description: string`

              A description of the namespace shown to the model.

            - `name: string`

              The namespace name used in tool calls (for example, `crm`).

              `minLength: 1`

            - `tools: array of Function { name, type, allowed_callers, 6 more }  or Custom { name, type, allowed_callers, 4 more }`

              The function/custom tools available inside this namespace.

              `minItems: 1`

              - `Function object { name, type, allowed_callers, 6 more }`

                - `name: string`

                  `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

                - `type: "function" (default: "function")`

                  - `"function"`

                - `allowed_callers: optional array of "direct" or "programmatic" or null`

                  The tool invocation context(s).

                  `minItems: 1`

                  - `"direct"`

                  - `"programmatic"`

                - `async: optional boolean`

                  Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

                - `defer_loading: optional boolean`

                  Whether this function should be deferred and discovered via tool search.

                - `description: optional string or null`

                - `output_schema: optional map[unknown] or null`

                  A JSON Schema describing the JSON value encoded in string outputs for this function tool. This does not describe content-array outputs.

                - `parameters: optional unknown or null`

                - `strict: optional boolean or null`

                  Whether to enforce strict parameter validation. If omitted, Responses attempts to use strict validation when the schema is compatible, and falls back to non-strict validation otherwise.

              - `Custom object { name, type, allowed_callers, 4 more }`

                A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

                - `name: string`

                  The name of the custom tool, used to identify it in tool calls.

                - `type: "custom" (default: "custom")`

                  The type of the custom tool. Always `custom`.

                  - `"custom"`

                - `allowed_callers: optional array of "direct" or "programmatic" or null`

                  The tool invocation context(s).

                  `minItems: 1`

                  - `"direct"`

                  - `"programmatic"`

                - `async: optional boolean`

                  Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

                - `defer_loading: optional boolean`

                  Whether this tool should be deferred and discovered via tool search.

                - `description: optional string`

                  Optional description of the custom tool, used to provide more context.

                - `format: optional CustomToolInputFormat`

                  The input format for the custom tool. Default is unconstrained text.

            - `type: "namespace" (default: "namespace")`

              The type of the tool. Always `namespace`.

              - `"namespace"`

          - `ToolSearch object { type, description, execution, parameters }`

            Hosted or BYOT tool search configuration for deferred tools.

            - `type: "tool_search" (default: "tool_search")`

              The type of the tool. Always `tool_search`.

              - `"tool_search"`

            - `description: optional string or null`

              Description shown to the model for a client-executed tool search tool.

            - `execution: optional "server" or "client"`

              Whether tool search is executed by the server or by the client.

              - `"server"`

              - `"client"`

            - `parameters: optional unknown or null`

              Parameter schema for a client-executed tool search tool.

          - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

            This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

            - `type: "web_search_preview" or "web_search_preview_2025_03_11" (default: "web_search_preview")`

              The type of the web search tool. One of `web_search_preview` or `web_search_preview_2025_03_11`.

              - `"web_search_preview"`

              - `"web_search_preview_2025_03_11"`

            - `search_content_types: optional array of "text" or "image"`

              Response only. Omit this field when using `web_search_preview` or `web_search_preview_2025_03_11`. To choose which content types to search, use `web_search`.

              - `"text"`

              - `"image"`

            - `search_context_size: optional "low" or "medium" or "high"`

              High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `user_location: optional object { type, city, country, 2 more }  or null`

              The approximate location of the user. If omitted or null, defaults to the United States. To avoid this fallback, pass `{"type": "approximate"}` without location fields. To localize results, provide the relevant location fields.

              - `type: "approximate" (default: "approximate")`

                The type of location approximation. Always `approximate`.

                - `"approximate"`

              - `city: optional string or null`

                Free text input for the city of the user, e.g. `San Francisco`.

              - `country: optional string or null`

                The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

              - `region: optional string or null`

                Free text input for the region of the user, e.g. `California`.

              - `timezone: optional string or null`

                The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

          - `ApplyPatch object { type, allowed_callers }`

            Allows the assistant to create, delete, or update files using unified diffs.

            - `type: "apply_patch" (default: "apply_patch")`

              The type of the tool. Always `apply_patch`.

              - `"apply_patch"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

          - `VideoRead object { execution, type }`

            Reads metadata, frames, and audio from video references in user messages. Supply this tool once. Set `execution` on the tool and each new reference to the same value. With `server`, supply a Files API `file_id` on the reference. The service performs reads and includes calls and their outputs in the response. With `client`, supply a local `video_id` and fulfill the returned calls.
            Hosted reads require unrestricted processing and cannot be combined with tools that require a client handoff. In the beta Responses API, hosted reads also cannot be combined with `multi_agent.enabled: true`. Both modes support response creation and compaction. Neither mode supports Conversations, signed assistant history, or input token counting. Background requests require `store: false` and inline history without `previous_response_id`.
            For client reads with `store: true`, send the matching tool outputs with `previous_response_id` set to the response that requested them. With stateless HTTP, replay prior input and response items in order before appending the tool outputs. For hosted replay, include the original video reference and completed calls with their matching results in order. On a WebSocket connection, use `previous_response_id` on that same connection to continue an unstored response.
            The combined inline image and audio data in `input`, including data URL prefixes and encoded bytes, must be less than 512 MiB per request.

            - `execution: "client" or "server"`

              Where to read the video source.

              - `"client"`

              - `"server"`

            - `type: "video_read" (default: "video_read")`

              The tool type. Always `video_read`.

              - `"video_read"`

        - `top_p: optional number (default: 1)`

          An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

  - `error: EvalAPIError or null`

    An object representing an error response from the Eval API.

    - `code: string`

      The error code.

    - `message: string`

      The error message.

  - `eval_id: string`

    The identifier of the associated evaluation.

  - `metadata: Metadata or null`

    Set of 16 key-value pairs that can be attached to an object. This can be
    useful for storing additional information about the object in a structured
    format.

    Keys are strings with a maximum length of 64 characters. Values are strings
    with a maximum length of 512 characters.

  - `model: string or null`

    The model that is evaluated, if applicable.

  - `name: string or null`

    The name of the evaluation run.

  - `object: "eval.run" (default: "eval.run")`

    The type of the object. Always "eval.run".

    - `"eval.run"`

  - `per_model_usage: array of object { cached_tokens, completion_tokens, invocation_count, 3 more }  or null`

    Usage statistics for each model during the evaluation run.

    - `cached_tokens: integer`

      The number of tokens retrieved from cache.

    - `completion_tokens: integer`

      The number of completion tokens generated.

    - `invocation_count: integer`

      The number of invocations.

    - `model_name: string`

      The name of the model.

    - `prompt_tokens: integer`

      The number of prompt tokens used.

    - `total_tokens: integer`

      The total number of tokens used.

  - `per_testing_criteria_results: array of object { failed, passed, testing_criteria }  or null`

    Results per testing criteria applied during the evaluation run.

    - `failed: integer`

      Number of tests failed for this criteria.

    - `passed: integer`

      Number of tests passed for this criteria.

    - `testing_criteria: string`

      A description of the testing criteria.

  - `report_url: string`

    The URL to the rendered evaluation run report on the UI dashboard.

    `format: uri`

  - `result_counts: object { errored, failed, passed, total }`

    Counters summarizing the outcomes of the evaluation run.

    - `errored: integer`

      Number of output items that resulted in an error.

    - `failed: integer`

      Number of output items that failed to pass the evaluation.

    - `passed: integer`

      Number of output items that passed the evaluation.

    - `total: integer`

      Total number of executed output items.

  - `status: string`

    The status of the evaluation run.

### Run Retrieve Response

- `RunRetrieveResponse object { id, created_at, data_source, 11 more }`

  A schema representing an evaluation run.

  - `id: string`

    Unique identifier for the evaluation run.

  - `created_at: integer`

    Unix timestamp (in seconds) when the evaluation run was created.

    `format: unixtime`

  - `data_source: CreateEvalJSONLRunDataSource or CreateEvalCompletionsRunDataSource or ResponsesRunDataSource { source, type, input_messages, 2 more }`

    Information about the run's data source.

    - `CreateEvalJSONLRunDataSource object { source, type }`

      A JsonlRunDataSource object with that specifies a JSONL file that matches the eval

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }`

        Determines what populates the `item` namespace in the data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

      - `type: "jsonl" (default: "jsonl")`

        The type of data source. Always `jsonl`.

        - `"jsonl"`

    - `CreateEvalCompletionsRunDataSource object { source, type, input_messages, 2 more }`

      A CompletionsRunDataSource object describing a model sampling configuration.

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or StoredCompletionsRunDataSource { type, created_after, created_before, 3 more }`

        Determines what populates the `item` namespace in this run's data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

        - `StoredCompletionsRunDataSource object { type, created_after, created_before, 3 more }`

          A StoredCompletionsRunDataSource configuration describing a set of filters

          - `type: "stored_completions" (default: "stored_completions")`

            The type of source. Always `stored_completions`.

            - `"stored_completions"`

          - `created_after: optional integer or null`

            An optional Unix timestamp to filter items created after this time.

          - `created_before: optional integer or null`

            An optional Unix timestamp to filter items created before this time.

          - `limit: optional integer or null`

            An optional maximum number of items to return.

          - `metadata: optional Metadata or null`

            Set of 16 key-value pairs that can be attached to an object. This can be
            useful for storing additional information about the object in a structured
            format.

            Keys are strings with a maximum length of 64 characters. Values are strings
            with a maximum length of 512 characters.

          - `model: optional string or null`

            An optional model to filter by (e.g., 'gpt-4.1-mini-2025-04-14').

      - `type: "completions" (default: "completions")`

        The type of run data source. Always `completions`.

        - `"completions"`

      - `input_messages: optional TemplateInputMessages { template, type }  or ItemReferenceInputMessages { item_reference, type }`

        Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

        - `TemplateInputMessages object { template, type }`

          - `template: array of EasyInputMessage or EvalMessageObject { content, role, type }`

            A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

            - `EasyInputMessage object { content, role, phase, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputMessageContentList`

                Text, image, or file input to the model, used to generate a response.
                Can also contain previous assistant responses.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputMessageContentList = array of ResponseInputContent`

                  A list of one or many input items to the model, containing different content
                  types.

                  - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                    A text input to the model.

                    - `text: string`

                      The text input to the model.

                    - `type: "input_text" (default: "input_text")`

                      The type of the input item. Always `input_text`.

                      - `"input_text"`

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

                  - `ResponseInputImage object { detail, type, file_id, 2 more }`

                    An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

                    - `detail: ImageDetail`

                      The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

                      - `"low"`

                      - `"high"`

                      - `"auto"`

                      - `"original"`

                    - `type: "input_image" (default: "input_image")`

                      The type of the input item. Always `input_image`.

                      - `"input_image"`

                    - `file_id: optional string or null`

                      The ID of the file to be sent to the model.

                    - `image_url: optional string or null`

                      The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

                      `format: uri`

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

                  - `ResponseInputFile object { type, detail, file_data, 4 more }`

                    A file input to the model.

                    - `type: "input_file" (default: "input_file")`

                      The type of the input item. Always `input_file`.

                      - `"input_file"`

                    - `detail: optional "auto" or "low" or "high"`

                      The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

                      - `"auto"`

                      - `"low"`

                      - `"high"`

                    - `file_data: optional string`

                      The content of the file to be sent to the model.

                    - `file_id: optional string or null`

                      The ID of the file to be sent to the model.

                    - `file_url: optional string`

                      The URL of the file to be sent to the model.

                      `format: uri`

                    - `filename: optional string`

                      The name of the file to be sent to the model.

                    - `prompt_cache_breakpoint: optional object { mode, ttl }`

                      Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

                      - `mode: "explicit" (default: "explicit")`

                        The breakpoint mode. Always `explicit`.

                        - `"explicit"`

                      - `ttl: optional "30m" or "12h"`

                        The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                        - `"30m"`

                        - `"12h"`

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `phase: optional "commentary" or "final_answer" or null`

                Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
                When sending follow-up requests, preserve the phase of every assistant message that includes it.
                Dropping the phase can degrade performance. User messages do not use this field.

                - `"commentary"`

                - `"final_answer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

            - `EvalMessageObject object { content, role, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

                Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

                  - `input_audio: object { data, format }`

                    - `data: string`

                      Base64-encoded audio data.

                    - `format: "mp3" or "wav"`

                      The format of the audio data. Currently supported formats are `mp3` and
                      `wav`.

                      - `"mp3"`

                      - `"wav"`

                  - `type: "input_audio"`

                    The type of the input item. Always `input_audio`.

                    - `"input_audio"`

                - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                  A list of inputs, each of which may be either an input text, output text, input
                  image, or input audio object.

                  - `TextInput = string`

                    A text input to the model.

                  - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                    A text input to the model.

                  - `OutputText object { text, type }`

                    A text output from the model.

                    - `text: string`

                      The text output from the model.

                    - `type: "output_text"`

                      The type of the output text. Always `output_text`.

                      - `"output_text"`

                  - `InputImage object { image_url, type, detail }`

                    An image input block used within EvalItem content arrays.

                    - `image_url: string`

                      The URL of the image input.

                      `format: uri`

                    - `type: "input_image"`

                      The type of the image input. Always `input_image`.

                      - `"input_image"`

                    - `detail: optional string`

                      The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                  - `ResponseInputAudio object { input_audio, type }`

                    An audio input to the model.

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

          - `type: "template"`

            The type of input messages. Always `template`.

            - `"template"`

        - `ItemReferenceInputMessages object { item_reference, type }`

          - `item_reference: string`

            A reference to a variable in the `item` namespace. Ie, "item.input_trajectory"

          - `type: "item_reference"`

            The type of input messages. Always `item_reference`.

            - `"item_reference"`

      - `model: optional string`

        The model to use to sample outputs with the Chat Completions API.

      - `sampling_params: optional object { max_completion_tokens, reasoning_effort, response_format, 4 more }`

        - `max_completion_tokens: optional integer`

          The maximum number of tokens in the generated output.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

          - `"none"`

          - `"minimal"`

          - `"low"`

          - `"medium"`

          - `"high"`

          - `"xhigh"`

          - `"max"`

        - `response_format: optional ResponseFormatText or ResponseFormatJSONSchema or ResponseFormatJSONObject`

          An object specifying the format that the model must output.

          Setting to `{ "type": "json_schema", "json_schema": {...} }` enables
          Structured Outputs which ensures the model will match your supplied JSON
          schema. Learn more in the [Structured Outputs
          guide](/api/docs/guides/structured-outputs).

          Setting to `{ "type": "json_object" }` enables the older JSON mode, which
          ensures the message the model generates is valid JSON. Using `json_schema`
          is preferred for models that support it.

          - `ResponseFormatText object { type }`

            Default response format. Used to generate text responses.

            - `type: "text"`

              The type of response format being defined. Always `text`.

              - `"text"`

          - `ResponseFormatJSONSchema object { json_schema, type }`

            JSON Schema response format. Used to generate structured JSON responses.
            Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

            - `json_schema: object { name, description, schema, strict }`

              Structured Outputs configuration options, including a JSON Schema.

              - `name: string`

                The name of the response format. Must be a-z, A-Z, 0-9, or contain
                underscores and dashes, with a maximum length of 64.

              - `description: optional string`

                A description of what the response format is for, used by the model to
                determine how to respond in the format.

              - `schema: optional map[unknown]`

                The schema for the response format, described as a JSON Schema object.
                Learn how to build JSON schemas [here](https://json-schema.org/).

              - `strict: optional boolean or null (default: false)`

                Whether to enable strict schema adherence when generating the output.
                If set to true, the model will always follow the exact schema defined
                in the `schema` field. Only a subset of JSON Schema is supported when
                `strict` is `true`. To learn more, read the [Structured Outputs
                guide](/api/docs/guides/structured-outputs).

            - `type: "json_schema"`

              The type of response format being defined. Always `json_schema`.

              - `"json_schema"`

          - `ResponseFormatJSONObject object { type }`

            JSON object response format. An older method of generating JSON responses.
            Using `json_schema` is recommended for models that support it. Note that the
            model will not generate JSON without a system or user message instructing it
            to do so.

            - `type: "json_object"`

              The type of response format being defined. Always `json_object`.

              - `"json_object"`

        - `seed: optional integer (default: 42)`

          A seed value to initialize the randomness, during sampling.

        - `temperature: optional number (default: 1)`

          A higher temperature increases randomness in the outputs.

        - `tools: optional array of ChatCompletionFunctionTool`

          A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported.

          - `function: FunctionDefinition`

            - `name: string`

              The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64.

            - `description: optional string`

              A description of what the function does, used by the model to choose when and how to call the function.

            - `parameters: optional FunctionParameters`

              The parameters the functions accepts, described as a JSON Schema object. See the [guide](/api/docs/guides/function-calling) for examples, and the [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format.

              Omitting `parameters` defines a function with an empty parameter list.

            - `strict: optional boolean or null (default: false)`

              Whether to enable strict schema adherence when generating the function call. If set to true, the model will follow the exact schema defined in the `parameters` field. Only a subset of JSON Schema is supported when `strict` is `true`. Learn more about Structured Outputs in the [function calling guide](/api/docs/guides/function-calling).

          - `type: "function"`

            The type of the tool. Currently, only `function` is supported.

            - `"function"`

        - `top_p: optional number (default: 1)`

          An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

    - `ResponsesRunDataSource object { source, type, input_messages, 2 more }`

      A ResponsesRunDataSource object describing a model sampling configuration.

      - `source: EvalJSONLFileContentSource { content, type }  or EvalJSONLFileIDSource { id, type }  or EvalResponsesSource { type, created_after, created_before, 8 more }`

        Determines what populates the `item` namespace in this run's data source.

        - `EvalJSONLFileContentSource object { content, type }`

          - `content: array of object { item, sample }`

            The content of the jsonl file.

            - `item: map[unknown]`

            - `sample: optional map[unknown]`

          - `type: "file_content" (default: "file_content")`

            The type of jsonl source. Always `file_content`.

            - `"file_content"`

        - `EvalJSONLFileIDSource object { id, type }`

          - `id: string`

            The identifier of the file.

          - `type: "file_id" (default: "file_id")`

            The type of jsonl source. Always `file_id`.

            - `"file_id"`

        - `EvalResponsesSource object { type, created_after, created_before, 8 more }`

          A EvalResponsesSource object describing a run data source configuration.

          - `type: "responses"`

            The type of run data source. Always `responses`.

            - `"responses"`

          - `created_after: optional integer or null`

            Only include items created after this timestamp (inclusive). This is a query parameter used to select responses.

            `minimum: 0`

          - `created_before: optional integer or null`

            Only include items created before this timestamp (inclusive). This is a query parameter used to select responses.

            `minimum: 0`

          - `instructions_search: optional string or null`

            Optional string to search the 'instructions' field. This is a query parameter used to select responses.

          - `metadata: optional unknown or null`

            Metadata filter for the responses. This is a query parameter used to select responses.

          - `model: optional string or null`

            The name of the model to find responses for. This is a query parameter used to select responses.

          - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

            Controls how much the model reasons. Lower effort can reduce latency and
            reasoning token use. Supported values and defaults depend on the model
            and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
            `xhigh`, and `max`.

            The schema lists `medium` as the default. If you omit this field, the
            model's default can be `none`. If you need `medium`, set it explicitly
            when supported. A client that inserts `medium` can enable reasoning and
            cause the API to reject a custom `temperature` or `top_p`.

            When creating a response, use `reasoning.effort`. In Chat Completions,
            use `reasoning_effort`. The same model can accept `max` on Responses
            and reject it on Chat Completions. Chat Completions can reject an
            explicit `null`. See the
            [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

          - `temperature: optional number or null`

            Sampling temperature. This is a query parameter used to select responses.

          - `tools: optional array of string or null`

            List of tool names. This is a query parameter used to select responses.

          - `top_p: optional number or null`

            Nucleus sampling parameter. This is a query parameter used to select responses.

          - `users: optional array of string or null`

            List of user identifiers. This is a query parameter used to select responses.

      - `type: "responses" (default: "responses")`

        The type of run data source. Always `responses`.

        - `"responses"`

      - `input_messages: optional InputMessagesTemplate { template, type }  or InputMessagesItemReference { item_reference, type }`

        Used when sampling from a model. Dictates the structure of the messages passed into the model. Can either be a reference to a prebuilt trajectory (ie, `item.input_trajectory`), or a template with variable references to the `item` namespace.

        - `InputMessagesTemplate object { template, type }`

          - `template: array of ChatMessage { content, role }  or EvalMessageObject { content, role, type }`

            A list of chat messages forming the prompt or context. May include variable references to the `item` namespace, ie {{item.name}}.

            - `ChatMessage object { content, role }`

              - `content: string`

                The content of the message.

              - `role: string`

                The role of the message (e.g. "system", "assistant", "user").

            - `EvalMessageObject object { content, role, type }`

              A message input to the model with a role indicating instruction following
              hierarchy. Instructions given with the `developer` or `system` role take
              precedence over instructions given with the `user` role. Messages with the
              `assistant` role are presumed to have been generated by the model in previous
              interactions.

              - `content: string or ResponseInputText or OutputText { text, type }  or 3 more`

                Inputs to the model - can contain template strings. Supports text, output text, input images, and input audio, either as a single item or an array of items.

                - `TextInput = string`

                  A text input to the model.

                - `ResponseInputText object { text, type, prompt_cache_breakpoint }`

                  A text input to the model.

                - `OutputText object { text, type }`

                  A text output from the model.

                  - `text: string`

                    The text output from the model.

                  - `type: "output_text"`

                    The type of the output text. Always `output_text`.

                    - `"output_text"`

                - `InputImage object { image_url, type, detail }`

                  An image input block used within EvalItem content arrays.

                  - `image_url: string`

                    The URL of the image input.

                    `format: uri`

                  - `type: "input_image"`

                    The type of the image input. Always `input_image`.

                    - `"input_image"`

                  - `detail: optional string`

                    The detail level of the image to be sent to the model. One of `high`, `low`, or `auto`. Defaults to `auto`.

                - `ResponseInputAudio object { input_audio, type }`

                  An audio input to the model.

                - `GraderInputs = array of string or ResponseInputText or OutputText { text, type }  or 2 more`

                  A list of inputs, each of which may be either an input text, output text, input
                  image, or input audio object.

              - `role: "user" or "assistant" or "system" or "developer"`

                The role of the message input. One of `user`, `assistant`, `system`, or
                `developer`.

                - `"user"`

                - `"assistant"`

                - `"system"`

                - `"developer"`

              - `type: optional "message"`

                The type of the message input. Always `message`.

                - `"message"`

          - `type: "template"`

            The type of input messages. Always `template`.

            - `"template"`

        - `InputMessagesItemReference object { item_reference, type }`

          - `item_reference: string`

            A reference to a variable in the `item` namespace. Ie, "item.name"

          - `type: "item_reference"`

            The type of input messages. Always `item_reference`.

            - `"item_reference"`

      - `model: optional string`

        The model to use to sample outputs with the Responses API.

      - `sampling_params: optional object { max_completion_tokens, reasoning_effort, seed, 4 more }`

        - `max_completion_tokens: optional integer`

          The maximum number of tokens in the generated output.

        - `reasoning_effort: optional ReasoningEffort or null (default: "medium")`

          Controls how much the model reasons. Lower effort can reduce latency and
          reasoning token use. Supported values and defaults depend on the model
          and API. Values can include `none`, `minimal`, `low`, `medium`, `high`,
          `xhigh`, and `max`.

          The schema lists `medium` as the default. If you omit this field, the
          model's default can be `none`. If you need `medium`, set it explicitly
          when supported. A client that inserts `medium` can enable reasoning and
          cause the API to reject a custom `temperature` or `top_p`.

          When creating a response, use `reasoning.effort`. In Chat Completions,
          use `reasoning_effort`. The same model can accept `max` on Responses
          and reject it on Chat Completions. Chat Completions can reject an
          explicit `null`. See the
          [reasoning effort examples](/api/docs/guides/reasoning#reasoning-effort).

        - `seed: optional integer (default: 42)`

          A seed value to initialize the randomness, during sampling.

        - `temperature: optional number (default: 1)`

          A higher temperature increases randomness in the outputs.

        - `text: optional object { format }`

          Configuration options for a text response from the model. Can be plain
          text or structured JSON data. Learn more:

          - [Text inputs and outputs](/api/docs/guides/text)
          - [Structured Outputs](/api/docs/guides/structured-outputs)

          - `format: optional ResponseFormatTextConfig`

            An object specifying the format that the model must output.

            Configuring `{ "type": "json_schema" }` enables Structured Outputs,
            which ensures the model will match your supplied JSON schema. Learn more in the
            [Structured Outputs guide](/api/docs/guides/structured-outputs).

            The default format is `{ "type": "text" }` with no additional options.

            Setting to `{ "type": "json_object" }` enables the older JSON mode, which
            ensures the message the model generates is valid JSON. Using `json_schema`
            is preferred for models that support it.

            - `ResponseFormatText object { type }`

              Default response format. Used to generate text responses.

            - `ResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

              JSON Schema response format. Used to generate structured JSON responses.
              Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

              - `name: string`

                The name of the response format. Must be a-z, A-Z, 0-9, or contain
                underscores and dashes, with a maximum length of 64.

              - `schema: map[unknown]`

                The schema for the response format, described as a JSON Schema object.
                Learn how to build JSON schemas [here](https://json-schema.org/).

              - `type: "json_schema"`

                The type of response format being defined. Always `json_schema`.

                - `"json_schema"`

              - `description: optional string`

                A description of what the response format is for, used by the model to
                determine how to respond in the format.

              - `strict: optional boolean or null (default: false)`

                Whether to enable strict schema adherence when generating the output.
                If set to true, the model will always follow the exact schema defined
                in the `schema` field. Only a subset of JSON Schema is supported when
                `strict` is `true`. To learn more, read the [Structured Outputs
                guide](/api/docs/guides/structured-outputs).

            - `ResponseFormatJSONObject object { type }`

              JSON object response format. An older method of generating JSON responses.
              Using `json_schema` is recommended for models that support it. Note that the
              model will not generate JSON without a system or user message instructing it
              to do so.

        - `tools: optional array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 14 more`

          An array of tools the model may call while generating a response. You
          can specify which tool to use by setting the `tool_choice` parameter.

          The two categories of tools you can provide the model are:

          - **Built-in tools**: Tools that are provided by OpenAI that extend the
            model's capabilities, like [web search](/api/docs/guides/tools-web-search)
            or [file search](/api/docs/guides/tools-file-search). Learn more about
            [built-in tools](/api/docs/guides/tools).
          - **Function calls (custom tools)**: Functions that are defined by you,
            enabling the model to call your own code. Learn more about
            [function calling](/api/docs/guides/function-calling).

          - `Function object { name, parameters, strict, 6 more }`

            Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

            - `name: string`

              The name of the function to call.

            - `parameters: map[unknown] or null`

              A JSON schema object describing the parameters of the function.

            - `strict: boolean or null`

              Whether strict parameter validation is enforced for this function tool.

            - `type: "function" (default: "function")`

              The type of the function tool. Always `function`.

              - `"function"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              - `"direct"`

              - `"programmatic"`

            - `async: optional boolean`

            - `defer_loading: optional boolean`

              Whether this function is deferred and loaded via tool search.

            - `description: optional string or null`

              A description of the function. Used by the model to determine whether or not to call the function.

            - `output_schema: optional map[unknown] or null`

              A JSON schema object describing the JSON value encoded in string outputs for this function.

          - `FileSearch object { type, vector_store_ids, filters, 2 more }`

            A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

            - `type: "file_search" (default: "file_search")`

              The type of the file search tool. Always `file_search`.

              - `"file_search"`

            - `vector_store_ids: array of string`

              The IDs of the vector stores to search.

            - `filters: optional ComparisonFilter or CompoundFilter or null`

              A filter to apply.

              - `ComparisonFilter object { key, type, value }`

                A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                - `key: string`

                  The key to compare against the value.

                - `type: "eq" or "ne" or "gt" or 5 more (default: "eq")`

                  Specifies the comparison operator: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin`.

                  - `eq`: equals
                  - `ne`: not equal
                  - `gt`: greater than
                  - `gte`: greater than or equal
                  - `lt`: less than
                  - `lte`: less than or equal
                  - `in`: in
                  - `nin`: not in

                  - `"eq"`

                  - `"ne"`

                  - `"gt"`

                  - `"gte"`

                  - `"lt"`

                  - `"lte"`

                  - `"in"`

                  - `"nin"`

                - `value: string or number or boolean or array of string or number`

                  The value to compare against the attribute key; supports string, number, or boolean types.

                  - `string`

                  - `number`

                  - `boolean`

                  - `array of string or number`

                    - `string`

                    - `number`

              - `CompoundFilter object { filters, type }`

                Combine multiple filters using `and` or `or`.

                - `filters: array of ComparisonFilter or CompoundFilter`

                  Array of filters to combine. Items can be `ComparisonFilter` or `CompoundFilter`.

                  - `ComparisonFilter object { key, type, value }`

                    A filter used to compare a specified attribute key to a given value using a defined comparison operation.

                  - `CompoundFilter object { filters, type }`

                    Combine multiple filters using `and` or `or`.

                - `type: "and" or "or"`

                  Type of operation: `and` or `or`.

                  - `"and"`

                  - `"or"`

            - `max_num_results: optional integer`

              The maximum number of results to return. This number should be between 1 and 50 inclusive.

            - `ranking_options: optional object { hybrid_search, ranker, score_threshold }`

              Ranking options for search.

              - `hybrid_search: optional object { embedding_weight, text_weight }`

                Weights that control how reciprocal rank fusion balances semantic embedding matches versus sparse keyword matches when hybrid search is enabled.

                - `embedding_weight: number`

                  The weight of the embedding in the reciprocal ranking fusion.

                - `text_weight: number`

                  The weight of the text in the reciprocal ranking fusion.

              - `ranker: optional "auto" or "default-2024-11-15"`

                The ranker to use for the file search.

                - `"auto"`

                - `"default-2024-11-15"`

              - `score_threshold: optional number`

                The score threshold for the file search, a number between 0 and 1. Numbers closer to 1 will attempt to return only the most relevant results, but may return fewer results.

          - `Computer object { type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

            - `type: "computer" (default: "computer")`

              The type of the computer tool. Always `computer`.

              - `"computer"`

          - `ComputerUsePreview object { display_height, display_width, environment, type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

            - `display_height: integer`

              The height of the computer display.

            - `display_width: integer`

              The width of the computer display.

            - `environment: "windows" or "mac" or "linux" or 2 more`

              The type of computer environment to control.

              - `"windows"`

              - `"mac"`

              - `"linux"`

              - `"ubuntu"`

              - `"browser"`

            - `type: "computer_use_preview" (default: "computer_use_preview")`

              The type of the computer use tool. Always `computer_use_preview`.

              - `"computer_use_preview"`

          - `WebSearch object { type, external_web_access, filters, 4 more }`

            Search the Internet for sources related to the prompt. Learn more about the
            [web search tool](/api/docs/guides/tools-web-search).

            - `type: "web_search" or "web_search_2025_08_26" (default: "web_search")`

              The type of the web search tool. One of `web_search` or `web_search_2025_08_26`.

              - `"web_search"`

              - `"web_search_2025_08_26"`

            - `external_web_access: optional boolean (default: true)`

              Allow live internet access for web search. Defaults to true when omitted. When false, the web search tool runs in offline/cache-only mode and will not fetch new external content.

            - `filters: optional object { allowed_domains }  or null`

              Filters for the search.

              - `allowed_domains: optional array of string or null (default: [])`

                Allowed domains for the search. If not provided, all domains are allowed.
                Subdomains of the provided domains are allowed as well.

                Example: `["pubmed.ncbi.nlm.nih.gov"]`

            - `image_settings: optional object { caption, max_results }`

              Image settings applied to web search.

              - `caption: optional boolean or null`

                Whether to include captions for image results.

              - `max_results: optional integer or null`

                The maximum number of image results to return.

                `minimum: 1`

            - `search_content_types: optional array of "text" or "image"`

              The content types to include in web search results.

              `minItems: 1`

              - `"text"`

              - `"image"`

            - `search_context_size: optional "low" or "medium" or "high" (default: "medium")`

              High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `user_location: optional object { city, country, region, 2 more }  or null`

              The approximate location of the user. If omitted or null, defaults to the
              United States. To avoid this fallback, pass `{"type": "approximate"}` without
              location fields. To localize results, provide the relevant location fields.

              - `city: optional string or null`

                Free text input for the city of the user, e.g. `San Francisco`.

              - `country: optional string or null`

                The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

              - `region: optional string or null`

                Free text input for the region of the user, e.g. `California`.

              - `timezone: optional string or null`

                The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

              - `type: optional "approximate" (default: "approximate")`

                The type of location approximation. Always `approximate`.

                - `"approximate"`

          - `Mcp object { server_label, type, allowed_callers, 9 more }`

            Give the model access to additional tools via remote Model Context Protocol
            (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

            - `server_label: string`

              A label for this MCP server, used to identify it in tool calls.

            - `type: "mcp"`

              The type of the MCP tool. Always `mcp`.

              - `"mcp"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `allowed_tools: optional array of string or McpToolFilter { read_only, tool_names }  or null`

              List of allowed tool names or a filter object.

              - `McpAllowedTools = array of string`

                A string array of allowed tool names

              - `McpToolFilter object { read_only, tool_names }`

                A filter object to specify which tools are allowed.

                - `read_only: optional boolean`

                  Indicates whether or not a tool modifies data or is read-only. If an
                  MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                  it will match this filter.

                - `tool_names: optional array of string`

                  List of allowed tool names.

            - `authorization: optional string`

              An OAuth access token that can be used with a remote MCP server, either
              with a custom MCP server URL or a service connector. Your application
              must handle the OAuth authorization flow and provide the token here.

            - `connector_id: optional "connector_dropbox" or "connector_gmail" or "connector_googlecalendar" or 5 more`

              Identifier for service connectors, like those available in ChatGPT. One of
              `server_url`, `connector_id`, or `tunnel_id` must be provided. Learn more
              about service connectors [here](/api/docs/guides/tools-connectors-mcp#connectors).

              This field is deprecated for models released after September 1, 2026.
              Use `server_url` to connect to a remote MCP server, or `tunnel_id` to
              connect through a Secure MCP Tunnel.

              Currently supported `connector_id` values are:

              - Dropbox: `connector_dropbox`
              - Gmail: `connector_gmail`
              - Google Calendar: `connector_googlecalendar`
              - Google Drive: `connector_googledrive`
              - Microsoft Teams: `connector_microsoftteams`
              - Outlook Calendar: `connector_outlookcalendar`
              - Outlook Email: `connector_outlookemail`
              - SharePoint: `connector_sharepoint`

              - `"connector_dropbox"`

              - `"connector_gmail"`

              - `"connector_googlecalendar"`

              - `"connector_googledrive"`

              - `"connector_microsoftteams"`

              - `"connector_outlookcalendar"`

              - `"connector_outlookemail"`

              - `"connector_sharepoint"`

            - `defer_loading: optional boolean`

              Whether this MCP tool is deferred and discovered via tool search.

            - `headers: optional map[string] or null`

              Optional HTTP headers to send to the MCP server. Use for authentication
              or other purposes.

            - `require_approval: optional McpToolApprovalFilter { always, never }  or "always" or "never" or null (default: "always")`

              Specify which of the MCP server's tools require approval.

              - `McpToolApprovalFilter object { always, never }`

                Specify which of the MCP server's tools require approval. Can be
                `always`, `never`, or a filter object associated with tools
                that require approval.

                - `always: optional object { read_only, tool_names }`

                  A filter object to specify which tools are allowed.

                  - `read_only: optional boolean`

                    Indicates whether or not a tool modifies data or is read-only. If an
                    MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                    it will match this filter.

                  - `tool_names: optional array of string`

                    List of allowed tool names.

                - `never: optional object { read_only, tool_names }`

                  A filter object to specify which tools are allowed.

                  - `read_only: optional boolean`

                    Indicates whether or not a tool modifies data or is read-only. If an
                    MCP server is [annotated with `readOnlyHint`](https://modelcontextprotocol.io/specification/2025-06-18/schema#toolannotations-readonlyhint),
                    it will match this filter.

                  - `tool_names: optional array of string`

                    List of allowed tool names.

              - `McpToolApprovalSetting = "always" or "never"`

                Specify a single approval policy for all tools. One of `always` or
                `never`. When set to `always`, all tools will require approval. When
                set to `never`, all tools will not require approval.

                - `"always"`

                - `"never"`

            - `server_description: optional string`

              Optional description of the MCP server, used to provide more context.

            - `server_url: optional string`

              The URL for the MCP server. One of `server_url`, `connector_id`, or
              `tunnel_id` must be provided.

              `format: uri`

            - `tunnel_id: optional string`

              The Secure MCP Tunnel ID to use instead of a direct server URL. One of
              `server_url`, `connector_id`, or `tunnel_id` must be provided.

              `pattern: ^tunnel_[a-z0-9]{32}$`

          - `CodeInterpreter object { container, type, allowed_callers }`

            A tool that runs Python code to help generate a response to a prompt.

            - `container: string or CodeInterpreterToolAuto { type, file_ids, memory_limit, network_policy }`

              The code interpreter container. Can be a container ID or an object that
              specifies uploaded file IDs to make available to your code, along with an
              optional `memory_limit` setting.

              - `string`

                The container ID.

              - `CodeInterpreterToolAuto object { type, file_ids, memory_limit, network_policy }`

                Configuration for a code interpreter container. Optionally specify the IDs of the files to run the code on.

                - `type: "auto" (default: "auto")`

                  Always `auto`.

                  - `"auto"`

                - `file_ids: optional array of string`

                  An optional list of uploaded files to make available to your code.

                  `maxItems: 50`

                - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                  The memory limit for the code interpreter container.

                  - `"1g"`

                  - `"4g"`

                  - `"16g"`

                  - `"64g"`

                - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `ContainerNetworkPolicyDisabled object { type }`

                    - `type: "disabled" (default: "disabled")`

                      Disable outbound network access. Always `disabled`.

                      - `"disabled"`

                  - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                    - `allowed_domains: array of string`

                      A list of allowed domains when type is `allowlist`.

                      `minItems: 1`

                    - `type: "allowlist" (default: "allowlist")`

                      Allow outbound network access only to specified domains. Always `allowlist`.

                      - `"allowlist"`

                    - `domain_secrets: optional array of ContainerNetworkPolicyDomainSecret`

                      Optional domain-scoped secrets for allowlisted domains.

                      `minItems: 1`

                      - `domain: string`

                        The domain associated with the secret.

                        `minLength: 1`

                      - `name: string`

                        The name of the secret to inject for the domain.

                        `minLength: 1`

                      - `value: string`

                        The secret value to inject for the domain.

                        `minLength: 1`, `maxLength: 10485760`

            - `type: "code_interpreter"`

              The type of the code interpreter tool. Always `code_interpreter`.

              - `"code_interpreter"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

          - `Clock object { type }`

            - `type: "clock" (default: "clock")`

              The tool type. Always `clock`.

              - `"clock"`

          - `ProgrammaticToolCalling object { type }`

            - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

              The type of the tool. Always `programmatic_tool_calling`.

              - `"programmatic_tool_calling"`

          - `ImageGeneration object { type, action, background, 13 more }`

            A tool that generates images using the GPT image models.

            - `type: "image_generation"`

              The type of the image generation tool. Always `image_generation`.

              - `"image_generation"`

            - `action: optional "generate" or "edit" or "auto"`

              Whether to generate a new image or edit an existing image. Default: `auto`.

              - `"generate"`

              - `"edit"`

              - `"auto"`

            - `background: optional "transparent" or "opaque" or "auto" (default: "auto")`

              Choose `auto` (default), `opaque` or `transparent`. For transparent backgrounds,
              use a supported model such as GPT Image 2.6 Sunburst or Flare and set `output_format` to `png` or `webp`.

              - `"transparent"`

              - `"opaque"`

              - `"auto"`

            - `complexity: optional "low" or "medium" or "high"`

              Computation spent planning the image, independently of rendering quality.
              Overrides the outer response's `reasoning.effort` for image generation.
              When omitted, inherits a supported outer reasoning effort or uses the
              image model's configured default.
              For SVG output, controls the reference image, not the SVG author's
              reasoning.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `frame_count: optional integer (default: 9)`

              Number of GIF frames. Requires `output_format` to be `gif`. Default: 9.

              `minimum: 2`, `maximum: 16`

            - `frame_duration_ms: optional integer (default: 200)`

              Duration of each GIF frame in milliseconds, rounded to 10 ms.
              Requires `output_format` to be `gif`. Default: 200.

              `minimum: 20`, `maximum: 2000`

            - `input_fidelity: optional "high" or "low" or null`

              Legacy control for matching the style and features of input images. Omit this parameter for GPT Image 2 and later.

              - `"high"`

              - `"low"`

            - `input_image_mask: optional object { file_id, image_url }`

              Optional mask for inpainting. Contains `image_url`
              (string, optional) and `file_id` (string, optional).

              - `file_id: optional string`

                File ID for the mask image.

              - `image_url: optional string`

                Base64-encoded mask image.

            - `model: optional string or "gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

              Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
              The default is `gpt-image-2.6-sunburst`.

              - `string`

              - `"gpt-image-2.6-sunburst" or "gpt-image-2.5-sunburst" or "gpt-image-2.5-sunburst-2026-09-08" or 3 more`

                Use `gpt-image-2.6-flare` for quick iterations or `gpt-image-2.6-sunburst` for fine detail.
                The default is `gpt-image-2.6-sunburst`.

                - `"gpt-image-2.6-sunburst"`

                - `"gpt-image-2.5-sunburst"`

                - `"gpt-image-2.5-sunburst-2026-09-08"`

                - `"gpt-image-2.5-flare"`

                - `"gpt-image-2.5-flare-2026-09-08"`

                - `"gpt-image-2.6-flare"`

            - `moderation: optional "auto" or "low" (default: "auto")`

              Moderation level for the generated image. Default: `auto`.

              - `"auto"`

              - `"low"`

            - `output_compression: optional integer (default: 100)`

              Compression level for the output image. Default: 100.

              `minimum: 0`, `maximum: 100`

            - `output_format: optional "png" or "webp" or "jpeg" or 2 more (default: "png")`

              The output format of the generated image. One of `png`, `webp`, `jpeg`,
              `gif`, or `svg`. Default: `png`. GIF and SVG output require a model
              that supports the selected format. GIF output does not support
              partial image streaming (`partial_images` greater than `0`),
              `input_image_mask`, or custom `output_compression`.
              Responses lifecycle events can still be streamed for GIF output.

              - `"png"`

              - `"webp"`

              - `"jpeg"`

              - `"gif"`

              - `"svg"`

            - `partial_images: optional integer (default: 0)`

              Number of partial images to generate in streaming mode, from 0 (default value) to 3.

              `minimum: 0`, `maximum: 3`

            - `quality: optional "low" or "medium" or "high" or 3 more (default: "auto")`

              Output quality defaults to `auto`. Choose `low`, `medium`, or `high`.
              GPT Image 2.6 and 2.5 Sunburst and Flare also support `xhigh` and `max`.

              - `"low"`

              - `"medium"`

              - `"high"`

              - `"xhigh"`

              - `"max"`

              - `"auto"`

            - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

              Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
              Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
              The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
              until their scheduled shutdown on February 10, 2027.
              Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
              between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
              resolutions above `2560x1440` are experimental.

              - `string`

              - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

                Use `auto` (default) or a standard size such as `1024x1024`, `1536x1024` or `1024x1536`.
                Sunburst and Flare also support custom `WIDTHxHEIGHT` sizes such as `1536x864`.
                The deprecated `gpt-image-2` and `gpt-image-2-2026-04-21` models support custom sizes
                until their scheduled shutdown on February 10, 2027.
                Both edges must be multiples of 16 and at most 3840 pixels. The aspect ratio must be
                between 1:3 and 3:1, with 655,360 to 8,294,400 pixels in total. For GPT Image 2.5,
                resolutions above `2560x1440` are experimental.

                - `"1024x1024"`

                - `"1024x1536"`

                - `"1536x1024"`

                - `"auto"`

            - `svg: optional object { model, reasoning }`

              SVG author model settings. Requires `output_format` to be `svg`.
              When SVG model selection is enabled, omitting this object uses the
              outer response model. Otherwise, the default SVG author is used and
              explicit model overrides are unavailable.

              - `model: optional string`

                `minLength: 1`

              - `reasoning: optional object { effort }  or null`

                Reasoning effort for SVG authoring. When omitted, uses the author model's default in both Images and Responses.

                - `effort: optional "none" or "minimal" or "low" or 4 more`

                  Controls how much effort the model should spend on reasoning for this request.

                  - `"none"`

                  - `"minimal"`

                  - `"low"`

                  - `"medium"`

                  - `"high"`

                  - `"xhigh"`

                  - `"max"`

          - `Shell object { type, allowed_callers, environment }`

            A tool that allows the model to execute shell commands.

            - `type: "shell" (default: "shell")`

              The type of the shell tool. Always `shell`.

              - `"shell"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `environment: optional ContainerAuto or LocalEnvironment or ContainerReference or null`

              - `ContainerAuto object { type, file_ids, memory_limit, 2 more }`

                - `type: "container_auto" (default: "container_auto")`

                  Automatically creates a container for this request

                  - `"container_auto"`

                - `file_ids: optional array of string`

                  An optional list of uploaded files to make available to your code.

                  `maxItems: 50`

                - `memory_limit: optional "1g" or "4g" or "16g" or "64g" or null`

                  The memory limit for the container.

                  - `"1g"`

                  - `"4g"`

                  - `"16g"`

                  - `"64g"`

                - `network_policy: optional ContainerNetworkPolicyDisabled or ContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `ContainerNetworkPolicyDisabled object { type }`

                  - `ContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                - `skills: optional array of SkillReference or InlineSkill`

                  An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                  `maxItems: 200`

                  - `SkillReference object { skill_id, type, version }`

                    - `skill_id: string`

                      The ID of the referenced skill.

                      `minLength: 1`, `maxLength: 64`

                    - `type: "skill_reference" (default: "skill_reference")`

                      References a skill created with the /v1/skills endpoint.

                      - `"skill_reference"`

                    - `version: optional string`

                      Optional skill version. Use a positive integer or 'latest'. Omit for default.

                  - `InlineSkill object { description, name, source, type }`

                    - `description: string`

                      The description of the skill.

                    - `name: string`

                      The name of the skill.

                    - `source: InlineSkillSource`

                      Inline skill payload

                      - `data: string`

                        Base64-encoded skill zip bundle.

                        `minLength: 1`, `maxLength: 70254592`

                      - `media_type: "application/zip" (default: "application/zip")`

                        The media type of the inline skill payload. Must be `application/zip`.

                        - `"application/zip"`

                      - `type: "base64" (default: "base64")`

                        The type of the inline skill source. Must be `base64`.

                        - `"base64"`

                    - `type: "inline" (default: "inline")`

                      Defines an inline skill for this request.

                      - `"inline"`

              - `LocalEnvironment object { type, skills }`

                - `type: "local" (default: "local")`

                  Use a local computer environment.

                  - `"local"`

                - `skills: optional array of LocalSkill`

                  An optional list of skills.

                  `maxItems: 200`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `path: string`

                    The path to the directory containing the skill.

              - `ContainerReference object { container_id, type }`

                - `container_id: string`

                  The ID of the referenced container.

                - `type: "container_reference" (default: "container_reference")`

                  References a container created with the /v1/containers endpoint

                  - `"container_reference"`

          - `Custom object { name, type, allowed_callers, 4 more }`

            A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

            - `name: string`

              The name of the custom tool, used to identify it in tool calls.

            - `type: "custom" (default: "custom")`

              The type of the custom tool. Always `custom`.

              - `"custom"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

            - `async: optional boolean`

              Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

            - `defer_loading: optional boolean`

              Whether this tool should be deferred and discovered via tool search.

            - `description: optional string`

              Optional description of the custom tool, used to provide more context.

            - `format: optional CustomToolInputFormat`

              The input format for the custom tool. Default is unconstrained text.

              - `Text object { type }`

                Unconstrained free-form text.

                - `type: "text" (default: "text")`

                  Unconstrained text format. Always `text`.

                  - `"text"`

              - `Grammar object { definition, syntax, type }`

                A grammar defined by the user.

                - `definition: string`

                  The grammar definition.

                - `syntax: "lark" or "regex"`

                  The syntax of the grammar definition. One of `lark` or `regex`.

                  - `"lark"`

                  - `"regex"`

                - `type: "grammar" (default: "grammar")`

                  Grammar format. Always `grammar`.

                  - `"grammar"`

          - `Namespace object { description, name, tools, type }`

            Groups function/custom tools under a shared namespace.

            - `description: string`

              A description of the namespace shown to the model.

            - `name: string`

              The namespace name used in tool calls (for example, `crm`).

              `minLength: 1`

            - `tools: array of Function { name, type, allowed_callers, 6 more }  or Custom { name, type, allowed_callers, 4 more }`

              The function/custom tools available inside this namespace.

              `minItems: 1`

              - `Function object { name, type, allowed_callers, 6 more }`

                - `name: string`

                  `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

                - `type: "function" (default: "function")`

                  - `"function"`

                - `allowed_callers: optional array of "direct" or "programmatic" or null`

                  The tool invocation context(s).

                  `minItems: 1`

                  - `"direct"`

                  - `"programmatic"`

                - `async: optional boolean`

                  Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

                - `defer_loading: optional boolean`

                  Whether this function should be deferred and discovered via tool search.

                - `description: optional string or null`

                - `output_schema: optional map[unknown] or null`

                  A JSON Schema describing the JSON value encoded in string outputs for this function tool. This does not describe content-array outputs.

                - `parameters: optional unknown or null`

                - `strict: optional boolean or null`

                  Whether to enforce strict parameter validation. If omitted, Responses attempts to use strict validation when the schema is compatible, and falls back to non-strict validation otherwise.

              - `Custom object { name, type, allowed_callers, 4 more }`

                A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

                - `name: string`

                  The name of the custom tool, used to identify it in tool calls.

                - `type: "custom" (default: "custom")`

                  The type of the custom tool. Always `custom`.

                  - `"custom"`

                - `allowed_callers: optional array of "direct" or "programmatic" or null`

                  The tool invocation context(s).

                  `minItems: 1`

                  - `"direct"`

                  - `"programmatic"`

                - `async: optional boolean`

                  Whether the tool response can be returned asynchronously versus immediately returned on next response creation.

                - `defer_loading: optional boolean`

                  Whether this tool should be deferred and discovered via tool search.

                - `description: optional string`

                  Optional description of the custom tool, used to provide more context.

                - `format: optional CustomToolInputFormat`

                  The input format for the custom tool. Default is unconstrained text.

            - `type: "namespace" (default: "namespace")`

              The type of the tool. Always `namespace`.

              - `"namespace"`

          - `ToolSearch object { type, description, execution, parameters }`

            Hosted or BYOT tool search configuration for deferred tools.

            - `type: "tool_search" (default: "tool_search")`

              The type of the tool. Always `tool_search`.

              - `"tool_search"`

            - `description: optional string or null`

              Description shown to the model for a client-executed tool search tool.

            - `execution: optional "server" or "client"`

              Whether tool search is executed by the server or by the client.

              - `"server"`

              - `"client"`

            - `parameters: optional unknown or null`

              Parameter schema for a client-executed tool search tool.

          - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

            This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

            - `type: "web_search_preview" or "web_search_preview_2025_03_11" (default: "web_search_preview")`

              The type of the web search tool. One of `web_search_preview` or `web_search_preview_2025_03_11`.

              - `"web_search_preview"`

              - `"web_search_preview_2025_03_11"`

            - `search_content_types: optional array of "text" or "image"`

              Response only. Omit this field when using `web_search_preview` or `web_search_preview_2025_03_11`. To choose which content types to search, use `web_search`.

              - `"text"`

              - `"image"`

            - `search_context_size: optional "low" or "medium" or "high"`

              High level guidance for the amount of context window space to use for the search. One of `low`, `medium`, or `high`. `medium` is the default.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `user_location: optional object { type, city, country, 2 more }  or null`

              The approximate location of the user. If omitted or null, defaults to the United States. To avoid this fallback, pass `{"type": "approximate"}` without location fields. To localize results, provide the relevant location fields.

              - `type: "approximate" (default: "approximate")`

                The type of location approximation. Always `approximate`.

                - `"approximate"`

              - `city: optional string or null`

                Free text input for the city of the user, e.g. `San Francisco`.

              - `country: optional string or null`

                The two-letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1) of the user, e.g. `US`.

              - `region: optional string or null`

                Free text input for the region of the user, e.g. `California`.

              - `timezone: optional string or null`

                The [IANA timezone](https://timeapi.io/documentation/iana-timezones) of the user, e.g. `America/Los_Angeles`.

          - `ApplyPatch object { type, allowed_callers }`

            Allows the assistant to create, delete, or update files using unified diffs.

            - `type: "apply_patch" (default: "apply_patch")`

              The type of the tool. Always `apply_patch`.

              - `"apply_patch"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

          - `VideoRead object { execution, type }`

            Reads metadata, frames, and audio from video references in user messages. Supply this tool once. Set `execution` on the tool and each new reference to the same value. With `server`, supply a Files API `file_id` on the reference. The service performs reads and includes calls and their outputs in the response. With `client`, supply a local `video_id` and fulfill the returned calls.
            Hosted reads require unrestricted processing and cannot be combined with tools that require a client handoff. In the beta Responses API, hosted reads also cannot be combined with `multi_agent.enabled: true`. Both modes support response creation and compaction. Neither mode supports Conversations, signed assistant history, or input token counting. Background requests require `store: false` and inline history without `previous_response_id`.
            For client reads with `store: true`, send the matching tool outputs with `previous_response_id` set to the response that requested them. With stateless HTTP, replay prior input and response items in order before appending the tool outputs. For hosted replay, include the original video reference and completed calls with their matching results in order. On a WebSocket connection, use `previous_response_id` on that same connection to continue an unstored response.
            The combined inline image and audio data in `input`, including data URL prefixes and encoded bytes, must be less than 512 MiB per request.

            - `execution: "client" or "server"`

              Where to read the video source.

              - `"client"`

              - `"server"`

            - `type: "video_read" (default: "video_read")`

              The tool type. Always `video_read`.

              - `"video_read"`

        - `top_p: optional number (default: 1)`

          An alternative to temperature for nucleus sampling; 1.0 includes all tokens.

  - `error: EvalAPIError or null`

    An object representing an error response from the Eval API.

    - `code: string`

      The error code.

    - `message: string`

      The error message.

  - `eval_id: string`

    The identifier of the associated evaluation.

  - `metadata: Metadata or null`

    Set of 16 key-value pairs that can be attached to an object. This can be
    useful for storing additional information about the object in a structured
    format.

    Keys are strings with a maximum length of 64 characters. Values are strings
    with a maximum length of 512 characters.

  - `model: string or null`

    The model that is evaluated, if applicable.

  - `name: string or null`

    The name of the evaluation run.

  - `object: "eval.run" (default: "eval.run")`

    The type of the object. Always "eval.run".

    - `"eval.run"`

  - `per_model_usage: array of object { cached_tokens, completion_tokens, invocation_count, 3 more }  or null`

    Usage statistics for each model during the evaluation run.

    - `cached_tokens: integer`

      The number of tokens retrieved from cache.

    - `completion_tokens: integer`

      The number of completion tokens generated.

    - `invocation_count: integer`

      The number of invocations.

    - `model_name: string`

      The name of the model.

    - `prompt_tokens: integer`

      The number of prompt tokens used.

    - `total_tokens: integer`

      The total number of tokens used.

  - `per_testing_criteria_results: array of object { failed, passed, testing_criteria }  or null`

    Results per testing criteria applied during the evaluation run.

    - `failed: integer`

      Number of tests failed for this criteria.

    - `passed: integer`

      Number of tests passed for this criteria.

    - `testing_criteria: string`

      A description of the testing criteria.

  - `report_url: string`

    The URL to the rendered evaluation run report on the UI dashboard.

    `format: uri`

  - `result_counts: object { errored, failed, passed, total }`

    Counters summarizing the outcomes of the evaluation run.

    - `errored: integer`

      Number of output items that resulted in an error.

    - `failed: integer`

      Number of output items that failed to pass the evaluation.

    - `passed: integer`

      Number of output items that passed the evaluation.

    - `total: integer`

      Total number of executed output items.

  - `status: string`

    The status of the evaluation run.

# Output Items

## Get eval run output items

**get** `/evals/{eval_id}/runs/{run_id}/output_items`

Get a list of output items for an evaluation run.

The Evals API shut down on November 30, 2026.
[Migrate to Promptfoo](/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).

### Path Parameters

- `eval_id: string`

  The ID of the evaluation to retrieve runs for.

- `run_id: string`

  The ID of the run to retrieve output items for.

### Query Parameters

- `after: optional string`

  Identifier for the last output item from the previous pagination request.

- `limit: optional integer (default: 20)`

  Number of output items to retrieve.

- `order: optional "asc" or "desc" (default: "asc")`

  Sort order for output items by timestamp. Use `asc` for ascending order or `desc` for descending order. Defaults to `asc`.

  - `"asc"`

  - `"desc"`

- `status: optional "fail" or "pass"`

  Filter output items by status. Use `failed` to filter by failed output
  items or `pass` to filter by passed output items.

  - `"fail"`

  - `"pass"`

### Returns

- `data: array of object { id, created_at, datasource_item, 7 more }`

  An array of eval run output item objects.

  - `id: string`

    Unique identifier for the evaluation run output item.

  - `created_at: integer`

    Unix timestamp (in seconds) when the evaluation run was created.

    `format: unixtime`

  - `datasource_item: map[unknown]`

    Details of the input data source item.

  - `datasource_item_id: integer`

    The identifier for the data source item.

  - `eval_id: string`

    The identifier of the evaluation group.

  - `object: "eval.run.output_item" (default: "eval.run.output_item")`

    The type of the object. Always "eval.run.output_item".

    - `"eval.run.output_item"`

  - `results: array of object { name, passed, score, 2 more }`

    A list of grader results for this output item.

    - `name: string`

      The name of the grader.

    - `passed: boolean`

      Whether the grader considered the output a pass.

    - `score: number`

      The numeric score produced by the grader.

    - `sample: optional map[unknown] or null`

      Optional sample or intermediate data produced by the grader.

    - `type: optional string`

      The grader type (for example, "string-check-grader").

  - `run_id: string`

    The identifier of the evaluation run associated with this output item.

  - `sample: object { error, finish_reason, input, 7 more }`

    A sample containing the input and output of the evaluation run.

    - `error: EvalAPIError or null`

      An object representing an error response from the Eval API.

      - `code: string`

        The error code.

      - `message: string`

        The error message.

    - `finish_reason: string`

      The reason why the sample generation was finished.

    - `input: array of object { content, role }`

      An array of input messages.

      - `content: string`

        The content of the message.

      - `role: string`

        The role of the message sender (e.g., system, user, developer).

    - `max_completion_tokens: integer`

      The maximum number of tokens allowed for completion.

    - `model: string`

      The model used for generating the sample.

    - `output: array of object { content, role }`

      An array of output messages.

      - `content: optional string`

        The content of the message.

      - `role: optional string`

        The role of the message (e.g. "system", "assistant", "user").

    - `seed: integer`

      The seed used for generating the sample.

    - `temperature: number`

      The sampling temperature used.

    - `top_p: number`

      The top_p value used for sampling.

    - `usage: object { cached_tokens, completion_tokens, prompt_tokens, total_tokens }`

      Token usage details for the sample.

      - `cached_tokens: integer`

        The number of tokens retrieved from cache.

      - `completion_tokens: integer`

        The number of completion tokens generated.

      - `prompt_tokens: integer`

        The number of prompt tokens used.

      - `total_tokens: integer`

        The total number of tokens used.

  - `status: string`

    The status of the evaluation run.

- `first_id: string`

  The identifier of the first eval run output item in the data array.

- `has_more: boolean`

  Indicates whether there are more eval run output items available.

- `last_id: string`

  The identifier of the last eval run output item in the data array.

- `object: "list" (default: "list")`

  The type of this object. It is always set to "list".

  - `"list"`

## Get an output item of an eval run

**get** `/evals/{eval_id}/runs/{run_id}/output_items/{output_item_id}`

Get an evaluation run output item by ID.

The Evals API shut down on November 30, 2026.
[Migrate to Promptfoo](/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).

### Path Parameters

- `eval_id: string`

  The ID of the evaluation to retrieve runs for.

- `run_id: string`

  The ID of the run to retrieve.

- `output_item_id: string`

  The ID of the output item to retrieve.

### Returns

- `id: string`

  Unique identifier for the evaluation run output item.

- `created_at: integer`

  Unix timestamp (in seconds) when the evaluation run was created.

  `format: unixtime`

- `datasource_item: map[unknown]`

  Details of the input data source item.

- `datasource_item_id: integer`

  The identifier for the data source item.

- `eval_id: string`

  The identifier of the evaluation group.

- `object: "eval.run.output_item" (default: "eval.run.output_item")`

  The type of the object. Always "eval.run.output_item".

  - `"eval.run.output_item"`

- `results: array of object { name, passed, score, 2 more }`

  A list of grader results for this output item.

  - `name: string`

    The name of the grader.

  - `passed: boolean`

    Whether the grader considered the output a pass.

  - `score: number`

    The numeric score produced by the grader.

  - `sample: optional map[unknown] or null`

    Optional sample or intermediate data produced by the grader.

  - `type: optional string`

    The grader type (for example, "string-check-grader").

- `run_id: string`

  The identifier of the evaluation run associated with this output item.

- `sample: object { error, finish_reason, input, 7 more }`

  A sample containing the input and output of the evaluation run.

  - `error: EvalAPIError or null`

    An object representing an error response from the Eval API.

    - `code: string`

      The error code.

    - `message: string`

      The error message.

  - `finish_reason: string`

    The reason why the sample generation was finished.

  - `input: array of object { content, role }`

    An array of input messages.

    - `content: string`

      The content of the message.

    - `role: string`

      The role of the message sender (e.g., system, user, developer).

  - `max_completion_tokens: integer`

    The maximum number of tokens allowed for completion.

  - `model: string`

    The model used for generating the sample.

  - `output: array of object { content, role }`

    An array of output messages.

    - `content: optional string`

      The content of the message.

    - `role: optional string`

      The role of the message (e.g. "system", "assistant", "user").

  - `seed: integer`

    The seed used for generating the sample.

  - `temperature: number`

    The sampling temperature used.

  - `top_p: number`

    The top_p value used for sampling.

  - `usage: object { cached_tokens, completion_tokens, prompt_tokens, total_tokens }`

    Token usage details for the sample.

    - `cached_tokens: integer`

      The number of tokens retrieved from cache.

    - `completion_tokens: integer`

      The number of completion tokens generated.

    - `prompt_tokens: integer`

      The number of prompt tokens used.

    - `total_tokens: integer`

      The total number of tokens used.

- `status: string`

  The status of the evaluation run.

## Domain Types

### Output Item List Response

- `OutputItemListResponse object { id, created_at, datasource_item, 7 more }`

  A schema representing an evaluation run output item.

  - `id: string`

    Unique identifier for the evaluation run output item.

  - `created_at: integer`

    Unix timestamp (in seconds) when the evaluation run was created.

    `format: unixtime`

  - `datasource_item: map[unknown]`

    Details of the input data source item.

  - `datasource_item_id: integer`

    The identifier for the data source item.

  - `eval_id: string`

    The identifier of the evaluation group.

  - `object: "eval.run.output_item" (default: "eval.run.output_item")`

    The type of the object. Always "eval.run.output_item".

    - `"eval.run.output_item"`

  - `results: array of object { name, passed, score, 2 more }`

    A list of grader results for this output item.

    - `name: string`

      The name of the grader.

    - `passed: boolean`

      Whether the grader considered the output a pass.

    - `score: number`

      The numeric score produced by the grader.

    - `sample: optional map[unknown] or null`

      Optional sample or intermediate data produced by the grader.

    - `type: optional string`

      The grader type (for example, "string-check-grader").

  - `run_id: string`

    The identifier of the evaluation run associated with this output item.

  - `sample: object { error, finish_reason, input, 7 more }`

    A sample containing the input and output of the evaluation run.

    - `error: EvalAPIError or null`

      An object representing an error response from the Eval API.

      - `code: string`

        The error code.

      - `message: string`

        The error message.

    - `finish_reason: string`

      The reason why the sample generation was finished.

    - `input: array of object { content, role }`

      An array of input messages.

      - `content: string`

        The content of the message.

      - `role: string`

        The role of the message sender (e.g., system, user, developer).

    - `max_completion_tokens: integer`

      The maximum number of tokens allowed for completion.

    - `model: string`

      The model used for generating the sample.

    - `output: array of object { content, role }`

      An array of output messages.

      - `content: optional string`

        The content of the message.

      - `role: optional string`

        The role of the message (e.g. "system", "assistant", "user").

    - `seed: integer`

      The seed used for generating the sample.

    - `temperature: number`

      The sampling temperature used.

    - `top_p: number`

      The top_p value used for sampling.

    - `usage: object { cached_tokens, completion_tokens, prompt_tokens, total_tokens }`

      Token usage details for the sample.

      - `cached_tokens: integer`

        The number of tokens retrieved from cache.

      - `completion_tokens: integer`

        The number of completion tokens generated.

      - `prompt_tokens: integer`

        The number of prompt tokens used.

      - `total_tokens: integer`

        The total number of tokens used.

  - `status: string`

    The status of the evaluation run.

### Output Item Retrieve Response

- `OutputItemRetrieveResponse object { id, created_at, datasource_item, 7 more }`

  A schema representing an evaluation run output item.

  - `id: string`

    Unique identifier for the evaluation run output item.

  - `created_at: integer`

    Unix timestamp (in seconds) when the evaluation run was created.

    `format: unixtime`

  - `datasource_item: map[unknown]`

    Details of the input data source item.

  - `datasource_item_id: integer`

    The identifier for the data source item.

  - `eval_id: string`

    The identifier of the evaluation group.

  - `object: "eval.run.output_item" (default: "eval.run.output_item")`

    The type of the object. Always "eval.run.output_item".

    - `"eval.run.output_item"`

  - `results: array of object { name, passed, score, 2 more }`

    A list of grader results for this output item.

    - `name: string`

      The name of the grader.

    - `passed: boolean`

      Whether the grader considered the output a pass.

    - `score: number`

      The numeric score produced by the grader.

    - `sample: optional map[unknown] or null`

      Optional sample or intermediate data produced by the grader.

    - `type: optional string`

      The grader type (for example, "string-check-grader").

  - `run_id: string`

    The identifier of the evaluation run associated with this output item.

  - `sample: object { error, finish_reason, input, 7 more }`

    A sample containing the input and output of the evaluation run.

    - `error: EvalAPIError or null`

      An object representing an error response from the Eval API.

      - `code: string`

        The error code.

      - `message: string`

        The error message.

    - `finish_reason: string`

      The reason why the sample generation was finished.

    - `input: array of object { content, role }`

      An array of input messages.

      - `content: string`

        The content of the message.

      - `role: string`

        The role of the message sender (e.g., system, user, developer).

    - `max_completion_tokens: integer`

      The maximum number of tokens allowed for completion.

    - `model: string`

      The model used for generating the sample.

    - `output: array of object { content, role }`

      An array of output messages.

      - `content: optional string`

        The content of the message.

      - `role: optional string`

        The role of the message (e.g. "system", "assistant", "user").

    - `seed: integer`

      The seed used for generating the sample.

    - `temperature: number`

      The sampling temperature used.

    - `top_p: number`

      The top_p value used for sampling.

    - `usage: object { cached_tokens, completion_tokens, prompt_tokens, total_tokens }`

      Token usage details for the sample.

      - `cached_tokens: integer`

        The number of tokens retrieved from cache.

      - `completion_tokens: integer`

        The number of completion tokens generated.

      - `prompt_tokens: integer`

        The number of prompt tokens used.

      - `total_tokens: integer`

        The total number of tokens used.

  - `status: string`

    The status of the evaluation run.
