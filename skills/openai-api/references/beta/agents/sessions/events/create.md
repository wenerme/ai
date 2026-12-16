## Create agent session input events

**post** `/agents/sessions/{session_id}/events`

Submits message, cancellation, tool-result, or computer-use approval-response events to a managed agent session. Cancellation can recover a still-open turn whose backend execution has ended by marking it cancelled and abandoning unpublished outputs. Saved results, published files, and existing terminal outcomes are preserved. HTTP 202 confirms acceptance, not durable completion. See [session events](/api/docs/guides/agents-api/sessions/events).

### Header Parameters

- `"Idempotency-Key": optional string`

  `minLength: 1`, `maxLength: 256`

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

### Body Parameters

Content type: `application/json`

- `events: array of AgentSessionInputParam`

  The input events to submit to the session.

  `minItems: 0`, `maxItems: 16384`

  - `AgentSessionInputSetOutcome object { outcome, type }`

    Install an outcome for the current and subsequent turns, replacing any previous outcome.

    - `outcome: object { input, max_iterations, model }`

      An outcome is evaluated after successful root turns until its iteration limit is reached.

      - `input: string or array of InputContentParam`

        The evaluation criteria, optionally accompanied by reference images.

        - `string`

          `minLength: 0`, `maxLength: 1048576`

        - `array of InputContentParam`

          `minItems: 0`, `maxItems: 16384`

          - `InputText object { text, type }`

            Text input to the model.

            - `text: string`

              The text sent to the model.

              `minLength: 0`, `maxLength: 1048576`

            - `type: "input_text" (default: "input_text")`

              The type of the object. Always `input_text`.

              - `"input_text"`

          - `InputImage object { image_url, type }`

            Image input to the model.

            - `image_url: string`

              The URL of the image sent to the model.

              `minLength: 0`, `maxLength: 1048576`

            - `type: "input_image" (default: "input_image")`

              The type of the object. Always `input_image`.

              - `"input_image"`

      - `max_iterations: integer`

        Maximum number of evaluations, from 1 to 10.

        `format: int64`, `minimum: 0`, `maximum: 4294967295`

      - `model: string`

        `minLength: 0`, `maxLength: 1048576`

    - `type: "agent.session.input.set_outcome" (default: "agent.session.input.set_outcome")`

      The type of the object. Always `agent.session.input.set_outcome`.

      - `"agent.session.input.set_outcome"`

  - `AgentSessionInputClearOutcome object { type }`

    Stop pending evaluations and leave the writer running.

    - `type: "agent.session.input.clear_outcome" (default: "agent.session.input.clear_outcome")`

      The type of the object. Always `agent.session.input.clear_outcome`.

      - `"agent.session.input.clear_outcome"`

  - `AgentSessionInputMcpApprovalRequestResult object { request_id, response, type }`

    Responds to a pending MCP tool-call approval request.

    - `request_id: string`

      The opaque approval ID from the required action.

      `minLength: 0`, `maxLength: 1048576`

    - `response: object { decision, type }`

      The user's decision for a pending MCP tool call.

      - `decision: "approve" or "deny" or "cancel"`

        Cancel dismisses this request without cancelling the session or turn.

        - `"approve"`

        - `"deny"`

        - `"cancel"`

      - `type: "mcp_tool_call" (default: "mcp_tool_call")`

        The type of the object. Always `mcp_tool_call`.

        - `"mcp_tool_call"`

    - `type: "agent.session.input.mcp_approval_request_result" (default: "agent.session.input.mcp_approval_request_result")`

      The type of the object. Always `agent.session.input.mcp_approval_request_result`.

      - `"agent.session.input.mcp_approval_request_result"`

  - `AgentSessionInputComputerUseApprovalRequestResult object { request_id, response, type }`

    Responds to a pending Computer Use approval request.

    - `request_id: string`

      The registered request ID from the required action.

      `minLength: 0`, `maxLength: 1048576`

    - `response: AgentBrowserAuthenticationSubmitParam or AgentBrowserAuthenticationCancelParam or AgentBrowserOriginAccessParam`

      The response for this request type.

      - `AgentBrowserAuthenticationSubmitParam object { action, fields, type, selected_option }`

        - `action: "submit" (default: "submit")`

          - `"submit"`

        - `fields: array of object { field_id, value }`

          Values for up to six active fields in the required action. The submitted field-value mapping and selected option must fit within 120 KiB of JSON.

          `minItems: 0`, `maxItems: 6`

          - `field_id: string`

            The field ID from the required action.

            `minLength: 0`, `maxLength: 1048576`

          - `value: string`

            The value to enter into the registered control.

            `minLength: 0`, `maxLength: 16384`

        - `type: "browser_authentication" (default: "browser_authentication")`

          - `"browser_authentication"`

        - `selected_option: optional string or null`

          The chosen method. Required when the required action contains options.

          `minLength: 0`, `maxLength: 1048576`

      - `AgentBrowserAuthenticationCancelParam object { action, type }`

        - `action: "cancel" (default: "cancel")`

          - `"cancel"`

        - `type: "browser_authentication" (default: "browser_authentication")`

          - `"browser_authentication"`

      - `AgentBrowserOriginAccessParam object { decision, type }`

        - `decision: "approve" or "deny" or "cancel"`

          Whether to allow, deny, or cancel the requested origin access.

          - `"approve"`

            Allow the browser to access this origin.

          - `"deny"`

            Deny access to this origin.

          - `"cancel"`

            Dismiss this request without approving access.

        - `type: "browser_origin_access" (default: "browser_origin_access")`

          - `"browser_origin_access"`

    - `type: "agent.session.input.computer_use_approval_request_result" (default: "agent.session.input.computer_use_approval_request_result")`

      The type of the object. Always `agent.session.input.computer_use_approval_request_result`.

      - `"agent.session.input.computer_use_approval_request_result"`

  - `AgentSessionInputMessage object { input, type }`

    Adds one or more user messages and starts a turn.

    - `input: array of AgentSessionInputMessageParam`

      The user messages to add to the session.

      `minItems: 0`, `maxItems: 16384`

      - `content: array of InputContentParam`

        The content of the message.

        `minItems: 0`, `maxItems: 16384`

        - `InputText object { text, type }`

          Text input to the model.

        - `InputImage object { image_url, type }`

          Image input to the model.

      - `role: "user" (default: "user")`

        The role of the message author. Always `user`.

        - `"user"`

      - `type: optional "message" (default: "message")`

        The type of the input item. Always `message`.

        - `"message"`

    - `type: "agent.session.input.message" (default: "agent.session.input.message")`

      The type of the object. Always `agent.session.input.message`.

      - `"agent.session.input.message"`

  - `AgentSessionInputCancel object { type }`

    Cancels the session's active turn.

    - `type: "agent.session.input.cancel" (default: "agent.session.input.cancel")`

      The type of the object. Always `agent.session.input.cancel`.

      - `"agent.session.input.cancel"`

  - `AgentSessionInputToolResult object { call_id, success, turn_id, 3 more }`

    Submits the result of a function call.

    - `call_id: string`

      The ID of the function call.

      `minLength: 0`, `maxLength: 1048576`

    - `success: boolean`

      Whether the function call succeeded.

    - `turn_id: string`

      The ID of the turn that requested the function call.

      `minLength: 0`, `maxLength: 1048576`

    - `type: "agent.session.input.tool_result" (default: "agent.session.input.tool_result")`

      The type of the object. Always `agent.session.input.tool_result`.

      - `"agent.session.input.tool_result"`

    - `error: optional string or null`

      The error message when the call failed.

      `minLength: 0`, `maxLength: 1048576`

    - `output: optional AgentFunctionCallOutputParam or null`

      The function result when the call succeeded.

      - `string`

        `minLength: 0`, `maxLength: 1048576`

      - `array of InputContentParam`

        `minItems: 0`, `maxItems: 16384`

        - `InputText object { text, type }`

          Text input to the model.

        - `InputImage object { image_url, type }`

          Image input to the model.

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/events \
    -H 'Content-Type: application/json' \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY" \
    -d '{
          "events": [
            {
              "outcome": {
                "input": "string",
                "max_iterations": 0,
                "model": "model"
              },
              "type": "agent.session.input.set_outcome"
            }
          ]
        }'
```
