## Compact conversation

**post** `/responses/compact?beta=true`

Compact a conversation. Returns a compacted response object.

Learn when and how to compact long-running conversations in the [conversation state guide](/api/docs/guides/conversation-state#managing-the-context-window). For ZDR-compatible compaction details, see [Compaction (advanced)](/api/docs/guides/conversation-state#compaction-advanced).

### Header Parameters

- `"openai-beta": optional array of "responses_multi_agent=v1"`

  - `"responses_multi_agent=v1"`

### Body Parameters

Content type: `application/json`

- `model: "gpt-6-astra" or "gpt-6.2-astra" or "gpt-6.3-astra" or 121 more or string or null`

  Model ID used to generate the response, like `gpt-6.3-astra`. OpenAI offers a wide range of models with different capabilities, performance characteristics, and price points. Refer to the [model guide](/api/docs/models) to browse and compare available models.

  The Daybreak Blue and Daybreak Red latest aliases are deprecated. For
  organizations with an approved exception, retirement is scheduled for 2026-12-14. Use a
  supported explicit model ID available to your project. For response creation requests, choose
  an access_programs.cyber value compatible with the model and your approved access. See
  https://developers.openai.com/api/docs/guides/daybreak.

  - `"gpt-6-astra" or "gpt-6.2-astra" or "gpt-6.3-astra" or 121 more`

    Model ID used to generate the response, like `gpt-6.3-astra`. OpenAI offers a wide range of models with different capabilities, performance characteristics, and price points. Refer to the [model guide](/api/docs/models) to browse and compare available models.

    The Daybreak Blue and Daybreak Red latest aliases are deprecated. For
    organizations with an approved exception, retirement is scheduled for 2026-12-14. Use a
    supported explicit model ID available to your project. For response creation requests, choose
    an access_programs.cyber value compatible with the model and your approved access. See
    https://developers.openai.com/api/docs/guides/daybreak.

    - `"gpt-6-astra"`

    - `"gpt-6.2-astra"`

    - `"gpt-6.3-astra"`

    - `"gpt-6.1-sol"`

    - `"gpt-6.2-sol"`

    - `"gpt-6.1-terra"`

    - `"gpt-6-sol"`

    - `"gpt-6-luna"`

    - `"gpt-5.6-sol"`

    - `"gpt-5.6-terra"`

    - `"gpt-5.6-luna"`

    - `"gpt-5.5"`

    - `"gpt-5.5-2026-04-23"`

    - `"gpt-5.4"`

    - `"gpt-5.4-mini"`

    - `"gpt-5.4-nano"`

    - `"gpt-5.4-mini-2026-03-17"`

    - `"gpt-5.4-nano-2026-03-17"`

    - `"gpt-5.3-chat-latest"`

    - `"gpt-5.2"`

    - `"gpt-5.2-2025-12-11"`

    - `"gpt-5.2-chat-latest"`

    - `"gpt-5.2-pro"`

    - `"gpt-5.2-pro-2025-12-11"`

    - `"gpt-5.1"`

    - `"gpt-5.1-2025-11-13"`

    - `"gpt-5.1-codex"`

    - `"gpt-5.1-mini"`

    - `"gpt-5.1-chat-latest"`

    - `"gpt-5"`

    - `"gpt-5-mini"`

    - `"gpt-5-nano"`

    - `"gpt-5-2025-08-07"`

    - `"gpt-5-mini-2025-08-07"`

    - `"gpt-5-nano-2025-08-07"`

    - `"gpt-5-chat-latest"`

    - `"gpt-4.1"`

    - `"gpt-4.1-mini"`

    - `"gpt-4.1-nano"`

    - `"gpt-4.1-2025-04-14"`

    - `"gpt-4.1-mini-2025-04-14"`

    - `"gpt-4.1-nano-2025-04-14"`

    - `"o4-mini"`

    - `"o4-mini-2025-04-16"`

    - `"o3"`

    - `"o3-2025-04-16"`

    - `"o3-mini"`

    - `"o3-mini-2025-01-31"`

    - `"o1"`

    - `"o1-2024-12-17"`

    - `"o1-preview"`

    - `"o1-preview-2024-09-12"`

    - `"o1-mini"`

    - `"o1-mini-2024-09-12"`

    - `"gpt-4o"`

    - `"gpt-4o-2024-11-20"`

    - `"gpt-4o-2024-08-06"`

    - `"gpt-4o-2024-05-13"`

    - `"gpt-audio-mini"`

    - `"gpt-audio-mini-2025-12-15"`

    - `"gpt-4o-audio-preview"`

    - `"gpt-4o-audio-preview-2024-10-01"`

    - `"gpt-4o-audio-preview-2024-12-17"`

    - `"gpt-4o-audio-preview-2025-06-03"`

    - `"gpt-4o-mini-audio-preview"`

    - `"gpt-4o-mini-audio-preview-2024-12-17"`

    - `"gpt-4o-search-preview"`

    - `"gpt-4o-mini-search-preview"`

    - `"gpt-4o-search-preview-2025-03-11"`

    - `"gpt-4o-mini-search-preview-2025-03-11"`

    - `"chatgpt-4o-latest"`

    - `"codex-mini-latest"`

    - `"gpt-4o-mini"`

    - `"gpt-4o-mini-2024-07-18"`

    - `"gpt-4-turbo"`

    - `"gpt-4-turbo-2024-04-09"`

    - `"gpt-4-0125-preview"`

    - `"gpt-4-turbo-preview"`

    - `"gpt-4-1106-preview"`

    - `"gpt-4-vision-preview"`

    - `"gpt-4"`

    - `"gpt-4-0314"`

    - `"gpt-4-0613"`

    - `"gpt-4-32k"`

    - `"gpt-4-32k-0314"`

    - `"gpt-4-32k-0613"`

    - `"gpt-3.5-turbo"`

    - `"gpt-3.5-turbo-16k"`

    - `"gpt-3.5-turbo-0301"`

    - `"gpt-3.5-turbo-0613"`

    - `"gpt-3.5-turbo-1106"`

    - `"gpt-3.5-turbo-0125"`

    - `"gpt-3.5-turbo-16k-0613"`

    - `"o1-pro"`

    - `"o1-pro-2025-03-19"`

    - `"o3-pro"`

    - `"o3-pro-2025-06-10"`

    - `"o3-deep-research"`

    - `"o3-deep-research-2025-06-26"`

    - `"o4-mini-deep-research"`

    - `"o4-mini-deep-research-2025-06-26"`

    - `"computer-use-preview"`

    - `"computer-use-preview-2025-03-11"`

    - `"gpt-5.5-pro"`

    - `"gpt-5.5-pro-2026-04-23"`

    - `"gpt-5-codex"`

    - `"gpt-5-pro"`

    - `"gpt-5-pro-2025-10-06"`

    - `"gpt-5.1-codex-max"`

    - `"gpt-daybreak-blue-latest"`

    - `"gpt-daybreak-red-latest"`

    - `"gpt-5.6-cyber"`

    - `"gpt-6-cyber"`

    - `"gpt-rosalind-research"`

    - `"gpt-6-rosalind"`

    - `"gpt-6.2-astra-law"`

    - `"gpt-6.3-astra-law"`

    - `"gpt-6-astra-healthcare"`

    - `"gpt-6.1-sol-healthcare"`

    - `"gpt-6.2-astra-healthcare"`

    - `"gpt-6.2-sol-healthcare"`

    - `"gpt-6.3-astra-healthcare"`

    - `"gpt-6.1-terra-healthcare"`

    - `"gpt-6-luna-healthcare"`

  - `string`

- `image: optional object { context_compression }`

  Request level image options.

  - `context_compression: optional "auto" or "enabled" or "disabled"`

    Controls image context compression. The default, `auto`, depends on the model, transport, and input. WebSocket and HTTP requests can represent the same tool images differently, reducing prompt cache reuse. When replaying history with the same model, pass the `enabled` or `disabled` value from the earlier response's `image.context_compression` field, if present. Models that don't support compression reject `enabled`.

    - `"auto"`

    - `"enabled"`

    - `"disabled"`

- `input: optional string or BetaResponseInput or array of BetaResponseMediaInputItem or null`

  The input items to compact.

  - `TextInput = string`

  - `BetaResponseInput = array of BetaEasyInputMessage or Message { content, role, agent, 2 more }  or BetaResponseOutputMessage or 35 more`

    - `BetaEasyInputMessage object { content, role, phase, type }`

      A message input to the model with a role indicating instruction following
      hierarchy. Instructions given with the `developer` or `system` role take
      precedence over instructions given with the `user` role. Messages with the
      `assistant` role are presumed to have been generated by the model in previous
      interactions.

      - `content: string or BetaResponseInputMessageContentList`

        Text, image, or file input to the model, used to generate a response.
        Can also contain previous assistant responses.

        - `TextInput = string`

          A text input to the model.

        - `BetaResponseInputMessageContentList = array of BetaResponseInputContent`

          A list of one or many input items to the model, containing different content
          types.

          - `BetaResponseInputText object { text, type, prompt_cache_breakpoint }`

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

          - `BetaResponseInputImage object { detail, type, file_id, 2 more }`

            An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

            - `detail: BetaImageDetail`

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

          - `BetaResponseInputFile object { type, detail, file_data, 4 more }`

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
        For models like `gpt-5.3-codex` and beyond, when sending follow-up requests, preserve and resend
        phase on all assistant messages — dropping it can degrade performance. Not used for user messages.

        - `"commentary"`

        - `"final_answer"`

      - `type: optional "message"`

        The type of the message input. Always `message`.

        - `"message"`

    - `Message object { content, role, agent, 2 more }`

      A message input to the model with a role indicating instruction following
      hierarchy. Instructions given with the `developer` or `system` role take
      precedence over instructions given with the `user` role.

      - `content: BetaResponseInputMessageContentList`

        A list of one or many input items to the model, containing different content
        types.

      - `role: "user" or "system" or "developer"`

        The role of the message input. One of `user`, `system`, or `developer`.

        - `"user"`

        - `"system"`

        - `"developer"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `status: optional "in_progress" or "completed" or "incomplete"`

        The status of item. One of `in_progress`, `completed`, or
        `incomplete`. Populated when items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

      - `type: optional "message"`

        The type of the message input. Always set to `message`.

        - `"message"`

    - `BetaResponseOutputMessage object { id, content, role, 4 more }`

      An output message from the model.

      - `id: string`

        The unique ID of the output message.

      - `content: array of BetaResponseOutputText or BetaResponseOutputRefusal`

        The content of the output message.

        - `BetaResponseOutputText object { annotations, logprobs, text, type }`

          A text output from the model.

          - `annotations: array of FileCitation { file_id, filename, index, type }  or URLCitation { end_index, start_index, title, 2 more }  or ContainerFileCitation { container_id, end_index, file_id, 3 more }  or FilePath { file_id, index, type }`

            The annotations of the text output.

            - `FileCitation object { file_id, filename, index, type }`

              A citation to a file.

              - `file_id: string`

                The ID of the file.

              - `filename: string`

                The filename of the file cited.

              - `index: integer`

                The index in the output text at which to insert the file citation.

              - `type: "file_citation" (default: "file_citation")`

                The type of the file citation. Always `file_citation`.

                - `"file_citation"`

            - `URLCitation object { end_index, start_index, title, 2 more }`

              A citation for a web resource used to generate a model response.

              - `end_index: integer`

                The index of the last character of the URL citation in the message.

              - `start_index: integer`

                The index of the first character of the URL citation in the message.

              - `title: string`

                The title of the web resource.

              - `type: "url_citation" (default: "url_citation")`

                The type of the URL citation. Always `url_citation`.

                - `"url_citation"`

              - `url: string`

                The URL of the web resource.

                `format: uri`

            - `ContainerFileCitation object { container_id, end_index, file_id, 3 more }`

              A citation for a container file used to generate a model response.

              - `container_id: string`

                The ID of the container file.

              - `end_index: integer`

                The index of the last character of the container file citation in the message.

              - `file_id: string`

                The ID of the file.

              - `filename: string`

                The filename of the container file cited.

              - `start_index: integer`

                The index of the first character of the container file citation in the message.

              - `type: "container_file_citation" (default: "container_file_citation")`

                The type of the container file citation. Always `container_file_citation`.

                - `"container_file_citation"`

            - `FilePath object { file_id, index, type }`

              A path to a file.

              - `file_id: string`

                The ID of the file.

              - `index: integer`

                The index of the file in the list of files.

              - `type: "file_path"`

                The type of the file path. Always `file_path`.

                - `"file_path"`

          - `logprobs: array of object { token, bytes, logprob, top_logprobs }`

            - `token: string`

            - `bytes: array of number`

            - `logprob: number`

            - `top_logprobs: array of object { token, bytes, logprob }`

              - `token: string`

              - `bytes: array of number`

              - `logprob: number`

          - `text: string`

            The text output from the model.

          - `type: "output_text" (default: "output_text")`

            The type of the output text. Always `output_text`.

            - `"output_text"`

        - `BetaResponseOutputRefusal object { refusal, type }`

          A refusal from the model.

          - `refusal: string`

            The refusal explanation from the model.

          - `type: "refusal" (default: "refusal")`

            The type of the refusal. Always `refusal`.

            - `"refusal"`

      - `role: "assistant"`

        The role of the output message. Always `assistant`.

        - `"assistant"`

      - `status: "in_progress" or "completed" or "incomplete"`

        The status of the message input. One of `in_progress`, `completed`, or
        `incomplete`. Populated when input items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

      - `type: "message"`

        The type of the output message. Always `message`.

        - `"message"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `phase: optional "commentary" or "final_answer" or null`

        Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`).
        For models like `gpt-5.3-codex` and beyond, when sending follow-up requests, preserve and resend
        phase on all assistant messages — dropping it can degrade performance. Not used for user messages.

        - `"commentary"`

        - `"final_answer"`

    - `FileSearchCall object { id, queries, status, 3 more }`

      The results of a file search tool call. See the
      [file search guide](/api/docs/guides/tools-file-search) for more information.

      - `id: string`

        The unique ID of the file search tool call.

      - `queries: array of string`

        The queries used to search for files.

      - `status: "in_progress" or "searching" or "completed" or 2 more`

        The status of the file search tool call. One of `in_progress`,
        `searching`, `incomplete` or `failed`,

        - `"in_progress"`

        - `"searching"`

        - `"completed"`

        - `"incomplete"`

        - `"failed"`

      - `type: "file_search_call"`

        The type of the file search tool call. Always `file_search_call`.

        - `"file_search_call"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `results: optional array of object { attributes, file_id, filename, 2 more }  or null`

        The results of the file search tool call.

        - `attributes: optional map[string or number or boolean] or null`

          Set of 16 key-value pairs that can be attached to an object. This can be
          useful for storing additional information about the object in a structured
          format, and querying for objects via API or the dashboard. Keys are strings
          with a maximum length of 64 characters. Values are strings with a maximum
          length of 512 characters, booleans, or numbers.

          - `string`

            `maxLength: 512`

          - `number`

          - `boolean`

        - `file_id: optional string`

          The unique ID of the file.

        - `filename: optional string`

          The name of the file.

        - `score: optional number`

          The relevance score of the file - a value between 0 and 1.

          `format: float`

        - `text: optional string`

          The text that was retrieved from the file.

    - `ComputerCall object { id, call_id, pending_safety_checks, 5 more }`

      A tool call to a computer use tool. See the
      [computer use guide](/api/docs/guides/tools-computer-use) for more information.

      - `id: string`

        The unique ID of the computer call.

      - `call_id: string`

        An identifier used when responding to the tool call with output.

      - `pending_safety_checks: array of object { id, code, message }`

        The pending safety checks for the computer call.

        - `id: string`

          The ID of the pending safety check.

        - `code: optional string or null`

          The type of the pending safety check.

        - `message: optional string or null`

          Details about the pending safety check.

      - `status: "in_progress" or "completed" or "incomplete"`

        The status of the item. One of `in_progress`, `completed`, or
        `incomplete`. Populated when items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

      - `type: "computer_call" (default: "computer_call")`

        The type of the computer call. Always `computer_call`.

        - `"computer_call"`

      - `action: optional BetaComputerAction`

        A click action.

        - `Click object { button, type, x, 2 more }`

          A click action.

          - `button: "left" or "right" or "wheel" or 2 more`

            Indicates which mouse button was pressed during the click. One of `left`, `right`, `wheel`, `back`, or `forward`.

            - `"left"`

            - `"right"`

            - `"wheel"`

            - `"back"`

            - `"forward"`

          - `type: "click" (default: "click")`

            Specifies the event type. For a click action, this property is always `click`.

            - `"click"`

          - `x: integer`

            The x-coordinate where the click occurred.

          - `y: integer`

            The y-coordinate where the click occurred.

          - `keys: optional array of string or null`

            The keys being held while clicking.

        - `DoubleClick object { keys, type, x, y }`

          A double click action.

          - `keys: array of string or null`

            The keys being held while double-clicking.

          - `type: "double_click" (default: "double_click")`

            Specifies the event type. For a double click action, this property is always set to `double_click`.

            - `"double_click"`

          - `x: integer`

            The x-coordinate where the double click occurred.

          - `y: integer`

            The y-coordinate where the double click occurred.

        - `Drag object { path, type, keys }`

          A drag action.

          - `path: array of object { x, y }`

            An array of coordinates representing the path of the drag action. Coordinates will appear as an array of objects, eg

            ```
            [
              { x: 100, y: 200 },
              { x: 200, y: 300 }
            ]
            ```

            - `x: integer`

              The x-coordinate.

            - `y: integer`

              The y-coordinate.

          - `type: "drag" (default: "drag")`

            Specifies the event type. For a drag action, this property is always set to `drag`.

            - `"drag"`

          - `keys: optional array of string or null`

            The keys being held while dragging the mouse.

        - `Keypress object { keys, type }`

          A collection of keypresses the model would like to perform.

          - `keys: array of string`

            The combination of keys the model is requesting to be pressed. This is an array of strings, each representing a key.

          - `type: "keypress" (default: "keypress")`

            Specifies the event type. For a keypress action, this property is always set to `keypress`.

            - `"keypress"`

        - `Move object { type, x, y, keys }`

          A mouse move action.

          - `type: "move" (default: "move")`

            Specifies the event type. For a move action, this property is always set to `move`.

            - `"move"`

          - `x: integer`

            The x-coordinate to move to.

          - `y: integer`

            The y-coordinate to move to.

          - `keys: optional array of string or null`

            The keys being held while moving the mouse.

        - `Screenshot object { type }`

          A screenshot action.

          - `type: "screenshot" (default: "screenshot")`

            Specifies the event type. For a screenshot action, this property is always set to `screenshot`.

            - `"screenshot"`

        - `Scroll object { scroll_x, scroll_y, type, 3 more }`

          A scroll action.

          - `scroll_x: integer`

            The horizontal scroll distance.

          - `scroll_y: integer`

            The vertical scroll distance.

          - `type: "scroll" (default: "scroll")`

            Specifies the event type. For a scroll action, this property is always set to `scroll`.

            - `"scroll"`

          - `x: integer`

            The x-coordinate where the scroll occurred.

          - `y: integer`

            The y-coordinate where the scroll occurred.

          - `keys: optional array of string or null`

            The keys being held while scrolling.

        - `Type object { text, type }`

          An action to type in text.

          - `text: string`

            The text to type.

          - `type: "type" (default: "type")`

            Specifies the event type. For a type action, this property is always set to `type`.

            - `"type"`

        - `Wait object { type }`

          A wait action.

          - `type: "wait" (default: "wait")`

            Specifies the event type. For a wait action, this property is always set to `wait`.

            - `"wait"`

      - `actions: optional BetaComputerActionList`

        Flattened batched actions for `computer_use`. Each action includes an
        `type` discriminator and action-specific fields.

        - `Click object { button, type, x, 2 more }`

          A click action.

        - `DoubleClick object { keys, type, x, y }`

          A double click action.

        - `Drag object { path, type, keys }`

          A drag action.

        - `Keypress object { keys, type }`

          A collection of keypresses the model would like to perform.

        - `Move object { type, x, y, keys }`

          A mouse move action.

        - `Screenshot object { type }`

          A screenshot action.

        - `Scroll object { scroll_x, scroll_y, type, 3 more }`

          A scroll action.

        - `Type object { text, type }`

          An action to type in text.

        - `Wait object { type }`

          A wait action.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ComputerCallOutput object { call_id, output, type, 4 more }`

      The output of a computer tool call.

      - `call_id: string`

        The ID of the computer tool call that produced the output.

        `minLength: 1`, `maxLength: 64`

      - `output: BetaResponseComputerToolCallOutputScreenshot`

        A computer screenshot image used with the computer use tool.

        - `type: "computer_screenshot" (default: "computer_screenshot")`

          Specifies the event type. For a computer screenshot, this property is
          always set to `computer_screenshot`.

          - `"computer_screenshot"`

        - `file_id: optional string`

          The identifier of an uploaded file that contains the screenshot.

        - `image_url: optional string`

          The URL of the screenshot image.

          `format: uri`

      - `type: "computer_call_output" (default: "computer_call_output")`

        The type of the computer tool call output. Always `computer_call_output`.

        - `"computer_call_output"`

      - `id: optional string or null`

        The ID of the computer tool call output.

      - `acknowledged_safety_checks: optional array of object { id, code, message }  or null`

        The safety checks reported by the API that have been acknowledged by the developer.

        - `id: string`

          The ID of the pending safety check.

        - `code: optional string or null`

          The type of the pending safety check.

        - `message: optional string or null`

          Details about the pending safety check.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `status: optional "in_progress" or "completed" or "incomplete" or null`

        The status of the message input. One of `in_progress`, `completed`, or `incomplete`. Populated when input items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `WebSearchCall object { id, status, type, 3 more }`

      The results of a web search tool call. See the
      [web search guide](/api/docs/guides/tools-web-search) for more information.

      - `id: string`

        The unique ID of the web search tool call.

      - `status: "in_progress" or "searching" or "completed" or 2 more`

        The status of the web search tool call.

        - `"in_progress"`

        - `"searching"`

        - `"completed"`

        - `"failed"`

        - `"incomplete"`

      - `type: "web_search_call"`

        The type of the web search tool call. Always `web_search_call`.

        - `"web_search_call"`

      - `action: optional Search { type, queries, query, sources }  or OpenPage { type, url }  or FindInPage { pattern, type, url }`

        An object describing the specific action taken in this web search call.
        Includes details on how the model used the web (search, open_page, find_in_page).

        - `Search object { type, queries, query, sources }`

          Action type "search" - Performs a web search query.

          - `type: "search"`

            The action type.

            - `"search"`

          - `queries: optional array of string`

            The search queries.

          - `query: optional string`

            The search query.

          - `sources: optional array of object { type, url }`

            The sources used in the search.

            - `type: "url"`

              The type of source. Always `url`.

              - `"url"`

            - `url: string`

              The URL of the source.

              `format: uri`

        - `OpenPage object { type, url }`

          Action type "open_page" - Opens a specific URL from search results.

          - `type: "open_page"`

            The action type.

            - `"open_page"`

          - `url: optional string or null`

            The URL opened by the model.

            `format: uri`

        - `FindInPage object { pattern, type, url }`

          Action type "find_in_page": Searches for a pattern within a loaded page.

          - `pattern: string`

            The pattern or text to search for within the page.

          - `type: "find_in_page"`

            The action type.

            - `"find_in_page"`

          - `url: optional string or null`

            The URL of the page searched for the pattern, when available.

            `format: uri`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `results: optional array of TextResult { type, snippet, title, url }  or ImageResult { caption, image_url, source_website_url, 6 more }  or null`

        - `TextResult object { type, snippet, title, url }`

          - `type: "text_result" (default: "text_result")`

            - `"text_result"`

          - `snippet: optional string`

            The snippet of the webpage result.

          - `title: optional string`

            The title of the webpage result.

          - `url: optional string`

            The URL of the webpage result.

            `format: uri`

        - `ImageResult object { caption, image_url, source_website_url, 6 more }`

          - `caption: string or null`

            An optional caption describing the image result.

          - `image_url: string`

            The canonical image URL for the result.

            `format: uri`

          - `source_website_url: string`

            The source website that published the image.

            `format: uri`

          - `thumbnail_url: string or null`

            An optional thumbnail URL for the image result.

            `format: uri`

          - `type: "image_result" (default: "image_result")`

            The result type. Always `image_result`.

            - `"image_result"`

          - `image_height: optional integer`

            Indexed original image height in pixels, when available. May differ from the current asset.

          - `image_width: optional integer`

            Indexed original image width in pixels, when available. May differ from the current asset.

          - `thumbnail_height: optional integer`

            Indexed thumbnail height in pixels, when available. May differ from the current asset.

          - `thumbnail_width: optional integer`

            Indexed thumbnail width in pixels, when available. May differ from the current asset.

    - `FunctionCall object { arguments, call_id, name, 7 more }`

      A tool call to run a function. See the
      [function calling guide](/api/docs/guides/function-calling) for more information.

      - `arguments: string`

        A JSON string of the arguments to pass to the function.

      - `call_id: string`

        The unique ID of the function tool call generated by the model.

      - `name: string`

        The name of the function to run.

      - `type: "function_call"`

        The type of the function tool call. Always `function_call`.

        - `"function_call"`

      - `id: optional string`

        The unique ID of the function tool call.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `async: optional boolean`

        Whether the function tool call runs asynchronously.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

          - `type: "program" (default: "program")`

            - `"program"`

      - `namespace: optional string`

        The namespace of the function to run.

      - `status: optional "in_progress" or "completed" or "incomplete"`

        The status of the item. One of `in_progress`, `completed`, or
        `incomplete`. Populated when items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `FunctionCallOutput object { output, type, id, 6 more }`

      The output of a function tool call.

      - `output: string or array of BetaResponseInputTextContent or BetaResponseInputImageContent or BetaResponseInputFileContent`

        Text, image, or file output of the function tool call.

        - `string`

          A JSON string of the output of the function tool call.

          `maxLength: 10485760`

        - `array of BetaResponseInputTextContent or BetaResponseInputImageContent or BetaResponseInputFileContent`

          An array of content outputs (text, image, file) for the function tool call.

          - `BetaResponseInputTextContent object { text, type, prompt_cache_breakpoint }`

            A text input to the model.

            - `text: string`

              The text input to the model.

              `maxLength: 10485760`

            - `type: "input_text" (default: "input_text")`

              The type of the input item. Always `input_text`.

              - `"input_text"`

            - `prompt_cache_breakpoint: optional object { mode, ttl }  or null`

              Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

              - `mode: "explicit" (default: "explicit")`

                The breakpoint mode. Always `explicit`.

                - `"explicit"`

              - `ttl: optional "30m" or "12h"`

                The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                - `"30m"`

                - `"12h"`

          - `BetaResponseInputImageContent object { type, detail, file_id, 2 more }`

            An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision)

            - `type: "input_image" (default: "input_image")`

              The type of the input item. Always `input_image`.

              - `"input_image"`

            - `detail: optional BetaImageDetail or null`

              The detail level of the image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

            - `file_id: optional string or null`

              The ID of the file to be sent to the model.

            - `image_url: optional string or null`

              The URL of the image to be sent to the model. A fully qualified URL or base64 encoded image in a data URL.

              `maxLength: 20971520`, `format: uri`

            - `prompt_cache_breakpoint: optional object { mode, ttl }  or null`

              Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

              - `mode: "explicit" (default: "explicit")`

                The breakpoint mode. Always `explicit`.

                - `"explicit"`

              - `ttl: optional "30m" or "12h"`

                The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                - `"30m"`

                - `"12h"`

          - `BetaResponseInputFileContent object { type, detail, file_data, 4 more }`

            A file input to the model.

            - `type: "input_file" (default: "input_file")`

              The type of the input item. Always `input_file`.

              - `"input_file"`

            - `detail: optional "auto" or "low" or "high"`

              The detail level of the file to be sent to the model. Use `auto` to let the system select the detail level; for GPT-5.6 and later models, `auto` uses high-quality rendering, which may increase input token usage. Use `low` for lower-cost rendering, or `high` to render the file at higher quality. Defaults to `auto`.

              - `"auto"`

              - `"low"`

              - `"high"`

            - `file_data: optional string or null`

              The base64-encoded data of the file to be sent to the model.

              `maxLength: 73400320`

            - `file_id: optional string or null`

              The ID of the file to be sent to the model.

            - `file_url: optional string or null`

              The URL of the file to be sent to the model.

              `format: uri`

            - `filename: optional string or null`

              The name of the file to be sent to the model.

            - `prompt_cache_breakpoint: optional object { mode, ttl }  or null`

              Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

              - `mode: "explicit" (default: "explicit")`

                The breakpoint mode. Always `explicit`.

                - `"explicit"`

              - `ttl: optional "30m" or "12h"`

                The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

                - `"30m"`

                - `"12h"`

      - `type: "function_call_output" (default: "function_call_output")`

        The type of the function tool call output. Always `function_call_output`.

        - `"function_call_output"`

      - `id: optional string or null`

        The unique ID of the function tool call output. Populated when this item is returned via API.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `call_id: optional string or null`

        The unique ID of the function tool call generated by the model.

        `minLength: 1`, `maxLength: 64`

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            The caller type. Always `direct`.

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

            `minLength: 1`, `maxLength: 64`

          - `type: "program" (default: "program")`

            The caller type. Always `program`.

            - `"program"`

      - `name: optional string or null`

        The name of the tool that produced the output.

        `minLength: 1`, `maxLength: 128`

      - `namespace: optional string or null`

        The namespace of the tool that produced the output.

        `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

      - `status: optional "in_progress" or "completed" or "incomplete" or null`

        The status of the item. One of `in_progress`, `completed`, or `incomplete`. Populated when items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `AgentMessage object { author, content, recipient, 3 more }`

      A message routed between agents.

      - `author: string`

        The sending agent identity.

      - `content: array of BetaResponseInputTextContent or BetaResponseInputImageContent or EncryptedContent { encrypted_content, type }`

        Plaintext, image, or encrypted content sent between agents.

        - `BetaResponseInputTextContent object { text, type, prompt_cache_breakpoint }`

          A text input to the model.

        - `BetaResponseInputImageContent object { type, detail, file_id, 2 more }`

          An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision)

        - `EncryptedContent object { encrypted_content, type }`

          Opaque encrypted content that Responses API decrypts inside trusted model execution.

          - `encrypted_content: string`

            Opaque encrypted content.

            `maxLength: 10485760`

          - `type: "encrypted_content" (default: "encrypted_content")`

            The type of the input item. Always `encrypted_content`.

            - `"encrypted_content"`

      - `recipient: string`

        The destination agent identity.

      - `type: "agent_message" (default: "agent_message")`

        The item type. Always `agent_message`.

        - `"agent_message"`

      - `id: optional string or null`

        The unique ID of this agent message item.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `MultiAgentCall object { action, arguments, call_id, 3 more }`

      - `action: "spawn_agent" or "interrupt_agent" or "list_agents" or 3 more`

        The multi-agent action that was executed.

        - `"spawn_agent"`

        - `"interrupt_agent"`

        - `"list_agents"`

        - `"send_message"`

        - `"followup_task"`

        - `"wait_agent"`

      - `arguments: string`

        The action arguments as a JSON string.

      - `call_id: string`

        The unique ID linking this call to its output.

        `minLength: 1`, `maxLength: 64`

      - `type: "multi_agent_call" (default: "multi_agent_call")`

        The item type. Always `multi_agent_call`.

        - `"multi_agent_call"`

      - `id: optional string or null`

        The unique ID of this multi-agent call.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `MultiAgentCallOutput object { action, call_id, output, 3 more }`

      - `action: "spawn_agent" or "interrupt_agent" or "list_agents" or 3 more`

        The multi-agent action that produced this result.

        - `"spawn_agent"`

        - `"interrupt_agent"`

        - `"list_agents"`

        - `"send_message"`

        - `"followup_task"`

        - `"wait_agent"`

      - `call_id: string`

        The unique ID of the multi-agent call.

        `minLength: 1`, `maxLength: 64`

      - `output: array of object { text, type, annotations }`

        Text output returned by the multi-agent action.

        - `text: string`

          The text content.

          `maxLength: 10485760`

        - `type: "output_text" (default: "output_text")`

          The content type. Always `output_text`.

          - `"output_text"`

        - `annotations: optional array of FileCitation { file_id, filename, index, type }  or URLCitation { end_index, start_index, title, 2 more }  or ContainerFileCitation { container_id, end_index, file_id, 3 more }`

          Citations associated with the text content.

          - `FileCitation object { file_id, filename, index, type }`

            - `file_id: string`

              The ID of the file.

            - `filename: string`

              The filename of the file cited.

            - `index: integer`

              The index of the file in the list of files.

              `minimum: 0`

            - `type: "file_citation" (default: "file_citation")`

              The citation type. Always `file_citation`.

              - `"file_citation"`

          - `URLCitation object { end_index, start_index, title, 2 more }`

            - `end_index: integer`

              The index of the last character of the citation in the message.

              `minimum: 0`

            - `start_index: integer`

              The index of the first character of the citation in the message.

              `minimum: 0`

            - `title: string`

              The title of the cited resource.

            - `type: "url_citation" (default: "url_citation")`

              The citation type. Always `url_citation`.

              - `"url_citation"`

            - `url: string`

              The URL of the cited resource.

              `format: uri`

          - `ContainerFileCitation object { container_id, end_index, file_id, 3 more }`

            - `container_id: string`

              The ID of the container.

            - `end_index: integer`

              The index of the last character of the citation in the message.

              `minimum: 0`

            - `file_id: string`

              The ID of the container file.

            - `filename: string`

              The filename of the container file cited.

            - `start_index: integer`

              The index of the first character of the citation in the message.

              `minimum: 0`

            - `type: "container_file_citation" (default: "container_file_citation")`

              The citation type. Always `container_file_citation`.

              - `"container_file_citation"`

      - `type: "multi_agent_call_output" (default: "multi_agent_call_output")`

        The item type. Always `multi_agent_call_output`.

        - `"multi_agent_call_output"`

      - `id: optional string or null`

        The unique ID of this multi-agent call output.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ToolSearchCall object { arguments, type, id, 4 more }`

      - `arguments: unknown`

        The arguments supplied to the tool search call.

      - `type: "tool_search_call" (default: "tool_search_call")`

        The item type. Always `tool_search_call`.

        - `"tool_search_call"`

      - `id: optional string or null`

        The unique ID of this tool search call.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `call_id: optional string or null`

        The unique ID of the tool search call generated by the model.

        `minLength: 1`, `maxLength: 64`

      - `execution: optional "server" or "client"`

        Whether tool search was executed by the server or by the client.

        - `"server"`

        - `"client"`

      - `status: optional "in_progress" or "completed" or "incomplete" or null`

        The status of the tool search call.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `ToolSearchOutput object { tools, type, id, 4 more }`

      - `tools: array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 12 more`

        The loaded tool definitions returned by the tool search output.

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

          - `filters: optional ComparisonFilter { key, type, value }  or unknown or null`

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

            - `BetaCompoundFilter = unknown`

              Combine multiple filters using `and` or `or`.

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

              - `network_policy: optional BetaContainerNetworkPolicyDisabled or BetaContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `BetaContainerNetworkPolicyDisabled object { type }`

                  - `type: "disabled" (default: "disabled")`

                    Disable outbound network access. Always `disabled`.

                    - `"disabled"`

                - `BetaContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                  - `allowed_domains: array of string`

                    A list of allowed domains when type is `allowlist`.

                    `minItems: 1`

                  - `type: "allowlist" (default: "allowlist")`

                    Allow outbound network access only to specified domains. Always `allowlist`.

                    - `"allowlist"`

                  - `domain_secrets: optional array of BetaContainerNetworkPolicyDomainSecret`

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

            Set the background of the generated image. One of `transparent`, `opaque`,
            or `auto`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`, including
            their `2026-09-08` snapshots, support `opaque` and `transparent`
            backgrounds. Transparent backgrounds are available for supported GPT Image
            models. For `gpt-image-2` and `gpt-image-2-2026-04-21`, this support is in
            preview. When using `transparent`, set the output format to `png` or `webp`.
            Default: `auto`.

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

            Control how much effort the model will exert to match the style and features, especially facial features, of input images. Supports `high` and `low` on `gpt-image-1.5`; `gpt-image-1-mini` supports only `low`. For `gpt-image-2`, omit this parameter. Defaults to `low` on supported models.

            - `"high"`

            - `"low"`

          - `input_image_mask: optional object { file_id, image_url }`

            Optional mask for inpainting. Contains `image_url`
            (string, optional) and `file_id` (string, optional).

            - `file_id: optional string`

              File ID for the mask image.

            - `image_url: optional string`

              Base64-encoded mask image.

          - `model: optional string or "gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

            The image generation model to use. One of `gpt-image-1-mini`,
            `gpt-image-1.5`, `gpt-image-2`,
            `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
            `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
            `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
            `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
            `gpt-image-2.6-sunburst`.

            `gpt-image-1` was shut down on October 23, 2026. Use
            `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

            - `string`

            - `"gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

              The image generation model to use. One of `gpt-image-1-mini`,
              `gpt-image-1.5`, `gpt-image-2`,
              `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
              `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
              `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
              `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
              `gpt-image-2.6-sunburst`.

              `gpt-image-1` was shut down on October 23, 2026. Use
              `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

              - `"gpt-image-1"`

              - `"gpt-image-1-mini"`

              - `"gpt-image-2"`

              - `"gpt-image-2-2026-04-21"`

              - `"gpt-image-2.5-sunburst"`

              - `"gpt-image-2.5-sunburst-2026-09-08"`

              - `"gpt-image-2.5-flare"`

              - `"gpt-image-2.5-flare-2026-09-08"`

              - `"gpt-image-2.6-sunburst"`

              - `"gpt-image-2.6-flare"`

              - `"gpt-image-1.5"`

              - `"chatgpt-image-latest"`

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

            The quality of the generated image. The GPT image models support `low`,
            `medium`, and `high`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`,
            including their `2026-09-08` snapshots, also support `xhigh` and `max`.
            Default: `auto`.

            - `"low"`

            - `"medium"`

            - `"high"`

            - `"xhigh"`

            - `"max"`

            - `"auto"`

          - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

            The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

            - `string`

            - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

              The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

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

          - `environment: optional BetaContainerAuto or BetaLocalEnvironment or BetaContainerReference or null`

            - `BetaContainerAuto object { type, file_ids, memory_limit, 2 more }`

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

              - `network_policy: optional BetaContainerNetworkPolicyDisabled or BetaContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `BetaContainerNetworkPolicyDisabled object { type }`

                - `BetaContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

              - `skills: optional array of BetaSkillReference or BetaInlineSkill`

                An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                `maxItems: 200`

                - `BetaSkillReference object { skill_id, type, version }`

                  - `skill_id: string`

                    The ID of the referenced skill.

                    `minLength: 1`, `maxLength: 64`

                  - `type: "skill_reference" (default: "skill_reference")`

                    References a skill created with the /v1/skills endpoint.

                    - `"skill_reference"`

                  - `version: optional string`

                    Optional skill version. Use a positive integer or 'latest'. Omit for default.

                - `BetaInlineSkill object { description, name, source, type }`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `source: BetaInlineSkillSource`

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

            - `BetaLocalEnvironment object { type, skills }`

              - `type: "local" (default: "local")`

                Use a local computer environment.

                - `"local"`

              - `skills: optional array of BetaLocalSkill`

                An optional list of skills.

                `maxItems: 200`

                - `description: string`

                  The description of the skill.

                - `name: string`

                  The name of the skill.

                - `path: string`

                  The path to the directory containing the skill.

            - `BetaContainerReference object { container_id, type }`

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

          - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

        - `BetaToolSearchOutputNamespaceTool object { description, name, tools, type }`

          Groups function/custom tools under a shared namespace.

          - `description: string`

            A description of the namespace shown to the model.

          - `name: string`

            The namespace name used in tool calls (for example, `crm`).

            `minLength: 1`

          - `tools: array of Function { name, type, allowed_callers, 6 more }  or Custom { name, type, allowed_callers, 4 more }`

            The function/custom tools loaded inside this namespace.

            `minItems: 1`

            - `Function object { name, type, allowed_callers, 6 more }`

              - `name: string`

                The name of the loaded function tool.

                `pattern: ^(?![\s\S]*[\r\n])[a-zA-Z0-9_.-]+$`, `minLength: 1`, `maxLength: 128`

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

              - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

      - `type: "tool_search_output" (default: "tool_search_output")`

        The item type. Always `tool_search_output`.

        - `"tool_search_output"`

      - `id: optional string or null`

        The unique ID of this tool search output.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `call_id: optional string or null`

        The unique ID of the tool search call generated by the model.

        `minLength: 1`, `maxLength: 64`

      - `execution: optional "server" or "client"`

        Whether tool search was executed by the server or by the client.

        - `"server"`

        - `"client"`

      - `status: optional "in_progress" or "completed" or "incomplete" or null`

        The status of the tool search output.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `AdditionalTools object { role, tools, type, 2 more }`

      - `role: "developer" (default: "developer")`

        The role that provided the additional tools. Only `developer` is supported.

        - `"developer"`

      - `tools: array of BetaReplayTool`

        A list of additional tools made available at this item.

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

          - `filters: optional ComparisonFilter { key, type, value }  or unknown or null`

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

            - `BetaCompoundFilter = unknown`

              Combine multiple filters using `and` or `or`.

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

              - `network_policy: optional BetaContainerNetworkPolicyDisabled or BetaContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `BetaContainerNetworkPolicyDisabled object { type }`

                - `BetaContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

          - `type: "code_interpreter"`

            The type of the code interpreter tool. Always `code_interpreter`.

            - `"code_interpreter"`

          - `allowed_callers: optional array of "direct" or "programmatic" or null`

            The tool invocation context(s).

            `minItems: 1`

            - `"direct"`

            - `"programmatic"`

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

            Set the background of the generated image. One of `transparent`, `opaque`,
            or `auto`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`, including
            their `2026-09-08` snapshots, support `opaque` and `transparent`
            backgrounds. Transparent backgrounds are available for supported GPT Image
            models. For `gpt-image-2` and `gpt-image-2-2026-04-21`, this support is in
            preview. When using `transparent`, set the output format to `png` or `webp`.
            Default: `auto`.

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

            Control how much effort the model will exert to match the style and features, especially facial features, of input images. Supports `high` and `low` on `gpt-image-1.5`; `gpt-image-1-mini` supports only `low`. For `gpt-image-2`, omit this parameter. Defaults to `low` on supported models.

            - `"high"`

            - `"low"`

          - `input_image_mask: optional object { file_id, image_url }`

            Optional mask for inpainting. Contains `image_url`
            (string, optional) and `file_id` (string, optional).

            - `file_id: optional string`

              File ID for the mask image.

            - `image_url: optional string`

              Base64-encoded mask image.

          - `model: optional string or "gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

            The image generation model to use. One of `gpt-image-1-mini`,
            `gpt-image-1.5`, `gpt-image-2`,
            `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
            `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
            `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
            `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
            `gpt-image-2.6-sunburst`.

            `gpt-image-1` was shut down on October 23, 2026. Use
            `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

            - `string`

            - `"gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

              The image generation model to use. One of `gpt-image-1-mini`,
              `gpt-image-1.5`, `gpt-image-2`,
              `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
              `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
              `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
              `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
              `gpt-image-2.6-sunburst`.

              `gpt-image-1` was shut down on October 23, 2026. Use
              `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

              - `"gpt-image-1"`

              - `"gpt-image-1-mini"`

              - `"gpt-image-2"`

              - `"gpt-image-2-2026-04-21"`

              - `"gpt-image-2.5-sunburst"`

              - `"gpt-image-2.5-sunburst-2026-09-08"`

              - `"gpt-image-2.5-flare"`

              - `"gpt-image-2.5-flare-2026-09-08"`

              - `"gpt-image-2.6-sunburst"`

              - `"gpt-image-2.6-flare"`

              - `"gpt-image-1.5"`

              - `"chatgpt-image-latest"`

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

            The quality of the generated image. The GPT image models support `low`,
            `medium`, and `high`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`,
            including their `2026-09-08` snapshots, also support `xhigh` and `max`.
            Default: `auto`.

            - `"low"`

            - `"medium"`

            - `"high"`

            - `"xhigh"`

            - `"max"`

            - `"auto"`

          - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

            The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

            - `string`

            - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

              The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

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

          - `environment: optional BetaContainerAuto or BetaLocalEnvironment or BetaContainerReference or null`

            - `BetaContainerAuto object { type, file_ids, memory_limit, 2 more }`

            - `BetaLocalEnvironment object { type, skills }`

            - `BetaContainerReference object { container_id, type }`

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

          - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

              - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

      - `type: "additional_tools" (default: "additional_tools")`

        The item type. Always `additional_tools`.

        - `"additional_tools"`

      - `id: optional string or null`

        The unique ID of this additional tools item.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ConfigurationUpdate object { type, id, agent, 3 more }`

      An update to the conversation's response configuration. Supply one or more of
      `reasoning`, `text`, and `tools`. Each setting stays in effect until a later
      update changes it.

      - `type: "configuration_update" (default: "configuration_update")`

        The item type. Always `configuration_update`.

        - `"configuration_update"`

      - `id: optional string or null`

        The unique ID of the configuration update item.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `reasoning: optional object { effort, experimental }`

        Update the reasoning settings.

        - `effort: optional "none" or "minimal" or "low" or 4 more or null (default: "medium")`

          The reasoning effort to use for subsequent responses until another
          configuration update replaces it.

          - `"none"`

          - `"minimal"`

          - `"low"`

          - `"medium"`

          - `"high"`

          - `"xhigh"`

          - `"max"`

        - `experimental: optional object { persistent }`

          - `persistent: optional object { deadline }`

            To enable persistent reasoning, set `deadline` to `"24h"`, enable the `clock` tool, and omit `reasoning.effort` or set it to null. Tool results and mid-turn instructions keep the existing deadline. A new user turn after a final answer starts another 24 hours.

            - `deadline: "24h"`

              Allow up to 24 hours for the turn, including time spent waiting for tools. The `reasoning_deadline` item records the exact UTC cutoff.

              - `"24h"`

      - `text: optional object { format }`

        The text output configuration for subsequent responses.

        - `format: Text { type }  or BetaResponseFormatTextJSONSchemaConfig`

          Use a JSON schema for structured output or text to return to plain text.

          - `Text object { type }`

            Default response format. Used to generate text responses.

            - `type: "text"`

              The type of response format being defined. Always `text`.

              - `"text"`

          - `BetaResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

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

      - `tools: optional BetaToolUpdate`

        On supported models, change which tools are available from this point in
        the conversation.
        Use `add` or `remove`, or both for different tools. Use `replace` on its own.
        For an existing MCP server, use references to enable or disable methods.
        To change the server configuration, declare a new `server_label`.
        Keep the top-level `tools` and earlier input items unchanged so the API
        can reuse the cached prompt prefix.

        - `BetaReplaceToolUpdate object { replace }`

          - `replace: array of BetaToolUpdateEntry`

            Replace the active tools with these entries. An empty array clears all tools.

            - `BetaToolDefinitionEntry object { definition }`

              - `definition: BetaToolDefinition`

                A tool that can be used to generate a response.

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

                - `FileSearch object { type, vector_store_ids, filters, 2 more }`

                  A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

                  - `type: "file_search" (default: "file_search")`

                    The type of the file search tool. Always `file_search`.

                    - `"file_search"`

                  - `vector_store_ids: array of string`

                    The IDs of the vector stores to search.

                  - `filters: optional ComparisonFilter { key, type, value }  or unknown or null`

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

                    - `BetaCompoundFilter = unknown`

                      Combine multiple filters using `and` or `or`.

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

                      - `network_policy: optional BetaContainerNetworkPolicyDisabled or BetaContainerNetworkPolicyAllowlist`

                        Network access policy for the container.

                        - `BetaContainerNetworkPolicyDisabled object { type }`

                        - `BetaContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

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

                    Set the background of the generated image. One of `transparent`, `opaque`,
                    or `auto`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`, including
                    their `2026-09-08` snapshots, support `opaque` and `transparent`
                    backgrounds. Transparent backgrounds are available for supported GPT Image
                    models. For `gpt-image-2` and `gpt-image-2-2026-04-21`, this support is in
                    preview. When using `transparent`, set the output format to `png` or `webp`.
                    Default: `auto`.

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

                    Control how much effort the model will exert to match the style and features, especially facial features, of input images. Supports `high` and `low` on `gpt-image-1.5`; `gpt-image-1-mini` supports only `low`. For `gpt-image-2`, omit this parameter. Defaults to `low` on supported models.

                    - `"high"`

                    - `"low"`

                  - `input_image_mask: optional object { file_id, image_url }`

                    Optional mask for inpainting. Contains `image_url`
                    (string, optional) and `file_id` (string, optional).

                    - `file_id: optional string`

                      File ID for the mask image.

                    - `image_url: optional string`

                      Base64-encoded mask image.

                  - `model: optional string or "gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

                    The image generation model to use. One of `gpt-image-1-mini`,
                    `gpt-image-1.5`, `gpt-image-2`,
                    `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
                    `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
                    `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
                    `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
                    `gpt-image-2.6-sunburst`.

                    `gpt-image-1` was shut down on October 23, 2026. Use
                    `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

                    - `string`

                    - `"gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

                      The image generation model to use. One of `gpt-image-1-mini`,
                      `gpt-image-1.5`, `gpt-image-2`,
                      `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
                      `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
                      `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
                      `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
                      `gpt-image-2.6-sunburst`.

                      `gpt-image-1` was shut down on October 23, 2026. Use
                      `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

                      - `"gpt-image-1"`

                      - `"gpt-image-1-mini"`

                      - `"gpt-image-2"`

                      - `"gpt-image-2-2026-04-21"`

                      - `"gpt-image-2.5-sunburst"`

                      - `"gpt-image-2.5-sunburst-2026-09-08"`

                      - `"gpt-image-2.5-flare"`

                      - `"gpt-image-2.5-flare-2026-09-08"`

                      - `"gpt-image-2.6-sunburst"`

                      - `"gpt-image-2.6-flare"`

                      - `"gpt-image-1.5"`

                      - `"chatgpt-image-latest"`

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

                    The quality of the generated image. The GPT image models support `low`,
                    `medium`, and `high`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`,
                    including their `2026-09-08` snapshots, also support `xhigh` and `max`.
                    Default: `auto`.

                    - `"low"`

                    - `"medium"`

                    - `"high"`

                    - `"xhigh"`

                    - `"max"`

                    - `"auto"`

                  - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

                    The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

                    - `string`

                    - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

                      The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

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

                  - `environment: optional BetaContainerAuto or BetaLocalEnvironment or BetaContainerReference or null`

                    - `BetaContainerAuto object { type, file_ids, memory_limit, 2 more }`

                    - `BetaLocalEnvironment object { type, skills }`

                    - `BetaContainerReference object { container_id, type }`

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

                  - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

                      - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

            - `BetaToolReferenceEntry object { reference }`

              - `reference: BetaToolReference`

                - `BetaFunctionToolReference object { name, type, namespace }`

                  - `name: string`

                    `minLength: 1`

                  - `type: "function" (default: "function")`

                    - `"function"`

                  - `namespace: optional string`

                    `minLength: 1`

                - `BetaCustomToolReference object { name, type, namespace }`

                  - `name: string`

                    `minLength: 1`

                  - `type: "custom" (default: "custom")`

                    - `"custom"`

                  - `namespace: optional string`

                    `minLength: 1`

                - `BetaNamespaceToolReference object { name, type }`

                  - `name: string`

                    `minLength: 1`

                  - `type: "namespace" (default: "namespace")`

                    - `"namespace"`

                - `BetaMcpToolReference object { server_label, type, name }`

                  - `server_label: string`

                    `pattern: ^[A-Za-z][A-Za-z0-9_-]*$`, `maxLength: 128`

                  - `type: "mcp" (default: "mcp")`

                    - `"mcp"`

                  - `name: optional string`

                    The MCP method name. Omit it to select the entire server.

                    `minLength: 1`

                - `BetaHostedToolReference object { type }`

                  - `type: "code_interpreter" or "programmatic_tool_calling" or "clock" or 11 more`

                    - `"code_interpreter"`

                    - `"programmatic_tool_calling"`

                    - `"clock"`

                    - `"tool_search"`

                    - `"file_search"`

                    - `"web_search"`

                    - `"web_search_preview"`

                    - `"web_search_preview_2025_03_11"`

                    - `"web_search_2025_08_26"`

                    - `"image_generation"`

                    - `"computer"`

                    - `"computer_use_preview"`

                    - `"shell"`

                    - `"apply_patch"`

        - `BetaIncrementalToolUpdate object { add, remove }`

          - `add: optional array of BetaToolUpdateEntry`

            Add or update tool definitions, or restore tools by reference.

            - `BetaToolDefinitionEntry object { definition }`

            - `BetaToolReferenceEntry object { reference }`

          - `remove: optional array of BetaToolReference`

            Disable the tools selected by these references.

            - `BetaFunctionToolReference object { name, type, namespace }`

            - `BetaCustomToolReference object { name, type, namespace }`

            - `BetaNamespaceToolReference object { name, type }`

            - `BetaMcpToolReference object { server_label, type, name }`

            - `BetaHostedToolReference object { type }`

    - `Reasoning object { id, summary, type, 4 more }`

      A description of the chain of thought used by a reasoning model while generating
      a response. Be sure to include these items in your `input` to the Responses API
      for subsequent turns of a conversation if you are manually
      [managing context](/api/docs/guides/conversation-state).

      - `id: string`

        The unique identifier of the reasoning content.

      - `summary: array of object { text, type }`

        Reasoning summary content.

        - `text: string`

          A summary of the reasoning output from the model so far.

        - `type: "summary_text" (default: "summary_text")`

          The type of the object. Always `summary_text`.

          - `"summary_text"`

      - `type: "reasoning"`

        The type of the object. Always `reasoning`.

        - `"reasoning"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `content: optional array of object { text, type }`

        Reasoning text content.

        - `text: string`

          The reasoning text from the model.

        - `type: "reasoning_text" (default: "reasoning_text")`

          The type of the reasoning text. Always `reasoning_text`.

          - `"reasoning_text"`

      - `encrypted_content: optional string or null`

        The encrypted content of the reasoning item. This is populated by default
        for reasoning items returned by `POST /v1/responses` and WebSocket
        `response.create` requests.

        When streaming, use the completed reasoning item and its
        `encrypted_content` from the `response.output_item.done` event in
        subsequent requests. The `encrypted_content` in
        `response.output_item.added` may be incomplete. This is especially
        important when `store` is `false` or when using Zero Data Retention.

      - `status: optional "in_progress" or "completed" or "incomplete"`

        The status of the item. One of `in_progress`, `completed`, or
        `incomplete`. Populated when items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `ReasoningDeadline object { id, deadline, reason, type }`

      - `id: string`

      - `deadline: string`

        RFC 3339 timestamp in UTC.

        `pattern: (Z|[+]00:00)$`

      - `reason: "activated" or "turn_start" or "updated"`

        - `"activated"`

        - `"turn_start"`

        - `"updated"`

      - `type: "reasoning_deadline" (default: "reasoning_deadline")`

        - `"reasoning_deadline"`

    - `CurrentTimeReminder object { id, current_time, type }`

      - `id: string`

      - `current_time: string`

        RFC 3339 timestamp in UTC.

        `pattern: (Z|[+]00:00)$`

      - `type: "current_time_reminder" (default: "current_time_reminder")`

        - `"current_time_reminder"`

    - `ClockCall object { id, call_id, type }`

      - `id: string`

      - `call_id: string`

      - `type: "clock_call" (default: "clock_call")`

        - `"clock_call"`

    - `ClockCallOutput object { id, call_id, output, type }`

      - `id: string`

      - `call_id: string`

      - `output: string`

        RFC 3339 timestamp in UTC.

        `pattern: (Z|[+]00:00)$`

      - `type: "clock_call_output" (default: "clock_call_output")`

        - `"clock_call_output"`

    - `Compaction object { encrypted_content, type, id, agent }`

      A compaction item generated by the [`v1/responses/compact` API](/api/reference/resources/responses/methods/compact).

      - `encrypted_content: string`

        The encrypted content of the compaction summary.

        `maxLength: 104857600`

      - `type: "compaction" (default: "compaction")`

        The type of the item. Always `compaction`.

        - `"compaction"`

      - `id: optional string or null`

        The ID of the compaction item.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ImageGenerationCall object { id, result, status, 10 more }`

      An image generation request made by the model.

      - `id: string`

        The unique ID of the image generation call.

      - `result: string or null`

        The generated image encoded in base64.

      - `status: "in_progress" or "completed" or "generating" or "failed"`

        The status of the image generation call.

        - `"in_progress"`

        - `"completed"`

        - `"generating"`

        - `"failed"`

      - `type: "image_generation_call"`

        The type of the image generation call. Always `image_generation_call`.

        - `"image_generation_call"`

      - `action: optional "generate" or "edit" or "auto" or null`

        The action used for image generation.

        - `"generate"`

        - `"edit"`

        - `"auto"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `background: optional "transparent" or "opaque" or "auto" or null`

        The background setting used for generation.

        - `"transparent"`

        - `"opaque"`

        - `"auto"`

      - `error: optional object { code, message, param, 2 more }`

        Details of a moderation failure, when available.

        - `code: string or null`

          The error code.

        - `message: string`

          A description of the error.

        - `param: string or null`

          The related request parameter.

        - `type: string`

          The error type.

        - `moderation_details: optional object { categories, moderation_stage }`

          Public details for a `moderation_blocked` error, when available.

          - `categories: array of string`

            Public moderation categories. New category values may be added over time.

          - `moderation_stage: "input" or "output" or "unknown"`

            The stage where moderation blocked the image generation call.

            - `"input"`

            - `"output"`

            - `"unknown"`

      - `output_format: optional "png" or "webp" or "jpeg" or 2 more or null`

        The output format used for generation.

        - `"png"`

        - `"webp"`

        - `"jpeg"`

        - `"gif"`

        - `"svg"`

      - `quality: optional "low" or "medium" or "high" or 3 more or null`

        The quality of the image generated by the image generation tool call. One of `low`, `medium`, `high`, `xhigh`, `max`, or `auto`.

        - `"low"`

        - `"medium"`

        - `"high"`

        - `"xhigh"`

        - `"max"`

        - `"auto"`

      - `revised_prompt: optional string or null`

        The prompt that was used after any model prompt rewriting.

      - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or null`

        The image dimensions as a `WIDTHxHEIGHT` string, for example `1536x864`.

        - `string`

        - `"1024x1024" or "1024x1536" or "1536x1024"`

          The image dimensions as a `WIDTHxHEIGHT` string, for example `1536x864`.

          - `"1024x1024"`

          - `"1024x1536"`

          - `"1536x1024"`

      - `svg_usage: optional object { input_tokens, model, output_tokens, 2 more }`

        - `input_tokens: integer`

        - `model: string`

        - `output_tokens: integer`

        - `reasoning_tokens: integer`

        - `total_tokens: integer`

    - `CodeInterpreterCall object { id, code, container_id, 4 more }`

      A tool call to run code.

      - `id: string`

        The unique ID of the code interpreter tool call.

      - `code: string or null`

        The code to run, or null if not available.

      - `container_id: string`

        The ID of the container used to run the code.

      - `outputs: array of Logs { logs, type }  or Image { type, url }  or null`

        The outputs generated by the code interpreter, such as logs or images.
        Can be null if no outputs are available.

        - `Logs object { logs, type }`

          The logs output from the code interpreter.

          - `logs: string`

            The logs output from the code interpreter.

          - `type: "logs" (default: "logs")`

            The type of the output. Always `logs`.

            - `"logs"`

        - `Image object { type, url }`

          The image output from the code interpreter.

          - `type: "image" (default: "image")`

            The type of the output. Always `image`.

            - `"image"`

          - `url: string`

            The URL of the image output from the code interpreter.

            `format: uri`

      - `status: "in_progress" or "completed" or "incomplete" or 2 more`

        The status of the code interpreter tool call. Valid values are `in_progress`, `completed`, `incomplete`, `interpreting`, and `failed`.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

        - `"interpreting"`

        - `"failed"`

      - `type: "code_interpreter_call" (default: "code_interpreter_call")`

        The type of the code interpreter tool call. Always `code_interpreter_call`.

        - `"code_interpreter_call"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ShellCall object { action, call_id, type, 5 more }`

      A tool representing a request to execute one or more shell commands.

      - `action: object { commands, max_output_length, timeout_ms }`

        The shell commands and limits that describe how to run the tool call.

        - `commands: array of string`

          Ordered shell commands for the execution environment to run.

        - `max_output_length: optional integer or null`

          Maximum number of UTF-8 characters to capture from combined stdout and stderr output.

        - `timeout_ms: optional integer or null`

          Maximum wall-clock time in milliseconds to allow the shell commands to run.

      - `call_id: string`

        The unique ID of the shell tool call generated by the model.

        `minLength: 1`, `maxLength: 64`

      - `type: "shell_call" (default: "shell_call")`

        The type of the item. Always `shell_call`.

        - `"shell_call"`

      - `id: optional string or null`

        The unique ID of the shell tool call. Populated when this item is returned via API.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            The caller type. Always `direct`.

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

            `minLength: 1`, `maxLength: 64`

          - `type: "program" (default: "program")`

            The caller type. Always `program`.

            - `"program"`

      - `environment: optional BetaLocalEnvironment or BetaContainerReference or null`

        The environment to execute the shell commands in.

        - `BetaLocalEnvironment object { type, skills }`

        - `BetaContainerReference object { container_id, type }`

      - `status: optional "in_progress" or "completed" or "incomplete" or null`

        The status of the shell call. One of `in_progress`, `completed`, or `incomplete`.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `ShellCallOutput object { call_id, output, type, 5 more }`

      The streamed output items emitted by a shell tool call.

      - `call_id: string`

        The unique ID of the shell tool call generated by the model.

        `minLength: 1`, `maxLength: 64`

      - `output: array of BetaResponseFunctionShellCallOutputContent`

        Captured chunks of stdout and stderr output, along with their associated outcomes.

        - `outcome: Timeout { type }  or Exit { exit_code, type }`

          The exit or timeout outcome associated with this shell call.

          - `Timeout object { type }`

            Indicates that the shell call exceeded its configured time limit.

            - `type: "timeout" (default: "timeout")`

              The outcome type. Always `timeout`.

              - `"timeout"`

          - `Exit object { exit_code, type }`

            Indicates that the shell commands finished and returned an exit code.

            - `exit_code: integer`

              The exit code returned by the shell process.

            - `type: "exit" (default: "exit")`

              The outcome type. Always `exit`.

              - `"exit"`

        - `stderr: string`

          Captured stderr output for the shell call.

          `maxLength: 10485760`

        - `stdout: string`

          Captured stdout output for the shell call.

          `maxLength: 10485760`

      - `type: "shell_call_output" (default: "shell_call_output")`

        The type of the item. Always `shell_call_output`.

        - `"shell_call_output"`

      - `id: optional string or null`

        The unique ID of the shell tool call output. Populated when this item is returned via API.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            The caller type. Always `direct`.

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

            `minLength: 1`, `maxLength: 64`

          - `type: "program" (default: "program")`

            The caller type. Always `program`.

            - `"program"`

      - `max_output_length: optional integer or null`

        The maximum number of UTF-8 characters captured for this shell call's combined output.

      - `status: optional "in_progress" or "completed" or "incomplete" or null`

        The status of the shell call output.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `ApplyPatchCall object { call_id, operation, status, 4 more }`

      A tool call representing a request to create, delete, or update files using diff patches.

      - `call_id: string`

        The unique ID of the apply patch tool call generated by the model.

        `minLength: 1`, `maxLength: 64`

      - `operation: CreateFile { diff, path, type }  or DeleteFile { path, type }  or UpdateFile { diff, path, type }`

        The specific create, delete, or update instruction for the apply_patch tool call.

        - `CreateFile object { diff, path, type }`

          Instruction for creating a new file via the apply_patch tool.

          - `diff: string`

            Unified diff content to apply when creating the file.

            `maxLength: 10485760`

          - `path: string`

            Path of the file to create relative to the workspace root.

            `minLength: 1`

          - `type: "create_file" (default: "create_file")`

            The operation type. Always `create_file`.

            - `"create_file"`

        - `DeleteFile object { path, type }`

          Instruction for deleting an existing file via the apply_patch tool.

          - `path: string`

            Path of the file to delete relative to the workspace root.

            `minLength: 1`

          - `type: "delete_file" (default: "delete_file")`

            The operation type. Always `delete_file`.

            - `"delete_file"`

        - `UpdateFile object { diff, path, type }`

          Instruction for updating an existing file via the apply_patch tool.

          - `diff: string`

            Unified diff content to apply to the existing file.

            `maxLength: 10485760`

          - `path: string`

            Path of the file to update relative to the workspace root.

            `minLength: 1`

          - `type: "update_file" (default: "update_file")`

            The operation type. Always `update_file`.

            - `"update_file"`

      - `status: "in_progress" or "completed"`

        The status of the apply patch tool call. One of `in_progress` or `completed`.

        - `"in_progress"`

        - `"completed"`

      - `type: "apply_patch_call" (default: "apply_patch_call")`

        The type of the item. Always `apply_patch_call`.

        - `"apply_patch_call"`

      - `id: optional string or null`

        The unique ID of the apply patch tool call. Populated when this item is returned via API.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            The caller type. Always `direct`.

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

            `minLength: 1`, `maxLength: 64`

          - `type: "program" (default: "program")`

            The caller type. Always `program`.

            - `"program"`

    - `ApplyPatchCallOutput object { call_id, status, type, 4 more }`

      The streamed output emitted by an apply patch tool call.

      - `call_id: string`

        The unique ID of the apply patch tool call generated by the model.

        `minLength: 1`, `maxLength: 64`

      - `status: "completed" or "failed"`

        The status of the apply patch tool call output. One of `completed` or `failed`.

        - `"completed"`

        - `"failed"`

      - `type: "apply_patch_call_output" (default: "apply_patch_call_output")`

        The type of the item. Always `apply_patch_call_output`.

        - `"apply_patch_call_output"`

      - `id: optional string or null`

        The unique ID of the apply patch tool call output. Populated when this item is returned via API.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            The caller type. Always `direct`.

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

            `minLength: 1`, `maxLength: 64`

          - `type: "program" (default: "program")`

            The caller type. Always `program`.

            - `"program"`

      - `output: optional string or null`

        Optional human-readable log text from the apply patch tool (e.g., patch results or errors).

        `maxLength: 10485760`

    - `McpListTools object { id, server_label, tools, 3 more }`

      A list of tools available on an MCP server.

      - `id: string`

        The unique ID of the list.

      - `server_label: string`

        The label of the MCP server.

      - `tools: array of object { input_schema, name, annotations, description }`

        The tools available on the server.

        - `input_schema: unknown`

          The JSON schema describing the tool's input.

        - `name: string`

          The name of the tool.

        - `annotations: optional unknown or null`

          Additional annotations about the tool.

        - `description: optional string or null`

          The description of the tool.

      - `type: "mcp_list_tools"`

        The type of the item. Always `mcp_list_tools`.

        - `"mcp_list_tools"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `error: optional string or null`

        Error message if the server could not list tools.

    - `McpApprovalRequest object { id, arguments, name, 3 more }`

      A request for human approval of a tool invocation.

      - `id: string`

        The unique ID of the approval request.

      - `arguments: string`

        A JSON string of arguments for the tool.

      - `name: string`

        The name of the tool to run.

      - `server_label: string`

        The label of the MCP server making the request.

      - `type: "mcp_approval_request"`

        The type of the item. Always `mcp_approval_request`.

        - `"mcp_approval_request"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `McpApprovalResponse object { approval_request_id, approve, type, 3 more }`

      A response to an MCP approval request.

      - `approval_request_id: string`

        The ID of the approval request being answered.

      - `approve: boolean`

        Whether the request was approved.

      - `type: "mcp_approval_response"`

        The type of the item. Always `mcp_approval_response`.

        - `"mcp_approval_response"`

      - `id: optional string or null`

        The unique ID of the approval response

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `reason: optional string or null`

        Optional reason for the decision.

    - `McpCall object { id, arguments, name, 7 more }`

      An invocation of a tool on an MCP server.

      - `id: string`

        The unique ID of the tool call.

      - `arguments: string`

        A JSON string of the arguments passed to the tool.

      - `name: string`

        The name of the tool that was run.

      - `server_label: string`

        The label of the MCP server running the tool.

      - `type: "mcp_call"`

        The type of the item. Always `mcp_call`.

        - `"mcp_call"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `approval_request_id: optional string or null`

        Unique identifier for the MCP tool call approval request.
        Include this value in a subsequent `mcp_approval_response` input to approve or reject the corresponding tool call.

      - `error: optional BetaMcpToolCallError or null`

        The error from the tool call, if any.

        - `McpProtocolError object { code, message, type }`

          - `code: integer`

          - `message: string`

          - `type: "mcp_protocol_error" (default: "mcp_protocol_error")`

            - `"mcp_protocol_error"`

        - `McpToolExecutionError object { content, type }`

          - `content: unknown`

          - `type: "mcp_tool_execution_error" (default: "mcp_tool_execution_error")`

            - `"mcp_tool_execution_error"`

        - `HTTPError object { code, message, type }`

          - `code: integer`

          - `message: string`

          - `type: "http_error" (default: "http_error")`

            - `"http_error"`

      - `output: optional string or null`

        The output from the tool call.

      - `status: optional "in_progress" or "completed" or "incomplete" or 2 more`

        The status of the tool call. One of `in_progress`, `completed`, `incomplete`, `calling`, or `failed`.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

        - `"calling"`

        - `"failed"`

    - `CustomToolCallOutput object { call_id, output, type, 3 more }`

      The output of a custom tool call from your code, being sent back to the model.

      - `call_id: string`

        The call ID, used to map this custom tool call output to a custom tool call.

      - `output: string or array of BetaResponseInputText or BetaResponseInputImage or BetaResponseInputFile`

        The output from the custom tool call generated by your code.
        Can be a string or an list of output content.

        - `StringOutput = string`

          A string of the output of the custom tool call.

        - `OutputContentList = array of BetaResponseInputText or BetaResponseInputImage or BetaResponseInputFile`

          Text, image, or file output of the custom tool call.

          - `BetaResponseInputText object { text, type, prompt_cache_breakpoint }`

            A text input to the model.

          - `BetaResponseInputImage object { detail, type, file_id, 2 more }`

            An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

          - `BetaResponseInputFile object { type, detail, file_data, 4 more }`

            A file input to the model.

      - `type: "custom_tool_call_output"`

        The type of the custom tool call output. Always `custom_tool_call_output`.

        - `"custom_tool_call_output"`

      - `id: optional string`

        The unique ID of the custom tool call output in the OpenAI platform.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            The caller type. Always `direct`.

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

            `minLength: 1`, `maxLength: 64`

          - `type: "program" (default: "program")`

            The caller type. Always `program`.

            - `"program"`

    - `CustomToolCall object { call_id, input, name, 6 more }`

      A call to a custom tool created by the model.

      - `call_id: string`

        An identifier used to map this custom tool call to a tool call output.

      - `input: string`

        The input for the custom tool call generated by the model.

      - `name: string`

        The name of the custom tool being called.

      - `type: "custom_tool_call"`

        The type of the custom tool call. Always `custom_tool_call`.

        - `"custom_tool_call"`

      - `id: optional string`

        The unique ID of the custom tool call in the OpenAI platform.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `async: optional boolean`

        Whether the custom tool call runs asynchronously.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

          - `type: "program" (default: "program")`

            - `"program"`

      - `namespace: optional string`

        The namespace of the custom tool being called.

    - `CompactionTrigger object { type, id, agent }`

      Compacts the current context. Must be the final input item.

      - `type: "compaction_trigger" (default: "compaction_trigger")`

        The type of the item. Always `compaction_trigger`.

        - `"compaction_trigger"`

      - `id: optional string or null`

        The unique ID of this compaction trigger.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ItemReference object { id, agent, type }`

      An internal identifier for an item to reference.

      - `id: string`

        The ID of the item to reference.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `type: optional "item_reference" or null (default: "item_reference")`

        The type of item to reference. Always `item_reference`.

        - `"item_reference"`

    - `Program object { id, call_id, code, 3 more }`

      - `id: string`

        The unique ID of this program item.

      - `call_id: string`

        The stable call ID of the program item.

        `minLength: 1`, `maxLength: 64`

      - `code: string`

        The JavaScript source executed by programmatic tool calling.

        `maxLength: 10485760`

      - `fingerprint: string`

        Opaque program replay fingerprint that must be round-tripped.

        `maxLength: 10485760`

      - `type: "program" (default: "program")`

        The item type. Always `program`.

        - `"program"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ProgramOutput object { id, call_id, result, 3 more }`

      - `id: string`

        The unique ID of this program output item.

      - `call_id: string`

        The call ID of the program item.

        `minLength: 1`, `maxLength: 64`

      - `result: string`

        The result produced by the program item.

        `maxLength: 10485760`

      - `status: "completed" or "incomplete"`

        The terminal status of the program output.

        - `"completed"`

        - `"incomplete"`

      - `type: "program_output" (default: "program_output")`

        The item type. Always `program_output`.

        - `"program_output"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

  - `MediaInputItemList = array of BetaResponseMediaInputItem`

    - `BetaResponseMediaUserMessage object { content, role, type }`

      A user message containing text, images, files, audio, or video references.
      Each `input_audio` part requires exactly one source, either a base64 data
      URL in `audio_url` or an uploaded file ID in `file_id`.

      - `content: array of BetaResponseUserInputContent`

        - `BetaResponseInputTextContent object { text, type, prompt_cache_breakpoint }`

          A text input to the model.

        - `BetaResponseInputImageContent object { type, detail, file_id, 2 more }`

          An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision)

        - `BetaResponseInputFileContent object { type, detail, file_data, 4 more }`

          A file input to the model.

        - `BetaResponseInputAudioURL object { audio_url, type, format, prompt_cache_breakpoint }`

          An audio input in a user message, supplied as a base64 data URL. The complete clip must be at most 20 minutes and its data URL at most 50 MiB, including the prefix and base64 payload. Remote URLs are not supported. Container formats may omit `format`; raw PCM requires it.

          - `audio_url: string`

            A base64-encoded audio file in a data URL. Remote URLs are not supported.

            `pattern: ^data:`, `maxLength: 52428800`, `format: uri`

          - `type: "input_audio" (default: "input_audio")`

            The type of the input item. Always `input_audio`.

            - `"input_audio"`

          - `format: optional BetaResponseInputAudioFormat`

            Audio format. For WAV, MP3, M4A, WebM, and Ogg, omit `sample_rate`. For raw PCM, use `audio/pcm` with an integer `sample_rate` from 8,000 to 48,000 Hz. Raw PCM must be mono, signed 16-bit little-endian.

            - `BetaEncodedAudioFormatParam object { type }`

              A WAV, MP3, M4A, WebM, or Ogg container. Omit `sample_rate`; the container carries its audio metadata.

              - `type: "audio/wav" or "audio/mpeg" or "audio/mp4" or 2 more`

                - `"audio/wav"`

                - `"audio/mpeg"`

                - `"audio/mp4"`

                - `"audio/webm"`

                - `"audio/ogg"`

            - `BetaRawAudioFormatParam object { sample_rate, type }`

              Headerless mono, signed 16-bit little-endian PCM. Declare the actual source sample rate.

              - `sample_rate: integer`

                Source sample rate in Hz, as an integer from 8,000 through 48,000.

                `minimum: 8000`, `maximum: 48000`

              - `type: "audio/pcm"`

                - `"audio/pcm"`

          - `prompt_cache_breakpoint: optional object { mode, ttl }  or null`

            Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

            - `mode: "explicit" (default: "explicit")`

              The breakpoint mode. Always `explicit`.

              - `"explicit"`

            - `ttl: optional "30m" or "12h"`

              The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

              - `"30m"`

              - `"12h"`

        - `BetaResponseInputAudioFile object { file_id, type, format, prompt_cache_breakpoint }`

          An audio input in a user message, supplied through the Files API. The uploaded file must be at most 100 MiB and the complete clip at most 20 minutes. Use a .wav, .mp3, .m4a, .webm, .ogg, or .pcm filename extension. Container formats may omit `format`; raw PCM requires it.

          - `file_id: string`

            The ID of an uploaded audio file.

            `minLength: 1`

          - `type: "input_audio" (default: "input_audio")`

            The type of the input item. Always `input_audio`.

            - `"input_audio"`

          - `format: optional BetaResponseInputAudioFormat`

            Audio format. For WAV, MP3, M4A, WebM, and Ogg, omit `sample_rate`. For raw PCM, use `audio/pcm` with an integer `sample_rate` from 8,000 to 48,000 Hz. Raw PCM must be mono, signed 16-bit little-endian.

          - `prompt_cache_breakpoint: optional object { mode, ttl }  or null`

            Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

            - `mode: "explicit" (default: "explicit")`

              The breakpoint mode. Always `explicit`.

              - `"explicit"`

            - `ttl: optional "30m" or "12h"`

              The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

              - `"30m"`

              - `"12h"`

        - `BetaResponseClientVideoReference object { execution, type, video_id, prompt_cache_breakpoint }`

          A video the client reads locally.

          - `execution: "client" (default: "client")`

            - `"client"`

          - `type: "input_video_reference" (default: "input_video_reference")`

            - `"input_video_reference"`

          - `video_id: string`

            The client video ID, 1 to 64 UTF-8 bytes.

            `minLength: 1`, `maxLength: 64`

          - `prompt_cache_breakpoint: optional object { mode, ttl }  or null`

            Marks the end of the prompt prefix through this reference, before any reads.

            - `mode: "explicit" (default: "explicit")`

              The breakpoint mode. Always `explicit`.

              - `"explicit"`

            - `ttl: optional "30m" or "12h"`

              The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

              - `"30m"`

              - `"12h"`

        - `BetaResponseHostedVideoReference object { execution, file_id, type, prompt_cache_breakpoint }`

          An uploaded video the server reads through the Files API.

          - `execution: "server" (default: "server")`

            - `"server"`

          - `file_id: string`

            The ID of the uploaded video file, 1 to 64 UTF-8 bytes.

            `pattern: ^file[a-zA-Z0-9_-]*$`, `minLength: 1`, `maxLength: 64`

          - `type: "input_video_reference" (default: "input_video_reference")`

            - `"input_video_reference"`

          - `prompt_cache_breakpoint: optional object { mode, ttl }  or null`

            Marks the end of the prompt prefix through this reference, before any reads.

            - `mode: "explicit" (default: "explicit")`

              The breakpoint mode. Always `explicit`.

              - `"explicit"`

            - `ttl: optional "30m" or "12h"`

              The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

              - `"30m"`

              - `"12h"`

      - `role: "user"`

        - `"user"`

      - `type: optional "message"`

        - `"message"`

    - `BetaEasyInputMessage or object { content, role, agent, 2 more }  or BetaResponseOutputMessage or 35 more`

      - `BetaEasyInputMessage object { content, role, phase, type }`

        A message input to the model with a role indicating instruction following
        hierarchy. Instructions given with the `developer` or `system` role take
        precedence over instructions given with the `user` role. Messages with the
        `assistant` role are presumed to have been generated by the model in previous
        interactions.

      - `Message object { content, role, agent, 2 more }`

        A message input to the model with a role indicating instruction following
        hierarchy. Instructions given with the `developer` or `system` role take
        precedence over instructions given with the `user` role.

        - `content: BetaResponseInputMessageContentList`

          A list of one or many input items to the model, containing different content
          types.

        - `role: "user" or "system" or "developer"`

          The role of the message input. One of `user`, `system`, or `developer`.

          - `"user"`

          - `"system"`

          - `"developer"`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `status: optional "in_progress" or "completed" or "incomplete"`

          The status of item. One of `in_progress`, `completed`, or
          `incomplete`. Populated when items are returned via API.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

        - `type: optional "message"`

          The type of the message input. Always set to `message`.

          - `"message"`

      - `BetaResponseOutputMessage object { id, content, role, 4 more }`

        An output message from the model.

      - `FileSearchCall object { id, queries, status, 3 more }`

        The results of a file search tool call. See the
        [file search guide](/api/docs/guides/tools-file-search) for more information.

        - `id: string`

          The unique ID of the file search tool call.

        - `queries: array of string`

          The queries used to search for files.

        - `status: "in_progress" or "searching" or "completed" or 2 more`

          The status of the file search tool call. One of `in_progress`,
          `searching`, `incomplete` or `failed`,

          - `"in_progress"`

          - `"searching"`

          - `"completed"`

          - `"incomplete"`

          - `"failed"`

        - `type: "file_search_call"`

          The type of the file search tool call. Always `file_search_call`.

          - `"file_search_call"`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `results: optional array of object { attributes, file_id, filename, 2 more }  or null`

          The results of the file search tool call.

          - `attributes: optional map[string or number or boolean] or null`

            Set of 16 key-value pairs that can be attached to an object. This can be
            useful for storing additional information about the object in a structured
            format, and querying for objects via API or the dashboard. Keys are strings
            with a maximum length of 64 characters. Values are strings with a maximum
            length of 512 characters, booleans, or numbers.

            - `string`

              `maxLength: 512`

            - `number`

            - `boolean`

          - `file_id: optional string`

            The unique ID of the file.

          - `filename: optional string`

            The name of the file.

          - `score: optional number`

            The relevance score of the file - a value between 0 and 1.

            `format: float`

          - `text: optional string`

            The text that was retrieved from the file.

      - `ComputerCall object { id, call_id, pending_safety_checks, 5 more }`

        A tool call to a computer use tool. See the
        [computer use guide](/api/docs/guides/tools-computer-use) for more information.

        - `id: string`

          The unique ID of the computer call.

        - `call_id: string`

          An identifier used when responding to the tool call with output.

        - `pending_safety_checks: array of object { id, code, message }`

          The pending safety checks for the computer call.

          - `id: string`

            The ID of the pending safety check.

          - `code: optional string or null`

            The type of the pending safety check.

          - `message: optional string or null`

            Details about the pending safety check.

        - `status: "in_progress" or "completed" or "incomplete"`

          The status of the item. One of `in_progress`, `completed`, or
          `incomplete`. Populated when items are returned via API.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

        - `type: "computer_call" (default: "computer_call")`

          The type of the computer call. Always `computer_call`.

          - `"computer_call"`

        - `action: optional BetaComputerAction`

          A click action.

        - `actions: optional BetaComputerActionList`

          Flattened batched actions for `computer_use`. Each action includes an
          `type` discriminator and action-specific fields.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

      - `ComputerCallOutput object { call_id, output, type, 4 more }`

        The output of a computer tool call.

        - `call_id: string`

          The ID of the computer tool call that produced the output.

          `minLength: 1`, `maxLength: 64`

        - `output: BetaResponseComputerToolCallOutputScreenshot`

          A computer screenshot image used with the computer use tool.

        - `type: "computer_call_output" (default: "computer_call_output")`

          The type of the computer tool call output. Always `computer_call_output`.

          - `"computer_call_output"`

        - `id: optional string or null`

          The ID of the computer tool call output.

        - `acknowledged_safety_checks: optional array of object { id, code, message }  or null`

          The safety checks reported by the API that have been acknowledged by the developer.

          - `id: string`

            The ID of the pending safety check.

          - `code: optional string or null`

            The type of the pending safety check.

          - `message: optional string or null`

            Details about the pending safety check.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `status: optional "in_progress" or "completed" or "incomplete" or null`

          The status of the message input. One of `in_progress`, `completed`, or `incomplete`. Populated when input items are returned via API.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

      - `WebSearchCall object { id, status, type, 3 more }`

        The results of a web search tool call. See the
        [web search guide](/api/docs/guides/tools-web-search) for more information.

        - `id: string`

          The unique ID of the web search tool call.

        - `status: "in_progress" or "searching" or "completed" or 2 more`

          The status of the web search tool call.

          - `"in_progress"`

          - `"searching"`

          - `"completed"`

          - `"failed"`

          - `"incomplete"`

        - `type: "web_search_call"`

          The type of the web search tool call. Always `web_search_call`.

          - `"web_search_call"`

        - `action: optional Search { type, queries, query, sources }  or OpenPage { type, url }  or FindInPage { pattern, type, url }`

          An object describing the specific action taken in this web search call.
          Includes details on how the model used the web (search, open_page, find_in_page).

          - `Search object { type, queries, query, sources }`

            Action type "search" - Performs a web search query.

            - `type: "search"`

              The action type.

              - `"search"`

            - `queries: optional array of string`

              The search queries.

            - `query: optional string`

              The search query.

            - `sources: optional array of object { type, url }`

              The sources used in the search.

              - `type: "url"`

                The type of source. Always `url`.

                - `"url"`

              - `url: string`

                The URL of the source.

                `format: uri`

          - `OpenPage object { type, url }`

            Action type "open_page" - Opens a specific URL from search results.

            - `type: "open_page"`

              The action type.

              - `"open_page"`

            - `url: optional string or null`

              The URL opened by the model.

              `format: uri`

          - `FindInPage object { pattern, type, url }`

            Action type "find_in_page": Searches for a pattern within a loaded page.

            - `pattern: string`

              The pattern or text to search for within the page.

            - `type: "find_in_page"`

              The action type.

              - `"find_in_page"`

            - `url: optional string or null`

              The URL of the page searched for the pattern, when available.

              `format: uri`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `results: optional array of TextResult { type, snippet, title, url }  or ImageResult { caption, image_url, source_website_url, 6 more }  or null`

          - `TextResult object { type, snippet, title, url }`

            - `type: "text_result" (default: "text_result")`

              - `"text_result"`

            - `snippet: optional string`

              The snippet of the webpage result.

            - `title: optional string`

              The title of the webpage result.

            - `url: optional string`

              The URL of the webpage result.

              `format: uri`

          - `ImageResult object { caption, image_url, source_website_url, 6 more }`

            - `caption: string or null`

              An optional caption describing the image result.

            - `image_url: string`

              The canonical image URL for the result.

              `format: uri`

            - `source_website_url: string`

              The source website that published the image.

              `format: uri`

            - `thumbnail_url: string or null`

              An optional thumbnail URL for the image result.

              `format: uri`

            - `type: "image_result" (default: "image_result")`

              The result type. Always `image_result`.

              - `"image_result"`

            - `image_height: optional integer`

              Indexed original image height in pixels, when available. May differ from the current asset.

            - `image_width: optional integer`

              Indexed original image width in pixels, when available. May differ from the current asset.

            - `thumbnail_height: optional integer`

              Indexed thumbnail height in pixels, when available. May differ from the current asset.

            - `thumbnail_width: optional integer`

              Indexed thumbnail width in pixels, when available. May differ from the current asset.

      - `FunctionCall object { arguments, call_id, name, 7 more }`

        A tool call to run a function. See the
        [function calling guide](/api/docs/guides/function-calling) for more information.

        - `arguments: string`

          A JSON string of the arguments to pass to the function.

        - `call_id: string`

          The unique ID of the function tool call generated by the model.

        - `name: string`

          The name of the function to run.

        - `type: "function_call"`

          The type of the function tool call. Always `function_call`.

          - `"function_call"`

        - `id: optional string`

          The unique ID of the function tool call.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `async: optional boolean`

          Whether the function tool call runs asynchronously.

        - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

          The execution context that produced this tool call.

          - `Direct object { type }`

            - `type: "direct" (default: "direct")`

              - `"direct"`

          - `Program object { caller_id, type }`

            - `caller_id: string`

              The call ID of the program item that produced this tool call.

            - `type: "program" (default: "program")`

              - `"program"`

        - `namespace: optional string`

          The namespace of the function to run.

        - `status: optional "in_progress" or "completed" or "incomplete"`

          The status of the item. One of `in_progress`, `completed`, or
          `incomplete`. Populated when items are returned via API.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

      - `FunctionCallOutput object { output, type, id, 6 more }`

        The output of a function tool call.

        - `output: string or array of BetaResponseInputTextContent or BetaResponseInputImageContent or BetaResponseInputFileContent`

          Text, image, or file output of the function tool call.

          - `string`

            A JSON string of the output of the function tool call.

            `maxLength: 10485760`

          - `array of BetaResponseInputTextContent or BetaResponseInputImageContent or BetaResponseInputFileContent`

            An array of content outputs (text, image, file) for the function tool call.

            - `BetaResponseInputTextContent object { text, type, prompt_cache_breakpoint }`

              A text input to the model.

            - `BetaResponseInputImageContent object { type, detail, file_id, 2 more }`

              An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision)

            - `BetaResponseInputFileContent object { type, detail, file_data, 4 more }`

              A file input to the model.

        - `type: "function_call_output" (default: "function_call_output")`

          The type of the function tool call output. Always `function_call_output`.

          - `"function_call_output"`

        - `id: optional string or null`

          The unique ID of the function tool call output. Populated when this item is returned via API.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `call_id: optional string or null`

          The unique ID of the function tool call generated by the model.

          `minLength: 1`, `maxLength: 64`

        - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

          The execution context that produced this tool call.

          - `Direct object { type }`

            - `type: "direct" (default: "direct")`

              The caller type. Always `direct`.

              - `"direct"`

          - `Program object { caller_id, type }`

            - `caller_id: string`

              The call ID of the program item that produced this tool call.

              `minLength: 1`, `maxLength: 64`

            - `type: "program" (default: "program")`

              The caller type. Always `program`.

              - `"program"`

        - `name: optional string or null`

          The name of the tool that produced the output.

          `minLength: 1`, `maxLength: 128`

        - `namespace: optional string or null`

          The namespace of the tool that produced the output.

          `pattern: ^[a-zA-Z0-9_-]+$`, `minLength: 1`, `maxLength: 128`

        - `status: optional "in_progress" or "completed" or "incomplete" or null`

          The status of the item. One of `in_progress`, `completed`, or `incomplete`. Populated when items are returned via API.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

      - `AgentMessage object { author, content, recipient, 3 more }`

        A message routed between agents.

        - `author: string`

          The sending agent identity.

        - `content: array of BetaResponseInputTextContent or BetaResponseInputImageContent or EncryptedContent { encrypted_content, type }`

          Plaintext, image, or encrypted content sent between agents.

          - `BetaResponseInputTextContent object { text, type, prompt_cache_breakpoint }`

            A text input to the model.

          - `BetaResponseInputImageContent object { type, detail, file_id, 2 more }`

            An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision)

          - `EncryptedContent object { encrypted_content, type }`

            Opaque encrypted content that Responses API decrypts inside trusted model execution.

            - `encrypted_content: string`

              Opaque encrypted content.

              `maxLength: 10485760`

            - `type: "encrypted_content" (default: "encrypted_content")`

              The type of the input item. Always `encrypted_content`.

              - `"encrypted_content"`

        - `recipient: string`

          The destination agent identity.

        - `type: "agent_message" (default: "agent_message")`

          The item type. Always `agent_message`.

          - `"agent_message"`

        - `id: optional string or null`

          The unique ID of this agent message item.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

      - `MultiAgentCall object { action, arguments, call_id, 3 more }`

        - `action: "spawn_agent" or "interrupt_agent" or "list_agents" or 3 more`

          The multi-agent action that was executed.

          - `"spawn_agent"`

          - `"interrupt_agent"`

          - `"list_agents"`

          - `"send_message"`

          - `"followup_task"`

          - `"wait_agent"`

        - `arguments: string`

          The action arguments as a JSON string.

        - `call_id: string`

          The unique ID linking this call to its output.

          `minLength: 1`, `maxLength: 64`

        - `type: "multi_agent_call" (default: "multi_agent_call")`

          The item type. Always `multi_agent_call`.

          - `"multi_agent_call"`

        - `id: optional string or null`

          The unique ID of this multi-agent call.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

      - `MultiAgentCallOutput object { action, call_id, output, 3 more }`

        - `action: "spawn_agent" or "interrupt_agent" or "list_agents" or 3 more`

          The multi-agent action that produced this result.

          - `"spawn_agent"`

          - `"interrupt_agent"`

          - `"list_agents"`

          - `"send_message"`

          - `"followup_task"`

          - `"wait_agent"`

        - `call_id: string`

          The unique ID of the multi-agent call.

          `minLength: 1`, `maxLength: 64`

        - `output: array of object { text, type, annotations }`

          Text output returned by the multi-agent action.

          - `text: string`

            The text content.

            `maxLength: 10485760`

          - `type: "output_text" (default: "output_text")`

            The content type. Always `output_text`.

            - `"output_text"`

          - `annotations: optional array of FileCitation { file_id, filename, index, type }  or URLCitation { end_index, start_index, title, 2 more }  or ContainerFileCitation { container_id, end_index, file_id, 3 more }`

            Citations associated with the text content.

            - `FileCitation object { file_id, filename, index, type }`

              - `file_id: string`

                The ID of the file.

              - `filename: string`

                The filename of the file cited.

              - `index: integer`

                The index of the file in the list of files.

                `minimum: 0`

              - `type: "file_citation" (default: "file_citation")`

                The citation type. Always `file_citation`.

                - `"file_citation"`

            - `URLCitation object { end_index, start_index, title, 2 more }`

              - `end_index: integer`

                The index of the last character of the citation in the message.

                `minimum: 0`

              - `start_index: integer`

                The index of the first character of the citation in the message.

                `minimum: 0`

              - `title: string`

                The title of the cited resource.

              - `type: "url_citation" (default: "url_citation")`

                The citation type. Always `url_citation`.

                - `"url_citation"`

              - `url: string`

                The URL of the cited resource.

                `format: uri`

            - `ContainerFileCitation object { container_id, end_index, file_id, 3 more }`

              - `container_id: string`

                The ID of the container.

              - `end_index: integer`

                The index of the last character of the citation in the message.

                `minimum: 0`

              - `file_id: string`

                The ID of the container file.

              - `filename: string`

                The filename of the container file cited.

              - `start_index: integer`

                The index of the first character of the citation in the message.

                `minimum: 0`

              - `type: "container_file_citation" (default: "container_file_citation")`

                The citation type. Always `container_file_citation`.

                - `"container_file_citation"`

        - `type: "multi_agent_call_output" (default: "multi_agent_call_output")`

          The item type. Always `multi_agent_call_output`.

          - `"multi_agent_call_output"`

        - `id: optional string or null`

          The unique ID of this multi-agent call output.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

      - `ToolSearchCall object { arguments, type, id, 4 more }`

        - `arguments: unknown`

          The arguments supplied to the tool search call.

        - `type: "tool_search_call" (default: "tool_search_call")`

          The item type. Always `tool_search_call`.

          - `"tool_search_call"`

        - `id: optional string or null`

          The unique ID of this tool search call.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `call_id: optional string or null`

          The unique ID of the tool search call generated by the model.

          `minLength: 1`, `maxLength: 64`

        - `execution: optional "server" or "client"`

          Whether tool search was executed by the server or by the client.

          - `"server"`

          - `"client"`

        - `status: optional "in_progress" or "completed" or "incomplete" or null`

          The status of the tool search call.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

      - `ToolSearchOutput object { tools, type, id, 4 more }`

        - `tools: array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 12 more`

          The loaded tool definitions returned by the tool search output.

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

            - `filters: optional ComparisonFilter { key, type, value }  or unknown or null`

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

              - `BetaCompoundFilter = unknown`

                Combine multiple filters using `and` or `or`.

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

                - `network_policy: optional BetaContainerNetworkPolicyDisabled or BetaContainerNetworkPolicyAllowlist`

                  Network access policy for the container.

                  - `BetaContainerNetworkPolicyDisabled object { type }`

                  - `BetaContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

            - `type: "code_interpreter"`

              The type of the code interpreter tool. Always `code_interpreter`.

              - `"code_interpreter"`

            - `allowed_callers: optional array of "direct" or "programmatic" or null`

              The tool invocation context(s).

              `minItems: 1`

              - `"direct"`

              - `"programmatic"`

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

              Set the background of the generated image. One of `transparent`, `opaque`,
              or `auto`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`, including
              their `2026-09-08` snapshots, support `opaque` and `transparent`
              backgrounds. Transparent backgrounds are available for supported GPT Image
              models. For `gpt-image-2` and `gpt-image-2-2026-04-21`, this support is in
              preview. When using `transparent`, set the output format to `png` or `webp`.
              Default: `auto`.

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

              Control how much effort the model will exert to match the style and features, especially facial features, of input images. Supports `high` and `low` on `gpt-image-1.5`; `gpt-image-1-mini` supports only `low`. For `gpt-image-2`, omit this parameter. Defaults to `low` on supported models.

              - `"high"`

              - `"low"`

            - `input_image_mask: optional object { file_id, image_url }`

              Optional mask for inpainting. Contains `image_url`
              (string, optional) and `file_id` (string, optional).

              - `file_id: optional string`

                File ID for the mask image.

              - `image_url: optional string`

                Base64-encoded mask image.

            - `model: optional string or "gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

              The image generation model to use. One of `gpt-image-1-mini`,
              `gpt-image-1.5`, `gpt-image-2`,
              `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
              `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
              `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
              `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
              `gpt-image-2.6-sunburst`.

              `gpt-image-1` was shut down on October 23, 2026. Use
              `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

              - `string`

              - `"gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

                The image generation model to use. One of `gpt-image-1-mini`,
                `gpt-image-1.5`, `gpt-image-2`,
                `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
                `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
                `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
                `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
                `gpt-image-2.6-sunburst`.

                `gpt-image-1` was shut down on October 23, 2026. Use
                `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

                - `"gpt-image-1"`

                - `"gpt-image-1-mini"`

                - `"gpt-image-2"`

                - `"gpt-image-2-2026-04-21"`

                - `"gpt-image-2.5-sunburst"`

                - `"gpt-image-2.5-sunburst-2026-09-08"`

                - `"gpt-image-2.5-flare"`

                - `"gpt-image-2.5-flare-2026-09-08"`

                - `"gpt-image-2.6-sunburst"`

                - `"gpt-image-2.6-flare"`

                - `"gpt-image-1.5"`

                - `"chatgpt-image-latest"`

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

              The quality of the generated image. The GPT image models support `low`,
              `medium`, and `high`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`,
              including their `2026-09-08` snapshots, also support `xhigh` and `max`.
              Default: `auto`.

              - `"low"`

              - `"medium"`

              - `"high"`

              - `"xhigh"`

              - `"max"`

              - `"auto"`

            - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

              The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

              - `string`

              - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

                The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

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

            - `environment: optional BetaContainerAuto or BetaLocalEnvironment or BetaContainerReference or null`

              - `BetaContainerAuto object { type, file_ids, memory_limit, 2 more }`

              - `BetaLocalEnvironment object { type, skills }`

              - `BetaContainerReference object { container_id, type }`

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

            - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

          - `BetaToolSearchOutputNamespaceTool object { description, name, tools, type }`

            Groups function/custom tools under a shared namespace.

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

        - `type: "tool_search_output" (default: "tool_search_output")`

          The item type. Always `tool_search_output`.

          - `"tool_search_output"`

        - `id: optional string or null`

          The unique ID of this tool search output.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `call_id: optional string or null`

          The unique ID of the tool search call generated by the model.

          `minLength: 1`, `maxLength: 64`

        - `execution: optional "server" or "client"`

          Whether tool search was executed by the server or by the client.

          - `"server"`

          - `"client"`

        - `status: optional "in_progress" or "completed" or "incomplete" or null`

          The status of the tool search output.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

      - `AdditionalTools object { role, tools, type, 2 more }`

        - `role: "developer" (default: "developer")`

          The role that provided the additional tools. Only `developer` is supported.

          - `"developer"`

        - `tools: array of BetaReplayTool`

          A list of additional tools made available at this item.

          - `Function object { name, parameters, strict, 6 more }`

            Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

          - `FileSearch object { type, vector_store_ids, filters, 2 more }`

            A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

          - `Computer object { type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

          - `ComputerUsePreview object { display_height, display_width, environment, type }`

            A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

          - `WebSearch object { type, external_web_access, filters, 4 more }`

            Search the Internet for sources related to the prompt. Learn more about the
            [web search tool](/api/docs/guides/tools-web-search).

          - `Mcp object { server_label, type, allowed_callers, 9 more }`

            Give the model access to additional tools via remote Model Context Protocol
            (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

          - `CodeInterpreter object { container, type, allowed_callers }`

            A tool that runs Python code to help generate a response to a prompt.

          - `ProgrammaticToolCalling object { type }`

          - `ImageGeneration object { type, action, background, 13 more }`

            A tool that generates images using the GPT image models.

          - `Shell object { type, allowed_callers, environment }`

            A tool that allows the model to execute shell commands.

          - `Custom object { name, type, allowed_callers, 4 more }`

            A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

          - `Namespace object { description, name, tools, type }`

            Groups function/custom tools under a shared namespace.

          - `ToolSearch object { type, description, execution, parameters }`

            Hosted or BYOT tool search configuration for deferred tools.

          - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

            This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

          - `ApplyPatch object { type, allowed_callers }`

            Allows the assistant to create, delete, or update files using unified diffs.

        - `type: "additional_tools" (default: "additional_tools")`

          The item type. Always `additional_tools`.

          - `"additional_tools"`

        - `id: optional string or null`

          The unique ID of this additional tools item.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

      - `ConfigurationUpdate object { type, id, agent, 3 more }`

        An update to the conversation's response configuration. Supply one or more of
        `reasoning`, `text`, and `tools`. Each setting stays in effect until a later
        update changes it.

        - `type: "configuration_update" (default: "configuration_update")`

          The item type. Always `configuration_update`.

          - `"configuration_update"`

        - `id: optional string or null`

          The unique ID of the configuration update item.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `reasoning: optional object { effort, experimental }`

          Update the reasoning settings.

          - `effort: optional "none" or "minimal" or "low" or 4 more or null (default: "medium")`

            The reasoning effort to use for subsequent responses until another
            configuration update replaces it.

            - `"none"`

            - `"minimal"`

            - `"low"`

            - `"medium"`

            - `"high"`

            - `"xhigh"`

            - `"max"`

          - `experimental: optional object { persistent }`

            - `persistent: optional object { deadline }`

              To enable persistent reasoning, set `deadline` to `"24h"`, enable the `clock` tool, and omit `reasoning.effort` or set it to null. Tool results and mid-turn instructions keep the existing deadline. A new user turn after a final answer starts another 24 hours.

              - `deadline: "24h"`

                Allow up to 24 hours for the turn, including time spent waiting for tools. The `reasoning_deadline` item records the exact UTC cutoff.

                - `"24h"`

        - `text: optional object { format }`

          The text output configuration for subsequent responses.

          - `format: Text { type }  or BetaResponseFormatTextJSONSchemaConfig`

            Use a JSON schema for structured output or text to return to plain text.

            - `Text object { type }`

              Default response format. Used to generate text responses.

              - `type: "text"`

                The type of response format being defined. Always `text`.

                - `"text"`

            - `BetaResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

              JSON Schema response format. Used to generate structured JSON responses.
              Learn more about [Structured Outputs](/api/docs/guides/structured-outputs).

        - `tools: optional BetaToolUpdate`

          On supported models, change which tools are available from this point in
          the conversation.
          Use `add` or `remove`, or both for different tools. Use `replace` on its own.
          For an existing MCP server, use references to enable or disable methods.
          To change the server configuration, declare a new `server_label`.
          Keep the top-level `tools` and earlier input items unchanged so the API
          can reuse the cached prompt prefix.

      - `Reasoning object { id, summary, type, 4 more }`

        A description of the chain of thought used by a reasoning model while generating
        a response. Be sure to include these items in your `input` to the Responses API
        for subsequent turns of a conversation if you are manually
        [managing context](/api/docs/guides/conversation-state).

        - `id: string`

          The unique identifier of the reasoning content.

        - `summary: array of object { text, type }`

          Reasoning summary content.

          - `text: string`

            A summary of the reasoning output from the model so far.

          - `type: "summary_text" (default: "summary_text")`

            The type of the object. Always `summary_text`.

            - `"summary_text"`

        - `type: "reasoning"`

          The type of the object. Always `reasoning`.

          - `"reasoning"`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `content: optional array of object { text, type }`

          Reasoning text content.

          - `text: string`

            The reasoning text from the model.

          - `type: "reasoning_text" (default: "reasoning_text")`

            The type of the reasoning text. Always `reasoning_text`.

            - `"reasoning_text"`

        - `encrypted_content: optional string or null`

          The encrypted content of the reasoning item. This is populated by default
          for reasoning items returned by `POST /v1/responses` and WebSocket
          `response.create` requests.

          When streaming, use the completed reasoning item and its
          `encrypted_content` from the `response.output_item.done` event in
          subsequent requests. The `encrypted_content` in
          `response.output_item.added` may be incomplete. This is especially
          important when `store` is `false` or when using Zero Data Retention.

        - `status: optional "in_progress" or "completed" or "incomplete"`

          The status of the item. One of `in_progress`, `completed`, or
          `incomplete`. Populated when items are returned via API.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

      - `ReasoningDeadline object { id, deadline, reason, type }`

        - `id: string`

        - `deadline: string`

          RFC 3339 timestamp in UTC.

          `pattern: (Z|[+]00:00)$`

        - `reason: "activated" or "turn_start" or "updated"`

          - `"activated"`

          - `"turn_start"`

          - `"updated"`

        - `type: "reasoning_deadline" (default: "reasoning_deadline")`

          - `"reasoning_deadline"`

      - `CurrentTimeReminder object { id, current_time, type }`

        - `id: string`

        - `current_time: string`

          RFC 3339 timestamp in UTC.

          `pattern: (Z|[+]00:00)$`

        - `type: "current_time_reminder" (default: "current_time_reminder")`

          - `"current_time_reminder"`

      - `ClockCall object { id, call_id, type }`

        - `id: string`

        - `call_id: string`

        - `type: "clock_call" (default: "clock_call")`

          - `"clock_call"`

      - `ClockCallOutput object { id, call_id, output, type }`

        - `id: string`

        - `call_id: string`

        - `output: string`

          RFC 3339 timestamp in UTC.

          `pattern: (Z|[+]00:00)$`

        - `type: "clock_call_output" (default: "clock_call_output")`

          - `"clock_call_output"`

      - `Compaction object { encrypted_content, type, id, agent }`

        A compaction item generated by the [`v1/responses/compact` API](/api/reference/resources/responses/methods/compact).

        - `encrypted_content: string`

          The encrypted content of the compaction summary.

          `maxLength: 104857600`

        - `type: "compaction" (default: "compaction")`

          The type of the item. Always `compaction`.

          - `"compaction"`

        - `id: optional string or null`

          The ID of the compaction item.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

      - `ImageGenerationCall object { id, result, status, 10 more }`

        An image generation request made by the model.

        - `id: string`

          The unique ID of the image generation call.

        - `result: string or null`

          The generated image encoded in base64.

        - `status: "in_progress" or "completed" or "generating" or "failed"`

          The status of the image generation call.

          - `"in_progress"`

          - `"completed"`

          - `"generating"`

          - `"failed"`

        - `type: "image_generation_call"`

          The type of the image generation call. Always `image_generation_call`.

          - `"image_generation_call"`

        - `action: optional "generate" or "edit" or "auto" or null`

          The action used for image generation.

          - `"generate"`

          - `"edit"`

          - `"auto"`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `background: optional "transparent" or "opaque" or "auto" or null`

          The background setting used for generation.

          - `"transparent"`

          - `"opaque"`

          - `"auto"`

        - `error: optional object { code, message, param, 2 more }`

          Details of a moderation failure, when available.

          - `code: string or null`

            The error code.

          - `message: string`

            A description of the error.

          - `param: string or null`

            The related request parameter.

          - `type: string`

            The error type.

          - `moderation_details: optional object { categories, moderation_stage }`

            Public details for a `moderation_blocked` error, when available.

            - `categories: array of string`

              Public moderation categories. New category values may be added over time.

            - `moderation_stage: "input" or "output" or "unknown"`

              The stage where moderation blocked the image generation call.

              - `"input"`

              - `"output"`

              - `"unknown"`

        - `output_format: optional "png" or "webp" or "jpeg" or 2 more or null`

          The output format used for generation.

          - `"png"`

          - `"webp"`

          - `"jpeg"`

          - `"gif"`

          - `"svg"`

        - `quality: optional "low" or "medium" or "high" or 3 more or null`

          The quality of the image generated by the image generation tool call. One of `low`, `medium`, `high`, `xhigh`, `max`, or `auto`.

          - `"low"`

          - `"medium"`

          - `"high"`

          - `"xhigh"`

          - `"max"`

          - `"auto"`

        - `revised_prompt: optional string or null`

          The prompt that was used after any model prompt rewriting.

        - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or null`

          The image dimensions as a `WIDTHxHEIGHT` string, for example `1536x864`.

          - `string`

          - `"1024x1024" or "1024x1536" or "1536x1024"`

            The image dimensions as a `WIDTHxHEIGHT` string, for example `1536x864`.

            - `"1024x1024"`

            - `"1024x1536"`

            - `"1536x1024"`

        - `svg_usage: optional object { input_tokens, model, output_tokens, 2 more }`

          - `input_tokens: integer`

          - `model: string`

          - `output_tokens: integer`

          - `reasoning_tokens: integer`

          - `total_tokens: integer`

      - `CodeInterpreterCall object { id, code, container_id, 4 more }`

        A tool call to run code.

        - `id: string`

          The unique ID of the code interpreter tool call.

        - `code: string or null`

          The code to run, or null if not available.

        - `container_id: string`

          The ID of the container used to run the code.

        - `outputs: array of Logs { logs, type }  or Image { type, url }  or null`

          The outputs generated by the code interpreter, such as logs or images.
          Can be null if no outputs are available.

          - `Logs object { logs, type }`

            The logs output from the code interpreter.

            - `logs: string`

              The logs output from the code interpreter.

            - `type: "logs" (default: "logs")`

              The type of the output. Always `logs`.

              - `"logs"`

          - `Image object { type, url }`

            The image output from the code interpreter.

            - `type: "image" (default: "image")`

              The type of the output. Always `image`.

              - `"image"`

            - `url: string`

              The URL of the image output from the code interpreter.

              `format: uri`

        - `status: "in_progress" or "completed" or "incomplete" or 2 more`

          The status of the code interpreter tool call. Valid values are `in_progress`, `completed`, `incomplete`, `interpreting`, and `failed`.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

          - `"interpreting"`

          - `"failed"`

        - `type: "code_interpreter_call" (default: "code_interpreter_call")`

          The type of the code interpreter tool call. Always `code_interpreter_call`.

          - `"code_interpreter_call"`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

      - `ShellCall object { action, call_id, type, 5 more }`

        A tool representing a request to execute one or more shell commands.

        - `action: object { commands, max_output_length, timeout_ms }`

          The shell commands and limits that describe how to run the tool call.

          - `commands: array of string`

            Ordered shell commands for the execution environment to run.

          - `max_output_length: optional integer or null`

            Maximum number of UTF-8 characters to capture from combined stdout and stderr output.

          - `timeout_ms: optional integer or null`

            Maximum wall-clock time in milliseconds to allow the shell commands to run.

        - `call_id: string`

          The unique ID of the shell tool call generated by the model.

          `minLength: 1`, `maxLength: 64`

        - `type: "shell_call" (default: "shell_call")`

          The type of the item. Always `shell_call`.

          - `"shell_call"`

        - `id: optional string or null`

          The unique ID of the shell tool call. Populated when this item is returned via API.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

          The execution context that produced this tool call.

          - `Direct object { type }`

            - `type: "direct" (default: "direct")`

              The caller type. Always `direct`.

              - `"direct"`

          - `Program object { caller_id, type }`

            - `caller_id: string`

              The call ID of the program item that produced this tool call.

              `minLength: 1`, `maxLength: 64`

            - `type: "program" (default: "program")`

              The caller type. Always `program`.

              - `"program"`

        - `environment: optional BetaLocalEnvironment or BetaContainerReference or null`

          The environment to execute the shell commands in.

          - `BetaLocalEnvironment object { type, skills }`

          - `BetaContainerReference object { container_id, type }`

        - `status: optional "in_progress" or "completed" or "incomplete" or null`

          The status of the shell call. One of `in_progress`, `completed`, or `incomplete`.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

      - `ShellCallOutput object { call_id, output, type, 5 more }`

        The streamed output items emitted by a shell tool call.

        - `call_id: string`

          The unique ID of the shell tool call generated by the model.

          `minLength: 1`, `maxLength: 64`

        - `output: array of BetaResponseFunctionShellCallOutputContent`

          Captured chunks of stdout and stderr output, along with their associated outcomes.

          - `outcome: Timeout { type }  or Exit { exit_code, type }`

            The exit or timeout outcome associated with this shell call.

          - `stderr: string`

            Captured stderr output for the shell call.

            `maxLength: 10485760`

          - `stdout: string`

            Captured stdout output for the shell call.

            `maxLength: 10485760`

        - `type: "shell_call_output" (default: "shell_call_output")`

          The type of the item. Always `shell_call_output`.

          - `"shell_call_output"`

        - `id: optional string or null`

          The unique ID of the shell tool call output. Populated when this item is returned via API.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

          The execution context that produced this tool call.

          - `Direct object { type }`

            - `type: "direct" (default: "direct")`

              The caller type. Always `direct`.

              - `"direct"`

          - `Program object { caller_id, type }`

            - `caller_id: string`

              The call ID of the program item that produced this tool call.

              `minLength: 1`, `maxLength: 64`

            - `type: "program" (default: "program")`

              The caller type. Always `program`.

              - `"program"`

        - `max_output_length: optional integer or null`

          The maximum number of UTF-8 characters captured for this shell call's combined output.

        - `status: optional "in_progress" or "completed" or "incomplete" or null`

          The status of the shell call output.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

      - `ApplyPatchCall object { call_id, operation, status, 4 more }`

        A tool call representing a request to create, delete, or update files using diff patches.

        - `call_id: string`

          The unique ID of the apply patch tool call generated by the model.

          `minLength: 1`, `maxLength: 64`

        - `operation: CreateFile { diff, path, type }  or DeleteFile { path, type }  or UpdateFile { diff, path, type }`

          The specific create, delete, or update instruction for the apply_patch tool call.

          - `CreateFile object { diff, path, type }`

            Instruction for creating a new file via the apply_patch tool.

            - `diff: string`

              Unified diff content to apply when creating the file.

              `maxLength: 10485760`

            - `path: string`

              Path of the file to create relative to the workspace root.

              `minLength: 1`

            - `type: "create_file" (default: "create_file")`

              The operation type. Always `create_file`.

              - `"create_file"`

          - `DeleteFile object { path, type }`

            Instruction for deleting an existing file via the apply_patch tool.

            - `path: string`

              Path of the file to delete relative to the workspace root.

              `minLength: 1`

            - `type: "delete_file" (default: "delete_file")`

              The operation type. Always `delete_file`.

              - `"delete_file"`

          - `UpdateFile object { diff, path, type }`

            Instruction for updating an existing file via the apply_patch tool.

            - `diff: string`

              Unified diff content to apply to the existing file.

              `maxLength: 10485760`

            - `path: string`

              Path of the file to update relative to the workspace root.

              `minLength: 1`

            - `type: "update_file" (default: "update_file")`

              The operation type. Always `update_file`.

              - `"update_file"`

        - `status: "in_progress" or "completed"`

          The status of the apply patch tool call. One of `in_progress` or `completed`.

          - `"in_progress"`

          - `"completed"`

        - `type: "apply_patch_call" (default: "apply_patch_call")`

          The type of the item. Always `apply_patch_call`.

          - `"apply_patch_call"`

        - `id: optional string or null`

          The unique ID of the apply patch tool call. Populated when this item is returned via API.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

          The execution context that produced this tool call.

          - `Direct object { type }`

            - `type: "direct" (default: "direct")`

              The caller type. Always `direct`.

              - `"direct"`

          - `Program object { caller_id, type }`

            - `caller_id: string`

              The call ID of the program item that produced this tool call.

              `minLength: 1`, `maxLength: 64`

            - `type: "program" (default: "program")`

              The caller type. Always `program`.

              - `"program"`

      - `ApplyPatchCallOutput object { call_id, status, type, 4 more }`

        The streamed output emitted by an apply patch tool call.

        - `call_id: string`

          The unique ID of the apply patch tool call generated by the model.

          `minLength: 1`, `maxLength: 64`

        - `status: "completed" or "failed"`

          The status of the apply patch tool call output. One of `completed` or `failed`.

          - `"completed"`

          - `"failed"`

        - `type: "apply_patch_call_output" (default: "apply_patch_call_output")`

          The type of the item. Always `apply_patch_call_output`.

          - `"apply_patch_call_output"`

        - `id: optional string or null`

          The unique ID of the apply patch tool call output. Populated when this item is returned via API.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

          The execution context that produced this tool call.

          - `Direct object { type }`

            - `type: "direct" (default: "direct")`

              The caller type. Always `direct`.

              - `"direct"`

          - `Program object { caller_id, type }`

            - `caller_id: string`

              The call ID of the program item that produced this tool call.

              `minLength: 1`, `maxLength: 64`

            - `type: "program" (default: "program")`

              The caller type. Always `program`.

              - `"program"`

        - `output: optional string or null`

          Optional human-readable log text from the apply patch tool (e.g., patch results or errors).

          `maxLength: 10485760`

      - `McpListTools object { id, server_label, tools, 3 more }`

        A list of tools available on an MCP server.

        - `id: string`

          The unique ID of the list.

        - `server_label: string`

          The label of the MCP server.

        - `tools: array of object { input_schema, name, annotations, description }`

          The tools available on the server.

          - `input_schema: unknown`

            The JSON schema describing the tool's input.

          - `name: string`

            The name of the tool.

          - `annotations: optional unknown or null`

            Additional annotations about the tool.

          - `description: optional string or null`

            The description of the tool.

        - `type: "mcp_list_tools"`

          The type of the item. Always `mcp_list_tools`.

          - `"mcp_list_tools"`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `error: optional string or null`

          Error message if the server could not list tools.

      - `McpApprovalRequest object { id, arguments, name, 3 more }`

        A request for human approval of a tool invocation.

        - `id: string`

          The unique ID of the approval request.

        - `arguments: string`

          A JSON string of arguments for the tool.

        - `name: string`

          The name of the tool to run.

        - `server_label: string`

          The label of the MCP server making the request.

        - `type: "mcp_approval_request"`

          The type of the item. Always `mcp_approval_request`.

          - `"mcp_approval_request"`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

      - `McpApprovalResponse object { approval_request_id, approve, type, 3 more }`

        A response to an MCP approval request.

        - `approval_request_id: string`

          The ID of the approval request being answered.

        - `approve: boolean`

          Whether the request was approved.

        - `type: "mcp_approval_response"`

          The type of the item. Always `mcp_approval_response`.

          - `"mcp_approval_response"`

        - `id: optional string or null`

          The unique ID of the approval response

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `reason: optional string or null`

          Optional reason for the decision.

      - `McpCall object { id, arguments, name, 7 more }`

        An invocation of a tool on an MCP server.

        - `id: string`

          The unique ID of the tool call.

        - `arguments: string`

          A JSON string of the arguments passed to the tool.

        - `name: string`

          The name of the tool that was run.

        - `server_label: string`

          The label of the MCP server running the tool.

        - `type: "mcp_call"`

          The type of the item. Always `mcp_call`.

          - `"mcp_call"`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `approval_request_id: optional string or null`

          Unique identifier for the MCP tool call approval request.
          Include this value in a subsequent `mcp_approval_response` input to approve or reject the corresponding tool call.

        - `error: optional BetaMcpToolCallError or null`

          The error from the tool call, if any.

        - `output: optional string or null`

          The output from the tool call.

        - `status: optional "in_progress" or "completed" or "incomplete" or 2 more`

          The status of the tool call. One of `in_progress`, `completed`, `incomplete`, `calling`, or `failed`.

          - `"in_progress"`

          - `"completed"`

          - `"incomplete"`

          - `"calling"`

          - `"failed"`

      - `CustomToolCallOutput object { call_id, output, type, 3 more }`

        The output of a custom tool call from your code, being sent back to the model.

        - `call_id: string`

          The call ID, used to map this custom tool call output to a custom tool call.

        - `output: string or array of BetaResponseInputText or BetaResponseInputImage or BetaResponseInputFile`

          The output from the custom tool call generated by your code.
          Can be a string or an list of output content.

          - `StringOutput = string`

            A string of the output of the custom tool call.

          - `OutputContentList = array of BetaResponseInputText or BetaResponseInputImage or BetaResponseInputFile`

            Text, image, or file output of the custom tool call.

            - `BetaResponseInputText object { text, type, prompt_cache_breakpoint }`

              A text input to the model.

            - `BetaResponseInputImage object { detail, type, file_id, 2 more }`

              An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

            - `BetaResponseInputFile object { type, detail, file_data, 4 more }`

              A file input to the model.

        - `type: "custom_tool_call_output"`

          The type of the custom tool call output. Always `custom_tool_call_output`.

          - `"custom_tool_call_output"`

        - `id: optional string`

          The unique ID of the custom tool call output in the OpenAI platform.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

          The execution context that produced this tool call.

          - `Direct object { type }`

            - `type: "direct" (default: "direct")`

              The caller type. Always `direct`.

              - `"direct"`

          - `Program object { caller_id, type }`

            - `caller_id: string`

              The call ID of the program item that produced this tool call.

              `minLength: 1`, `maxLength: 64`

            - `type: "program" (default: "program")`

              The caller type. Always `program`.

              - `"program"`

      - `CustomToolCall object { call_id, input, name, 6 more }`

        A call to a custom tool created by the model.

        - `call_id: string`

          An identifier used to map this custom tool call to a tool call output.

        - `input: string`

          The input for the custom tool call generated by the model.

        - `name: string`

          The name of the custom tool being called.

        - `type: "custom_tool_call"`

          The type of the custom tool call. Always `custom_tool_call`.

          - `"custom_tool_call"`

        - `id: optional string`

          The unique ID of the custom tool call in the OpenAI platform.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `async: optional boolean`

          Whether the custom tool call runs asynchronously.

        - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

          The execution context that produced this tool call.

          - `Direct object { type }`

            - `type: "direct" (default: "direct")`

              - `"direct"`

          - `Program object { caller_id, type }`

            - `caller_id: string`

              The call ID of the program item that produced this tool call.

            - `type: "program" (default: "program")`

              - `"program"`

        - `namespace: optional string`

          The namespace of the custom tool being called.

      - `CompactionTrigger object { type, id, agent }`

        Compacts the current context. Must be the final input item.

        - `type: "compaction_trigger" (default: "compaction_trigger")`

          The type of the item. Always `compaction_trigger`.

          - `"compaction_trigger"`

        - `id: optional string or null`

          The unique ID of this compaction trigger.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

      - `ItemReference object { id, agent, type }`

        An internal identifier for an item to reference.

        - `id: string`

          The ID of the item to reference.

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

        - `type: optional "item_reference" or null (default: "item_reference")`

          The type of item to reference. Always `item_reference`.

          - `"item_reference"`

      - `Program object { id, call_id, code, 3 more }`

        - `id: string`

          The unique ID of this program item.

        - `call_id: string`

          The stable call ID of the program item.

          `minLength: 1`, `maxLength: 64`

        - `code: string`

          The JavaScript source executed by programmatic tool calling.

          `maxLength: 10485760`

        - `fingerprint: string`

          Opaque program replay fingerprint that must be round-tripped.

          `maxLength: 10485760`

        - `type: "program" (default: "program")`

          The item type. Always `program`.

          - `"program"`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

      - `ProgramOutput object { id, call_id, result, 3 more }`

        - `id: string`

          The unique ID of this program output item.

        - `call_id: string`

          The call ID of the program item.

          `minLength: 1`, `maxLength: 64`

        - `result: string`

          The result produced by the program item.

          `maxLength: 10485760`

        - `status: "completed" or "incomplete"`

          The terminal status of the program output.

          - `"completed"`

          - `"incomplete"`

        - `type: "program_output" (default: "program_output")`

          The item type. Always `program_output`.

          - `"program_output"`

        - `agent: optional object { agent_name }  or null`

          The agent that produced this item.

          - `agent_name: string`

            The canonical name of the agent that produced this item.

    - `BetaResponseVideoMetadataCallInput object { id, call_id, execution, 4 more }`

      A request to return the source video's metadata.

      - `id: string`

      - `call_id: string`

        `minLength: 1`, `maxLength: 64`

      - `execution: "client" or "server"`

        - `"client"`

        - `"server"`

      - `type: "video_metadata_call" (default: "video_metadata_call")`

        - `"video_metadata_call"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `file_id: optional string or null`

        The uploaded video file ID for server execution, 1 to 64 UTF-8 bytes.

        `minLength: 1`, `maxLength: 64`

      - `video_id: optional string or null`

        The client video ID, 1 to 64 UTF-8 bytes.

        `minLength: 1`, `maxLength: 64`

    - `BetaResponseVideoReadCallInput object { id, call_id, end_seconds, 10 more }`

      A request to read an interval of video. Only completed calls can be replayed.

      - `id: string`

      - `call_id: string`

        `minLength: 1`, `maxLength: 64`

      - `end_seconds: number`

        `exclusiveMinimum: 0`

      - `execution: "client" or "server"`

        - `"client"`

        - `"server"`

      - `modalities: array of "frames" or "audio"`

        `minItems: 1`, `maxItems: 2`

        - `"frames"`

        - `"audio"`

      - `start_seconds: number`

        `minimum: 0`

      - `status: "completed" (default: "completed")`

        - `"completed"`

      - `type: "video_read_call" (default: "video_read_call")`

        - `"video_read_call"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `compression: optional number or null`

        `minimum: 0`, `maximum: 1`

      - `file_id: optional string or null`

        The uploaded video file ID for server execution, 1 to 64 UTF-8 bytes.

        `minLength: 1`, `maxLength: 64`

      - `frames: optional BetaResponseVideoFrameOptions or null`

        Frame sampling, resizing, and crop options for a video read.

        - `fps: number`

          The requested frame sampling rate in frames per second.

          `exclusiveMinimum: 0`

        - `crop: optional object { height, width, x, y }  or null`

          A rectangle in full-resolution display pixels measured from the top-left corner of the source. Apply the crop before resizing.

          - `height: integer`

            `minimum: 1`, `maximum: 4294967295`

          - `width: integer`

            `minimum: 1`, `maximum: 4294967295`

          - `x: integer`

            `minimum: 0`, `maximum: 4294967295`

          - `y: integer`

            `minimum: 0`, `maximum: 4294967295`

        - `size: optional object { height, width }  or null`

          The output frame dimensions in pixels after cropping.

          - `height: integer`

            `minimum: 1`, `maximum: 4294967295`

          - `width: integer`

            `minimum: 1`, `maximum: 4294967295`

      - `video_id: optional string or null`

        The client video ID, 1 to 64 UTF-8 bytes.

        `minLength: 1`, `maxLength: 64`

    - `BetaResponseVideoMetadataCallOutputInput object { call_id, output, type, 3 more }`

      Source video metadata or a diagnostic from a server metadata call.

      - `call_id: string`

        `minLength: 1`, `maxLength: 64`

      - `output: BetaResponseVideoMetadataInput or string`

        Properties of the source video.

        - `BetaResponseVideoMetadataInput object { duration_seconds, has_audio, height, 2 more }`

          Properties of the source video.

          - `duration_seconds: number`

            `exclusiveMinimum: 0`

          - `has_audio: boolean`

          - `height: integer`

            `minimum: 1`, `maximum: 4294967295`

          - `width: integer`

            `minimum: 1`, `maximum: 4294967295`

          - `source_fps: optional number or null`

            The source frame rate. Required for client-executed metadata calls.

            `exclusiveMinimum: 0`

        - `string`

          `minLength: 1`, `maxLength: 2000`

      - `type: "video_metadata_call_output" (default: "video_metadata_call_output")`

        - `"video_metadata_call_output"`

      - `id: optional string or null`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `execution: optional "client" or "server"`

        - `"client"`

        - `"server"`

    - `BetaResponseVideoReadCallOutputInput object { call_id, execution, output, 4 more }`

      Media or a diagnostic supplied in response to a video read call.

      - `call_id: string`

        `minLength: 1`, `maxLength: 64`

      - `execution: "client" or "server"`

        - `"client"`

        - `"server"`

      - `output: BetaResponseVideoMediaInput or string`

        Return a diagnostic string if the requested media could not be read.

        - `BetaResponseVideoMediaInput object { audio, frames, prompt_cache_breakpoint }`

          Timestamped frames and audio for a requested video interval.

          - `audio: optional object { audio_url, start_seconds }  or null`

            - `audio_url: string`

              For a client read, supply one WAV or M4A recording at least 12.5 milliseconds long as an inline base64 data URL. When replaying a server read, pass back the original `audio/pcm` data URL unchanged. It contains mono 24 kHz PCM16 audio.

              `pattern: ^\s*data:audio/(?:pcm|wav|wave|x-wav|mp4|m4a|x-m4a)(?:;[^;,=]+=[^;,]*)*;[Bb][Aa][Ss][Ee]64(?:;[^;,=]+=[^;,]*)*,\s*[A-Za-z0-9+/]`, `maxLength: 52428800`

            - `start_seconds: number`

              The recording's start time in source seconds. For a client-executed read, match the requested start. A server read may start at the first available sample.

              `minimum: 0`

          - `frames: optional array of object { image_url, timestamp_seconds }  or null`

            Frames in strictly increasing timestamp order. For a client read, supply at least one frame if frames were requested. For a server read, replay the returned media unchanged. The requested interval may contain only audio or only frames, even when both were requested.

            `maxItems: 16384`

            - `image_url: string`

              A PNG or JPEG frame as an inline base64 data URL. Each image may be up to 50 MiB before base64 encoding.

              `pattern: ^\s*data:image/(?:png|jpeg)(?:;[^;,=]+=[^;,]*)*;[Bb][Aa][Ss][Ee]64(?:;[^;,=]+=[^;,]*)*,\s*[A-Za-z0-9+/]`, `maxLength: 1073741824`

            - `timestamp_seconds: number`

              The decoded frame's timestamp in source seconds. It must fall in the requested interval, inclusive of the start and exclusive of the end, with the end capped at the source duration.

              `minimum: 0`

          - `prompt_cache_breakpoint: optional object { mode, ttl }  or null`

            Marks the end of the prompt prefix through all frames and audio in this read.

            - `mode: "explicit" (default: "explicit")`

              The breakpoint mode. Always `explicit`.

              - `"explicit"`

            - `ttl: optional "30m" or "12h"`

              The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

              - `"30m"`

              - `"12h"`

        - `string`

          `minLength: 1`, `maxLength: 2000`

      - `status: "completed" (default: "completed")`

        The tool finished processing the call and returned media or a diagnostic.

        - `"completed"`

      - `type: "video_read_call_output" (default: "video_read_call_output")`

        - `"video_read_call_output"`

      - `id: optional string or null`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `BetaEasyInputMessage object { content, role, phase, type }`

      A message input to the model with a role indicating instruction following
      hierarchy. Instructions given with the `developer` or `system` role take
      precedence over instructions given with the `user` role. Messages with the
      `assistant` role are presumed to have been generated by the model in previous
      interactions.

- `instructions: optional string or null`

  A system (or developer) message inserted into the model's context.
  When used along with `previous_response_id`, the instructions from a previous response will not be carried over to the next response. This makes it simple to swap out system (or developer) messages in new responses.

- `previous_response_id: optional string or null`

  The unique ID of the previous response to the model. Use this to create multi-turn conversations. Learn more about [conversation state](/api/docs/guides/conversation-state). Cannot be used in conjunction with `conversation`.

- `prompt_cache_key: optional string or null`

  A key to use when reading from or writing to the prompt cache.

  `maxLength: 64`

- `prompt_cache_options: optional object { mode, ttl }  or null`

  Options for prompt caching. Supported for `gpt-5.6` and later models. By default, OpenAI automatically chooses one implicit cache breakpoint. You can add explicit breakpoints to content blocks with `prompt_cache_breakpoint`. Each request can write up to four breakpoints. For cache matching, OpenAI considers up to the latest 80 breakpoints in the conversation, without a content-block lookback limit. Set `mode` to `explicit` to disable the implicit breakpoint. The `ttl` defaults to `30m`. Supported lifetimes depend on the API. See the [prompt caching guide](/api/docs/guides/prompt-caching) for current details.

  - `mode: optional "implicit" or "explicit"`

    Controls whether OpenAI automatically creates an implicit cache breakpoint. Defaults to `implicit`. With `implicit`, OpenAI creates one implicit breakpoint and writes up to the latest three explicit breakpoints in the request. With `explicit`, OpenAI does not create an implicit breakpoint and writes up to the latest four explicit breakpoints. If there are no explicit breakpoints, the request does not use prompt caching.

    - `"implicit"`

    - `"explicit"`

  - `ttl: optional "30m"`

    The minimum lifetime applied to every implicit and explicit cache breakpoint written by the request. Defaults to `30m`, which is currently the only supported value. The backend may retain cache entries for longer.

    - `"30m"`

- `prompt_cache_retention: optional "in_memory" or "24h" or null`

  How long to retain a prompt cache entry created by this request.

  - `"in_memory"`

  - `"24h"`

- `reasoning: optional object { context, effort, experimental, 3 more }  or null`

  Configuration options for reasoning behavior.

  - `context: optional "auto" or "current_turn" or "all_turns" or null`

    Controls which reasoning items are rendered back to the model on later turns.
    If omitted or set to `auto`, the model determines the context mode. The
    `gpt-5.6` model family defaults to `all_turns`; earlier models default to
    `current_turn`.

    When returned on a response, this is the effective reasoning context mode
    used for the response.

    - `"auto"`

    - `"current_turn"`

    - `"all_turns"`

  - `effort: optional "none" or "minimal" or "low" or 4 more or null (default: "medium")`

    Constrains effort on reasoning for reasoning models. Currently supported
    values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, and `max`.
    Reducing reasoning effort can result in faster responses and fewer tokens
    used on reasoning in a response. Not all reasoning models support every
    value. See the
    [reasoning guide](/api/docs/guides/reasoning)
    for model-specific support.

    - `"none"`

    - `"minimal"`

    - `"low"`

    - `"medium"`

    - `"high"`

    - `"xhigh"`

    - `"max"`

  - `experimental: optional object { persistent }`

    Experimental reasoning capabilities.

    - `persistent: optional object { deadline }`

      To enable persistent reasoning, set `deadline` to `"24h"`, enable the `clock` tool, and omit `reasoning.effort` or set it to null. Tool results and mid-turn instructions keep the existing deadline. A new user turn after a final answer starts another 24 hours.

      - `deadline: "24h"`

        Allow up to 24 hours for the turn, including time spent waiting for tools. The `reasoning_deadline` item records the exact UTC cutoff.

        - `"24h"`

  - `generate_summary: optional "auto" or "concise" or "detailed" or null`

    **Deprecated:** use `summary` instead.

    A summary of the reasoning performed by the model. This can be
    useful for debugging and understanding the model's reasoning process.
    One of `auto`, `concise`, or `detailed`.

    - `"auto"`

    - `"concise"`

    - `"detailed"`

  - `mode: optional string or "standard" or "pro"`

    Controls the reasoning execution mode for the request.

    When returned on a response, this is the effective execution mode.

    - `string`

    - `"standard" or "pro"`

      Controls the reasoning execution mode for the request.

      When returned on a response, this is the effective execution mode.

      - `"standard"`

      - `"pro"`

  - `summary: optional "auto" or "concise" or "detailed" or null`

    A summary of the reasoning performed by the model. This can be
    useful for debugging and understanding the model's reasoning process.
    One of `auto`, `concise`, or `detailed`.

    `concise` is supported for `computer-use-preview` models and all reasoning models after `gpt-5`.

    - `"auto"`

    - `"concise"`

    - `"detailed"`

- `safety_identifier: optional string or null`

  A stable identifier used for safety monitoring and abuse detection.

  `maxLength: 128`

- `service_tier: optional "auto" or "default" or "fast" or 2 more or null`

  Specifies the processing type used for serving the request.   - If set to 'auto', then the request will be processed with the service tier configured in the Project settings. Unless otherwise configured, the Project will use 'default'.   - If set to 'default', then the request will be processed with the standard pricing and performance for the selected model.   - If set to '[flex](/api/docs/guides/flex-processing)', then the request will be processed with the Flex Processing service tier.   - To opt-in to [Fast mode](/api/docs/guides/fast-mode) at the request level, include the `service_tier=fast` or `service_tier=priority` parameter for Responses or Chat Completions. For models with a dedicated Fast tier, either value resolves to `service_tier=fast`; for other models, either value resolves to `service_tier=priority`.   - When not set, the default behavior is 'auto'.
  When the `service_tier` parameter is set, the response body will include the `service_tier` value based on the processing mode actually used to serve the request. This response value may be different from the value set in the parameter.

  - `"auto"`

  - `"default"`

  - `"fast"`

  - `"flex"`

  - `"priority"`

- `tools: optional array of Function { name, parameters, strict, 6 more }  or FileSearch { type, vector_store_ids, filters, 2 more }  or Computer { type }  or 14 more or null`

  A list of tools that the model may call while generating the response.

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

    - `filters: optional ComparisonFilter { key, type, value }  or unknown or null`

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

      - `BetaCompoundFilter = unknown`

        Combine multiple filters using `and` or `or`.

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

        - `network_policy: optional BetaContainerNetworkPolicyDisabled or BetaContainerNetworkPolicyAllowlist`

          Network access policy for the container.

          - `BetaContainerNetworkPolicyDisabled object { type }`

          - `BetaContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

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

      Set the background of the generated image. One of `transparent`, `opaque`,
      or `auto`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`, including
      their `2026-09-08` snapshots, support `opaque` and `transparent`
      backgrounds. Transparent backgrounds are available for supported GPT Image
      models. For `gpt-image-2` and `gpt-image-2-2026-04-21`, this support is in
      preview. When using `transparent`, set the output format to `png` or `webp`.
      Default: `auto`.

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

      Control how much effort the model will exert to match the style and features, especially facial features, of input images. Supports `high` and `low` on `gpt-image-1.5`; `gpt-image-1-mini` supports only `low`. For `gpt-image-2`, omit this parameter. Defaults to `low` on supported models.

      - `"high"`

      - `"low"`

    - `input_image_mask: optional object { file_id, image_url }`

      Optional mask for inpainting. Contains `image_url`
      (string, optional) and `file_id` (string, optional).

      - `file_id: optional string`

        File ID for the mask image.

      - `image_url: optional string`

        Base64-encoded mask image.

    - `model: optional string or "gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

      The image generation model to use. One of `gpt-image-1-mini`,
      `gpt-image-1.5`, `gpt-image-2`,
      `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
      `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
      `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
      `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
      `gpt-image-2.6-sunburst`.

      `gpt-image-1` was shut down on October 23, 2026. Use
      `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

      - `string`

      - `"gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

        The image generation model to use. One of `gpt-image-1-mini`,
        `gpt-image-1.5`, `gpt-image-2`,
        `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
        `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
        `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
        `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
        `gpt-image-2.6-sunburst`.

        `gpt-image-1` was shut down on October 23, 2026. Use
        `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

        - `"gpt-image-1"`

        - `"gpt-image-1-mini"`

        - `"gpt-image-2"`

        - `"gpt-image-2-2026-04-21"`

        - `"gpt-image-2.5-sunburst"`

        - `"gpt-image-2.5-sunburst-2026-09-08"`

        - `"gpt-image-2.5-flare"`

        - `"gpt-image-2.5-flare-2026-09-08"`

        - `"gpt-image-2.6-sunburst"`

        - `"gpt-image-2.6-flare"`

        - `"gpt-image-1.5"`

        - `"chatgpt-image-latest"`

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

      The quality of the generated image. The GPT image models support `low`,
      `medium`, and `high`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`,
      including their `2026-09-08` snapshots, also support `xhigh` and `max`.
      Default: `auto`.

      - `"low"`

      - `"medium"`

      - `"high"`

      - `"xhigh"`

      - `"max"`

      - `"auto"`

    - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

      The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

      - `string`

      - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

        The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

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

    - `environment: optional BetaContainerAuto or BetaLocalEnvironment or BetaContainerReference or null`

      - `BetaContainerAuto object { type, file_ids, memory_limit, 2 more }`

      - `BetaLocalEnvironment object { type, skills }`

      - `BetaContainerReference object { container_id, type }`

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

    - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

        - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

### Returns

- `BetaCompactedResponse object { id, created_at, object, 5 more }`

  - `id: string`

    The unique identifier for the compacted response.

  - `created_at: integer`

    Unix timestamp (in seconds) when the compacted conversation was created.

    `format: unixtime`

  - `object: "response.compaction" (default: "response.compaction")`

    The object type. Always `response.compaction`.

    - `"response.compaction"`

  - `output: array of Message { id, content, role, 4 more }  or Program { id, call_id, code, 3 more }  or ProgramOutput { id, call_id, result, 3 more }  or 27 more`

    The compacted list of output items.

    - `Message object { id, content, role, 4 more }`

      A message to or from the model.

      - `id: string`

        The unique ID of the message.

      - `content: array of BetaResponseInputText or BetaResponseOutputText or Text { text, type }  or 7 more`

        The content of the message

        - `BetaResponseInputText object { text, type, prompt_cache_breakpoint }`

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

        - `BetaResponseOutputText object { annotations, logprobs, text, type }`

          A text output from the model.

          - `annotations: array of FileCitation { file_id, filename, index, type }  or URLCitation { end_index, start_index, title, 2 more }  or ContainerFileCitation { container_id, end_index, file_id, 3 more }  or FilePath { file_id, index, type }`

            The annotations of the text output.

            - `FileCitation object { file_id, filename, index, type }`

              A citation to a file.

              - `file_id: string`

                The ID of the file.

              - `filename: string`

                The filename of the file cited.

              - `index: integer`

                The index in the output text at which to insert the file citation.

              - `type: "file_citation" (default: "file_citation")`

                The type of the file citation. Always `file_citation`.

                - `"file_citation"`

            - `URLCitation object { end_index, start_index, title, 2 more }`

              A citation for a web resource used to generate a model response.

              - `end_index: integer`

                The index of the last character of the URL citation in the message.

              - `start_index: integer`

                The index of the first character of the URL citation in the message.

              - `title: string`

                The title of the web resource.

              - `type: "url_citation" (default: "url_citation")`

                The type of the URL citation. Always `url_citation`.

                - `"url_citation"`

              - `url: string`

                The URL of the web resource.

                `format: uri`

            - `ContainerFileCitation object { container_id, end_index, file_id, 3 more }`

              A citation for a container file used to generate a model response.

              - `container_id: string`

                The ID of the container file.

              - `end_index: integer`

                The index of the last character of the container file citation in the message.

              - `file_id: string`

                The ID of the file.

              - `filename: string`

                The filename of the container file cited.

              - `start_index: integer`

                The index of the first character of the container file citation in the message.

              - `type: "container_file_citation" (default: "container_file_citation")`

                The type of the container file citation. Always `container_file_citation`.

                - `"container_file_citation"`

            - `FilePath object { file_id, index, type }`

              A path to a file.

              - `file_id: string`

                The ID of the file.

              - `index: integer`

                The index of the file in the list of files.

              - `type: "file_path"`

                The type of the file path. Always `file_path`.

                - `"file_path"`

          - `logprobs: array of object { token, bytes, logprob, top_logprobs }`

            - `token: string`

            - `bytes: array of number`

            - `logprob: number`

            - `top_logprobs: array of object { token, bytes, logprob }`

              - `token: string`

              - `bytes: array of number`

              - `logprob: number`

          - `text: string`

            The text output from the model.

          - `type: "output_text" (default: "output_text")`

            The type of the output text. Always `output_text`.

            - `"output_text"`

        - `Text object { text, type }`

          A text content.

          - `text: string`

          - `type: "text" (default: "text")`

            - `"text"`

        - `SummaryText object { text, type }`

          A summary text from the model.

          - `text: string`

            A summary of the reasoning output from the model so far.

          - `type: "summary_text" (default: "summary_text")`

            The type of the object. Always `summary_text`.

            - `"summary_text"`

        - `ReasoningText object { text, type }`

          Reasoning text from the model.

          - `text: string`

            The reasoning text from the model.

          - `type: "reasoning_text" (default: "reasoning_text")`

            The type of the reasoning text. Always `reasoning_text`.

            - `"reasoning_text"`

        - `BetaResponseOutputRefusal object { refusal, type }`

          A refusal from the model.

          - `refusal: string`

            The refusal explanation from the model.

          - `type: "refusal" (default: "refusal")`

            The type of the refusal. Always `refusal`.

            - `"refusal"`

        - `BetaResponseInputImage object { detail, type, file_id, 2 more }`

          An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

          - `detail: BetaImageDetail`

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

        - `ComputerScreenshot object { detail, file_id, image_url, 2 more }`

          A screenshot of a computer.

          - `detail: BetaImageDetail`

            The detail level of the screenshot image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

          - `file_id: string or null`

            The identifier of an uploaded file that contains the screenshot.

          - `image_url: string or null`

            The URL of the screenshot image.

            `format: uri`

          - `type: "computer_screenshot" (default: "computer_screenshot")`

            Specifies the event type. For a computer screenshot, this property is always set to `computer_screenshot`.

            - `"computer_screenshot"`

          - `prompt_cache_breakpoint: optional object { mode, ttl }`

            Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

            - `mode: "explicit" (default: "explicit")`

              The breakpoint mode. Always `explicit`.

              - `"explicit"`

            - `ttl: optional "30m" or "12h"`

              The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

              - `"30m"`

              - `"12h"`

        - `BetaResponseInputFile object { type, detail, file_data, 4 more }`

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

        - `EncryptedContent object { encrypted_content, type }`

          Opaque encrypted content that Responses API decrypts inside trusted model execution.

          - `encrypted_content: string`

            Opaque encrypted content.

          - `type: "encrypted_content" (default: "encrypted_content")`

            The type of the input item. Always `encrypted_content`.

            - `"encrypted_content"`

      - `role: "unknown" or "user" or "assistant" or 5 more`

        The role of the message. One of `unknown`, `user`, `assistant`, `system`, `critic`, `discriminator`, `developer`, or `tool`.

        - `"unknown"`

        - `"user"`

        - `"assistant"`

        - `"system"`

        - `"critic"`

        - `"discriminator"`

        - `"developer"`

        - `"tool"`

      - `status: "in_progress" or "completed" or "incomplete"`

        The status of item. One of `in_progress`, `completed`, or `incomplete`. Populated when items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

      - `type: "message" (default: "message")`

        The type of the message. Always set to `message`.

        - `"message"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `phase: optional "commentary" or "final_answer" or null`

        Labels an `assistant` message as intermediate commentary (`commentary`) or the final answer (`final_answer`). For models like `gpt-5.3-codex` and beyond, when sending follow-up requests, preserve and resend phase on all assistant messages — dropping it can degrade performance. Not used for user messages.

        - `"commentary"`

        - `"final_answer"`

    - `Program object { id, call_id, code, 3 more }`

      - `id: string`

        The unique ID of the program item.

      - `call_id: string`

        The stable call ID of the program item.

      - `code: string`

        The JavaScript source executed by programmatic tool calling.

      - `fingerprint: string`

        Opaque program replay fingerprint that must be round-tripped.

      - `type: "program" (default: "program")`

        The type of the item. Always `program`.

        - `"program"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ProgramOutput object { id, call_id, result, 3 more }`

      - `id: string`

        The unique ID of the program output item.

      - `call_id: string`

        The call ID of the program item.

      - `result: string`

        The result produced by the program item.

      - `status: "completed" or "incomplete"`

        The terminal status of the program output item.

        - `"completed"`

        - `"incomplete"`

      - `type: "program_output" (default: "program_output")`

        The type of the item. Always `program_output`.

        - `"program_output"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `FunctionCall object { arguments, call_id, name, 7 more }`

      A tool call to run a function. See the
      [function calling guide](/api/docs/guides/function-calling) for more information.

      - `arguments: string`

        A JSON string of the arguments to pass to the function.

      - `call_id: string`

        The unique ID of the function tool call generated by the model.

      - `name: string`

        The name of the function to run.

      - `type: "function_call"`

        The type of the function tool call. Always `function_call`.

        - `"function_call"`

      - `id: optional string`

        The unique ID of the function tool call.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `async: optional boolean`

        Whether the function tool call runs asynchronously.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

          - `type: "program" (default: "program")`

            - `"program"`

      - `namespace: optional string`

        The namespace of the function to run.

      - `status: optional "in_progress" or "completed" or "incomplete"`

        The status of the item. One of `in_progress`, `completed`, or
        `incomplete`. Populated when items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `MultiAgentCall object { id, action, arguments, 3 more }`

      - `id: string`

        The unique ID of the multi-agent call item.

      - `action: "spawn_agent" or "interrupt_agent" or "list_agents" or 3 more`

        The multi-agent action to execute.

        - `"spawn_agent"`

        - `"interrupt_agent"`

        - `"list_agents"`

        - `"send_message"`

        - `"followup_task"`

        - `"wait_agent"`

      - `arguments: string`

        The JSON string of arguments generated for the action.

      - `call_id: string`

        The unique ID linking this call to its output.

      - `type: "multi_agent_call" (default: "multi_agent_call")`

        The type of the multi-agent call. Always `multi_agent_call`.

        - `"multi_agent_call"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `MultiAgentCallOutput object { id, action, call_id, 3 more }`

      - `id: string`

        The unique ID of the multi-agent call output item.

      - `action: "spawn_agent" or "interrupt_agent" or "list_agents" or 3 more`

        The multi-agent action that produced this result.

        - `"spawn_agent"`

        - `"interrupt_agent"`

        - `"list_agents"`

        - `"send_message"`

        - `"followup_task"`

        - `"wait_agent"`

      - `call_id: string`

        The unique ID of the multi-agent call.

      - `output: array of BetaResponseOutputText`

        Text output returned by the multi-agent action.

        - `annotations: array of FileCitation { file_id, filename, index, type }  or URLCitation { end_index, start_index, title, 2 more }  or ContainerFileCitation { container_id, end_index, file_id, 3 more }  or FilePath { file_id, index, type }`

          The annotations of the text output.

        - `logprobs: array of object { token, bytes, logprob, top_logprobs }`

        - `text: string`

          The text output from the model.

        - `type: "output_text" (default: "output_text")`

          The type of the output text. Always `output_text`.

      - `type: "multi_agent_call_output" (default: "multi_agent_call_output")`

        The type of the multi-agent result. Always `multi_agent_call_output`.

        - `"multi_agent_call_output"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ToolSearchCall object { id, arguments, call_id, 5 more }`

      - `id: string`

        The unique ID of the tool search call item.

      - `arguments: unknown`

        Arguments used for the tool search call.

      - `call_id: string or null`

        The unique ID of the tool search call generated by the model.

      - `execution: "server" or "client"`

        Whether tool search was executed by the server or by the client.

        - `"server"`

        - `"client"`

      - `status: "in_progress" or "completed" or "incomplete"`

        The status of the tool search call item that was recorded.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

      - `type: "tool_search_call" (default: "tool_search_call")`

        The type of the item. Always `tool_search_call`.

        - `"tool_search_call"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `created_by: optional string`

        The identifier of the actor that created the item.

    - `ToolSearchOutput object { id, call_id, execution, 5 more }`

      - `id: string`

        The unique ID of the tool search output item.

      - `call_id: string or null`

        The unique ID of the tool search call generated by the model.

      - `execution: "server" or "client"`

        Whether tool search was executed by the server or by the client.

        - `"server"`

        - `"client"`

      - `status: "in_progress" or "completed" or "incomplete"`

        The status of the tool search output item that was recorded.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

      - `tools: array of BetaReplayTool`

        The loaded tool definitions returned by tool search.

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

          - `filters: optional ComparisonFilter { key, type, value }  or unknown or null`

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

            - `BetaCompoundFilter = unknown`

              Combine multiple filters using `and` or `or`.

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

              - `network_policy: optional BetaContainerNetworkPolicyDisabled or BetaContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `BetaContainerNetworkPolicyDisabled object { type }`

                  - `type: "disabled" (default: "disabled")`

                    Disable outbound network access. Always `disabled`.

                    - `"disabled"`

                - `BetaContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

                  - `allowed_domains: array of string`

                    A list of allowed domains when type is `allowlist`.

                    `minItems: 1`

                  - `type: "allowlist" (default: "allowlist")`

                    Allow outbound network access only to specified domains. Always `allowlist`.

                    - `"allowlist"`

                  - `domain_secrets: optional array of BetaContainerNetworkPolicyDomainSecret`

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

            Set the background of the generated image. One of `transparent`, `opaque`,
            or `auto`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`, including
            their `2026-09-08` snapshots, support `opaque` and `transparent`
            backgrounds. Transparent backgrounds are available for supported GPT Image
            models. For `gpt-image-2` and `gpt-image-2-2026-04-21`, this support is in
            preview. When using `transparent`, set the output format to `png` or `webp`.
            Default: `auto`.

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

            Control how much effort the model will exert to match the style and features, especially facial features, of input images. Supports `high` and `low` on `gpt-image-1.5`; `gpt-image-1-mini` supports only `low`. For `gpt-image-2`, omit this parameter. Defaults to `low` on supported models.

            - `"high"`

            - `"low"`

          - `input_image_mask: optional object { file_id, image_url }`

            Optional mask for inpainting. Contains `image_url`
            (string, optional) and `file_id` (string, optional).

            - `file_id: optional string`

              File ID for the mask image.

            - `image_url: optional string`

              Base64-encoded mask image.

          - `model: optional string or "gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

            The image generation model to use. One of `gpt-image-1-mini`,
            `gpt-image-1.5`, `gpt-image-2`,
            `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
            `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
            `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
            `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
            `gpt-image-2.6-sunburst`.

            `gpt-image-1` was shut down on October 23, 2026. Use
            `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

            - `string`

            - `"gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

              The image generation model to use. One of `gpt-image-1-mini`,
              `gpt-image-1.5`, `gpt-image-2`,
              `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
              `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
              `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
              `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
              `gpt-image-2.6-sunburst`.

              `gpt-image-1` was shut down on October 23, 2026. Use
              `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

              - `"gpt-image-1"`

              - `"gpt-image-1-mini"`

              - `"gpt-image-2"`

              - `"gpt-image-2-2026-04-21"`

              - `"gpt-image-2.5-sunburst"`

              - `"gpt-image-2.5-sunburst-2026-09-08"`

              - `"gpt-image-2.5-flare"`

              - `"gpt-image-2.5-flare-2026-09-08"`

              - `"gpt-image-2.6-sunburst"`

              - `"gpt-image-2.6-flare"`

              - `"gpt-image-1.5"`

              - `"chatgpt-image-latest"`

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

            The quality of the generated image. The GPT image models support `low`,
            `medium`, and `high`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`,
            including their `2026-09-08` snapshots, also support `xhigh` and `max`.
            Default: `auto`.

            - `"low"`

            - `"medium"`

            - `"high"`

            - `"xhigh"`

            - `"max"`

            - `"auto"`

          - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

            The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

            - `string`

            - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

              The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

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

          - `environment: optional BetaContainerAuto or BetaLocalEnvironment or BetaContainerReference or null`

            - `BetaContainerAuto object { type, file_ids, memory_limit, 2 more }`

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

              - `network_policy: optional BetaContainerNetworkPolicyDisabled or BetaContainerNetworkPolicyAllowlist`

                Network access policy for the container.

                - `BetaContainerNetworkPolicyDisabled object { type }`

                - `BetaContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

              - `skills: optional array of BetaSkillReference or BetaInlineSkill`

                An optional list of skills referenced by id or inline data. Across all inline skills in this list, decoded ZIP data must total at most 50 MiB and Base64 text must total at most 70,254,592 characters, including line breaks. Skill references do not count toward these limits.

                `maxItems: 200`

                - `BetaSkillReference object { skill_id, type, version }`

                  - `skill_id: string`

                    The ID of the referenced skill.

                    `minLength: 1`, `maxLength: 64`

                  - `type: "skill_reference" (default: "skill_reference")`

                    References a skill created with the /v1/skills endpoint.

                    - `"skill_reference"`

                  - `version: optional string`

                    Optional skill version. Use a positive integer or 'latest'. Omit for default.

                - `BetaInlineSkill object { description, name, source, type }`

                  - `description: string`

                    The description of the skill.

                  - `name: string`

                    The name of the skill.

                  - `source: BetaInlineSkillSource`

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

            - `BetaLocalEnvironment object { type, skills }`

              - `type: "local" (default: "local")`

                Use a local computer environment.

                - `"local"`

              - `skills: optional array of BetaLocalSkill`

                An optional list of skills.

                `maxItems: 200`

                - `description: string`

                  The description of the skill.

                - `name: string`

                  The name of the skill.

                - `path: string`

                  The path to the directory containing the skill.

            - `BetaContainerReference object { container_id, type }`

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

          - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

              - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

      - `type: "tool_search_output" (default: "tool_search_output")`

        The type of the item. Always `tool_search_output`.

        - `"tool_search_output"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `created_by: optional string`

        The identifier of the actor that created the item.

    - `AdditionalTools object { id, role, tools, 2 more }`

      - `id: string`

        The unique ID of the additional tools item.

      - `role: "unknown" or "user" or "assistant" or 5 more`

        The role that provided the additional tools.

        - `"unknown"`

        - `"user"`

        - `"assistant"`

        - `"system"`

        - `"critic"`

        - `"discriminator"`

        - `"developer"`

        - `"tool"`

      - `tools: array of BetaReplayTool`

        The additional tool definitions made available at this item.

        - `Function object { name, parameters, strict, 6 more }`

          Defines a function in your own code the model can choose to call. Learn more about [function calling](/api/docs/guides/function-calling).

        - `FileSearch object { type, vector_store_ids, filters, 2 more }`

          A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

        - `Computer object { type }`

          A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

        - `ComputerUsePreview object { display_height, display_width, environment, type }`

          A tool that controls a virtual computer. Learn more about the [computer tool](/api/docs/guides/tools-computer-use).

        - `WebSearch object { type, external_web_access, filters, 4 more }`

          Search the Internet for sources related to the prompt. Learn more about the
          [web search tool](/api/docs/guides/tools-web-search).

        - `Mcp object { server_label, type, allowed_callers, 9 more }`

          Give the model access to additional tools via remote Model Context Protocol
          (MCP) servers. [Learn more about MCP](/api/docs/guides/tools-connectors-mcp).

        - `CodeInterpreter object { container, type, allowed_callers }`

          A tool that runs Python code to help generate a response to a prompt.

        - `ProgrammaticToolCalling object { type }`

        - `ImageGeneration object { type, action, background, 13 more }`

          A tool that generates images using the GPT image models.

        - `Shell object { type, allowed_callers, environment }`

          A tool that allows the model to execute shell commands.

        - `Custom object { name, type, allowed_callers, 4 more }`

          A custom tool that processes input using a specified format. Learn more about   [custom tools](/api/docs/guides/function-calling#custom-tools)

        - `Namespace object { description, name, tools, type }`

          Groups function/custom tools under a shared namespace.

        - `ToolSearch object { type, description, execution, parameters }`

          Hosted or BYOT tool search configuration for deferred tools.

        - `WebSearchPreview object { type, search_content_types, search_context_size, user_location }`

          This tool searches the web for relevant results to use in a response. Learn more about the [web search tool](/api/docs/guides/tools-web-search).

        - `ApplyPatch object { type, allowed_callers }`

          Allows the assistant to create, delete, or update files using unified diffs.

      - `type: "additional_tools" (default: "additional_tools")`

        The type of the item. Always `additional_tools`.

        - `"additional_tools"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `AgentMessage object { id, author, content, 3 more }`

      - `id: string`

        The unique ID of the agent message.

      - `author: string`

        The sending agent identity.

      - `content: array of BetaResponseInputText or BetaResponseOutputText or Text { text, type }  or 7 more`

        Encrypted content sent between agents.

        - `BetaResponseInputText object { text, type, prompt_cache_breakpoint }`

          A text input to the model.

        - `BetaResponseOutputText object { annotations, logprobs, text, type }`

          A text output from the model.

        - `Text object { text, type }`

          A text content.

          - `text: string`

          - `type: "text" (default: "text")`

            - `"text"`

        - `SummaryText object { text, type }`

          A summary text from the model.

          - `text: string`

            A summary of the reasoning output from the model so far.

          - `type: "summary_text" (default: "summary_text")`

            The type of the object. Always `summary_text`.

            - `"summary_text"`

        - `ReasoningText object { text, type }`

          Reasoning text from the model.

          - `text: string`

            The reasoning text from the model.

          - `type: "reasoning_text" (default: "reasoning_text")`

            The type of the reasoning text. Always `reasoning_text`.

            - `"reasoning_text"`

        - `BetaResponseOutputRefusal object { refusal, type }`

          A refusal from the model.

        - `BetaResponseInputImage object { detail, type, file_id, 2 more }`

          An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

        - `ComputerScreenshot object { detail, file_id, image_url, 2 more }`

          A screenshot of a computer.

          - `detail: BetaImageDetail`

            The detail level of the screenshot image to be sent to the model. One of `high`, `low`, `auto`, or `original`. Defaults to `auto`.

          - `file_id: string or null`

            The identifier of an uploaded file that contains the screenshot.

          - `image_url: string or null`

            The URL of the screenshot image.

            `format: uri`

          - `type: "computer_screenshot" (default: "computer_screenshot")`

            Specifies the event type. For a computer screenshot, this property is always set to `computer_screenshot`.

            - `"computer_screenshot"`

          - `prompt_cache_breakpoint: optional object { mode, ttl }`

            Marks the exact end of a reusable prompt prefix. When `ttl` is omitted, the breakpoint inherits the request's `prompt_cache_options.ttl`; the boundary is not rounded to a token block.

            - `mode: "explicit" (default: "explicit")`

              The breakpoint mode. Always `explicit`.

              - `"explicit"`

            - `ttl: optional "30m" or "12h"`

              The minimum lifetime of this cache breakpoint. Defaults to the request TTL.

              - `"30m"`

              - `"12h"`

        - `BetaResponseInputFile object { type, detail, file_data, 4 more }`

          A file input to the model.

        - `EncryptedContent object { encrypted_content, type }`

          Opaque encrypted content that Responses API decrypts inside trusted model execution.

          - `encrypted_content: string`

            Opaque encrypted content.

          - `type: "encrypted_content" (default: "encrypted_content")`

            The type of the input item. Always `encrypted_content`.

            - `"encrypted_content"`

      - `recipient: string`

        The destination agent identity.

      - `type: "agent_message" (default: "agent_message")`

        The type of the item. Always `agent_message`.

        - `"agent_message"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `FunctionCallOutput object { output, type, id, 6 more }`

      The output of a function tool call.

      - `output: string or array of BetaResponseInputText or BetaResponseInputImage or BetaResponseInputFile`

        The output from the function call generated by your code.
        Can be a string or an list of output content.

        - `StringOutput = string`

          A string of the output of the function call.

        - `OutputContentList = array of BetaResponseInputText or BetaResponseInputImage or BetaResponseInputFile`

          Text, image, or file output of the function call.

          - `BetaResponseInputText object { text, type, prompt_cache_breakpoint }`

            A text input to the model.

          - `BetaResponseInputImage object { detail, type, file_id, 2 more }`

            An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

          - `BetaResponseInputFile object { type, detail, file_data, 4 more }`

            A file input to the model.

      - `type: "function_call_output"`

        The type of the function tool call output. Always `function_call_output`.

        - `"function_call_output"`

      - `id: optional string`

        The unique ID of the function tool call output. Populated when this item
        is returned via API.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `call_id: optional string`

        The unique ID of the function tool call generated by the model.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            The caller type. Always `direct`.

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

            `minLength: 1`, `maxLength: 64`

          - `type: "program" (default: "program")`

            The caller type. Always `program`.

            - `"program"`

      - `name: optional string`

        The name of the tool that produced the output.

      - `namespace: optional string`

        The namespace of the tool that produced the output.

      - `status: optional "in_progress" or "completed" or "incomplete"`

        The status of the item. One of `in_progress`, `completed`, or
        `incomplete`. Populated when items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `FileSearchCall object { id, queries, status, 3 more }`

      The results of a file search tool call. See the
      [file search guide](/api/docs/guides/tools-file-search) for more information.

      - `id: string`

        The unique ID of the file search tool call.

      - `queries: array of string`

        The queries used to search for files.

      - `status: "in_progress" or "searching" or "completed" or 2 more`

        The status of the file search tool call. One of `in_progress`,
        `searching`, `incomplete` or `failed`,

        - `"in_progress"`

        - `"searching"`

        - `"completed"`

        - `"incomplete"`

        - `"failed"`

      - `type: "file_search_call"`

        The type of the file search tool call. Always `file_search_call`.

        - `"file_search_call"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `results: optional array of object { attributes, file_id, filename, 2 more }  or null`

        The results of the file search tool call.

        - `attributes: optional map[string or number or boolean] or null`

          Set of 16 key-value pairs that can be attached to an object. This can be
          useful for storing additional information about the object in a structured
          format, and querying for objects via API or the dashboard. Keys are strings
          with a maximum length of 64 characters. Values are strings with a maximum
          length of 512 characters, booleans, or numbers.

          - `string`

            `maxLength: 512`

          - `number`

          - `boolean`

        - `file_id: optional string`

          The unique ID of the file.

        - `filename: optional string`

          The name of the file.

        - `score: optional number`

          The relevance score of the file - a value between 0 and 1.

          `format: float`

        - `text: optional string`

          The text that was retrieved from the file.

    - `WebSearchCall object { id, status, type, 3 more }`

      The results of a web search tool call. See the
      [web search guide](/api/docs/guides/tools-web-search) for more information.

      - `id: string`

        The unique ID of the web search tool call.

      - `status: "in_progress" or "searching" or "completed" or 2 more`

        The status of the web search tool call.

        - `"in_progress"`

        - `"searching"`

        - `"completed"`

        - `"failed"`

        - `"incomplete"`

      - `type: "web_search_call"`

        The type of the web search tool call. Always `web_search_call`.

        - `"web_search_call"`

      - `action: optional Search { type, queries, query, sources }  or OpenPage { type, url }  or FindInPage { pattern, type, url }`

        An object describing the specific action taken in this web search call.
        Includes details on how the model used the web (search, open_page, find_in_page).

        - `Search object { type, queries, query, sources }`

          Action type "search" - Performs a web search query.

          - `type: "search"`

            The action type.

            - `"search"`

          - `queries: optional array of string`

            The search queries.

          - `query: optional string`

            The search query.

          - `sources: optional array of object { type, url }`

            The sources used in the search.

            - `type: "url"`

              The type of source. Always `url`.

              - `"url"`

            - `url: string`

              The URL of the source.

              `format: uri`

        - `OpenPage object { type, url }`

          Action type "open_page" - Opens a specific URL from search results.

          - `type: "open_page"`

            The action type.

            - `"open_page"`

          - `url: optional string or null`

            The URL opened by the model.

            `format: uri`

        - `FindInPage object { pattern, type, url }`

          Action type "find_in_page": Searches for a pattern within a loaded page.

          - `pattern: string`

            The pattern or text to search for within the page.

          - `type: "find_in_page"`

            The action type.

            - `"find_in_page"`

          - `url: optional string or null`

            The URL of the page searched for the pattern, when available.

            `format: uri`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `results: optional array of TextResult { type, snippet, title, url }  or ImageResult { caption, image_url, source_website_url, 6 more }  or null`

        - `TextResult object { type, snippet, title, url }`

          - `type: "text_result" (default: "text_result")`

            - `"text_result"`

          - `snippet: optional string`

            The snippet of the webpage result.

          - `title: optional string`

            The title of the webpage result.

          - `url: optional string`

            The URL of the webpage result.

            `format: uri`

        - `ImageResult object { caption, image_url, source_website_url, 6 more }`

          - `caption: string or null`

            An optional caption describing the image result.

          - `image_url: string`

            The canonical image URL for the result.

            `format: uri`

          - `source_website_url: string`

            The source website that published the image.

            `format: uri`

          - `thumbnail_url: string or null`

            An optional thumbnail URL for the image result.

            `format: uri`

          - `type: "image_result" (default: "image_result")`

            The result type. Always `image_result`.

            - `"image_result"`

          - `image_height: optional integer`

            Indexed original image height in pixels, when available. May differ from the current asset.

          - `image_width: optional integer`

            Indexed original image width in pixels, when available. May differ from the current asset.

          - `thumbnail_height: optional integer`

            Indexed thumbnail height in pixels, when available. May differ from the current asset.

          - `thumbnail_width: optional integer`

            Indexed thumbnail width in pixels, when available. May differ from the current asset.

    - `ImageGenerationCall object { id, result, status, 10 more }`

      An image generation request made by the model.

      - `id: string`

        The unique ID of the image generation call.

      - `result: string or null`

        The generated image encoded in base64.

      - `status: "in_progress" or "completed" or "generating" or "failed"`

        The status of the image generation call.

        - `"in_progress"`

        - `"completed"`

        - `"generating"`

        - `"failed"`

      - `type: "image_generation_call"`

        The type of the image generation call. Always `image_generation_call`.

        - `"image_generation_call"`

      - `action: optional "generate" or "edit" or "auto" or null`

        The action used for image generation.

        - `"generate"`

        - `"edit"`

        - `"auto"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `background: optional "transparent" or "opaque" or "auto" or null`

        The background setting used for generation.

        - `"transparent"`

        - `"opaque"`

        - `"auto"`

      - `error: optional object { code, message, param, 2 more }`

        Details of a moderation failure, when available.

        - `code: string or null`

          The error code.

        - `message: string`

          A description of the error.

        - `param: string or null`

          The related request parameter.

        - `type: string`

          The error type.

        - `moderation_details: optional object { categories, moderation_stage }`

          Public details for a `moderation_blocked` error, when available.

          - `categories: array of string`

            Public moderation categories. New category values may be added over time.

          - `moderation_stage: "input" or "output" or "unknown"`

            The stage where moderation blocked the image generation call.

            - `"input"`

            - `"output"`

            - `"unknown"`

      - `output_format: optional "png" or "webp" or "jpeg" or 2 more or null`

        The output format used for generation.

        - `"png"`

        - `"webp"`

        - `"jpeg"`

        - `"gif"`

        - `"svg"`

      - `quality: optional "low" or "medium" or "high" or 3 more or null`

        The quality of the image generated by the image generation tool call. One of `low`, `medium`, `high`, `xhigh`, `max`, or `auto`.

        - `"low"`

        - `"medium"`

        - `"high"`

        - `"xhigh"`

        - `"max"`

        - `"auto"`

      - `revised_prompt: optional string or null`

        The prompt that was used after any model prompt rewriting.

      - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or null`

        The image dimensions as a `WIDTHxHEIGHT` string, for example `1536x864`.

        - `string`

        - `"1024x1024" or "1024x1536" or "1536x1024"`

          The image dimensions as a `WIDTHxHEIGHT` string, for example `1536x864`.

          - `"1024x1024"`

          - `"1024x1536"`

          - `"1536x1024"`

      - `svg_usage: optional object { input_tokens, model, output_tokens, 2 more }`

        - `input_tokens: integer`

        - `model: string`

        - `output_tokens: integer`

        - `reasoning_tokens: integer`

        - `total_tokens: integer`

    - `ComputerCall object { id, call_id, pending_safety_checks, 5 more }`

      A tool call to a computer use tool. See the
      [computer use guide](/api/docs/guides/tools-computer-use) for more information.

      - `id: string`

        The unique ID of the computer call.

      - `call_id: string`

        An identifier used when responding to the tool call with output.

      - `pending_safety_checks: array of object { id, code, message }`

        The pending safety checks for the computer call.

        - `id: string`

          The ID of the pending safety check.

        - `code: optional string or null`

          The type of the pending safety check.

        - `message: optional string or null`

          Details about the pending safety check.

      - `status: "in_progress" or "completed" or "incomplete"`

        The status of the item. One of `in_progress`, `completed`, or
        `incomplete`. Populated when items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

      - `type: "computer_call" (default: "computer_call")`

        The type of the computer call. Always `computer_call`.

        - `"computer_call"`

      - `action: optional BetaComputerAction`

        A click action.

        - `Click object { button, type, x, 2 more }`

          A click action.

          - `button: "left" or "right" or "wheel" or 2 more`

            Indicates which mouse button was pressed during the click. One of `left`, `right`, `wheel`, `back`, or `forward`.

            - `"left"`

            - `"right"`

            - `"wheel"`

            - `"back"`

            - `"forward"`

          - `type: "click" (default: "click")`

            Specifies the event type. For a click action, this property is always `click`.

            - `"click"`

          - `x: integer`

            The x-coordinate where the click occurred.

          - `y: integer`

            The y-coordinate where the click occurred.

          - `keys: optional array of string or null`

            The keys being held while clicking.

        - `DoubleClick object { keys, type, x, y }`

          A double click action.

          - `keys: array of string or null`

            The keys being held while double-clicking.

          - `type: "double_click" (default: "double_click")`

            Specifies the event type. For a double click action, this property is always set to `double_click`.

            - `"double_click"`

          - `x: integer`

            The x-coordinate where the double click occurred.

          - `y: integer`

            The y-coordinate where the double click occurred.

        - `Drag object { path, type, keys }`

          A drag action.

          - `path: array of object { x, y }`

            An array of coordinates representing the path of the drag action. Coordinates will appear as an array of objects, eg

            ```
            [
              { x: 100, y: 200 },
              { x: 200, y: 300 }
            ]
            ```

            - `x: integer`

              The x-coordinate.

            - `y: integer`

              The y-coordinate.

          - `type: "drag" (default: "drag")`

            Specifies the event type. For a drag action, this property is always set to `drag`.

            - `"drag"`

          - `keys: optional array of string or null`

            The keys being held while dragging the mouse.

        - `Keypress object { keys, type }`

          A collection of keypresses the model would like to perform.

          - `keys: array of string`

            The combination of keys the model is requesting to be pressed. This is an array of strings, each representing a key.

          - `type: "keypress" (default: "keypress")`

            Specifies the event type. For a keypress action, this property is always set to `keypress`.

            - `"keypress"`

        - `Move object { type, x, y, keys }`

          A mouse move action.

          - `type: "move" (default: "move")`

            Specifies the event type. For a move action, this property is always set to `move`.

            - `"move"`

          - `x: integer`

            The x-coordinate to move to.

          - `y: integer`

            The y-coordinate to move to.

          - `keys: optional array of string or null`

            The keys being held while moving the mouse.

        - `Screenshot object { type }`

          A screenshot action.

          - `type: "screenshot" (default: "screenshot")`

            Specifies the event type. For a screenshot action, this property is always set to `screenshot`.

            - `"screenshot"`

        - `Scroll object { scroll_x, scroll_y, type, 3 more }`

          A scroll action.

          - `scroll_x: integer`

            The horizontal scroll distance.

          - `scroll_y: integer`

            The vertical scroll distance.

          - `type: "scroll" (default: "scroll")`

            Specifies the event type. For a scroll action, this property is always set to `scroll`.

            - `"scroll"`

          - `x: integer`

            The x-coordinate where the scroll occurred.

          - `y: integer`

            The y-coordinate where the scroll occurred.

          - `keys: optional array of string or null`

            The keys being held while scrolling.

        - `Type object { text, type }`

          An action to type in text.

          - `text: string`

            The text to type.

          - `type: "type" (default: "type")`

            Specifies the event type. For a type action, this property is always set to `type`.

            - `"type"`

        - `Wait object { type }`

          A wait action.

          - `type: "wait" (default: "wait")`

            Specifies the event type. For a wait action, this property is always set to `wait`.

            - `"wait"`

      - `actions: optional BetaComputerActionList`

        Flattened batched actions for `computer_use`. Each action includes an
        `type` discriminator and action-specific fields.

        - `Click object { button, type, x, 2 more }`

          A click action.

        - `DoubleClick object { keys, type, x, y }`

          A double click action.

        - `Drag object { path, type, keys }`

          A drag action.

        - `Keypress object { keys, type }`

          A collection of keypresses the model would like to perform.

        - `Move object { type, x, y, keys }`

          A mouse move action.

        - `Screenshot object { type }`

          A screenshot action.

        - `Scroll object { scroll_x, scroll_y, type, 3 more }`

          A scroll action.

        - `Type object { text, type }`

          An action to type in text.

        - `Wait object { type }`

          A wait action.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ComputerCallOutput object { id, call_id, output, 5 more }`

      - `id: string`

        The ID of the computer tool call output.

      - `call_id: string`

        The ID of the computer tool call that produced the output.

      - `output: BetaResponseComputerToolCallOutputScreenshot`

        A computer screenshot image used with the computer use tool.

        - `type: "computer_screenshot" (default: "computer_screenshot")`

          Specifies the event type. For a computer screenshot, this property is
          always set to `computer_screenshot`.

          - `"computer_screenshot"`

        - `file_id: optional string`

          The identifier of an uploaded file that contains the screenshot.

        - `image_url: optional string`

          The URL of the screenshot image.

          `format: uri`

      - `status: "completed" or "incomplete" or "failed" or "in_progress"`

        The status of the message input. One of `in_progress`, `completed`, or
        `incomplete`. Populated when input items are returned via API.

        - `"completed"`

        - `"incomplete"`

        - `"failed"`

        - `"in_progress"`

      - `type: "computer_call_output" (default: "computer_call_output")`

        The type of the computer tool call output. Always `computer_call_output`.

        - `"computer_call_output"`

      - `acknowledged_safety_checks: optional array of object { id, code, message }`

        The safety checks reported by the API that have been acknowledged by the
        developer.

        - `id: string`

          The ID of the pending safety check.

        - `code: optional string or null`

          The type of the pending safety check.

        - `message: optional string or null`

          Details about the pending safety check.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `created_by: optional string`

        The identifier of the actor that created the item.

    - `Reasoning object { id, summary, type, 4 more }`

      A description of the chain of thought used by a reasoning model while generating
      a response. Be sure to include these items in your `input` to the Responses API
      for subsequent turns of a conversation if you are manually
      [managing context](/api/docs/guides/conversation-state).

      - `id: string`

        The unique identifier of the reasoning content.

      - `summary: array of object { text, type }`

        Reasoning summary content.

        - `text: string`

          A summary of the reasoning output from the model so far.

        - `type: "summary_text" (default: "summary_text")`

          The type of the object. Always `summary_text`.

          - `"summary_text"`

      - `type: "reasoning"`

        The type of the object. Always `reasoning`.

        - `"reasoning"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `content: optional array of object { text, type }`

        Reasoning text content.

        - `text: string`

          The reasoning text from the model.

        - `type: "reasoning_text" (default: "reasoning_text")`

          The type of the reasoning text. Always `reasoning_text`.

          - `"reasoning_text"`

      - `encrypted_content: optional string or null`

        The encrypted content of the reasoning item. This is populated by default
        for reasoning items returned by `POST /v1/responses` and WebSocket
        `response.create` requests.

        When streaming, use the completed reasoning item and its
        `encrypted_content` from the `response.output_item.done` event in
        subsequent requests. The `encrypted_content` in
        `response.output_item.added` may be incomplete. This is especially
        important when `store` is `false` or when using Zero Data Retention.

      - `status: optional "in_progress" or "completed" or "incomplete"`

        The status of the item. One of `in_progress`, `completed`, or
        `incomplete`. Populated when items are returned via API.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

    - `Compaction object { id, encrypted_content, type, 2 more }`

      A compaction item generated by the [`v1/responses/compact` API](/api/reference/resources/responses/methods/compact).

      - `id: string`

        The unique ID of the compaction item.

      - `encrypted_content: string`

        The encrypted content that was produced by compaction.

      - `type: "compaction" (default: "compaction")`

        The type of the item. Always `compaction`.

        - `"compaction"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `created_by: optional string`

        The identifier of the actor that created the item.

    - `CodeInterpreterCall object { id, code, container_id, 4 more }`

      A tool call to run code.

      - `id: string`

        The unique ID of the code interpreter tool call.

      - `code: string or null`

        The code to run, or null if not available.

      - `container_id: string`

        The ID of the container used to run the code.

      - `outputs: array of Logs { logs, type }  or Image { type, url }  or null`

        The outputs generated by the code interpreter, such as logs or images.
        Can be null if no outputs are available.

        - `Logs object { logs, type }`

          The logs output from the code interpreter.

          - `logs: string`

            The logs output from the code interpreter.

          - `type: "logs" (default: "logs")`

            The type of the output. Always `logs`.

            - `"logs"`

        - `Image object { type, url }`

          The image output from the code interpreter.

          - `type: "image" (default: "image")`

            The type of the output. Always `image`.

            - `"image"`

          - `url: string`

            The URL of the image output from the code interpreter.

            `format: uri`

      - `status: "in_progress" or "completed" or "incomplete" or 2 more`

        The status of the code interpreter tool call. Valid values are `in_progress`, `completed`, `incomplete`, `interpreting`, and `failed`.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

        - `"interpreting"`

        - `"failed"`

      - `type: "code_interpreter_call" (default: "code_interpreter_call")`

        The type of the code interpreter tool call. Always `code_interpreter_call`.

        - `"code_interpreter_call"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `ShellCall object { id, action, call_id, 6 more }`

      A tool call that executes one or more shell commands in a managed environment.

      - `id: string`

        The unique ID of the shell tool call. Populated when this item is returned via API.

      - `action: object { commands, max_output_length, timeout_ms }`

        The shell commands and limits that describe how to run the tool call.

        - `commands: array of string`

        - `max_output_length: integer or null`

          Optional maximum number of characters to return from each command.

        - `timeout_ms: integer or null`

          Optional timeout in milliseconds for the commands.

      - `call_id: string`

        The unique ID of the shell tool call generated by the model.

      - `environment: BetaResponseLocalEnvironment or BetaResponseContainerReference or null`

        Represents the use of a local environment to perform shell actions.

        - `BetaResponseLocalEnvironment object { type }`

          Represents the use of a local environment to perform shell actions.

          - `type: "local" (default: "local")`

            The environment type. Always `local`.

            - `"local"`

        - `BetaResponseContainerReference object { container_id, type }`

          Represents a container created with /v1/containers.

          - `container_id: string`

          - `type: "container_reference" (default: "container_reference")`

            The environment type. Always `container_reference`.

            - `"container_reference"`

      - `status: "in_progress" or "completed" or "incomplete"`

        The status of the shell call. One of `in_progress`, `completed`, or `incomplete`.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

      - `type: "shell_call" (default: "shell_call")`

        The type of the item. Always `shell_call`.

        - `"shell_call"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

          - `type: "program" (default: "program")`

            - `"program"`

      - `created_by: optional string`

        The ID of the entity that created this tool call.

    - `ShellCallOutput object { id, call_id, max_output_length, 6 more }`

      The output of a shell tool call that was emitted.

      - `id: string`

        The unique ID of the shell call output. Populated when this item is returned via API.

      - `call_id: string`

        The unique ID of the shell tool call generated by the model.

      - `max_output_length: integer or null`

        The maximum length of the shell command output. This is generated by the model and should be passed back with the raw output.

      - `output: array of object { outcome, stderr, stdout, created_by }`

        An array of shell call output contents

        - `outcome: Timeout { type }  or Exit { exit_code, type }`

          Represents either an exit outcome (with an exit code) or a timeout outcome for a shell call output chunk.

          - `Timeout object { type }`

            Indicates that the shell call exceeded its configured time limit.

            - `type: "timeout" (default: "timeout")`

              The outcome type. Always `timeout`.

              - `"timeout"`

          - `Exit object { exit_code, type }`

            Indicates that the shell commands finished and returned an exit code.

            - `exit_code: integer`

              Exit code from the shell process.

            - `type: "exit" (default: "exit")`

              The outcome type. Always `exit`.

              - `"exit"`

        - `stderr: string`

          The standard error output that was captured.

        - `stdout: string`

          The standard output that was captured.

        - `created_by: optional string`

          The identifier of the actor that created the item.

      - `status: "in_progress" or "completed" or "incomplete"`

        The status of the shell call output. One of `in_progress`, `completed`, or `incomplete`.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

      - `type: "shell_call_output" (default: "shell_call_output")`

        The type of the shell call output. Always `shell_call_output`.

        - `"shell_call_output"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

          - `type: "program" (default: "program")`

            - `"program"`

      - `created_by: optional string`

        The identifier of the actor that created the item.

    - `ApplyPatchCall object { id, call_id, operation, 5 more }`

      A tool call that applies file diffs by creating, deleting, or updating files.

      - `id: string`

        The unique ID of the apply patch tool call. Populated when this item is returned via API.

      - `call_id: string`

        The unique ID of the apply patch tool call generated by the model.

      - `operation: CreateFile { diff, path, type }  or DeleteFile { path, type }  or UpdateFile { diff, path, type }`

        One of the create_file, delete_file, or update_file operations applied via apply_patch.

        - `CreateFile object { diff, path, type }`

          Instruction describing how to create a file via the apply_patch tool.

          - `diff: string`

            Diff to apply.

          - `path: string`

            Path of the file to create.

          - `type: "create_file" (default: "create_file")`

            Create a new file with the provided diff.

            - `"create_file"`

        - `DeleteFile object { path, type }`

          Instruction describing how to delete a file via the apply_patch tool.

          - `path: string`

            Path of the file to delete.

          - `type: "delete_file" (default: "delete_file")`

            Delete the specified file.

            - `"delete_file"`

        - `UpdateFile object { diff, path, type }`

          Instruction describing how to update a file via the apply_patch tool.

          - `diff: string`

            Diff to apply.

          - `path: string`

            Path of the file to update.

          - `type: "update_file" (default: "update_file")`

            Update an existing file with the provided diff.

            - `"update_file"`

      - `status: "in_progress" or "completed"`

        The status of the apply patch tool call. One of `in_progress` or `completed`.

        - `"in_progress"`

        - `"completed"`

      - `type: "apply_patch_call" (default: "apply_patch_call")`

        The type of the item. Always `apply_patch_call`.

        - `"apply_patch_call"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

          - `type: "program" (default: "program")`

            - `"program"`

      - `created_by: optional string`

        The ID of the entity that created this tool call.

    - `ApplyPatchCallOutput object { id, call_id, status, 5 more }`

      The output emitted by an apply patch tool call.

      - `id: string`

        The unique ID of the apply patch tool call output. Populated when this item is returned via API.

      - `call_id: string`

        The unique ID of the apply patch tool call generated by the model.

      - `status: "completed" or "failed"`

        The status of the apply patch tool call output. One of `completed` or `failed`.

        - `"completed"`

        - `"failed"`

      - `type: "apply_patch_call_output" (default: "apply_patch_call_output")`

        The type of the item. Always `apply_patch_call_output`.

        - `"apply_patch_call_output"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

          - `type: "program" (default: "program")`

            - `"program"`

      - `created_by: optional string`

        The ID of the entity that created this tool call output.

      - `output: optional string or null`

        Optional textual output returned by the apply patch tool.

    - `McpListTools object { id, server_label, tools, 3 more }`

      A list of tools available on an MCP server.

      - `id: string`

        The unique ID of the list.

      - `server_label: string`

        The label of the MCP server.

      - `tools: array of object { input_schema, name, annotations, description }`

        The tools available on the server.

        - `input_schema: unknown`

          The JSON schema describing the tool's input.

        - `name: string`

          The name of the tool.

        - `annotations: optional unknown or null`

          Additional annotations about the tool.

        - `description: optional string or null`

          The description of the tool.

      - `type: "mcp_list_tools"`

        The type of the item. Always `mcp_list_tools`.

        - `"mcp_list_tools"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `error: optional string or null`

        Error message if the server could not list tools.

    - `McpApprovalRequest object { id, arguments, name, 3 more }`

      A request for human approval of a tool invocation.

      - `id: string`

        The unique ID of the approval request.

      - `arguments: string`

        A JSON string of arguments for the tool.

      - `name: string`

        The name of the tool to run.

      - `server_label: string`

        The label of the MCP server making the request.

      - `type: "mcp_approval_request"`

        The type of the item. Always `mcp_approval_request`.

        - `"mcp_approval_request"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

    - `McpApprovalResponse object { id, approval_request_id, approve, 3 more }`

      A response to an MCP approval request.

      - `id: string`

        The unique ID of the approval response

      - `approval_request_id: string`

        The ID of the approval request being answered.

      - `approve: boolean`

        Whether the request was approved.

      - `type: "mcp_approval_response"`

        The type of the item. Always `mcp_approval_response`.

        - `"mcp_approval_response"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `reason: optional string or null`

        Optional reason for the decision.

    - `McpCall object { id, arguments, name, 7 more }`

      An invocation of a tool on an MCP server.

      - `id: string`

        The unique ID of the tool call.

      - `arguments: string`

        A JSON string of the arguments passed to the tool.

      - `name: string`

        The name of the tool that was run.

      - `server_label: string`

        The label of the MCP server running the tool.

      - `type: "mcp_call"`

        The type of the item. Always `mcp_call`.

        - `"mcp_call"`

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `approval_request_id: optional string or null`

        Unique identifier for the MCP tool call approval request.
        Include this value in a subsequent `mcp_approval_response` input to approve or reject the corresponding tool call.

      - `error: optional BetaMcpToolCallError or null`

        The error from the tool call, if any.

        - `McpProtocolError object { code, message, type }`

          - `code: integer`

          - `message: string`

          - `type: "mcp_protocol_error" (default: "mcp_protocol_error")`

            - `"mcp_protocol_error"`

        - `McpToolExecutionError object { content, type }`

          - `content: unknown`

          - `type: "mcp_tool_execution_error" (default: "mcp_tool_execution_error")`

            - `"mcp_tool_execution_error"`

        - `HTTPError object { code, message, type }`

          - `code: integer`

          - `message: string`

          - `type: "http_error" (default: "http_error")`

            - `"http_error"`

      - `output: optional string or null`

        The output from the tool call.

      - `status: optional "in_progress" or "completed" or "incomplete" or 2 more`

        The status of the tool call. One of `in_progress`, `completed`, `incomplete`, `calling`, or `failed`.

        - `"in_progress"`

        - `"completed"`

        - `"incomplete"`

        - `"calling"`

        - `"failed"`

    - `CustomToolCall object { call_id, input, name, 6 more }`

      A call to a custom tool created by the model.

      - `call_id: string`

        An identifier used to map this custom tool call to a tool call output.

      - `input: string`

        The input for the custom tool call generated by the model.

      - `name: string`

        The name of the custom tool being called.

      - `type: "custom_tool_call"`

        The type of the custom tool call. Always `custom_tool_call`.

        - `"custom_tool_call"`

      - `id: optional string`

        The unique ID of the custom tool call in the OpenAI platform.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `async: optional boolean`

        Whether the custom tool call runs asynchronously.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

          - `type: "program" (default: "program")`

            - `"program"`

      - `namespace: optional string`

        The namespace of the custom tool being called.

    - `CustomToolCallOutput object { call_id, output, type, 3 more }`

      The output of a custom tool call from your code, being sent back to the model.

      - `call_id: string`

        The call ID, used to map this custom tool call output to a custom tool call.

      - `output: string or array of BetaResponseInputText or BetaResponseInputImage or BetaResponseInputFile`

        The output from the custom tool call generated by your code.
        Can be a string or an list of output content.

        - `StringOutput = string`

          A string of the output of the custom tool call.

        - `OutputContentList = array of BetaResponseInputText or BetaResponseInputImage or BetaResponseInputFile`

          Text, image, or file output of the custom tool call.

          - `BetaResponseInputText object { text, type, prompt_cache_breakpoint }`

            A text input to the model.

          - `BetaResponseInputImage object { detail, type, file_id, 2 more }`

            An image input to the model. Learn about [image inputs](/api/docs/guides/images-vision).

          - `BetaResponseInputFile object { type, detail, file_data, 4 more }`

            A file input to the model.

      - `type: "custom_tool_call_output"`

        The type of the custom tool call output. Always `custom_tool_call_output`.

        - `"custom_tool_call_output"`

      - `id: optional string`

        The unique ID of the custom tool call output in the OpenAI platform.

      - `agent: optional object { agent_name }  or null`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `caller: optional Direct { type }  or Program { caller_id, type }  or null`

        The execution context that produced this tool call.

        - `Direct object { type }`

          - `type: "direct" (default: "direct")`

            The caller type. Always `direct`.

            - `"direct"`

        - `Program object { caller_id, type }`

          - `caller_id: string`

            The call ID of the program item that produced this tool call.

            `minLength: 1`, `maxLength: 64`

          - `type: "program" (default: "program")`

            The caller type. Always `program`.

            - `"program"`

    - `ConfigurationUpdate object { id, type, agent, 3 more }`

      A configuration update for subsequent responses. Each setting stays in effect
      until a later update changes it.

      - `id: string`

        The unique ID of the configuration update item.

      - `type: "configuration_update" (default: "configuration_update")`

        The item type. Always `configuration_update`.

        - `"configuration_update"`

      - `agent: optional object { agent_name }`

        The agent that produced this item.

        - `agent_name: string`

          The canonical name of the agent that produced this item.

      - `reasoning: optional object { effort, experimental }`

        The reasoning configuration applied by this update.

        - `effort: optional "none" or "minimal" or "low" or 4 more or null (default: "medium")`

          The reasoning effort used for subsequent responses until another
          configuration update replaces it.

          - `"none"`

          - `"minimal"`

          - `"low"`

          - `"medium"`

          - `"high"`

          - `"xhigh"`

          - `"max"`

        - `experimental: optional object { persistent }`

          - `persistent: object { deadline }`

            The active deadline setting is `"24h"`. The latest `reasoning_deadline` item in the conversation gives the exact UTC cutoff.

            - `deadline: "24h"`

              - `"24h"`

      - `text: optional object { format }`

        The text output configuration for subsequent responses.

        - `format: Text { type }  or BetaResponseFormatTextJSONSchemaConfig`

          Use a JSON schema for structured output or text to return to plain text.

          - `Text object { type }`

            Default response format. Used to generate text responses.

            - `type: "text"`

              The type of response format being defined. Always `text`.

              - `"text"`

          - `BetaResponseFormatTextJSONSchemaConfig object { name, schema, type, 2 more }`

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

      - `tools: optional BetaToolUpdate`

        The tool changes made by this update.

        - `BetaReplaceToolUpdate object { replace }`

          - `replace: array of BetaToolUpdateEntry`

            Replace the active tools with these entries. An empty array clears all tools.

            - `BetaToolDefinitionEntry object { definition }`

              - `definition: BetaToolDefinition`

                A tool that can be used to generate a response.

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

                - `FileSearch object { type, vector_store_ids, filters, 2 more }`

                  A tool that searches for relevant content from uploaded files. Learn more about the [file search tool](/api/docs/guides/tools-file-search).

                  - `type: "file_search" (default: "file_search")`

                    The type of the file search tool. Always `file_search`.

                    - `"file_search"`

                  - `vector_store_ids: array of string`

                    The IDs of the vector stores to search.

                  - `filters: optional ComparisonFilter { key, type, value }  or unknown or null`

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

                    - `BetaCompoundFilter = unknown`

                      Combine multiple filters using `and` or `or`.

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

                      - `network_policy: optional BetaContainerNetworkPolicyDisabled or BetaContainerNetworkPolicyAllowlist`

                        Network access policy for the container.

                        - `BetaContainerNetworkPolicyDisabled object { type }`

                        - `BetaContainerNetworkPolicyAllowlist object { allowed_domains, type, domain_secrets }`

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

                    Set the background of the generated image. One of `transparent`, `opaque`,
                    or `auto`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`, including
                    their `2026-09-08` snapshots, support `opaque` and `transparent`
                    backgrounds. Transparent backgrounds are available for supported GPT Image
                    models. For `gpt-image-2` and `gpt-image-2-2026-04-21`, this support is in
                    preview. When using `transparent`, set the output format to `png` or `webp`.
                    Default: `auto`.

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

                    Control how much effort the model will exert to match the style and features, especially facial features, of input images. Supports `high` and `low` on `gpt-image-1.5`; `gpt-image-1-mini` supports only `low`. For `gpt-image-2`, omit this parameter. Defaults to `low` on supported models.

                    - `"high"`

                    - `"low"`

                  - `input_image_mask: optional object { file_id, image_url }`

                    Optional mask for inpainting. Contains `image_url`
                    (string, optional) and `file_id` (string, optional).

                    - `file_id: optional string`

                      File ID for the mask image.

                    - `image_url: optional string`

                      Base64-encoded mask image.

                  - `model: optional string or "gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

                    The image generation model to use. One of `gpt-image-1-mini`,
                    `gpt-image-1.5`, `gpt-image-2`,
                    `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
                    `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
                    `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
                    `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
                    `gpt-image-2.6-sunburst`.

                    `gpt-image-1` was shut down on October 23, 2026. Use
                    `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

                    - `string`

                    - `"gpt-image-1" or "gpt-image-1-mini" or "gpt-image-2" or 9 more`

                      The image generation model to use. One of `gpt-image-1-mini`,
                      `gpt-image-1.5`, `gpt-image-2`,
                      `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`,
                      `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`,
                      `gpt-image-2.5-flare-2026-09-08`, `gpt-image-2.6-sunburst`,
                      `gpt-image-2.6-flare`, or `chatgpt-image-latest`. Default:
                      `gpt-image-2.6-sunburst`.

                      `gpt-image-1` was shut down on October 23, 2026. Use
                      `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare` instead.

                      - `"gpt-image-1"`

                      - `"gpt-image-1-mini"`

                      - `"gpt-image-2"`

                      - `"gpt-image-2-2026-04-21"`

                      - `"gpt-image-2.5-sunburst"`

                      - `"gpt-image-2.5-sunburst-2026-09-08"`

                      - `"gpt-image-2.5-flare"`

                      - `"gpt-image-2.5-flare-2026-09-08"`

                      - `"gpt-image-2.6-sunburst"`

                      - `"gpt-image-2.6-flare"`

                      - `"gpt-image-1.5"`

                      - `"chatgpt-image-latest"`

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

                    The quality of the generated image. The GPT image models support `low`,
                    `medium`, and `high`. `gpt-image-2.5-sunburst` and `gpt-image-2.5-flare`,
                    including their `2026-09-08` snapshots, also support `xhigh` and `max`.
                    Default: `auto`.

                    - `"low"`

                    - `"medium"`

                    - `"high"`

                    - `"xhigh"`

                    - `"max"`

                    - `"auto"`

                  - `size: optional string or "1024x1024" or "1024x1536" or "1536x1024" or "auto" (default: "auto")`

                    The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

                    - `string`

                    - `"1024x1024" or "1024x1536" or "1536x1024" or "auto"`

                      The size of the generated images. For `gpt-image-2`, `gpt-image-2-2026-04-21`, `gpt-image-2.5-sunburst`, `gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare`, and `gpt-image-2.5-flare-2026-09-08`, arbitrary resolutions are supported as `WIDTHxHEIGHT` strings, for example `1536x864`. Width and height must both be divisible by 16 and the requested aspect ratio must be between 1:3 and 3:1. Resolutions above `2560x1440` are experimental, and the maximum supported resolution is `3840x2160`. The requested size must also satisfy the model's current pixel and edge limits. The standard sizes `1024x1024`, `1536x1024`, and `1024x1536` are supported by the GPT image models; `auto` is supported for models that allow automatic sizing.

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

                  - `environment: optional BetaContainerAuto or BetaLocalEnvironment or BetaContainerReference or null`

                    - `BetaContainerAuto object { type, file_ids, memory_limit, 2 more }`

                    - `BetaLocalEnvironment object { type, skills }`

                    - `BetaContainerReference object { container_id, type }`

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

                  - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

                      - `format: optional Text { type }  or Grammar { definition, syntax, type }`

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

            - `BetaToolReferenceEntry object { reference }`

              - `reference: BetaToolReference`

                - `BetaFunctionToolReference object { name, type, namespace }`

                  - `name: string`

                    `minLength: 1`

                  - `type: "function" (default: "function")`

                    - `"function"`

                  - `namespace: optional string`

                    `minLength: 1`

                - `BetaCustomToolReference object { name, type, namespace }`

                  - `name: string`

                    `minLength: 1`

                  - `type: "custom" (default: "custom")`

                    - `"custom"`

                  - `namespace: optional string`

                    `minLength: 1`

                - `BetaNamespaceToolReference object { name, type }`

                  - `name: string`

                    `minLength: 1`

                  - `type: "namespace" (default: "namespace")`

                    - `"namespace"`

                - `BetaMcpToolReference object { server_label, type, name }`

                  - `server_label: string`

                    `pattern: ^[A-Za-z][A-Za-z0-9_-]*$`, `maxLength: 128`

                  - `type: "mcp" (default: "mcp")`

                    - `"mcp"`

                  - `name: optional string`

                    The MCP method name. Omit it to select the entire server.

                    `minLength: 1`

                - `BetaHostedToolReference object { type }`

                  - `type: "code_interpreter" or "programmatic_tool_calling" or "clock" or 11 more`

                    - `"code_interpreter"`

                    - `"programmatic_tool_calling"`

                    - `"clock"`

                    - `"tool_search"`

                    - `"file_search"`

                    - `"web_search"`

                    - `"web_search_preview"`

                    - `"web_search_preview_2025_03_11"`

                    - `"web_search_2025_08_26"`

                    - `"image_generation"`

                    - `"computer"`

                    - `"computer_use_preview"`

                    - `"shell"`

                    - `"apply_patch"`

        - `BetaIncrementalToolUpdate object { add, remove }`

          - `add: optional array of BetaToolUpdateEntry`

            Add or update tool definitions, or restore tools by reference.

            - `BetaToolDefinitionEntry object { definition }`

            - `BetaToolReferenceEntry object { reference }`

          - `remove: optional array of BetaToolReference`

            Disable the tools selected by these references.

            - `BetaFunctionToolReference object { name, type, namespace }`

            - `BetaCustomToolReference object { name, type, namespace }`

            - `BetaNamespaceToolReference object { name, type }`

            - `BetaMcpToolReference object { server_label, type, name }`

            - `BetaHostedToolReference object { type }`

  - `safety_identifier: string or null`

    A stable identifier that was used for safety monitoring and abuse detection.

  - `usage: BetaResponseUsage`

    Token accounting for the compaction pass, including cached, reasoning, and total tokens.

    - `input_tokens: integer`

      The number of input tokens.

    - `input_tokens_details: object { cache_write_tokens, cached_tokens, cache_write_tokens_details }`

      A detailed breakdown of the input tokens.

      - `cache_write_tokens: integer`

        The number of input tokens that were written to the cache.

      - `cached_tokens: integer`

        The number of tokens that were retrieved from the cache.
        [More on prompt caching](/api/docs/guides/prompt-caching).

      - `cache_write_tokens_details: optional object { ttl_12h_tokens, ttl_30m_tokens }`

        - `ttl_12h_tokens: integer`

          The number of input tokens written with 12-hour retention.

        - `ttl_30m_tokens: integer`

          The number of input tokens written with 30-minute retention.

    - `output_tokens: integer`

      The number of output tokens.

    - `output_tokens_details: object { reasoning_tokens }`

      A detailed breakdown of the output tokens.

      - `reasoning_tokens: integer`

        The number of reasoning tokens.

    - `total_tokens: integer`

      The total number of tokens used.

  - `image: optional object { context_compression }`

    - `context_compression: "enabled" or "disabled"`

      Effective image context optimization policy.

      - `"enabled"`

      - `"disabled"`

  - `service_tier: optional string`

    The service tier used for compaction, when reported.

### Example

```http
curl -X POST https://api.openai.com/v1/responses/compact \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $OPENAI_API_KEY" \
    -d '{
      "model": "gpt-6.3-astra",
      "input": [
        {
          "role": "user",
          "content": "Create a simple landing page for a dog petting café."
        },
        {
          "id": "msg_001",
          "type": "message",
          "status": "completed",
          "content": [
            {
              "type": "output_text",
              "annotations": [],
              "logprobs": [],
              "text": "Below is a single file, ready-to-use landing page for a dog petting café:..."
            }
          ],
          "role": "assistant"
        }
      ]
    }'
```

#### Response example

```json
{
  "id": "resp_001",
  "object": "response.compaction",
  "created_at": 1764967971,
  "output": [
    {
      "id": "msg_000",
      "type": "message",
      "status": "completed",
      "content": [
        {
          "type": "input_text",
          "text": "Create a simple landing page for a dog petting cafe."
        }
      ],
      "role": "user"
    },
    {
      "id": "cmp_001",
      "type": "compaction",
      "encrypted_content": "gAAAAABpM0Yj-...="
    }
  ],
  "usage": {
    "input_tokens": 139,
    "input_tokens_details": {
      "cached_tokens": 0,
      "cache_write_tokens": 0
    },
    "output_tokens": 438,
    "output_tokens_details": {
      "reasoning_tokens": 64
    },
    "total_tokens": 577
  }
}
```
