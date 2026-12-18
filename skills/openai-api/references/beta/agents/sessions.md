# Sessions

## Create an agent session

**post** `/agents/sessions`

Creates a managed agent session, optionally submits initial input, and returns the session or streams its events when stream is true. See [running sessions](/api/docs/guides/agents-api/sessions).

### Body Parameters

Content type: `application/json`

- `access_programs: optional object { cyber }`

  Cyber access program for all turns in this session. Omit to use the model default.

  - `cyber: optional "standard" or "daybreak_blue" or "daybreak_red"`

    Selects a cyber access program compatible with the model. Daybreak requires access to the selected tier. Omit to use the model default.

    - `"standard"`

    - `"daybreak_blue"`

    - `"daybreak_red"`

- `agent: optional object { id, compaction, created_at, 13 more }`

  Pass an inline agent with a model, overrides alongside `agent_id`, or an edited agent returned by GET. Changes apply only to this session.

  - `id: optional string`

    The ID returned by GET. Include `object` and omit `agent_id` when using this form.

    `minLength: 0`, `maxLength: 64`

  - `compaction: optional object { async }  or null`

    Context compaction settings.

    - `async: optional boolean or null`

      Accepted for compatibility and ignored. Context compaction is always blocking.

  - `created_at: optional integer`

    Ignored when passing an agent returned by GET.

    `format: int64`

  - `default_environment: optional None { type }  or OpenAIHosted { type, capability_directories, container_size, 8 more }  or null`

    Settings for this session. Omit or pass null to use the agent's defaults. With the same environment type, omitted or null fields keep their saved values. Each supplied value replaces the whole field, including all packages or all environment variables. Changing the type replaces the whole environment.

    - `None object { type }`

      Run without a sandbox.

      - `type: "none" (default: "none")`

        The type of the object. Always `none`.

        - `"none"`

    - `OpenAIHosted object { type, capability_directories, container_size, 8 more }`

      Provision a new OpenAI-hosted sandbox for each session.

      - `type: "openai_hosted" (default: "openai_hosted")`

        The type of the object. Always `openai_hosted`.

        - `"openai_hosted"`

      - `capability_directories: optional array of string or null`

        Directories that contain capabilities exposed to the agent. Defaults to an empty list.

        `minItems: 0`, `maxItems: 16384`

      - `container_size: optional "small" or "medium" or "large" or null`

        The container size. Omit or pass null to inherit the saved size or use the project default.

        - `"small"`

        - `"medium"`

        - `"large"`

      - `desktop: optional object { enabled }  or null`

        Desktop provisioning. Omission or null inherits the template setting, or defaults to disabled.

        - `enabled: boolean`

          Whether to provision the desktop and its browser proxy.

      - `env: optional map[string] or null`

        Environment variables made available to the agent.

      - `files: optional array of HostedEnvironmentFileParam or null`

        Files available before the agent starts. Defaults to an empty list.

        `minItems: 0`, `maxItems: 50`

        - `FileID object { file_id, path, type }`

          A file previously uploaded through the OpenAI Files API.

          - `file_id: string`

            The ID of the uploaded file.

            `minLength: 1`, `maxLength: 256`

          - `path: string`

            The absolute destination path inside `/workspace`.

            `minLength: 1`, `maxLength: 4096`

          - `type: "file_id" (default: "file_id")`

            The type of the object. Always `file_id`.

            - `"file_id"`

        - `Inline object { data, path, type }`

          A file supplied directly as standard-base64 data.

          - `data: string`

            The standard-base64-encoded file contents.

            `minLength: 0`, `maxLength: 6990508`

          - `path: string`

            The absolute destination path inside `/workspace`.

            `minLength: 1`, `maxLength: 4096`

          - `type: "inline" (default: "inline")`

            The type of the object. Always `inline`.

            - `"inline"`

      - `network: optional object { access, allowed_domains, blocked_domains }  or null`

        Network access policy for the environment. If omitted, the API version determines whether network access is enabled or disabled.

        - `access: "enabled" or "disabled" or "restricted"`

          The environment's network access mode.

          - `"enabled"`

            Allows unrestricted network access.

          - `"disabled"`

            Disables network access.

          - `"restricted"`

            Applies the configured domain restrictions.

        - `allowed_domains: optional array of string or null`

          Domains the environment may access when network access is restricted.

          `minItems: 0`, `maxItems: 16384`

        - `blocked_domains: optional array of string or null`

          Domains blocked for both executor and browser when access is restricted. A nonempty list requires `access: restricted` and cannot be combined with nonempty `allowed_domains`. Wildcard domains are not supported.

          `minItems: 0`, `maxItems: 100`

      - `packages: optional object { npm, python, system }  or null`

        Packages to install in the environment. Defaults to empty package lists.

        - `npm: optional array of string or null`

          npm packages to install globally. Defaults to an empty list.

          `minItems: 0`, `maxItems: 16384`

        - `python: optional array of string or null`

          Python packages to install. Defaults to an empty list.

          `minItems: 0`, `maxItems: 16384`

        - `system: optional array of string or null`

          System packages to install. Defaults to an empty list.

          `minItems: 0`, `maxItems: 16384`

      - `plugins: optional array of HostedPluginParam or null`

        Plugins provided as inline ZIP archives. Defaults to an empty list.

        `minItems: 0`, `maxItems: 32`

        - `description: string`

          The plugin description declared in `.codex-plugin/plugin.json`.

          `minLength: 0`, `maxLength: 1048576`

        - `name: string`

          The plugin name declared in `.codex-plugin/plugin.json`.

          `minLength: 1`, `maxLength: 64`

        - `source: InlineCapabilitySourceParam`

          Provides ZIP bytes encoded with standard base64.

          - `data: string`

            Standard-base64 encoded ZIP archive bytes.

            `minLength: 1`, `maxLength: 70254592`

          - `media_type: "application/zip" (default: "application/zip")`

            The archive media type, always `application/zip`.

            - `"application/zip"`

          - `type: "base64" (default: "base64")`

            The type of the object. Always `base64`.

            - `"base64"`

        - `type: "inline" (default: "inline")`

          The type of the object. Always `inline`.

          - `"inline"`

      - `setup_commands: optional array of SetupCommandParam or null`

        Ordered, confidential setup commands. Command bodies are never returned.

        `minItems: 0`, `maxItems: 16`

        - `command: string`

          The shell command to execute.

          `minLength: 0`, `maxLength: 65536`

        - `cwd: optional string or null`

          The absolute working directory. Defaults to `/workspace`.

          `minLength: 0`, `maxLength: 4096`

      - `skills: optional array of HostedSkillParam or null`

        Skills referenced by ID or provided as inline ZIP archives. Defaults to an empty list.

        `minItems: 0`, `maxItems: 200`

        - `SkillReference object { skill_id, type, version }`

          References a skill by ID.

          - `skill_id: string`

            A project skill ID from `/v1/skills`. Beta agent environments also accept OpenAI skills by ID, such as `openai/diagnose-ci-jobs`.

            `minLength: 1`, `maxLength: 64`

          - `type: "skill_reference" (default: "skill_reference")`

            The type of the object. Always `skill_reference`.

            - `"skill_reference"`

          - `version: optional string or null`

            The skill version, a positive integer or `latest`; omission selects the default.

            `minLength: 0`, `maxLength: 1048576`

        - `Inline object { description, name, source, type }`

          Supplies a skill ZIP directly in the session request.

          - `description: string`

            The skill description declared in `SKILL.md`.

            `minLength: 0`, `maxLength: 1048576`

          - `name: string`

            The skill name declared in `SKILL.md`.

            `minLength: 1`, `maxLength: 64`

          - `source: InlineCapabilitySourceParam`

            Provides ZIP bytes encoded with standard base64.

          - `type: "inline" (default: "inline")`

            The type of the object. Always `inline`.

            - `"inline"`

  - `experimental: optional object { time_awareness }  (default: {})`

    Experimental settings to merge by key. Omitted settings keep their current values.

    - `time_awareness: optional boolean`

      Whether to give the model periodic current-time reminders. Omit to keep the current setting.

  - `instructions: optional string or null`

    Additional instructions appended to the agent's default base instructions. Omit to leave unchanged.

    `minLength: 0`, `maxLength: 1048576`

  - `metadata: optional map[string]`

    Agent metadata is ignored. Pass session metadata at the top level.

  - `model: optional string`

    The model to use for the agent. The requested model name is preserved.

    `minLength: 0`, `maxLength: 1048576`

  - `multi_agent: optional MultiAgentConfigParam or MultiAgentConfig or null`

    Configuration for creating and coordinating subagents.

    - `MultiAgentConfigParam object { enabled, max_concurrent_subagents }`

      Explicit configuration for creating and coordinating subagents.

      - `enabled: boolean`

        Whether subagent tools are enabled.

      - `max_concurrent_subagents: optional integer`

        Maximum number of subagents that may run concurrently. Defaults to 6.

        `format: int64`, `minimum: 1`, `maximum: 4294967295`

    - `MultiAgentConfig object { enabled, max_concurrent_subagents }`

      The resolved configuration for creating and coordinating subagents.

      - `enabled: boolean`

        Whether subagent tools are enabled. Defaults to false.

      - `max_concurrent_subagents: integer or null`

        Maximum number of subagents that may run concurrently, or null when disabled. Defaults to 6 when enabled.

        `format: int64`, `minimum: 1`, `maximum: 4294967295`

  - `name: optional string or null`

    Ignored when passing an agent returned by GET.

    `minLength: 0`, `maxLength: 128`

  - `object: optional "agent"`

    Always `agent` when passing an agent returned by GET.

    - `"agent"`

  - `reasoning: optional AgentReasoningParam or null`

    Configuration for model reasoning. Omit to keep the current settings; pass `null` to reset to the model's default effort.

    - `effort: optional "none" or "minimal" or "low" or 5 more or null`

      The amount of reasoning effort the model should use. Omission lets the model select it.

      - `"none"`

      - `"minimal"`

      - `"low"`

      - `"medium"`

      - `"high"`

      - `"xhigh"`

      - `"max"`

      - `"persistent"`

    - `summary: optional "concise" or "detailed" or "auto" or null`

      Controls whether the response includes a reasoning summary.

      - `"concise"`

        Returns a concise reasoning summary when supported.

      - `"detailed"`

        Returns a detailed reasoning summary when supported.

      - `"auto"`

        Automatically selects the most detailed summary supported by the model.

  - `service_tier: optional "auto" or "default" or "flex" or 3 more or null`

    The service tier used for model requests.

    - `"auto"`

      Selects the service tier automatically.

    - `"default"`

      Uses the default service tier.

    - `"flex"`

      Uses the flex service tier.

    - `"priority"`

      Uses the priority service tier.

    - `"fast"`

      Uses the fast service tier.

    - `"ultrafast"`

      Uses the ultrafast service tier.

  - `text: optional AgentTextParam or null`

    Configuration for text generated by the agent.

    - `format: optional TextFormatParam or null`

      The output format. Omission uses ordinary text (`{"type": "text"}`).

      - `Text object { type }`

        Generates ordinary text without a structured-output constraint.

        - `type: "text" (default: "text")`

          The type of the object. Always `text`.

          - `"text"`

      - `JSONSchema object { schema, type }`

        Constrains generated text to a JSON Schema.

        - `schema: map[unknown]`

          The JSON Schema that generated text must match.

        - `type: "json_schema" (default: "json_schema")`

          The type of the object. Always `json_schema`.

          - `"json_schema"`

    - `verbosity: optional "low" or "medium" or "high" or null`

      The amount of text the model should produce. Defaults to `medium`, matching Responses.

      - `"low"`

        Produces less text.

      - `"medium"`

        Uses the default amount of text.

      - `"high"`

        Produces more text.

  - `tools: optional array of AgentToolParam or null`

    Tools available to the agent. Omit to inherit, or pass null to clear them. The resolved tool list must fit within 8 MiB (8,388,608 bytes) of compact UTF-8 JSON.

    `minItems: 0`, `maxItems: 16384`

    - `Function object { description, name, parameters, 3 more }`

      A function defined by the application.

      - `description: string`

        A description of what the function does.

        `minLength: 0`, `maxLength: 1048576`

      - `name: string`

        The name of the function.

        `minLength: 0`, `maxLength: 1048576`

      - `parameters: map[unknown]`

        A JSON Schema object describing the function's arguments.

      - `type: "function" (default: "function")`

        The type of the object. Always `function`.

        - `"function"`

      - `async: optional boolean (default: false)`

        Whether the agent continues without waiting for the function result. Defaults to `false`.

      - `defer_loading: optional boolean (default: false)`

        Whether this function is deferred and discovered through tool search. Defaults to `false`.

    - `ToolSearch object { type }`

      Discovers deferred function tools and loads them into the model context.

      - `type: "tool_search" (default: "tool_search")`

        The type of the object. Always `tool_search`.

        - `"tool_search"`

    - `ProgrammaticToolCalling object { type, enabled }`

      Enables calling tools from model-generated code.

      - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

        The type of the object. Always `programmatic_tool_calling`.

        - `"programmatic_tool_calling"`

      - `enabled: optional boolean (default: true)`

        Whether tools can be called from model-generated code. Defaults to `true`.

    - `Mcp object { server_label, transport, type, 5 more }`

      Tools provided by a remote MCP server.

      - `server_label: string`

        A label used to identify the MCP server in tool calls.

        `minLength: 0`, `maxLength: 1048576`

      - `transport: McpTransportParam`

        The transport used to connect to the MCP server.

        - `HTTP object { server_url, type, authorization, headers }`

          Connects to an MCP server over HTTP.

          - `server_url: string`

            The URL of the MCP server.

            `minLength: 0`, `maxLength: 1048576`

          - `type: "http" (default: "http")`

            The type of the object. Always `http`.

            - `"http"`

          - `authorization: optional string or null`

            The authorization value sent to the MCP server, if any.

            `minLength: 0`, `maxLength: 1048576`

          - `headers: optional map[string] or null`

            Additional HTTP headers sent to the MCP server.

        - `Stdio object { command, cwd, type, 3 more }`

          Starts an MCP server as a local process.

          - `command: string`

            The command used to start the MCP server.

            `minLength: 0`, `maxLength: 1048576`

          - `cwd: string`

            The working directory used to start the MCP server.

            `minLength: 0`, `maxLength: 1048576`

          - `type: "stdio" (default: "stdio")`

            The type of the object. Always `stdio`.

            - `"stdio"`

          - `args: optional array of string or null`

            Arguments passed to the MCP server command.

            `minItems: 0`, `maxItems: 16384`

          - `env: optional map[string] or null`

            Environment variables set for the MCP server process.

          - `env_vars: optional array of string or null`

            Environment variable names to inherit from the selected execution environment.

            `minItems: 0`, `maxItems: 16384`

      - `type: "mcp" (default: "mcp")`

        The type of the object. Always `mcp`.

        - `"mcp"`

      - `allowed_tools: optional array of string or null`

        The MCP tools the agent may call. All server tools are allowed when omitted.

        `minItems: 0`, `maxItems: 16384`

      - `connection_origin: optional "service" or "environment" or null`

        Selects where outbound MCP HTTP connections originate. Omitted or `service` uses the Managed Agents service network; `environment` uses the session's selected environment.

        - `"service"`

          Uses the Managed Agents service network.

        - `"environment"`

          Uses the session's execution environment.

      - `credential_id: optional string or null`

        The attached vault credential used to authenticate this MCP server. Optional when exactly one attached credential matches the server URL.

        `minLength: 0`, `maxLength: 1048576`

      - `request_metadata: optional map[unknown] or null`

        Metadata included with requests to this MCP server.

      - `required: optional boolean (default: false)`

        Whether this MCP server must initialize before the first turn. Defaults to `false`.

    - `WebSearch object { type, allowed_domains, context_size, 2 more }`

      Web search.

      - `type: "web_search" (default: "web_search")`

        The type of the object. Always `web_search`.

        - `"web_search"`

      - `allowed_domains: optional array of string or null`

        Domains the search may include.

        `minItems: 0`, `maxItems: 16384`

      - `context_size: optional "low" or "medium" or "high" or null`

        The amount of search context made available to the model. Defaults to `medium`.

        - `"low"`

        - `"medium"`

        - `"high"`

      - `location: optional object { city, country, region, timezone }  or null`

        Approximate location used to localize search results.

        - `city: optional string or null`

          The city name.

          `minLength: 0`, `maxLength: 1048576`

        - `country: optional string or null`

          The two-letter ISO country code, such as `US`.

          `minLength: 0`, `maxLength: 1048576`

        - `region: optional string or null`

          The region or state name.

          `minLength: 0`, `maxLength: 1048576`

        - `timezone: optional string or null`

          The IANA timezone, such as `America/Los_Angeles`.

          `minLength: 0`, `maxLength: 1048576`

      - `mode: optional "disabled" or "cached" or "live" or null`

        The source used for web search results. Defaults to `live`.

        - `"disabled"`

          Disables web search.

        - `"cached"`

          Uses cached search results.

        - `"live"`

          Searches the live web.

    - `ComputerUse object { type, include_screenshots }`

      Browser use in an OpenAI-hosted session.

      - `type: "computer_use" (default: "computer_use")`

        The type of the object. Always `computer_use`.

        - `"computer_use"`

      - `include_screenshots: optional boolean (default: false)`

        Whether computer tool outputs include screenshots. Defaults to `false`.

    - `Automations object { type }`

      Lets the agent manage its own scheduled wakeups.

      - `type: "automations" (default: "automations")`

        The type of the object. Always `automations`.

        - `"automations"`

    - `Memory object { type, instructions, store_id }`

      Enables notes in a project-owned memory store.

      - `type: "memory" (default: "memory")`

        The type of the object. Always `memory`.

        - `"memory"`

      - `instructions: optional string or null`

        Additional instructions for this memory store.

        `minLength: 0`, `maxLength: 1048576`

      - `store_id: optional string or null`

        Share an existing store in this project, or omit to create a store for the session.

        `minLength: 0`, `maxLength: 1048576`

    - `History object { type, store_id }`

      Search, list, and read indexed session history.

      - `type: "history" (default: "history")`

        The type of the object. Always `history`.

        - `"history"`

      - `store_id: optional string or null`

        Reuse a project-owned history store, or omit to create one.

        `minLength: 0`, `maxLength: 1048576`

  - `updated_at: optional integer`

    Ignored when passing an agent returned by GET.

    `format: int64`

- `agent_id: optional string`

  The ID of an agent saved in your project or published by OpenAI. Omit `agent` to use its settings unchanged.

  `minLength: 0`, `maxLength: 64`

- `environment: optional EnvironmentParam`

  An execution environment or template for this session. Omit to use the agent's default environment. When overriding that default inline with the same type, omitted or null fields keep their saved values. Each supplied value replaces the whole field. Supply at most one of `environment` and `agent.default_environment`.

  - `None object { type }`

    Runs the agent without an execution environment.

    - `type: "none" (default: "none")`

      The type of the object. Always `none`.

      - `"none"`

  - `OpenAIHosted object { type, capability_directories, container_size, 10 more }`

    An existing OpenAI-hosted environment or new inline/template-based hosted configuration.

    - `type: "openai_hosted" (default: "openai_hosted")`

      The type of the object. Always `openai_hosted`.

      - `"openai_hosted"`

    - `capability_directories: optional array of string or null`

      Directories that contain capabilities exposed to the agent. Defaults to an empty list.

      `minItems: 0`, `maxItems: 16384`

    - `container_size: optional "small" or "medium" or "large"`

      The hosted container size. Omission selects the medium tier.

      - `"small"`

      - `"medium"`

      - `"large"`

    - `desktop: optional object { enabled }  or null`

      Desktop provisioning. Omission or null inherits the template setting, or defaults to disabled.

      - `enabled: boolean`

        Whether to provision the desktop and its browser proxy.

    - `env: optional map[string] or null`

      Environment variables made available to the agent.

    - `environment_id: optional string`

      An existing prewarmed environment. Cannot be combined with a template or inline configuration.

      `minLength: 9`, `maxLength: 256`

    - `environment_template_id: optional string`

      A reusable hosted template applied before inline session configuration. Omitted fields inherit the template; network overrides cannot broaden its policy.

      `minLength: 0`, `maxLength: 64`

    - `files: optional array of HostedEnvironmentFileParam or null`

      Files available before the agent starts. Defaults to an empty list.

      `minItems: 0`, `maxItems: 50`

      - `FileID object { file_id, path, type }`

        A file previously uploaded through the OpenAI Files API.

      - `Inline object { data, path, type }`

        A file supplied directly as standard-base64 data.

    - `network: optional object { access, allowed_domains, blocked_domains }  or null`

      Network access policy for the environment. If omitted, the API version determines whether network access is enabled or disabled.

      - `access: "enabled" or "disabled" or "restricted"`

        The environment's network access mode.

        - `"enabled"`

          Allows unrestricted network access.

        - `"disabled"`

          Disables network access.

        - `"restricted"`

          Applies the configured domain restrictions.

      - `allowed_domains: optional array of string or null`

        Domains the environment may access when network access is restricted.

        `minItems: 0`, `maxItems: 16384`

      - `blocked_domains: optional array of string or null`

        Domains blocked for both executor and browser when access is restricted. A nonempty list requires `access: restricted` and cannot be combined with nonempty `allowed_domains`. Wildcard domains are not supported.

        `minItems: 0`, `maxItems: 100`

    - `packages: optional object { npm, python, system }  or null`

      Packages to install in the environment. Defaults to empty package lists.

      - `npm: optional array of string or null`

        npm packages to install globally. Defaults to an empty list.

        `minItems: 0`, `maxItems: 16384`

      - `python: optional array of string or null`

        Python packages to install. Defaults to an empty list.

        `minItems: 0`, `maxItems: 16384`

      - `system: optional array of string or null`

        System packages to install. Defaults to an empty list.

        `minItems: 0`, `maxItems: 16384`

    - `plugins: optional array of HostedPluginParam or null`

      Plugins provided as inline ZIP archives. Defaults to an empty list.

      `minItems: 0`, `maxItems: 32`

      - `description: string`

        The plugin description declared in `.codex-plugin/plugin.json`.

        `minLength: 0`, `maxLength: 1048576`

      - `name: string`

        The plugin name declared in `.codex-plugin/plugin.json`.

        `minLength: 1`, `maxLength: 64`

      - `source: InlineCapabilitySourceParam`

        Provides ZIP bytes encoded with standard base64.

      - `type: "inline" (default: "inline")`

        The type of the object. Always `inline`.

    - `setup_commands: optional array of SetupCommandParam or null`

      Ordered, confidential setup commands. Command bodies are never returned.

      `minItems: 0`, `maxItems: 16`

      - `command: string`

        The shell command to execute.

        `minLength: 0`, `maxLength: 65536`

      - `cwd: optional string or null`

        The absolute working directory. Defaults to `/workspace`.

        `minLength: 0`, `maxLength: 4096`

    - `skills: optional array of HostedSkillParam or null`

      Skills referenced by ID or provided as inline ZIP archives. Defaults to an empty list.

      `minItems: 0`, `maxItems: 200`

      - `SkillReference object { skill_id, type, version }`

        References a skill by ID.

      - `Inline object { description, name, source, type }`

        Supplies a skill ZIP directly in the session request.

  - `SelfHosted object { type, workspace_directory, capability_directories }`

    An application-hosted environment configured inline.

    - `type: "self_hosted" (default: "self_hosted")`

      The type of the object. Always `self_hosted`.

      - `"self_hosted"`

    - `workspace_directory: string`

      Absolute project directory inside the self-hosted environment.

      `minLength: 0`, `maxLength: 1048576`

    - `capability_directories: optional array of string or null`

      Directories that contain capabilities exposed to the agent. Defaults to an empty list.

      `minItems: 0`, `maxItems: 16384`

- `events: optional array of AgentSessionInputParam or null`

  Initial events may contain a set_outcome command, a message, or both in that order. Supply a message in either input or events, never both.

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

- `expires_after: optional AgentSessionExpirationParam or null`

  Inactivity timeout. Send null to disable expiration. If session expiration is unavailable, omit this field. Even null is rejected.

  - `anchor: "last_active_at" (default: "last_active_at")`

    Session timestamp from which to measure inactivity.

    - `"last_active_at"`

  - `minutes: integer`

    Minutes of inactivity before the session expires.

    `format: int64`, `minimum: 1`, `maximum: 43200`

- `input: optional string or array of unknown or null`

  Initial input to submit when the session is created. A string is shorthand for a single user message. Required when `environment.type` is `none`, or when `stream` is `true` for an environment that is not `self_hosted`; optional for self-hosted and non-streaming execution environments.

  - `string`

    `minLength: 1`, `maxLength: 1048576`

  - `array of SessionMessageParamUser { content, role, type }  or SessionMessageParamDeveloper { content, role, type }  or SessionMessageParamAssistant { content, role, phase, type }  or 2 more`

    `minItems: 0`, `maxItems: 16384`

    - `SessionMessageParamUser object { content, role, type }`

      A user message with text or structured content.

      - `content: string or array of InputContentParam`

        The content of the message.

        - `string`

          `minLength: 1`, `maxLength: 1048576`

        - `UserContentParts = array of InputContentParam`

          The content of the message.

          `minItems: 0`, `maxItems: 16384`

          - `InputText object { text, type }`

            Text input to the model.

          - `InputImage object { image_url, type }`

            Image input to the model.

      - `role: "user" (default: "user")`

        The type of the object. Always `user`.

        - `"user"`

      - `type: optional "message" (default: "message")`

        The type of a message item.

        - `"message"`

    - `SessionMessageParamDeveloper object { content, role, type }`

      - `content: string or array of object { text, type }`

        - `string`

          `minLength: 1`, `maxLength: 1048576`

        - `InputTextParts = array of object { text, type }`

          `minItems: 1`, `maxItems: 16384`

          - `text: string`

            `minLength: 1`, `maxLength: 1048576`

          - `type: "input_text" (default: "input_text")`

            The type of the object. Always `input_text`.

            - `"input_text"`

      - `role: "developer" (default: "developer")`

        The type of the object. Always `developer`.

        - `"developer"`

      - `type: optional "message" (default: "message")`

        The type of a message item.

        - `"message"`

    - `SessionMessageParamAssistant object { content, role, phase, type }`

      - `content: string or array of object { text, type }  or array of object { text, type }`

        - `string`

          `minLength: 1`, `maxLength: 1048576`

        - `InputTextParts = array of object { text, type }`

          `minItems: 1`, `maxItems: 16384`

          - `text: string`

            `minLength: 1`, `maxLength: 1048576`

          - `type: "input_text" (default: "input_text")`

            The type of the object. Always `input_text`.

            - `"input_text"`

        - `OutputTextParts = array of object { text, type }`

          `minItems: 1`, `maxItems: 16384`

          - `text: string`

            `minLength: 1`, `maxLength: 1048576`

          - `type: "output_text" (default: "output_text")`

            The type of the object. Always `output_text`.

            - `"output_text"`

      - `role: "assistant" (default: "assistant")`

        The type of the object. Always `assistant`.

        - `"assistant"`

      - `phase: optional "commentary" or "final_answer" or null`

        The phase of an assistant message.

        - `"commentary"`

          Commentary produced while the agent works.

        - `"final_answer"`

          The agent's final answer.

      - `type: optional "message" (default: "message")`

        The type of a message item.

        - `"message"`

    - `FunctionCall object { arguments, call_id, name, type }`

      A historical call. If a result is supplied, it must follow the call and use its ID.

      - `arguments: string`

        `minLength: 0`, `maxLength: 1048576`

      - `call_id: string`

        `minLength: 1`, `maxLength: 1048576`

      - `name: string`

        `minLength: 1`, `maxLength: 1048576`

      - `type: "function_call" (default: "function_call")`

        The type of the object. Always `function_call`.

        - `"function_call"`

    - `FunctionCallOutput object { call_id, output, type }`

      - `call_id: string`

        `minLength: 1`, `maxLength: 1048576`

      - `output: string`

        `minLength: 0`, `maxLength: 1048576`

      - `type: "function_call_output" (default: "function_call_output")`

        The type of the object. Always `function_call_output`.

        - `"function_call_output"`

- `metadata: optional map[string] or null`

  Up to 16 string key-value pairs, with keys up to 64 and values up to 512 characters. Omission or null defaults to an empty map.

- `prompt_cache_options: optional object { ttl }  or null`

  Default prompt cache lifetime for turns in this session. Omit to use the model default.

  - `ttl: optional "30m" or "12h" (default: "30m")`

    Minimum lifetime for new prompt cache entries. Defaults to 30 minutes.

    - `"30m"`

    - `"12h"`

- `review: optional "none" or "auto_review"`

  Action review mode. Omit to use none.

  - `"none"`

    Keep the existing execution behavior without automatic action review.

  - `"auto_review"`

    Review eligible actions automatically. Deny manual approval fallbacks.

- `spend_control: optional object { limit }  or null`

  Optional spending limit in USD cents. Omission or null creates an unlimited session.

  - `limit: integer or null`

    Positive USD cents, or null to remove the limit.

    `format: int64`, `minimum: 1`, `maximum: 4503599627370495`

- `stream: optional boolean (default: false)`

  Whether to stream session events as server-sent events. Defaults to `false`.

- `stream_options: optional object { include_obfuscation }`

  Options for the event stream. Only allowed when `stream` is `true`.

  - `include_obfuscation: optional boolean (default: true)`

    Whether to include obfuscation padding in events on this connection. Defaults to `true`.

- `vault_ids: optional array of string or null`

  The IDs of vaults made available to the session.

  `minItems: 0`, `maxItems: 16384`

### Returns

- `AgentSession object { id, agent, created_at, 15 more }`

  A Managed Agents session.

  - `id: string`

    The ID of the session.

    `minLength: 0`

  - `agent: object { id, instructions, model, 8 more }`

    The agent running in the session.

    - `id: string`

      The ID of the agent.

      `minLength: 0`

    - `instructions: string or null`

      Custom instructions appended to the agent's default base instructions.

      `minLength: 0`

    - `model: string`

      The model used by the agent.

      `minLength: 0`

    - `multi_agent: MultiAgentConfig`

      Configuration for creating and coordinating subagents.

      - `enabled: boolean`

        Whether subagent tools are enabled. Defaults to false.

      - `max_concurrent_subagents: integer or null`

        Maximum number of subagents that may run concurrently, or null when disabled. Defaults to 6 when enabled.

        `format: int64`, `minimum: 1`, `maximum: 4294967295`

    - `name: string or null`

      The reusable agent's name when the session was created, or null if no name was saved. Later changes to the agent's name do not affect this value.

      `minLength: 0`

    - `reasoning: AgentReasoning`

      The agent's reasoning configuration.

      - `effort: "none" or "minimal" or "low" or 5 more or null`

        The requested reasoning effort, or `null` when the model selects its own default.

        - `"none"`

        - `"minimal"`

        - `"low"`

        - `"medium"`

        - `"high"`

        - `"xhigh"`

        - `"max"`

        - `"persistent"`

      - `summary: "concise" or "detailed" or "auto" or null`

        The requested reasoning summary format, or `null` when summaries are disabled.

        - `"concise"`

          Returns a concise reasoning summary when supported.

        - `"detailed"`

          Returns a detailed reasoning summary when supported.

        - `"auto"`

          Automatically selects the most detailed summary supported by the model.

    - `service_tier: "auto" or "default" or "flex" or 3 more`

      The effective service-tier policy for model requests. Defaults to `auto`.

      - `"auto"`

      - `"default"`

      - `"flex"`

      - `"priority"`

      - `"fast"`

      - `"ultrafast"`

    - `text: AgentText`

      Configuration for text generated by the agent.

      - `format: TextFormat`

        The effective output format. Defaults to ordinary text.

        - `Text object { type }`

          Generates ordinary text without a structured-output constraint.

          - `type: "text" (default: "text")`

            The type of the object. Always `text`.

            - `"text"`

        - `JSONSchema object { schema, type }`

          Constrains generated text to a JSON Schema.

          - `schema: map[unknown]`

            The JSON Schema that generated text must match.

          - `type: "json_schema" (default: "json_schema")`

            The type of the object. Always `json_schema`.

            - `"json_schema"`

      - `verbosity: "low" or "medium" or "high"`

        The amount of text produced by the agent. Defaults to `medium`.

        - `"low"`

        - `"medium"`

        - `"high"`

    - `tools: array of AgentTool`

      Tools available to the agent.

      `minItems: 0`, `maxItems: 2000`

      - `Function object { defer_loading, description, name, 3 more }`

        A function defined by the application.

        - `defer_loading: boolean`

          Whether the function is deferred and discovered through tool search.

        - `description: string`

          A description of what the function does.

          `minLength: 0`

        - `name: string`

          The name of the function.

          `minLength: 0`

        - `parameters: map[unknown]`

          A JSON Schema object describing the function's arguments.

        - `type: "function" (default: "function")`

          The type of the object. Always `function`.

          - `"function"`

        - `async: optional boolean`

          Whether the agent continues without waiting for the function result.

      - `ProgrammaticToolCalling object { enabled, type }`

        Enables calling tools from model-generated code.

        - `enabled: boolean`

          Whether tools can be called from model-generated code.

        - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

          The type of the object. Always `programmatic_tool_calling`.

          - `"programmatic_tool_calling"`

      - `Mcp object { allowed_tools, connection_origin, credential_id, 5 more }`

        Tools provided by a remote MCP server.

        - `allowed_tools: array of string or null`

          The MCP tools the agent may call.

          `minItems: 0`, `maxItems: 2000`

        - `connection_origin: "service" or "environment"`

          Where outbound MCP HTTP connections originate.

          - `"service"`

          - `"environment"`

        - `credential_id: string or null`

          The attached vault credential selected for this MCP server, if any. Optional when exactly one attached credential matches the server URL.

          `minLength: 0`

        - `request_metadata: map[unknown]`

          Metadata included with requests to this MCP server.

        - `required: boolean`

          Whether this MCP server must initialize before the first turn.

        - `server_label: string`

          A label used to identify the MCP server in tool calls.

          `minLength: 0`

        - `transport: McpTransport`

          The transport used to connect to the MCP server.

          - `HTTP object { server_url, type }`

            Connects to an MCP server over HTTP.

            - `server_url: string`

              The URL of the MCP server.

              `minLength: 0`

            - `type: "http" (default: "http")`

              The type of the object. Always `http`.

              - `"http"`

          - `Stdio object { args, command, cwd, 2 more }`

            Starts an MCP server as a local process.

            - `args: array of string`

              Arguments passed to the MCP server command.

              `minItems: 0`, `maxItems: 2000`

            - `command: string`

              The command used to start the MCP server.

              `minLength: 0`

            - `cwd: string`

              The working directory used to start the MCP server.

              `minLength: 0`

            - `env_vars: array of string`

              Environment variable names inherited from the execution environment.

              `minItems: 0`, `maxItems: 2000`

            - `type: "stdio" (default: "stdio")`

              The type of the object. Always `stdio`.

              - `"stdio"`

        - `type: "mcp" (default: "mcp")`

          The type of the object. Always `mcp`.

          - `"mcp"`

      - `WebSearch object { allowed_domains, context_size, location, 2 more }`

        Web search.

        - `allowed_domains: array of string or null`

          Allowed search domains, or `null` when the search is unrestricted.

          `minItems: 0`, `maxItems: 2000`

        - `context_size: "low" or "medium" or "high"`

          The amount of search context made available to the model. Defaults to `medium`.

          - `"low"`

          - `"medium"`

          - `"high"`

        - `location: object { city, country, region, timezone }  or null`

          Approximate location used to localize search results, if provided.

          - `city: string or null`

            The city name.

            `minLength: 0`

          - `country: string or null`

            The two-letter ISO country code, such as `US`.

            `minLength: 0`

          - `region: string or null`

            The region or state name.

            `minLength: 0`

          - `timezone: string or null`

            The IANA timezone, such as `America/Los_Angeles`.

            `minLength: 0`

        - `mode: "disabled" or "cached" or "live"`

          The source used for web search results.

          - `"disabled"`

          - `"cached"`

          - `"live"`

        - `type: "web_search" (default: "web_search")`

          The type of the object. Always `web_search`.

          - `"web_search"`

      - `ComputerUse object { include_screenshots, type }`

        Browser use in an OpenAI-hosted session.

        - `include_screenshots: boolean`

          Whether computer tool outputs include screenshots.

        - `type: "computer_use" (default: "computer_use")`

          The type of the object. Always `computer_use`.

          - `"computer_use"`

      - `Automations object { type }`

        Lets the agent manage its own scheduled wakeups.

        - `type: "automations" (default: "automations")`

          The type of the object. Always `automations`.

          - `"automations"`

      - `Memory object { instructions, store_id, type, memory_store_id }`

        Enables notes in a project-owned memory store.

        - `instructions: string or null`

          Additional instructions for this memory store.

          `minLength: 0`

        - `store_id: string or null`

          Share an existing store in this project, or omit to create a store for the session.

          `minLength: 0`

        - `type: "memory" (default: "memory")`

          The type of the object. Always `memory`.

          - `"memory"`

        - `memory_store_id: optional string or null`

          Deprecated response alias for `store_id`.

          `minLength: 0`

      - `History object { store_id, type }`

        Search, list, and read indexed session history.

        - `store_id: string or null`

          `minLength: 0`

        - `type: "history" (default: "history")`

          The type of the object. Always `history`.

          - `"history"`

    - `compaction: optional object { async }`

      The effective context compaction settings.

      - `async: boolean`

        Always false. Context compaction is blocking.

    - `experimental: optional object { time_awareness }`

      The effective experimental settings for the agent.

      - `time_awareness: boolean`

        Whether the model receives periodic current-time reminders.

  - `created_at: integer`

    The Unix timestamp, in seconds, when the session was created.

    `format: int64`

  - `environment: Environment`

    The execution environment for the session.

    - `None object { type }`

      The session talks to CCA without selecting or provisioning an execution environment.

      - `type: "none" (default: "none")`

        The type of the object. Always `none`.

        - `"none"`

    - `OpenAIHosted object { id, capability_directories, desktop, 7 more }`

      An environment hosted by OpenAI.

      - `id: string`

        The public ID of the environment.

        `minLength: 0`

      - `capability_directories: array of string`

        Directories that contain capabilities exposed to the agent.

        `minItems: 0`, `maxItems: 2000`

      - `desktop: object { enabled }`

        The effective desktop configuration.

        - `enabled: boolean`

          Whether the environment provisions a desktop and browser proxy.

      - `files: array of HostedEnvironmentFile`

        Files available in the environment, excluding their contents.

        `minItems: 0`, `maxItems: 50`

        - `HostedEnvironmentFileID object { id, file_id, path, 2 more }`

          A file copied from the OpenAI Files API.

          - `id: string`

            The session-scoped ID of the file in the execution environment.

            `minLength: 0`

          - `file_id: string`

            The ID of the uploaded file.

            `minLength: 0`

          - `path: string`

            The file's absolute path inside the environment.

            `minLength: 0`

          - `size_bytes: integer`

            The decoded file size in bytes.

            `format: int64`, `minimum: 0`

          - `type: "file_id" (default: "file_id")`

            The type of the object. Always `file_id`.

            - `"file_id"`

        - `Inline object { id, path, size_bytes, type }`

          A file supplied inline when the session was created.

          - `id: string`

            The session-scoped ID of the file in the execution environment.

            `minLength: 0`

          - `path: string`

            The file's absolute path inside the environment.

            `minLength: 0`

          - `size_bytes: integer`

            The decoded file size in bytes.

            `format: int64`, `minimum: 0`

          - `type: "inline" (default: "inline")`

            The type of the object. Always `inline`.

            - `"inline"`

      - `network: object { access, allowed_domains }`

        The effective network access policy for the environment.

        - `access: "enabled" or "disabled" or "restricted"`

          The environment's network access mode.

          - `"enabled"`

            Allows unrestricted network access.

          - `"disabled"`

            Disables network access.

          - `"restricted"`

            Applies the configured domain restrictions.

        - `allowed_domains: array of string`

          Domains the environment may access when network access is restricted.

          `minItems: 0`, `maxItems: 2000`

      - `packages: object { npm, python, system }`

        Packages installed in the environment.

        - `npm: array of string`

          npm packages installed globally in the environment.

          `minItems: 0`, `maxItems: 16384`

        - `python: array of string`

          Python packages installed in the environment.

          `minItems: 0`, `maxItems: 16384`

        - `system: array of string`

          System packages installed in the environment.

          `minItems: 0`, `maxItems: 16384`

      - `plugins: array of HostedPlugin`

        Plugins installed in the environment, excluding their archive contents.

        `minItems: 0`, `maxItems: 2000`

        - `description: string`

          The installed plugin description.

          `minLength: 0`

        - `name: string`

          The installed plugin name.

          `minLength: 0`

        - `type: "inline" (default: "inline")`

          The type of the object. Always `inline`.

          - `"inline"`

      - `skills: array of HostedSkill`

        Skills installed in the environment, excluding their archive contents.

        `minItems: 0`, `maxItems: 2000`

        - `HostedSkillReference object { description, name, skill_id, 2 more }`

          A skill installed by reference.

          - `description: string`

            The installed skill description.

            `minLength: 0`

          - `name: string`

            The installed skill name.

            `minLength: 0`

          - `skill_id: string`

            The referenced skill ID.

            `minLength: 0`

          - `type: "skill_reference" (default: "skill_reference")`

            The type of the object. Always `skill_reference`.

            - `"skill_reference"`

          - `version: string`

            The concrete skill version installed for this session.

            `minLength: 0`

        - `Inline object { description, name, type }`

          A skill installed from an inline ZIP archive.

          - `description: string`

            The installed skill description.

            `minLength: 0`

          - `name: string`

            The installed skill name.

            `minLength: 0`

          - `type: "inline" (default: "inline")`

            The type of the object. Always `inline`.

            - `"inline"`

      - `type: "openai_hosted" (default: "openai_hosted")`

        The type of the object. Always `openai_hosted`.

        - `"openai_hosted"`

      - `container_size: optional "small" or "medium" or "large" or null`

        The effective CPU and memory tier, or null when unknown or outside the public tiers.

        - `"small"`

        - `"medium"`

        - `"large"`

    - `SelfHosted object { id, capability_directories, remote_url, 2 more }`

      An environment hosted by the application.

      - `id: string`

        The public ID of the environment.

        `minLength: 0`

      - `capability_directories: array of string`

        Directories that contain capabilities exposed to the agent.

        `minItems: 0`, `maxItems: 2000`

      - `remote_url: string`

        Pass this URL unchanged to `codex exec-server --remote` when connecting this environment.

        `minLength: 0`

      - `type: "self_hosted" (default: "self_hosted")`

        The type of the object. Always `self_hosted`.

        - `"self_hosted"`

      - `workspace_directory: string`

        The absolute project directory inside the environment. Defaults to `/workspace`.

        `minLength: 0`

  - `error: string or null`

    The error that caused the session to fail, if any.

    `minLength: 0`

  - `last_active_at: integer`

    The Unix timestamp, in seconds, when the session was last active.

    `format: int64`

  - `metadata: map[string]`

    Custom string key-value pairs attached to the session.

  - `object: "agent.session" (default: "agent.session")`

    The object type. Always `agent.session`.

    - `"agent.session"`

  - `required_actions: array of McpApprovalRequest { request, request_id, turn_id, type }  or ComputerUseApprovalRequest { request, request_id, turn_id, type }  or FunctionCall { arguments, call_id, name, 2 more }  or EnvironmentConnection { environment_id, type }`

    Actions that must be completed before the session can continue.

    `minItems: 0`, `maxItems: 2000`

    - `McpApprovalRequest object { request, request_id, turn_id, type }`

      Respond to an MCP tool-call approval request.

      - `request: object { arguments, message, name, 2 more }`

        Information for presenting an MCP approval.

        - `arguments: unknown`

          The tool arguments as JSON, or null when CCA does not provide them.

        - `message: string`

          `minLength: 0`

        - `name: string or null`

          The tool name, or null when CCA does not provide it.

          `minLength: 0`

        - `server_label: string`

          `minLength: 0`

        - `type: "mcp_tool_call" (default: "mcp_tool_call")`

          The type of the object. Always `mcp_tool_call`.

          - `"mcp_tool_call"`

      - `request_id: string`

        The opaque approval ID to echo when responding.

        `minLength: 0`

      - `turn_id: string`

        The turn that requested approval.

        `minLength: 0`

      - `type: "mcp_approval_request" (default: "mcp_approval_request")`

        The type of the object. Always `mcp_approval_request`.

        - `"mcp_approval_request"`

    - `ComputerUseApprovalRequest object { request, request_id, turn_id, type }`

      Respond to a computer-use request.

      - `request: BrowserAuthentication { credential_origin, fields, options, 2 more }  or BrowserOriginAccess { origin, reason, type }`

        The information needed to render the request.

        - `BrowserAuthentication object { credential_origin, fields, options, 2 more }`

          A registered form awaiting the application's response.

          - `credential_origin: string or null`

            The registered form or frame origin where values will be entered.

            `minLength: 0`

          - `fields: array of object { id, label, required, type }`

            Controls to render. All submitted values are sensitive.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The field ID to submit as field_id in a fields entry.

              `minLength: 0`

            - `label: string`

              The label to display beside the control.

              `minLength: 0`

            - `required: boolean`

              Whether this control requires a nonempty value.

            - `type: string`

              The rendering type, such as email, password, or text.

              `minLength: 0`

          - `options: array of object { id, field_ids, label }`

            Sign-in methods. Empty for a plain form.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The option ID to submit as selected_option.

              `minLength: 0`

            - `field_ids: array of string`

              IDs from the registered fields that this method accepts.

              `minItems: 0`, `maxItems: 2000`

            - `label: string`

              The method label to display.

              `minLength: 0`

          - `reason: string or null`

            Why the agent needs the user to sign in.

            `minLength: 0`

          - `type: "browser_authentication" (default: "browser_authentication")`

            The type of the object. Always `browser_authentication`.

            - `"browser_authentication"`

        - `BrowserOriginAccess object { origin, reason, type }`

          A browser origin awaiting the application's approval decision.

          - `origin: string`

            The origin the browser needs permission to access.

            `minLength: 0`

          - `reason: string or null`

            The browser's explanation for this request, or null when unavailable.

            `minLength: 0`

          - `type: "browser_origin_access" (default: "browser_origin_access")`

            The type of the object. Always `browser_origin_access`.

            - `"browser_origin_access"`

      - `request_id: string`

        The registered request ID to echo when responding.

        `minLength: 0`

      - `turn_id: string`

        The turn that requested approval.

        `minLength: 0`

      - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

        The type of the object. Always `computer_use_approval_request`.

        - `"computer_use_approval_request"`

    - `FunctionCall object { arguments, call_id, name, 2 more }`

      Run a function tool and submit its result.

      - `arguments: unknown`

        The arguments supplied by the model.

      - `call_id: string`

        The ID to include when submitting the function result.

        `minLength: 0`

      - `name: string`

        The function name.

        `minLength: 0`

      - `turn_id: string`

        The ID of the turn that requested the function call.

        `minLength: 0`

      - `type: "function_call" (default: "function_call")`

        The type of the object. Always `function_call`.

        - `"function_call"`

    - `EnvironmentConnection object { environment_id, type }`

      Reconnect a session environment.

      - `environment_id: string`

        The ID of the environment to reconnect.

        `minLength: 0`

      - `type: "environment_connection" (default: "environment_connection")`

        The type of the object. Always `environment_connection`.

        - `"environment_connection"`

  - `spend_control: object { consumed, limit }`

    Spending limit and best-effort consumption, in USD cents. The limit is null for an unlimited session. Consumption is null when unavailable.

    - `consumed: integer or null`

      Best-effort recorded spend for the session, including its subagents, floored to whole USD cents. Null when unavailable.

      `minimum: 0`

    - `limit: integer or null`

      The configured positive limit in USD cents, or null when unlimited.

      `format: int64`, `minimum: 1`, `maximum: 4503599627370495`

  - `status: "idle" or "in_progress" or "requires_action" or 2 more`

    The current status of the session.

    - `"idle"`

      The session has no turn in progress and is ready for input. A hosted environment may still be provisioning.

    - `"in_progress"`

      The session is processing a turn.

    - `"requires_action"`

      The session is waiting for one or more required actions.

    - `"failed"`

      The session failed.

    - `"budget_reached"`

      The session is paused because its spending limit was reached.

  - `usage: TokenUsage or null`

    Best-effort token usage for the session, including its subagents, or null if unknown. Recorded usage may change.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `vault_ids: array of string`

    The IDs of vaults made available to the session.

    `minItems: 0`, `maxItems: 2000`

  - `access_programs: optional object { cyber }`

    Access programs explicitly selected for this session. Omitted when the session uses the model default.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red"`

      The cyber access program explicitly selected for this session.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

  - `expires_after: optional AgentSessionExpiration or null`

    Inactivity timeout, or null if the session does not expire.

    - `anchor: "last_active_at" (default: "last_active_at")`

      Session timestamp from which to measure inactivity.

      - `"last_active_at"`

    - `minutes: integer`

      Minutes of inactivity before the session expires.

      `format: int64`, `minimum: 1`, `maximum: 43200`

  - `outcome: optional object { id, input, max_iterations, 2 more }  or null`

    The outcome configured by input events, if any.

    - `id: string`

      `minLength: 0`

    - `input: string or array of InputContent`

      The evaluation criteria, optionally accompanied by reference images.

      - `string`

        `minLength: 0`

      - `array of InputContent`

        `minItems: 0`, `maxItems: 2000`

        - `InputText object { text, type }`

          Text input recorded in a session item.

          - `text: string`

            The text supplied to the agent.

            `minLength: 0`

          - `type: "input_text" (default: "input_text")`

            The type of the object. Always `input_text`.

            - `"input_text"`

        - `InputImage object { image_url, type }`

          Image input recorded in a session item.

          - `image_url: string`

            The URL of the image supplied to the agent, which may be a base64-encoded data URL.

            `minLength: 0`

          - `type: "input_image" (default: "input_image")`

            The type of the object. Always `input_image`.

            - `"input_image"`

    - `max_iterations: integer`

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `model: string`

      `minLength: 0`

    - `remaining_iterations: integer`

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

  - `prompt_cache_options: optional object { ttl }  or null`

    Default prompt cache lifetime for turns in this session, when configured.

    - `ttl: "30m" or "12h"`

      - `"30m"`

      - `"12h"`

  - `review: optional "none" or "auto_review"`

    Review applied to eligible actions in this session. Omission means none.

    - `"none"`

    - `"auto_review"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions \
    -X POST \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 201 — Example

```json
{
  "id": "id",
  "agent": {
    "id": "id",
    "instructions": "instructions",
    "model": "model",
    "multi_agent": {
      "enabled": true,
      "max_concurrent_subagents": 1
    },
    "name": "name",
    "reasoning": {
      "effort": "none",
      "summary": "concise"
    },
    "service_tier": "auto",
    "text": {
      "format": {
        "type": "text"
      },
      "verbosity": "low"
    },
    "tools": [
      {
        "defer_loading": true,
        "description": "description",
        "name": "name",
        "parameters": {
          "foo": "bar"
        },
        "type": "function",
        "async": true
      }
    ],
    "compaction": {
      "async": true
    },
    "experimental": {
      "time_awareness": true
    }
  },
  "created_at": 0,
  "environment": {
    "type": "none"
  },
  "error": "error",
  "last_active_at": 0,
  "metadata": {
    "foo": "string"
  },
  "object": "agent.session",
  "required_actions": [
    {
      "request": {
        "arguments": {},
        "message": "message",
        "name": "name",
        "server_label": "server_label",
        "type": "mcp_tool_call"
      },
      "request_id": "request_id",
      "turn_id": "turn_id",
      "type": "mcp_approval_request"
    }
  ],
  "spend_control": {
    "consumed": 0,
    "limit": 1
  },
  "status": "idle",
  "usage": {
    "input_tokens": 0,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens": 0,
    "output_tokens_details": {
      "reasoning_tokens": 0
    },
    "total_tokens": 0
  },
  "vault_ids": [
    "string"
  ],
  "access_programs": {
    "cyber": "standard"
  },
  "expires_after": {
    "anchor": "last_active_at",
    "minutes": 1
  },
  "outcome": {
    "id": "id",
    "input": "string",
    "max_iterations": 0,
    "model": "model",
    "remaining_iterations": 0
  },
  "prompt_cache_options": {
    "ttl": "30m"
  },
  "review": "none"
}
```

## Delete an agent session

**delete** `/agents/sessions/{session_id}`

Removes a managed agent session from the public API and returns a deletion confirmation. If backend execution has ended, deletion can cancel a still-open public turn and abandon unpublished outputs. Deletion may stop an active turn. If an active turn prevents deletion, cancel it or wait for it to finish, then retry. Physical cleanup may continue asynchronously. See [managing sessions](/api/docs/guides/agents-api/sessions/manage).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `AgentSessionDeleted object { id, deleted, object }`

  A Managed Agents session removed from the public API. Physical cleanup may continue asynchronously.

  - `id: string`

    The ID of the deleted session.

    `minLength: 0`

  - `deleted: boolean`

    Whether the session has been removed from the public API. Always `true`. Physical cleanup may still be in progress.

  - `object: "agent.session.deleted" (default: "agent.session.deleted")`

    The object type. Always `agent.session.deleted`.

    - `"agent.session.deleted"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID \
    -X DELETE \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "deleted": true,
  "object": "agent.session.deleted"
}
```

## List agent sessions

**get** `/agents/sessions`

Lists managed agent sessions using ID-based pagination and the requested sort order. See [managing sessions](/api/docs/guides/agents-api/sessions/manage).

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `agent_id: optional string`

  Only return sessions whose root agent has this ID. Omit to return sessions for all agents.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `metadata: optional map[string]`

  Exact string matches supplied as `metadata[key]=value`. All supplied pairs must match. Up to 16 pairs, with keys from 1 to 64 characters and values up to 512 characters. New sessions and metadata updates may take time to appear in filtered results.

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of AgentSession`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `id: string`

    The ID of the session.

    `minLength: 0`

  - `agent: object { id, instructions, model, 8 more }`

    The agent running in the session.

    - `id: string`

      The ID of the agent.

      `minLength: 0`

    - `instructions: string or null`

      Custom instructions appended to the agent's default base instructions.

      `minLength: 0`

    - `model: string`

      The model used by the agent.

      `minLength: 0`

    - `multi_agent: MultiAgentConfig`

      Configuration for creating and coordinating subagents.

      - `enabled: boolean`

        Whether subagent tools are enabled. Defaults to false.

      - `max_concurrent_subagents: integer or null`

        Maximum number of subagents that may run concurrently, or null when disabled. Defaults to 6 when enabled.

        `format: int64`, `minimum: 1`, `maximum: 4294967295`

    - `name: string or null`

      The reusable agent's name when the session was created, or null if no name was saved. Later changes to the agent's name do not affect this value.

      `minLength: 0`

    - `reasoning: AgentReasoning`

      The agent's reasoning configuration.

      - `effort: "none" or "minimal" or "low" or 5 more or null`

        The requested reasoning effort, or `null` when the model selects its own default.

        - `"none"`

        - `"minimal"`

        - `"low"`

        - `"medium"`

        - `"high"`

        - `"xhigh"`

        - `"max"`

        - `"persistent"`

      - `summary: "concise" or "detailed" or "auto" or null`

        The requested reasoning summary format, or `null` when summaries are disabled.

        - `"concise"`

          Returns a concise reasoning summary when supported.

        - `"detailed"`

          Returns a detailed reasoning summary when supported.

        - `"auto"`

          Automatically selects the most detailed summary supported by the model.

    - `service_tier: "auto" or "default" or "flex" or 3 more`

      The effective service-tier policy for model requests. Defaults to `auto`.

      - `"auto"`

      - `"default"`

      - `"flex"`

      - `"priority"`

      - `"fast"`

      - `"ultrafast"`

    - `text: AgentText`

      Configuration for text generated by the agent.

      - `format: TextFormat`

        The effective output format. Defaults to ordinary text.

        - `Text object { type }`

          Generates ordinary text without a structured-output constraint.

          - `type: "text" (default: "text")`

            The type of the object. Always `text`.

            - `"text"`

        - `JSONSchema object { schema, type }`

          Constrains generated text to a JSON Schema.

          - `schema: map[unknown]`

            The JSON Schema that generated text must match.

          - `type: "json_schema" (default: "json_schema")`

            The type of the object. Always `json_schema`.

            - `"json_schema"`

      - `verbosity: "low" or "medium" or "high"`

        The amount of text produced by the agent. Defaults to `medium`.

        - `"low"`

        - `"medium"`

        - `"high"`

    - `tools: array of AgentTool`

      Tools available to the agent.

      `minItems: 0`, `maxItems: 2000`

      - `Function object { defer_loading, description, name, 3 more }`

        A function defined by the application.

        - `defer_loading: boolean`

          Whether the function is deferred and discovered through tool search.

        - `description: string`

          A description of what the function does.

          `minLength: 0`

        - `name: string`

          The name of the function.

          `minLength: 0`

        - `parameters: map[unknown]`

          A JSON Schema object describing the function's arguments.

        - `type: "function" (default: "function")`

          The type of the object. Always `function`.

          - `"function"`

        - `async: optional boolean`

          Whether the agent continues without waiting for the function result.

      - `ProgrammaticToolCalling object { enabled, type }`

        Enables calling tools from model-generated code.

        - `enabled: boolean`

          Whether tools can be called from model-generated code.

        - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

          The type of the object. Always `programmatic_tool_calling`.

          - `"programmatic_tool_calling"`

      - `Mcp object { allowed_tools, connection_origin, credential_id, 5 more }`

        Tools provided by a remote MCP server.

        - `allowed_tools: array of string or null`

          The MCP tools the agent may call.

          `minItems: 0`, `maxItems: 2000`

        - `connection_origin: "service" or "environment"`

          Where outbound MCP HTTP connections originate.

          - `"service"`

          - `"environment"`

        - `credential_id: string or null`

          The attached vault credential selected for this MCP server, if any. Optional when exactly one attached credential matches the server URL.

          `minLength: 0`

        - `request_metadata: map[unknown]`

          Metadata included with requests to this MCP server.

        - `required: boolean`

          Whether this MCP server must initialize before the first turn.

        - `server_label: string`

          A label used to identify the MCP server in tool calls.

          `minLength: 0`

        - `transport: McpTransport`

          The transport used to connect to the MCP server.

          - `HTTP object { server_url, type }`

            Connects to an MCP server over HTTP.

            - `server_url: string`

              The URL of the MCP server.

              `minLength: 0`

            - `type: "http" (default: "http")`

              The type of the object. Always `http`.

              - `"http"`

          - `Stdio object { args, command, cwd, 2 more }`

            Starts an MCP server as a local process.

            - `args: array of string`

              Arguments passed to the MCP server command.

              `minItems: 0`, `maxItems: 2000`

            - `command: string`

              The command used to start the MCP server.

              `minLength: 0`

            - `cwd: string`

              The working directory used to start the MCP server.

              `minLength: 0`

            - `env_vars: array of string`

              Environment variable names inherited from the execution environment.

              `minItems: 0`, `maxItems: 2000`

            - `type: "stdio" (default: "stdio")`

              The type of the object. Always `stdio`.

              - `"stdio"`

        - `type: "mcp" (default: "mcp")`

          The type of the object. Always `mcp`.

          - `"mcp"`

      - `WebSearch object { allowed_domains, context_size, location, 2 more }`

        Web search.

        - `allowed_domains: array of string or null`

          Allowed search domains, or `null` when the search is unrestricted.

          `minItems: 0`, `maxItems: 2000`

        - `context_size: "low" or "medium" or "high"`

          The amount of search context made available to the model. Defaults to `medium`.

          - `"low"`

          - `"medium"`

          - `"high"`

        - `location: object { city, country, region, timezone }  or null`

          Approximate location used to localize search results, if provided.

          - `city: string or null`

            The city name.

            `minLength: 0`

          - `country: string or null`

            The two-letter ISO country code, such as `US`.

            `minLength: 0`

          - `region: string or null`

            The region or state name.

            `minLength: 0`

          - `timezone: string or null`

            The IANA timezone, such as `America/Los_Angeles`.

            `minLength: 0`

        - `mode: "disabled" or "cached" or "live"`

          The source used for web search results.

          - `"disabled"`

          - `"cached"`

          - `"live"`

        - `type: "web_search" (default: "web_search")`

          The type of the object. Always `web_search`.

          - `"web_search"`

      - `ComputerUse object { include_screenshots, type }`

        Browser use in an OpenAI-hosted session.

        - `include_screenshots: boolean`

          Whether computer tool outputs include screenshots.

        - `type: "computer_use" (default: "computer_use")`

          The type of the object. Always `computer_use`.

          - `"computer_use"`

      - `Automations object { type }`

        Lets the agent manage its own scheduled wakeups.

        - `type: "automations" (default: "automations")`

          The type of the object. Always `automations`.

          - `"automations"`

      - `Memory object { instructions, store_id, type, memory_store_id }`

        Enables notes in a project-owned memory store.

        - `instructions: string or null`

          Additional instructions for this memory store.

          `minLength: 0`

        - `store_id: string or null`

          Share an existing store in this project, or omit to create a store for the session.

          `minLength: 0`

        - `type: "memory" (default: "memory")`

          The type of the object. Always `memory`.

          - `"memory"`

        - `memory_store_id: optional string or null`

          Deprecated response alias for `store_id`.

          `minLength: 0`

      - `History object { store_id, type }`

        Search, list, and read indexed session history.

        - `store_id: string or null`

          `minLength: 0`

        - `type: "history" (default: "history")`

          The type of the object. Always `history`.

          - `"history"`

    - `compaction: optional object { async }`

      The effective context compaction settings.

      - `async: boolean`

        Always false. Context compaction is blocking.

    - `experimental: optional object { time_awareness }`

      The effective experimental settings for the agent.

      - `time_awareness: boolean`

        Whether the model receives periodic current-time reminders.

  - `created_at: integer`

    The Unix timestamp, in seconds, when the session was created.

    `format: int64`

  - `environment: Environment`

    The execution environment for the session.

    - `None object { type }`

      The session talks to CCA without selecting or provisioning an execution environment.

      - `type: "none" (default: "none")`

        The type of the object. Always `none`.

        - `"none"`

    - `OpenAIHosted object { id, capability_directories, desktop, 7 more }`

      An environment hosted by OpenAI.

      - `id: string`

        The public ID of the environment.

        `minLength: 0`

      - `capability_directories: array of string`

        Directories that contain capabilities exposed to the agent.

        `minItems: 0`, `maxItems: 2000`

      - `desktop: object { enabled }`

        The effective desktop configuration.

        - `enabled: boolean`

          Whether the environment provisions a desktop and browser proxy.

      - `files: array of HostedEnvironmentFile`

        Files available in the environment, excluding their contents.

        `minItems: 0`, `maxItems: 50`

        - `HostedEnvironmentFileID object { id, file_id, path, 2 more }`

          A file copied from the OpenAI Files API.

          - `id: string`

            The session-scoped ID of the file in the execution environment.

            `minLength: 0`

          - `file_id: string`

            The ID of the uploaded file.

            `minLength: 0`

          - `path: string`

            The file's absolute path inside the environment.

            `minLength: 0`

          - `size_bytes: integer`

            The decoded file size in bytes.

            `format: int64`, `minimum: 0`

          - `type: "file_id" (default: "file_id")`

            The type of the object. Always `file_id`.

            - `"file_id"`

        - `Inline object { id, path, size_bytes, type }`

          A file supplied inline when the session was created.

          - `id: string`

            The session-scoped ID of the file in the execution environment.

            `minLength: 0`

          - `path: string`

            The file's absolute path inside the environment.

            `minLength: 0`

          - `size_bytes: integer`

            The decoded file size in bytes.

            `format: int64`, `minimum: 0`

          - `type: "inline" (default: "inline")`

            The type of the object. Always `inline`.

            - `"inline"`

      - `network: object { access, allowed_domains }`

        The effective network access policy for the environment.

        - `access: "enabled" or "disabled" or "restricted"`

          The environment's network access mode.

          - `"enabled"`

            Allows unrestricted network access.

          - `"disabled"`

            Disables network access.

          - `"restricted"`

            Applies the configured domain restrictions.

        - `allowed_domains: array of string`

          Domains the environment may access when network access is restricted.

          `minItems: 0`, `maxItems: 2000`

      - `packages: object { npm, python, system }`

        Packages installed in the environment.

        - `npm: array of string`

          npm packages installed globally in the environment.

          `minItems: 0`, `maxItems: 16384`

        - `python: array of string`

          Python packages installed in the environment.

          `minItems: 0`, `maxItems: 16384`

        - `system: array of string`

          System packages installed in the environment.

          `minItems: 0`, `maxItems: 16384`

      - `plugins: array of HostedPlugin`

        Plugins installed in the environment, excluding their archive contents.

        `minItems: 0`, `maxItems: 2000`

        - `description: string`

          The installed plugin description.

          `minLength: 0`

        - `name: string`

          The installed plugin name.

          `minLength: 0`

        - `type: "inline" (default: "inline")`

          The type of the object. Always `inline`.

          - `"inline"`

      - `skills: array of HostedSkill`

        Skills installed in the environment, excluding their archive contents.

        `minItems: 0`, `maxItems: 2000`

        - `HostedSkillReference object { description, name, skill_id, 2 more }`

          A skill installed by reference.

          - `description: string`

            The installed skill description.

            `minLength: 0`

          - `name: string`

            The installed skill name.

            `minLength: 0`

          - `skill_id: string`

            The referenced skill ID.

            `minLength: 0`

          - `type: "skill_reference" (default: "skill_reference")`

            The type of the object. Always `skill_reference`.

            - `"skill_reference"`

          - `version: string`

            The concrete skill version installed for this session.

            `minLength: 0`

        - `Inline object { description, name, type }`

          A skill installed from an inline ZIP archive.

          - `description: string`

            The installed skill description.

            `minLength: 0`

          - `name: string`

            The installed skill name.

            `minLength: 0`

          - `type: "inline" (default: "inline")`

            The type of the object. Always `inline`.

            - `"inline"`

      - `type: "openai_hosted" (default: "openai_hosted")`

        The type of the object. Always `openai_hosted`.

        - `"openai_hosted"`

      - `container_size: optional "small" or "medium" or "large" or null`

        The effective CPU and memory tier, or null when unknown or outside the public tiers.

        - `"small"`

        - `"medium"`

        - `"large"`

    - `SelfHosted object { id, capability_directories, remote_url, 2 more }`

      An environment hosted by the application.

      - `id: string`

        The public ID of the environment.

        `minLength: 0`

      - `capability_directories: array of string`

        Directories that contain capabilities exposed to the agent.

        `minItems: 0`, `maxItems: 2000`

      - `remote_url: string`

        Pass this URL unchanged to `codex exec-server --remote` when connecting this environment.

        `minLength: 0`

      - `type: "self_hosted" (default: "self_hosted")`

        The type of the object. Always `self_hosted`.

        - `"self_hosted"`

      - `workspace_directory: string`

        The absolute project directory inside the environment. Defaults to `/workspace`.

        `minLength: 0`

  - `error: string or null`

    The error that caused the session to fail, if any.

    `minLength: 0`

  - `last_active_at: integer`

    The Unix timestamp, in seconds, when the session was last active.

    `format: int64`

  - `metadata: map[string]`

    Custom string key-value pairs attached to the session.

  - `object: "agent.session" (default: "agent.session")`

    The object type. Always `agent.session`.

    - `"agent.session"`

  - `required_actions: array of McpApprovalRequest { request, request_id, turn_id, type }  or ComputerUseApprovalRequest { request, request_id, turn_id, type }  or FunctionCall { arguments, call_id, name, 2 more }  or EnvironmentConnection { environment_id, type }`

    Actions that must be completed before the session can continue.

    `minItems: 0`, `maxItems: 2000`

    - `McpApprovalRequest object { request, request_id, turn_id, type }`

      Respond to an MCP tool-call approval request.

      - `request: object { arguments, message, name, 2 more }`

        Information for presenting an MCP approval.

        - `arguments: unknown`

          The tool arguments as JSON, or null when CCA does not provide them.

        - `message: string`

          `minLength: 0`

        - `name: string or null`

          The tool name, or null when CCA does not provide it.

          `minLength: 0`

        - `server_label: string`

          `minLength: 0`

        - `type: "mcp_tool_call" (default: "mcp_tool_call")`

          The type of the object. Always `mcp_tool_call`.

          - `"mcp_tool_call"`

      - `request_id: string`

        The opaque approval ID to echo when responding.

        `minLength: 0`

      - `turn_id: string`

        The turn that requested approval.

        `minLength: 0`

      - `type: "mcp_approval_request" (default: "mcp_approval_request")`

        The type of the object. Always `mcp_approval_request`.

        - `"mcp_approval_request"`

    - `ComputerUseApprovalRequest object { request, request_id, turn_id, type }`

      Respond to a computer-use request.

      - `request: BrowserAuthentication { credential_origin, fields, options, 2 more }  or BrowserOriginAccess { origin, reason, type }`

        The information needed to render the request.

        - `BrowserAuthentication object { credential_origin, fields, options, 2 more }`

          A registered form awaiting the application's response.

          - `credential_origin: string or null`

            The registered form or frame origin where values will be entered.

            `minLength: 0`

          - `fields: array of object { id, label, required, type }`

            Controls to render. All submitted values are sensitive.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The field ID to submit as field_id in a fields entry.

              `minLength: 0`

            - `label: string`

              The label to display beside the control.

              `minLength: 0`

            - `required: boolean`

              Whether this control requires a nonempty value.

            - `type: string`

              The rendering type, such as email, password, or text.

              `minLength: 0`

          - `options: array of object { id, field_ids, label }`

            Sign-in methods. Empty for a plain form.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The option ID to submit as selected_option.

              `minLength: 0`

            - `field_ids: array of string`

              IDs from the registered fields that this method accepts.

              `minItems: 0`, `maxItems: 2000`

            - `label: string`

              The method label to display.

              `minLength: 0`

          - `reason: string or null`

            Why the agent needs the user to sign in.

            `minLength: 0`

          - `type: "browser_authentication" (default: "browser_authentication")`

            The type of the object. Always `browser_authentication`.

            - `"browser_authentication"`

        - `BrowserOriginAccess object { origin, reason, type }`

          A browser origin awaiting the application's approval decision.

          - `origin: string`

            The origin the browser needs permission to access.

            `minLength: 0`

          - `reason: string or null`

            The browser's explanation for this request, or null when unavailable.

            `minLength: 0`

          - `type: "browser_origin_access" (default: "browser_origin_access")`

            The type of the object. Always `browser_origin_access`.

            - `"browser_origin_access"`

      - `request_id: string`

        The registered request ID to echo when responding.

        `minLength: 0`

      - `turn_id: string`

        The turn that requested approval.

        `minLength: 0`

      - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

        The type of the object. Always `computer_use_approval_request`.

        - `"computer_use_approval_request"`

    - `FunctionCall object { arguments, call_id, name, 2 more }`

      Run a function tool and submit its result.

      - `arguments: unknown`

        The arguments supplied by the model.

      - `call_id: string`

        The ID to include when submitting the function result.

        `minLength: 0`

      - `name: string`

        The function name.

        `minLength: 0`

      - `turn_id: string`

        The ID of the turn that requested the function call.

        `minLength: 0`

      - `type: "function_call" (default: "function_call")`

        The type of the object. Always `function_call`.

        - `"function_call"`

    - `EnvironmentConnection object { environment_id, type }`

      Reconnect a session environment.

      - `environment_id: string`

        The ID of the environment to reconnect.

        `minLength: 0`

      - `type: "environment_connection" (default: "environment_connection")`

        The type of the object. Always `environment_connection`.

        - `"environment_connection"`

  - `spend_control: object { consumed, limit }`

    Spending limit and best-effort consumption, in USD cents. The limit is null for an unlimited session. Consumption is null when unavailable.

    - `consumed: integer or null`

      Best-effort recorded spend for the session, including its subagents, floored to whole USD cents. Null when unavailable.

      `minimum: 0`

    - `limit: integer or null`

      The configured positive limit in USD cents, or null when unlimited.

      `format: int64`, `minimum: 1`, `maximum: 4503599627370495`

  - `status: "idle" or "in_progress" or "requires_action" or 2 more`

    The current status of the session.

    - `"idle"`

      The session has no turn in progress and is ready for input. A hosted environment may still be provisioning.

    - `"in_progress"`

      The session is processing a turn.

    - `"requires_action"`

      The session is waiting for one or more required actions.

    - `"failed"`

      The session failed.

    - `"budget_reached"`

      The session is paused because its spending limit was reached.

  - `usage: TokenUsage or null`

    Best-effort token usage for the session, including its subagents, or null if unknown. Recorded usage may change.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `vault_ids: array of string`

    The IDs of vaults made available to the session.

    `minItems: 0`, `maxItems: 2000`

  - `access_programs: optional object { cyber }`

    Access programs explicitly selected for this session. Omitted when the session uses the model default.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red"`

      The cyber access program explicitly selected for this session.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

  - `expires_after: optional AgentSessionExpiration or null`

    Inactivity timeout, or null if the session does not expire.

    - `anchor: "last_active_at" (default: "last_active_at")`

      Session timestamp from which to measure inactivity.

      - `"last_active_at"`

    - `minutes: integer`

      Minutes of inactivity before the session expires.

      `format: int64`, `minimum: 1`, `maximum: 43200`

  - `outcome: optional object { id, input, max_iterations, 2 more }  or null`

    The outcome configured by input events, if any.

    - `id: string`

      `minLength: 0`

    - `input: string or array of InputContent`

      The evaluation criteria, optionally accompanied by reference images.

      - `string`

        `minLength: 0`

      - `array of InputContent`

        `minItems: 0`, `maxItems: 2000`

        - `InputText object { text, type }`

          Text input recorded in a session item.

          - `text: string`

            The text supplied to the agent.

            `minLength: 0`

          - `type: "input_text" (default: "input_text")`

            The type of the object. Always `input_text`.

            - `"input_text"`

        - `InputImage object { image_url, type }`

          Image input recorded in a session item.

          - `image_url: string`

            The URL of the image supplied to the agent, which may be a base64-encoded data URL.

            `minLength: 0`

          - `type: "input_image" (default: "input_image")`

            The type of the object. Always `input_image`.

            - `"input_image"`

    - `max_iterations: integer`

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `model: string`

      `minLength: 0`

    - `remaining_iterations: integer`

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

  - `prompt_cache_options: optional object { ttl }  or null`

    Default prompt cache lifetime for turns in this session, when configured.

    - `ttl: "30m" or "12h"`

      - `"30m"`

      - `"12h"`

  - `review: optional "none" or "auto_review"`

    Review applied to eligible actions in this session. Omission means none.

    - `"none"`

    - `"auto_review"`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "agent": {
        "id": "id",
        "instructions": "instructions",
        "model": "model",
        "multi_agent": {
          "enabled": true,
          "max_concurrent_subagents": 1
        },
        "name": "name",
        "reasoning": {
          "effort": "none",
          "summary": "concise"
        },
        "service_tier": "auto",
        "text": {
          "format": {
            "type": "text"
          },
          "verbosity": "low"
        },
        "tools": [
          {
            "defer_loading": true,
            "description": "description",
            "name": "name",
            "parameters": {
              "foo": "bar"
            },
            "type": "function",
            "async": true
          }
        ],
        "compaction": {
          "async": true
        },
        "experimental": {
          "time_awareness": true
        }
      },
      "created_at": 0,
      "environment": {
        "type": "none"
      },
      "error": "error",
      "last_active_at": 0,
      "metadata": {
        "foo": "string"
      },
      "object": "agent.session",
      "required_actions": [
        {
          "request": {
            "arguments": {},
            "message": "message",
            "name": "name",
            "server_label": "server_label",
            "type": "mcp_tool_call"
          },
          "request_id": "request_id",
          "turn_id": "turn_id",
          "type": "mcp_approval_request"
        }
      ],
      "spend_control": {
        "consumed": 0,
        "limit": 1
      },
      "status": "idle",
      "usage": {
        "input_tokens": 0,
        "input_tokens_details": {
          "cached_tokens": 0
        },
        "output_tokens": 0,
        "output_tokens_details": {
          "reasoning_tokens": 0
        },
        "total_tokens": 0
      },
      "vault_ids": [
        "string"
      ],
      "access_programs": {
        "cyber": "standard"
      },
      "expires_after": {
        "anchor": "last_active_at",
        "minutes": 1
      },
      "outcome": {
        "id": "id",
        "input": "string",
        "max_iterations": 0,
        "model": "model",
        "remaining_iterations": 0
      },
      "prompt_cache_options": {
        "ttl": "30m"
      },
      "review": "none"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

## Retrieve an agent session

**get** `/agents/sessions/{session_id}`

Retrieves the current state of a managed agent session. See [managing sessions](/api/docs/guides/agents-api/sessions/manage).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `AgentSession object { id, agent, created_at, 15 more }`

  A Managed Agents session.

  - `id: string`

    The ID of the session.

    `minLength: 0`

  - `agent: object { id, instructions, model, 8 more }`

    The agent running in the session.

    - `id: string`

      The ID of the agent.

      `minLength: 0`

    - `instructions: string or null`

      Custom instructions appended to the agent's default base instructions.

      `minLength: 0`

    - `model: string`

      The model used by the agent.

      `minLength: 0`

    - `multi_agent: MultiAgentConfig`

      Configuration for creating and coordinating subagents.

      - `enabled: boolean`

        Whether subagent tools are enabled. Defaults to false.

      - `max_concurrent_subagents: integer or null`

        Maximum number of subagents that may run concurrently, or null when disabled. Defaults to 6 when enabled.

        `format: int64`, `minimum: 1`, `maximum: 4294967295`

    - `name: string or null`

      The reusable agent's name when the session was created, or null if no name was saved. Later changes to the agent's name do not affect this value.

      `minLength: 0`

    - `reasoning: AgentReasoning`

      The agent's reasoning configuration.

      - `effort: "none" or "minimal" or "low" or 5 more or null`

        The requested reasoning effort, or `null` when the model selects its own default.

        - `"none"`

        - `"minimal"`

        - `"low"`

        - `"medium"`

        - `"high"`

        - `"xhigh"`

        - `"max"`

        - `"persistent"`

      - `summary: "concise" or "detailed" or "auto" or null`

        The requested reasoning summary format, or `null` when summaries are disabled.

        - `"concise"`

          Returns a concise reasoning summary when supported.

        - `"detailed"`

          Returns a detailed reasoning summary when supported.

        - `"auto"`

          Automatically selects the most detailed summary supported by the model.

    - `service_tier: "auto" or "default" or "flex" or 3 more`

      The effective service-tier policy for model requests. Defaults to `auto`.

      - `"auto"`

      - `"default"`

      - `"flex"`

      - `"priority"`

      - `"fast"`

      - `"ultrafast"`

    - `text: AgentText`

      Configuration for text generated by the agent.

      - `format: TextFormat`

        The effective output format. Defaults to ordinary text.

        - `Text object { type }`

          Generates ordinary text without a structured-output constraint.

          - `type: "text" (default: "text")`

            The type of the object. Always `text`.

            - `"text"`

        - `JSONSchema object { schema, type }`

          Constrains generated text to a JSON Schema.

          - `schema: map[unknown]`

            The JSON Schema that generated text must match.

          - `type: "json_schema" (default: "json_schema")`

            The type of the object. Always `json_schema`.

            - `"json_schema"`

      - `verbosity: "low" or "medium" or "high"`

        The amount of text produced by the agent. Defaults to `medium`.

        - `"low"`

        - `"medium"`

        - `"high"`

    - `tools: array of AgentTool`

      Tools available to the agent.

      `minItems: 0`, `maxItems: 2000`

      - `Function object { defer_loading, description, name, 3 more }`

        A function defined by the application.

        - `defer_loading: boolean`

          Whether the function is deferred and discovered through tool search.

        - `description: string`

          A description of what the function does.

          `minLength: 0`

        - `name: string`

          The name of the function.

          `minLength: 0`

        - `parameters: map[unknown]`

          A JSON Schema object describing the function's arguments.

        - `type: "function" (default: "function")`

          The type of the object. Always `function`.

          - `"function"`

        - `async: optional boolean`

          Whether the agent continues without waiting for the function result.

      - `ProgrammaticToolCalling object { enabled, type }`

        Enables calling tools from model-generated code.

        - `enabled: boolean`

          Whether tools can be called from model-generated code.

        - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

          The type of the object. Always `programmatic_tool_calling`.

          - `"programmatic_tool_calling"`

      - `Mcp object { allowed_tools, connection_origin, credential_id, 5 more }`

        Tools provided by a remote MCP server.

        - `allowed_tools: array of string or null`

          The MCP tools the agent may call.

          `minItems: 0`, `maxItems: 2000`

        - `connection_origin: "service" or "environment"`

          Where outbound MCP HTTP connections originate.

          - `"service"`

          - `"environment"`

        - `credential_id: string or null`

          The attached vault credential selected for this MCP server, if any. Optional when exactly one attached credential matches the server URL.

          `minLength: 0`

        - `request_metadata: map[unknown]`

          Metadata included with requests to this MCP server.

        - `required: boolean`

          Whether this MCP server must initialize before the first turn.

        - `server_label: string`

          A label used to identify the MCP server in tool calls.

          `minLength: 0`

        - `transport: McpTransport`

          The transport used to connect to the MCP server.

          - `HTTP object { server_url, type }`

            Connects to an MCP server over HTTP.

            - `server_url: string`

              The URL of the MCP server.

              `minLength: 0`

            - `type: "http" (default: "http")`

              The type of the object. Always `http`.

              - `"http"`

          - `Stdio object { args, command, cwd, 2 more }`

            Starts an MCP server as a local process.

            - `args: array of string`

              Arguments passed to the MCP server command.

              `minItems: 0`, `maxItems: 2000`

            - `command: string`

              The command used to start the MCP server.

              `minLength: 0`

            - `cwd: string`

              The working directory used to start the MCP server.

              `minLength: 0`

            - `env_vars: array of string`

              Environment variable names inherited from the execution environment.

              `minItems: 0`, `maxItems: 2000`

            - `type: "stdio" (default: "stdio")`

              The type of the object. Always `stdio`.

              - `"stdio"`

        - `type: "mcp" (default: "mcp")`

          The type of the object. Always `mcp`.

          - `"mcp"`

      - `WebSearch object { allowed_domains, context_size, location, 2 more }`

        Web search.

        - `allowed_domains: array of string or null`

          Allowed search domains, or `null` when the search is unrestricted.

          `minItems: 0`, `maxItems: 2000`

        - `context_size: "low" or "medium" or "high"`

          The amount of search context made available to the model. Defaults to `medium`.

          - `"low"`

          - `"medium"`

          - `"high"`

        - `location: object { city, country, region, timezone }  or null`

          Approximate location used to localize search results, if provided.

          - `city: string or null`

            The city name.

            `minLength: 0`

          - `country: string or null`

            The two-letter ISO country code, such as `US`.

            `minLength: 0`

          - `region: string or null`

            The region or state name.

            `minLength: 0`

          - `timezone: string or null`

            The IANA timezone, such as `America/Los_Angeles`.

            `minLength: 0`

        - `mode: "disabled" or "cached" or "live"`

          The source used for web search results.

          - `"disabled"`

          - `"cached"`

          - `"live"`

        - `type: "web_search" (default: "web_search")`

          The type of the object. Always `web_search`.

          - `"web_search"`

      - `ComputerUse object { include_screenshots, type }`

        Browser use in an OpenAI-hosted session.

        - `include_screenshots: boolean`

          Whether computer tool outputs include screenshots.

        - `type: "computer_use" (default: "computer_use")`

          The type of the object. Always `computer_use`.

          - `"computer_use"`

      - `Automations object { type }`

        Lets the agent manage its own scheduled wakeups.

        - `type: "automations" (default: "automations")`

          The type of the object. Always `automations`.

          - `"automations"`

      - `Memory object { instructions, store_id, type, memory_store_id }`

        Enables notes in a project-owned memory store.

        - `instructions: string or null`

          Additional instructions for this memory store.

          `minLength: 0`

        - `store_id: string or null`

          Share an existing store in this project, or omit to create a store for the session.

          `minLength: 0`

        - `type: "memory" (default: "memory")`

          The type of the object. Always `memory`.

          - `"memory"`

        - `memory_store_id: optional string or null`

          Deprecated response alias for `store_id`.

          `minLength: 0`

      - `History object { store_id, type }`

        Search, list, and read indexed session history.

        - `store_id: string or null`

          `minLength: 0`

        - `type: "history" (default: "history")`

          The type of the object. Always `history`.

          - `"history"`

    - `compaction: optional object { async }`

      The effective context compaction settings.

      - `async: boolean`

        Always false. Context compaction is blocking.

    - `experimental: optional object { time_awareness }`

      The effective experimental settings for the agent.

      - `time_awareness: boolean`

        Whether the model receives periodic current-time reminders.

  - `created_at: integer`

    The Unix timestamp, in seconds, when the session was created.

    `format: int64`

  - `environment: Environment`

    The execution environment for the session.

    - `None object { type }`

      The session talks to CCA without selecting or provisioning an execution environment.

      - `type: "none" (default: "none")`

        The type of the object. Always `none`.

        - `"none"`

    - `OpenAIHosted object { id, capability_directories, desktop, 7 more }`

      An environment hosted by OpenAI.

      - `id: string`

        The public ID of the environment.

        `minLength: 0`

      - `capability_directories: array of string`

        Directories that contain capabilities exposed to the agent.

        `minItems: 0`, `maxItems: 2000`

      - `desktop: object { enabled }`

        The effective desktop configuration.

        - `enabled: boolean`

          Whether the environment provisions a desktop and browser proxy.

      - `files: array of HostedEnvironmentFile`

        Files available in the environment, excluding their contents.

        `minItems: 0`, `maxItems: 50`

        - `HostedEnvironmentFileID object { id, file_id, path, 2 more }`

          A file copied from the OpenAI Files API.

          - `id: string`

            The session-scoped ID of the file in the execution environment.

            `minLength: 0`

          - `file_id: string`

            The ID of the uploaded file.

            `minLength: 0`

          - `path: string`

            The file's absolute path inside the environment.

            `minLength: 0`

          - `size_bytes: integer`

            The decoded file size in bytes.

            `format: int64`, `minimum: 0`

          - `type: "file_id" (default: "file_id")`

            The type of the object. Always `file_id`.

            - `"file_id"`

        - `Inline object { id, path, size_bytes, type }`

          A file supplied inline when the session was created.

          - `id: string`

            The session-scoped ID of the file in the execution environment.

            `minLength: 0`

          - `path: string`

            The file's absolute path inside the environment.

            `minLength: 0`

          - `size_bytes: integer`

            The decoded file size in bytes.

            `format: int64`, `minimum: 0`

          - `type: "inline" (default: "inline")`

            The type of the object. Always `inline`.

            - `"inline"`

      - `network: object { access, allowed_domains }`

        The effective network access policy for the environment.

        - `access: "enabled" or "disabled" or "restricted"`

          The environment's network access mode.

          - `"enabled"`

            Allows unrestricted network access.

          - `"disabled"`

            Disables network access.

          - `"restricted"`

            Applies the configured domain restrictions.

        - `allowed_domains: array of string`

          Domains the environment may access when network access is restricted.

          `minItems: 0`, `maxItems: 2000`

      - `packages: object { npm, python, system }`

        Packages installed in the environment.

        - `npm: array of string`

          npm packages installed globally in the environment.

          `minItems: 0`, `maxItems: 16384`

        - `python: array of string`

          Python packages installed in the environment.

          `minItems: 0`, `maxItems: 16384`

        - `system: array of string`

          System packages installed in the environment.

          `minItems: 0`, `maxItems: 16384`

      - `plugins: array of HostedPlugin`

        Plugins installed in the environment, excluding their archive contents.

        `minItems: 0`, `maxItems: 2000`

        - `description: string`

          The installed plugin description.

          `minLength: 0`

        - `name: string`

          The installed plugin name.

          `minLength: 0`

        - `type: "inline" (default: "inline")`

          The type of the object. Always `inline`.

          - `"inline"`

      - `skills: array of HostedSkill`

        Skills installed in the environment, excluding their archive contents.

        `minItems: 0`, `maxItems: 2000`

        - `HostedSkillReference object { description, name, skill_id, 2 more }`

          A skill installed by reference.

          - `description: string`

            The installed skill description.

            `minLength: 0`

          - `name: string`

            The installed skill name.

            `minLength: 0`

          - `skill_id: string`

            The referenced skill ID.

            `minLength: 0`

          - `type: "skill_reference" (default: "skill_reference")`

            The type of the object. Always `skill_reference`.

            - `"skill_reference"`

          - `version: string`

            The concrete skill version installed for this session.

            `minLength: 0`

        - `Inline object { description, name, type }`

          A skill installed from an inline ZIP archive.

          - `description: string`

            The installed skill description.

            `minLength: 0`

          - `name: string`

            The installed skill name.

            `minLength: 0`

          - `type: "inline" (default: "inline")`

            The type of the object. Always `inline`.

            - `"inline"`

      - `type: "openai_hosted" (default: "openai_hosted")`

        The type of the object. Always `openai_hosted`.

        - `"openai_hosted"`

      - `container_size: optional "small" or "medium" or "large" or null`

        The effective CPU and memory tier, or null when unknown or outside the public tiers.

        - `"small"`

        - `"medium"`

        - `"large"`

    - `SelfHosted object { id, capability_directories, remote_url, 2 more }`

      An environment hosted by the application.

      - `id: string`

        The public ID of the environment.

        `minLength: 0`

      - `capability_directories: array of string`

        Directories that contain capabilities exposed to the agent.

        `minItems: 0`, `maxItems: 2000`

      - `remote_url: string`

        Pass this URL unchanged to `codex exec-server --remote` when connecting this environment.

        `minLength: 0`

      - `type: "self_hosted" (default: "self_hosted")`

        The type of the object. Always `self_hosted`.

        - `"self_hosted"`

      - `workspace_directory: string`

        The absolute project directory inside the environment. Defaults to `/workspace`.

        `minLength: 0`

  - `error: string or null`

    The error that caused the session to fail, if any.

    `minLength: 0`

  - `last_active_at: integer`

    The Unix timestamp, in seconds, when the session was last active.

    `format: int64`

  - `metadata: map[string]`

    Custom string key-value pairs attached to the session.

  - `object: "agent.session" (default: "agent.session")`

    The object type. Always `agent.session`.

    - `"agent.session"`

  - `required_actions: array of McpApprovalRequest { request, request_id, turn_id, type }  or ComputerUseApprovalRequest { request, request_id, turn_id, type }  or FunctionCall { arguments, call_id, name, 2 more }  or EnvironmentConnection { environment_id, type }`

    Actions that must be completed before the session can continue.

    `minItems: 0`, `maxItems: 2000`

    - `McpApprovalRequest object { request, request_id, turn_id, type }`

      Respond to an MCP tool-call approval request.

      - `request: object { arguments, message, name, 2 more }`

        Information for presenting an MCP approval.

        - `arguments: unknown`

          The tool arguments as JSON, or null when CCA does not provide them.

        - `message: string`

          `minLength: 0`

        - `name: string or null`

          The tool name, or null when CCA does not provide it.

          `minLength: 0`

        - `server_label: string`

          `minLength: 0`

        - `type: "mcp_tool_call" (default: "mcp_tool_call")`

          The type of the object. Always `mcp_tool_call`.

          - `"mcp_tool_call"`

      - `request_id: string`

        The opaque approval ID to echo when responding.

        `minLength: 0`

      - `turn_id: string`

        The turn that requested approval.

        `minLength: 0`

      - `type: "mcp_approval_request" (default: "mcp_approval_request")`

        The type of the object. Always `mcp_approval_request`.

        - `"mcp_approval_request"`

    - `ComputerUseApprovalRequest object { request, request_id, turn_id, type }`

      Respond to a computer-use request.

      - `request: BrowserAuthentication { credential_origin, fields, options, 2 more }  or BrowserOriginAccess { origin, reason, type }`

        The information needed to render the request.

        - `BrowserAuthentication object { credential_origin, fields, options, 2 more }`

          A registered form awaiting the application's response.

          - `credential_origin: string or null`

            The registered form or frame origin where values will be entered.

            `minLength: 0`

          - `fields: array of object { id, label, required, type }`

            Controls to render. All submitted values are sensitive.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The field ID to submit as field_id in a fields entry.

              `minLength: 0`

            - `label: string`

              The label to display beside the control.

              `minLength: 0`

            - `required: boolean`

              Whether this control requires a nonempty value.

            - `type: string`

              The rendering type, such as email, password, or text.

              `minLength: 0`

          - `options: array of object { id, field_ids, label }`

            Sign-in methods. Empty for a plain form.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The option ID to submit as selected_option.

              `minLength: 0`

            - `field_ids: array of string`

              IDs from the registered fields that this method accepts.

              `minItems: 0`, `maxItems: 2000`

            - `label: string`

              The method label to display.

              `minLength: 0`

          - `reason: string or null`

            Why the agent needs the user to sign in.

            `minLength: 0`

          - `type: "browser_authentication" (default: "browser_authentication")`

            The type of the object. Always `browser_authentication`.

            - `"browser_authentication"`

        - `BrowserOriginAccess object { origin, reason, type }`

          A browser origin awaiting the application's approval decision.

          - `origin: string`

            The origin the browser needs permission to access.

            `minLength: 0`

          - `reason: string or null`

            The browser's explanation for this request, or null when unavailable.

            `minLength: 0`

          - `type: "browser_origin_access" (default: "browser_origin_access")`

            The type of the object. Always `browser_origin_access`.

            - `"browser_origin_access"`

      - `request_id: string`

        The registered request ID to echo when responding.

        `minLength: 0`

      - `turn_id: string`

        The turn that requested approval.

        `minLength: 0`

      - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

        The type of the object. Always `computer_use_approval_request`.

        - `"computer_use_approval_request"`

    - `FunctionCall object { arguments, call_id, name, 2 more }`

      Run a function tool and submit its result.

      - `arguments: unknown`

        The arguments supplied by the model.

      - `call_id: string`

        The ID to include when submitting the function result.

        `minLength: 0`

      - `name: string`

        The function name.

        `minLength: 0`

      - `turn_id: string`

        The ID of the turn that requested the function call.

        `minLength: 0`

      - `type: "function_call" (default: "function_call")`

        The type of the object. Always `function_call`.

        - `"function_call"`

    - `EnvironmentConnection object { environment_id, type }`

      Reconnect a session environment.

      - `environment_id: string`

        The ID of the environment to reconnect.

        `minLength: 0`

      - `type: "environment_connection" (default: "environment_connection")`

        The type of the object. Always `environment_connection`.

        - `"environment_connection"`

  - `spend_control: object { consumed, limit }`

    Spending limit and best-effort consumption, in USD cents. The limit is null for an unlimited session. Consumption is null when unavailable.

    - `consumed: integer or null`

      Best-effort recorded spend for the session, including its subagents, floored to whole USD cents. Null when unavailable.

      `minimum: 0`

    - `limit: integer or null`

      The configured positive limit in USD cents, or null when unlimited.

      `format: int64`, `minimum: 1`, `maximum: 4503599627370495`

  - `status: "idle" or "in_progress" or "requires_action" or 2 more`

    The current status of the session.

    - `"idle"`

      The session has no turn in progress and is ready for input. A hosted environment may still be provisioning.

    - `"in_progress"`

      The session is processing a turn.

    - `"requires_action"`

      The session is waiting for one or more required actions.

    - `"failed"`

      The session failed.

    - `"budget_reached"`

      The session is paused because its spending limit was reached.

  - `usage: TokenUsage or null`

    Best-effort token usage for the session, including its subagents, or null if unknown. Recorded usage may change.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `vault_ids: array of string`

    The IDs of vaults made available to the session.

    `minItems: 0`, `maxItems: 2000`

  - `access_programs: optional object { cyber }`

    Access programs explicitly selected for this session. Omitted when the session uses the model default.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red"`

      The cyber access program explicitly selected for this session.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

  - `expires_after: optional AgentSessionExpiration or null`

    Inactivity timeout, or null if the session does not expire.

    - `anchor: "last_active_at" (default: "last_active_at")`

      Session timestamp from which to measure inactivity.

      - `"last_active_at"`

    - `minutes: integer`

      Minutes of inactivity before the session expires.

      `format: int64`, `minimum: 1`, `maximum: 43200`

  - `outcome: optional object { id, input, max_iterations, 2 more }  or null`

    The outcome configured by input events, if any.

    - `id: string`

      `minLength: 0`

    - `input: string or array of InputContent`

      The evaluation criteria, optionally accompanied by reference images.

      - `string`

        `minLength: 0`

      - `array of InputContent`

        `minItems: 0`, `maxItems: 2000`

        - `InputText object { text, type }`

          Text input recorded in a session item.

          - `text: string`

            The text supplied to the agent.

            `minLength: 0`

          - `type: "input_text" (default: "input_text")`

            The type of the object. Always `input_text`.

            - `"input_text"`

        - `InputImage object { image_url, type }`

          Image input recorded in a session item.

          - `image_url: string`

            The URL of the image supplied to the agent, which may be a base64-encoded data URL.

            `minLength: 0`

          - `type: "input_image" (default: "input_image")`

            The type of the object. Always `input_image`.

            - `"input_image"`

    - `max_iterations: integer`

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `model: string`

      `minLength: 0`

    - `remaining_iterations: integer`

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

  - `prompt_cache_options: optional object { ttl }  or null`

    Default prompt cache lifetime for turns in this session, when configured.

    - `ttl: "30m" or "12h"`

      - `"30m"`

      - `"12h"`

  - `review: optional "none" or "auto_review"`

    Review applied to eligible actions in this session. Omission means none.

    - `"none"`

    - `"auto_review"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "agent": {
    "id": "id",
    "instructions": "instructions",
    "model": "model",
    "multi_agent": {
      "enabled": true,
      "max_concurrent_subagents": 1
    },
    "name": "name",
    "reasoning": {
      "effort": "none",
      "summary": "concise"
    },
    "service_tier": "auto",
    "text": {
      "format": {
        "type": "text"
      },
      "verbosity": "low"
    },
    "tools": [
      {
        "defer_loading": true,
        "description": "description",
        "name": "name",
        "parameters": {
          "foo": "bar"
        },
        "type": "function",
        "async": true
      }
    ],
    "compaction": {
      "async": true
    },
    "experimental": {
      "time_awareness": true
    }
  },
  "created_at": 0,
  "environment": {
    "type": "none"
  },
  "error": "error",
  "last_active_at": 0,
  "metadata": {
    "foo": "string"
  },
  "object": "agent.session",
  "required_actions": [
    {
      "request": {
        "arguments": {},
        "message": "message",
        "name": "name",
        "server_label": "server_label",
        "type": "mcp_tool_call"
      },
      "request_id": "request_id",
      "turn_id": "turn_id",
      "type": "mcp_approval_request"
    }
  ],
  "spend_control": {
    "consumed": 0,
    "limit": 1
  },
  "status": "idle",
  "usage": {
    "input_tokens": 0,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens": 0,
    "output_tokens_details": {
      "reasoning_tokens": 0
    },
    "total_tokens": 0
  },
  "vault_ids": [
    "string"
  ],
  "access_programs": {
    "cyber": "standard"
  },
  "expires_after": {
    "anchor": "last_active_at",
    "minutes": 1
  },
  "outcome": {
    "id": "id",
    "input": "string",
    "max_iterations": 0,
    "model": "model",
    "remaining_iterations": 0
  },
  "prompt_cache_options": {
    "ttl": "30m"
  },
  "review": "none"
}
```

## Update an agent session

**post** `/agents/sessions/{session_id}`

Updates session tools, vaults, metadata, model, reasoning effort, service tier, or the default prompt cache lifetime. Model settings apply to subsequent turns. Omitted fields are unchanged. See [managing sessions](/api/docs/guides/agents-api/sessions/manage).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

### Body Parameters

Content type: `application/json`

- `access_programs: optional object { cyber }  or null`

  Cyber program for subsequent turns. Send null to restore the model default.

  - `cyber: optional "standard" or "daybreak_blue" or "daybreak_red" or null`

    Cyber access program for subsequent turns. Omit to keep the current selection or send null to restore the model default.

    - `"standard"`

    - `"daybreak_blue"`

    - `"daybreak_red"`

- `agent: optional object { model, reasoning, service_tier, tools }`

  Agent settings to update on this session. Omitted fields stay unchanged.

  - `model: optional string`

    The model for subsequent turns. Omit to keep the current model.

    `minLength: 0`, `maxLength: 1048576`

  - `reasoning: optional object { effort }`

    Reasoning settings to update. Omit to keep the current effort.

    - `effort: optional "none" or "minimal" or "low" or 5 more or null`

      Omit to keep the current effort. Null selects the model's default effort.

      - `"none"`

      - `"minimal"`

      - `"low"`

      - `"medium"`

      - `"high"`

      - `"xhigh"`

      - `"max"`

      - `"persistent"`

  - `service_tier: optional "auto" or "default" or "flex" or 3 more or null`

    Omit to keep the current tier. Null resets it to auto.

    - `"auto"`

      Selects the service tier automatically.

    - `"default"`

      Uses the default service tier.

    - `"flex"`

      Uses the flex service tier.

    - `"priority"`

      Uses the priority service tier.

    - `"fast"`

      Uses the fast service tier.

    - `"ultrafast"`

      Uses the ultrafast service tier.

  - `tools: optional array of AgentToolParam or null`

    Replaces the session tools. Functions and MCP servers change on the next model call. Built-in tools change by the next turn. Omit to keep the current tools, or pass null or an empty array to clear them.

    `minItems: 0`, `maxItems: 16384`

    - `Function object { description, name, parameters, 3 more }`

      A function defined by the application.

      - `description: string`

        A description of what the function does.

        `minLength: 0`, `maxLength: 1048576`

      - `name: string`

        The name of the function.

        `minLength: 0`, `maxLength: 1048576`

      - `parameters: map[unknown]`

        A JSON Schema object describing the function's arguments.

      - `type: "function" (default: "function")`

        The type of the object. Always `function`.

        - `"function"`

      - `async: optional boolean (default: false)`

        Whether the agent continues without waiting for the function result. Defaults to `false`.

      - `defer_loading: optional boolean (default: false)`

        Whether this function is deferred and discovered through tool search. Defaults to `false`.

    - `ToolSearch object { type }`

      Discovers deferred function tools and loads them into the model context.

      - `type: "tool_search" (default: "tool_search")`

        The type of the object. Always `tool_search`.

        - `"tool_search"`

    - `ProgrammaticToolCalling object { type, enabled }`

      Enables calling tools from model-generated code.

      - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

        The type of the object. Always `programmatic_tool_calling`.

        - `"programmatic_tool_calling"`

      - `enabled: optional boolean (default: true)`

        Whether tools can be called from model-generated code. Defaults to `true`.

    - `Mcp object { server_label, transport, type, 5 more }`

      Tools provided by a remote MCP server.

      - `server_label: string`

        A label used to identify the MCP server in tool calls.

        `minLength: 0`, `maxLength: 1048576`

      - `transport: McpTransportParam`

        The transport used to connect to the MCP server.

        - `HTTP object { server_url, type, authorization, headers }`

          Connects to an MCP server over HTTP.

          - `server_url: string`

            The URL of the MCP server.

            `minLength: 0`, `maxLength: 1048576`

          - `type: "http" (default: "http")`

            The type of the object. Always `http`.

            - `"http"`

          - `authorization: optional string or null`

            The authorization value sent to the MCP server, if any.

            `minLength: 0`, `maxLength: 1048576`

          - `headers: optional map[string] or null`

            Additional HTTP headers sent to the MCP server.

        - `Stdio object { command, cwd, type, 3 more }`

          Starts an MCP server as a local process.

          - `command: string`

            The command used to start the MCP server.

            `minLength: 0`, `maxLength: 1048576`

          - `cwd: string`

            The working directory used to start the MCP server.

            `minLength: 0`, `maxLength: 1048576`

          - `type: "stdio" (default: "stdio")`

            The type of the object. Always `stdio`.

            - `"stdio"`

          - `args: optional array of string or null`

            Arguments passed to the MCP server command.

            `minItems: 0`, `maxItems: 16384`

          - `env: optional map[string] or null`

            Environment variables set for the MCP server process.

          - `env_vars: optional array of string or null`

            Environment variable names to inherit from the selected execution environment.

            `minItems: 0`, `maxItems: 16384`

      - `type: "mcp" (default: "mcp")`

        The type of the object. Always `mcp`.

        - `"mcp"`

      - `allowed_tools: optional array of string or null`

        The MCP tools the agent may call. All server tools are allowed when omitted.

        `minItems: 0`, `maxItems: 16384`

      - `connection_origin: optional "service" or "environment" or null`

        Selects where outbound MCP HTTP connections originate. Omitted or `service` uses the Managed Agents service network; `environment` uses the session's selected environment.

        - `"service"`

          Uses the Managed Agents service network.

        - `"environment"`

          Uses the session's execution environment.

      - `credential_id: optional string or null`

        The attached vault credential used to authenticate this MCP server. Optional when exactly one attached credential matches the server URL.

        `minLength: 0`, `maxLength: 1048576`

      - `request_metadata: optional map[unknown] or null`

        Metadata included with requests to this MCP server.

      - `required: optional boolean (default: false)`

        Whether this MCP server must initialize before the first turn. Defaults to `false`.

    - `WebSearch object { type, allowed_domains, context_size, 2 more }`

      Web search.

      - `type: "web_search" (default: "web_search")`

        The type of the object. Always `web_search`.

        - `"web_search"`

      - `allowed_domains: optional array of string or null`

        Domains the search may include.

        `minItems: 0`, `maxItems: 16384`

      - `context_size: optional "low" or "medium" or "high" or null`

        The amount of search context made available to the model. Defaults to `medium`.

        - `"low"`

        - `"medium"`

        - `"high"`

      - `location: optional object { city, country, region, timezone }  or null`

        Approximate location used to localize search results.

        - `city: optional string or null`

          The city name.

          `minLength: 0`, `maxLength: 1048576`

        - `country: optional string or null`

          The two-letter ISO country code, such as `US`.

          `minLength: 0`, `maxLength: 1048576`

        - `region: optional string or null`

          The region or state name.

          `minLength: 0`, `maxLength: 1048576`

        - `timezone: optional string or null`

          The IANA timezone, such as `America/Los_Angeles`.

          `minLength: 0`, `maxLength: 1048576`

      - `mode: optional "disabled" or "cached" or "live" or null`

        The source used for web search results. Defaults to `live`.

        - `"disabled"`

          Disables web search.

        - `"cached"`

          Uses cached search results.

        - `"live"`

          Searches the live web.

    - `ComputerUse object { type, include_screenshots }`

      Browser use in an OpenAI-hosted session.

      - `type: "computer_use" (default: "computer_use")`

        The type of the object. Always `computer_use`.

        - `"computer_use"`

      - `include_screenshots: optional boolean (default: false)`

        Whether computer tool outputs include screenshots. Defaults to `false`.

    - `Automations object { type }`

      Lets the agent manage its own scheduled wakeups.

      - `type: "automations" (default: "automations")`

        The type of the object. Always `automations`.

        - `"automations"`

    - `Memory object { type, instructions, store_id }`

      Enables notes in a project-owned memory store.

      - `type: "memory" (default: "memory")`

        The type of the object. Always `memory`.

        - `"memory"`

      - `instructions: optional string or null`

        Additional instructions for this memory store.

        `minLength: 0`, `maxLength: 1048576`

      - `store_id: optional string or null`

        Share an existing store in this project, or omit to create a store for the session.

        `minLength: 0`, `maxLength: 1048576`

    - `History object { type, store_id }`

      Search, list, and read indexed session history.

      - `type: "history" (default: "history")`

        The type of the object. Always `history`.

        - `"history"`

      - `store_id: optional string or null`

        Reuse a project-owned history store, or omit to create one.

        `minLength: 0`, `maxLength: 1048576`

- `expires_after: optional AgentSessionExpirationParam or null`

  Inactivity timeout. Send null to disable expiration. If session expiration is unavailable, omit this field. Even null is rejected.

  - `anchor: "last_active_at" (default: "last_active_at")`

    Session timestamp from which to measure inactivity.

    - `"last_active_at"`

  - `minutes: integer`

    Minutes of inactivity before the session expires.

    `format: int64`, `minimum: 1`, `maximum: 43200`

- `metadata: optional map[string] or null`

  Replaces all metadata. Omit to leave unchanged, or pass null or {} to clear it. Up to 16 string key-value pairs, with keys up to 64 and values up to 512 characters.

- `prompt_cache_options: optional object { ttl }  or null`

  Default prompt cache lifetime for future turns. Send null to clear the session default.

  - `ttl: optional "30m" or "12h" (default: "30m")`

    Minimum lifetime for new prompt cache entries. Defaults to 30 minutes.

    - `"30m"`

    - `"12h"`

- `review: optional "none" or "auto_review"`

  Default action review for new root turns. Existing turns and their subagents keep their review mode.

  - `"none"`

    Keep the existing execution behavior without automatic action review.

  - `"auto_review"`

    Review eligible actions automatically. Deny manual approval fallbacks.

- `spend_control: optional object { limit }  or null`

  Omit to retain the limit; null or a null limit removes it without resetting spend.

  - `limit: integer or null`

    Positive USD cents, or null to remove the limit.

    `format: int64`, `minimum: 1`, `maximum: 4503599627370495`

- `vault_ids: optional array of string or null`

  Replaces the session's referenced vaults. Omit to retain them; null or [] clears them.

  `minItems: 0`, `maxItems: 16384`

### Returns

- `AgentSession object { id, agent, created_at, 15 more }`

  A Managed Agents session.

  - `id: string`

    The ID of the session.

    `minLength: 0`

  - `agent: object { id, instructions, model, 8 more }`

    The agent running in the session.

    - `id: string`

      The ID of the agent.

      `minLength: 0`

    - `instructions: string or null`

      Custom instructions appended to the agent's default base instructions.

      `minLength: 0`

    - `model: string`

      The model used by the agent.

      `minLength: 0`

    - `multi_agent: MultiAgentConfig`

      Configuration for creating and coordinating subagents.

      - `enabled: boolean`

        Whether subagent tools are enabled. Defaults to false.

      - `max_concurrent_subagents: integer or null`

        Maximum number of subagents that may run concurrently, or null when disabled. Defaults to 6 when enabled.

        `format: int64`, `minimum: 1`, `maximum: 4294967295`

    - `name: string or null`

      The reusable agent's name when the session was created, or null if no name was saved. Later changes to the agent's name do not affect this value.

      `minLength: 0`

    - `reasoning: AgentReasoning`

      The agent's reasoning configuration.

      - `effort: "none" or "minimal" or "low" or 5 more or null`

        The requested reasoning effort, or `null` when the model selects its own default.

        - `"none"`

        - `"minimal"`

        - `"low"`

        - `"medium"`

        - `"high"`

        - `"xhigh"`

        - `"max"`

        - `"persistent"`

      - `summary: "concise" or "detailed" or "auto" or null`

        The requested reasoning summary format, or `null` when summaries are disabled.

        - `"concise"`

          Returns a concise reasoning summary when supported.

        - `"detailed"`

          Returns a detailed reasoning summary when supported.

        - `"auto"`

          Automatically selects the most detailed summary supported by the model.

    - `service_tier: "auto" or "default" or "flex" or 3 more`

      The effective service-tier policy for model requests. Defaults to `auto`.

      - `"auto"`

      - `"default"`

      - `"flex"`

      - `"priority"`

      - `"fast"`

      - `"ultrafast"`

    - `text: AgentText`

      Configuration for text generated by the agent.

      - `format: TextFormat`

        The effective output format. Defaults to ordinary text.

        - `Text object { type }`

          Generates ordinary text without a structured-output constraint.

          - `type: "text" (default: "text")`

            The type of the object. Always `text`.

            - `"text"`

        - `JSONSchema object { schema, type }`

          Constrains generated text to a JSON Schema.

          - `schema: map[unknown]`

            The JSON Schema that generated text must match.

          - `type: "json_schema" (default: "json_schema")`

            The type of the object. Always `json_schema`.

            - `"json_schema"`

      - `verbosity: "low" or "medium" or "high"`

        The amount of text produced by the agent. Defaults to `medium`.

        - `"low"`

        - `"medium"`

        - `"high"`

    - `tools: array of AgentTool`

      Tools available to the agent.

      `minItems: 0`, `maxItems: 2000`

      - `Function object { defer_loading, description, name, 3 more }`

        A function defined by the application.

        - `defer_loading: boolean`

          Whether the function is deferred and discovered through tool search.

        - `description: string`

          A description of what the function does.

          `minLength: 0`

        - `name: string`

          The name of the function.

          `minLength: 0`

        - `parameters: map[unknown]`

          A JSON Schema object describing the function's arguments.

        - `type: "function" (default: "function")`

          The type of the object. Always `function`.

          - `"function"`

        - `async: optional boolean`

          Whether the agent continues without waiting for the function result.

      - `ProgrammaticToolCalling object { enabled, type }`

        Enables calling tools from model-generated code.

        - `enabled: boolean`

          Whether tools can be called from model-generated code.

        - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

          The type of the object. Always `programmatic_tool_calling`.

          - `"programmatic_tool_calling"`

      - `Mcp object { allowed_tools, connection_origin, credential_id, 5 more }`

        Tools provided by a remote MCP server.

        - `allowed_tools: array of string or null`

          The MCP tools the agent may call.

          `minItems: 0`, `maxItems: 2000`

        - `connection_origin: "service" or "environment"`

          Where outbound MCP HTTP connections originate.

          - `"service"`

          - `"environment"`

        - `credential_id: string or null`

          The attached vault credential selected for this MCP server, if any. Optional when exactly one attached credential matches the server URL.

          `minLength: 0`

        - `request_metadata: map[unknown]`

          Metadata included with requests to this MCP server.

        - `required: boolean`

          Whether this MCP server must initialize before the first turn.

        - `server_label: string`

          A label used to identify the MCP server in tool calls.

          `minLength: 0`

        - `transport: McpTransport`

          The transport used to connect to the MCP server.

          - `HTTP object { server_url, type }`

            Connects to an MCP server over HTTP.

            - `server_url: string`

              The URL of the MCP server.

              `minLength: 0`

            - `type: "http" (default: "http")`

              The type of the object. Always `http`.

              - `"http"`

          - `Stdio object { args, command, cwd, 2 more }`

            Starts an MCP server as a local process.

            - `args: array of string`

              Arguments passed to the MCP server command.

              `minItems: 0`, `maxItems: 2000`

            - `command: string`

              The command used to start the MCP server.

              `minLength: 0`

            - `cwd: string`

              The working directory used to start the MCP server.

              `minLength: 0`

            - `env_vars: array of string`

              Environment variable names inherited from the execution environment.

              `minItems: 0`, `maxItems: 2000`

            - `type: "stdio" (default: "stdio")`

              The type of the object. Always `stdio`.

              - `"stdio"`

        - `type: "mcp" (default: "mcp")`

          The type of the object. Always `mcp`.

          - `"mcp"`

      - `WebSearch object { allowed_domains, context_size, location, 2 more }`

        Web search.

        - `allowed_domains: array of string or null`

          Allowed search domains, or `null` when the search is unrestricted.

          `minItems: 0`, `maxItems: 2000`

        - `context_size: "low" or "medium" or "high"`

          The amount of search context made available to the model. Defaults to `medium`.

          - `"low"`

          - `"medium"`

          - `"high"`

        - `location: object { city, country, region, timezone }  or null`

          Approximate location used to localize search results, if provided.

          - `city: string or null`

            The city name.

            `minLength: 0`

          - `country: string or null`

            The two-letter ISO country code, such as `US`.

            `minLength: 0`

          - `region: string or null`

            The region or state name.

            `minLength: 0`

          - `timezone: string or null`

            The IANA timezone, such as `America/Los_Angeles`.

            `minLength: 0`

        - `mode: "disabled" or "cached" or "live"`

          The source used for web search results.

          - `"disabled"`

          - `"cached"`

          - `"live"`

        - `type: "web_search" (default: "web_search")`

          The type of the object. Always `web_search`.

          - `"web_search"`

      - `ComputerUse object { include_screenshots, type }`

        Browser use in an OpenAI-hosted session.

        - `include_screenshots: boolean`

          Whether computer tool outputs include screenshots.

        - `type: "computer_use" (default: "computer_use")`

          The type of the object. Always `computer_use`.

          - `"computer_use"`

      - `Automations object { type }`

        Lets the agent manage its own scheduled wakeups.

        - `type: "automations" (default: "automations")`

          The type of the object. Always `automations`.

          - `"automations"`

      - `Memory object { instructions, store_id, type, memory_store_id }`

        Enables notes in a project-owned memory store.

        - `instructions: string or null`

          Additional instructions for this memory store.

          `minLength: 0`

        - `store_id: string or null`

          Share an existing store in this project, or omit to create a store for the session.

          `minLength: 0`

        - `type: "memory" (default: "memory")`

          The type of the object. Always `memory`.

          - `"memory"`

        - `memory_store_id: optional string or null`

          Deprecated response alias for `store_id`.

          `minLength: 0`

      - `History object { store_id, type }`

        Search, list, and read indexed session history.

        - `store_id: string or null`

          `minLength: 0`

        - `type: "history" (default: "history")`

          The type of the object. Always `history`.

          - `"history"`

    - `compaction: optional object { async }`

      The effective context compaction settings.

      - `async: boolean`

        Always false. Context compaction is blocking.

    - `experimental: optional object { time_awareness }`

      The effective experimental settings for the agent.

      - `time_awareness: boolean`

        Whether the model receives periodic current-time reminders.

  - `created_at: integer`

    The Unix timestamp, in seconds, when the session was created.

    `format: int64`

  - `environment: Environment`

    The execution environment for the session.

    - `None object { type }`

      The session talks to CCA without selecting or provisioning an execution environment.

      - `type: "none" (default: "none")`

        The type of the object. Always `none`.

        - `"none"`

    - `OpenAIHosted object { id, capability_directories, desktop, 7 more }`

      An environment hosted by OpenAI.

      - `id: string`

        The public ID of the environment.

        `minLength: 0`

      - `capability_directories: array of string`

        Directories that contain capabilities exposed to the agent.

        `minItems: 0`, `maxItems: 2000`

      - `desktop: object { enabled }`

        The effective desktop configuration.

        - `enabled: boolean`

          Whether the environment provisions a desktop and browser proxy.

      - `files: array of HostedEnvironmentFile`

        Files available in the environment, excluding their contents.

        `minItems: 0`, `maxItems: 50`

        - `HostedEnvironmentFileID object { id, file_id, path, 2 more }`

          A file copied from the OpenAI Files API.

          - `id: string`

            The session-scoped ID of the file in the execution environment.

            `minLength: 0`

          - `file_id: string`

            The ID of the uploaded file.

            `minLength: 0`

          - `path: string`

            The file's absolute path inside the environment.

            `minLength: 0`

          - `size_bytes: integer`

            The decoded file size in bytes.

            `format: int64`, `minimum: 0`

          - `type: "file_id" (default: "file_id")`

            The type of the object. Always `file_id`.

            - `"file_id"`

        - `Inline object { id, path, size_bytes, type }`

          A file supplied inline when the session was created.

          - `id: string`

            The session-scoped ID of the file in the execution environment.

            `minLength: 0`

          - `path: string`

            The file's absolute path inside the environment.

            `minLength: 0`

          - `size_bytes: integer`

            The decoded file size in bytes.

            `format: int64`, `minimum: 0`

          - `type: "inline" (default: "inline")`

            The type of the object. Always `inline`.

            - `"inline"`

      - `network: object { access, allowed_domains }`

        The effective network access policy for the environment.

        - `access: "enabled" or "disabled" or "restricted"`

          The environment's network access mode.

          - `"enabled"`

            Allows unrestricted network access.

          - `"disabled"`

            Disables network access.

          - `"restricted"`

            Applies the configured domain restrictions.

        - `allowed_domains: array of string`

          Domains the environment may access when network access is restricted.

          `minItems: 0`, `maxItems: 2000`

      - `packages: object { npm, python, system }`

        Packages installed in the environment.

        - `npm: array of string`

          npm packages installed globally in the environment.

          `minItems: 0`, `maxItems: 16384`

        - `python: array of string`

          Python packages installed in the environment.

          `minItems: 0`, `maxItems: 16384`

        - `system: array of string`

          System packages installed in the environment.

          `minItems: 0`, `maxItems: 16384`

      - `plugins: array of HostedPlugin`

        Plugins installed in the environment, excluding their archive contents.

        `minItems: 0`, `maxItems: 2000`

        - `description: string`

          The installed plugin description.

          `minLength: 0`

        - `name: string`

          The installed plugin name.

          `minLength: 0`

        - `type: "inline" (default: "inline")`

          The type of the object. Always `inline`.

          - `"inline"`

      - `skills: array of HostedSkill`

        Skills installed in the environment, excluding their archive contents.

        `minItems: 0`, `maxItems: 2000`

        - `HostedSkillReference object { description, name, skill_id, 2 more }`

          A skill installed by reference.

          - `description: string`

            The installed skill description.

            `minLength: 0`

          - `name: string`

            The installed skill name.

            `minLength: 0`

          - `skill_id: string`

            The referenced skill ID.

            `minLength: 0`

          - `type: "skill_reference" (default: "skill_reference")`

            The type of the object. Always `skill_reference`.

            - `"skill_reference"`

          - `version: string`

            The concrete skill version installed for this session.

            `minLength: 0`

        - `Inline object { description, name, type }`

          A skill installed from an inline ZIP archive.

          - `description: string`

            The installed skill description.

            `minLength: 0`

          - `name: string`

            The installed skill name.

            `minLength: 0`

          - `type: "inline" (default: "inline")`

            The type of the object. Always `inline`.

            - `"inline"`

      - `type: "openai_hosted" (default: "openai_hosted")`

        The type of the object. Always `openai_hosted`.

        - `"openai_hosted"`

      - `container_size: optional "small" or "medium" or "large" or null`

        The effective CPU and memory tier, or null when unknown or outside the public tiers.

        - `"small"`

        - `"medium"`

        - `"large"`

    - `SelfHosted object { id, capability_directories, remote_url, 2 more }`

      An environment hosted by the application.

      - `id: string`

        The public ID of the environment.

        `minLength: 0`

      - `capability_directories: array of string`

        Directories that contain capabilities exposed to the agent.

        `minItems: 0`, `maxItems: 2000`

      - `remote_url: string`

        Pass this URL unchanged to `codex exec-server --remote` when connecting this environment.

        `minLength: 0`

      - `type: "self_hosted" (default: "self_hosted")`

        The type of the object. Always `self_hosted`.

        - `"self_hosted"`

      - `workspace_directory: string`

        The absolute project directory inside the environment. Defaults to `/workspace`.

        `minLength: 0`

  - `error: string or null`

    The error that caused the session to fail, if any.

    `minLength: 0`

  - `last_active_at: integer`

    The Unix timestamp, in seconds, when the session was last active.

    `format: int64`

  - `metadata: map[string]`

    Custom string key-value pairs attached to the session.

  - `object: "agent.session" (default: "agent.session")`

    The object type. Always `agent.session`.

    - `"agent.session"`

  - `required_actions: array of McpApprovalRequest { request, request_id, turn_id, type }  or ComputerUseApprovalRequest { request, request_id, turn_id, type }  or FunctionCall { arguments, call_id, name, 2 more }  or EnvironmentConnection { environment_id, type }`

    Actions that must be completed before the session can continue.

    `minItems: 0`, `maxItems: 2000`

    - `McpApprovalRequest object { request, request_id, turn_id, type }`

      Respond to an MCP tool-call approval request.

      - `request: object { arguments, message, name, 2 more }`

        Information for presenting an MCP approval.

        - `arguments: unknown`

          The tool arguments as JSON, or null when CCA does not provide them.

        - `message: string`

          `minLength: 0`

        - `name: string or null`

          The tool name, or null when CCA does not provide it.

          `minLength: 0`

        - `server_label: string`

          `minLength: 0`

        - `type: "mcp_tool_call" (default: "mcp_tool_call")`

          The type of the object. Always `mcp_tool_call`.

          - `"mcp_tool_call"`

      - `request_id: string`

        The opaque approval ID to echo when responding.

        `minLength: 0`

      - `turn_id: string`

        The turn that requested approval.

        `minLength: 0`

      - `type: "mcp_approval_request" (default: "mcp_approval_request")`

        The type of the object. Always `mcp_approval_request`.

        - `"mcp_approval_request"`

    - `ComputerUseApprovalRequest object { request, request_id, turn_id, type }`

      Respond to a computer-use request.

      - `request: BrowserAuthentication { credential_origin, fields, options, 2 more }  or BrowserOriginAccess { origin, reason, type }`

        The information needed to render the request.

        - `BrowserAuthentication object { credential_origin, fields, options, 2 more }`

          A registered form awaiting the application's response.

          - `credential_origin: string or null`

            The registered form or frame origin where values will be entered.

            `minLength: 0`

          - `fields: array of object { id, label, required, type }`

            Controls to render. All submitted values are sensitive.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The field ID to submit as field_id in a fields entry.

              `minLength: 0`

            - `label: string`

              The label to display beside the control.

              `minLength: 0`

            - `required: boolean`

              Whether this control requires a nonempty value.

            - `type: string`

              The rendering type, such as email, password, or text.

              `minLength: 0`

          - `options: array of object { id, field_ids, label }`

            Sign-in methods. Empty for a plain form.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The option ID to submit as selected_option.

              `minLength: 0`

            - `field_ids: array of string`

              IDs from the registered fields that this method accepts.

              `minItems: 0`, `maxItems: 2000`

            - `label: string`

              The method label to display.

              `minLength: 0`

          - `reason: string or null`

            Why the agent needs the user to sign in.

            `minLength: 0`

          - `type: "browser_authentication" (default: "browser_authentication")`

            The type of the object. Always `browser_authentication`.

            - `"browser_authentication"`

        - `BrowserOriginAccess object { origin, reason, type }`

          A browser origin awaiting the application's approval decision.

          - `origin: string`

            The origin the browser needs permission to access.

            `minLength: 0`

          - `reason: string or null`

            The browser's explanation for this request, or null when unavailable.

            `minLength: 0`

          - `type: "browser_origin_access" (default: "browser_origin_access")`

            The type of the object. Always `browser_origin_access`.

            - `"browser_origin_access"`

      - `request_id: string`

        The registered request ID to echo when responding.

        `minLength: 0`

      - `turn_id: string`

        The turn that requested approval.

        `minLength: 0`

      - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

        The type of the object. Always `computer_use_approval_request`.

        - `"computer_use_approval_request"`

    - `FunctionCall object { arguments, call_id, name, 2 more }`

      Run a function tool and submit its result.

      - `arguments: unknown`

        The arguments supplied by the model.

      - `call_id: string`

        The ID to include when submitting the function result.

        `minLength: 0`

      - `name: string`

        The function name.

        `minLength: 0`

      - `turn_id: string`

        The ID of the turn that requested the function call.

        `minLength: 0`

      - `type: "function_call" (default: "function_call")`

        The type of the object. Always `function_call`.

        - `"function_call"`

    - `EnvironmentConnection object { environment_id, type }`

      Reconnect a session environment.

      - `environment_id: string`

        The ID of the environment to reconnect.

        `minLength: 0`

      - `type: "environment_connection" (default: "environment_connection")`

        The type of the object. Always `environment_connection`.

        - `"environment_connection"`

  - `spend_control: object { consumed, limit }`

    Spending limit and best-effort consumption, in USD cents. The limit is null for an unlimited session. Consumption is null when unavailable.

    - `consumed: integer or null`

      Best-effort recorded spend for the session, including its subagents, floored to whole USD cents. Null when unavailable.

      `minimum: 0`

    - `limit: integer or null`

      The configured positive limit in USD cents, or null when unlimited.

      `format: int64`, `minimum: 1`, `maximum: 4503599627370495`

  - `status: "idle" or "in_progress" or "requires_action" or 2 more`

    The current status of the session.

    - `"idle"`

      The session has no turn in progress and is ready for input. A hosted environment may still be provisioning.

    - `"in_progress"`

      The session is processing a turn.

    - `"requires_action"`

      The session is waiting for one or more required actions.

    - `"failed"`

      The session failed.

    - `"budget_reached"`

      The session is paused because its spending limit was reached.

  - `usage: TokenUsage or null`

    Best-effort token usage for the session, including its subagents, or null if unknown. Recorded usage may change.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `vault_ids: array of string`

    The IDs of vaults made available to the session.

    `minItems: 0`, `maxItems: 2000`

  - `access_programs: optional object { cyber }`

    Access programs explicitly selected for this session. Omitted when the session uses the model default.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red"`

      The cyber access program explicitly selected for this session.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

  - `expires_after: optional AgentSessionExpiration or null`

    Inactivity timeout, or null if the session does not expire.

    - `anchor: "last_active_at" (default: "last_active_at")`

      Session timestamp from which to measure inactivity.

      - `"last_active_at"`

    - `minutes: integer`

      Minutes of inactivity before the session expires.

      `format: int64`, `minimum: 1`, `maximum: 43200`

  - `outcome: optional object { id, input, max_iterations, 2 more }  or null`

    The outcome configured by input events, if any.

    - `id: string`

      `minLength: 0`

    - `input: string or array of InputContent`

      The evaluation criteria, optionally accompanied by reference images.

      - `string`

        `minLength: 0`

      - `array of InputContent`

        `minItems: 0`, `maxItems: 2000`

        - `InputText object { text, type }`

          Text input recorded in a session item.

          - `text: string`

            The text supplied to the agent.

            `minLength: 0`

          - `type: "input_text" (default: "input_text")`

            The type of the object. Always `input_text`.

            - `"input_text"`

        - `InputImage object { image_url, type }`

          Image input recorded in a session item.

          - `image_url: string`

            The URL of the image supplied to the agent, which may be a base64-encoded data URL.

            `minLength: 0`

          - `type: "input_image" (default: "input_image")`

            The type of the object. Always `input_image`.

            - `"input_image"`

    - `max_iterations: integer`

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `model: string`

      `minLength: 0`

    - `remaining_iterations: integer`

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

  - `prompt_cache_options: optional object { ttl }  or null`

    Default prompt cache lifetime for turns in this session, when configured.

    - `ttl: "30m" or "12h"`

      - `"30m"`

      - `"12h"`

  - `review: optional "none" or "auto_review"`

    Review applied to eligible actions in this session. Omission means none.

    - `"none"`

    - `"auto_review"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID \
    -X POST \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "agent": {
    "id": "id",
    "instructions": "instructions",
    "model": "model",
    "multi_agent": {
      "enabled": true,
      "max_concurrent_subagents": 1
    },
    "name": "name",
    "reasoning": {
      "effort": "none",
      "summary": "concise"
    },
    "service_tier": "auto",
    "text": {
      "format": {
        "type": "text"
      },
      "verbosity": "low"
    },
    "tools": [
      {
        "defer_loading": true,
        "description": "description",
        "name": "name",
        "parameters": {
          "foo": "bar"
        },
        "type": "function",
        "async": true
      }
    ],
    "compaction": {
      "async": true
    },
    "experimental": {
      "time_awareness": true
    }
  },
  "created_at": 0,
  "environment": {
    "type": "none"
  },
  "error": "error",
  "last_active_at": 0,
  "metadata": {
    "foo": "string"
  },
  "object": "agent.session",
  "required_actions": [
    {
      "request": {
        "arguments": {},
        "message": "message",
        "name": "name",
        "server_label": "server_label",
        "type": "mcp_tool_call"
      },
      "request_id": "request_id",
      "turn_id": "turn_id",
      "type": "mcp_approval_request"
    }
  ],
  "spend_control": {
    "consumed": 0,
    "limit": 1
  },
  "status": "idle",
  "usage": {
    "input_tokens": 0,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens": 0,
    "output_tokens_details": {
      "reasoning_tokens": 0
    },
    "total_tokens": 0
  },
  "vault_ids": [
    "string"
  ],
  "access_programs": {
    "cyber": "standard"
  },
  "expires_after": {
    "anchor": "last_active_at",
    "minutes": 1
  },
  "outcome": {
    "id": "id",
    "input": "string",
    "max_iterations": 0,
    "model": "model",
    "remaining_iterations": 0
  },
  "prompt_cache_options": {
    "ttl": "30m"
  },
  "review": "none"
}
```

# Artifacts

## Retrieve agent session artifact content

**get** `/agents/sessions/{session_id}/artifacts/{artifact_id}/content`

Downloads immutable session artifact bytes after the execution environment expires. See [session artifacts](/api/docs/guides/agents-api/environments/files#openai-hosted-artifacts).

### Path Parameters

- `session_id: string`

  The ID of the session that owns the artifact.

  `minLength: 0`, `maxLength: 1048576`

- `artifact_id: string`

  The immutable session artifact ID.

  `minLength: 0`, `maxLength: 1048576`

### Returns

`file`

Content type: `application/octet-stream`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/artifacts/$ARTIFACT_ID/content \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

## Delete an agent session artifact

**delete** `/agents/sessions/{session_id}/artifacts/{artifact_id}`

Deletes an immutable session artifact without deleting its live environment file or original Files API object. See [session artifacts](/api/docs/guides/agents-api/environments/files#openai-hosted-artifacts).

### Path Parameters

- `session_id: string`

  The ID of the session that owns the artifact.

  `minLength: 0`, `maxLength: 1048576`

- `artifact_id: string`

  The immutable session artifact ID.

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `SessionArtifactDeleted object { id, deleted, object }`

  Confirmation that an immutable session artifact was deleted.

  - `id: string`

    The ID of the deleted session artifact.

    `minLength: 0`

  - `deleted: boolean`

    Whether the session artifact was deleted. Always `true`.

  - `object: "agent.session.artifact.deleted" (default: "agent.session.artifact.deleted")`

    The object type. Always `agent.session.artifact.deleted`.

    - `"agent.session.artifact.deleted"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/artifacts/$ARTIFACT_ID \
    -X DELETE \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "deleted": true,
  "object": "agent.session.artifact.deleted"
}
```

## List agent session artifacts

**get** `/agents/sessions/{session_id}/artifacts`

Lists immutable artifacts published by completed hosted session turns. See [session artifacts](/api/docs/guides/agents-api/environments/files#openai-hosted-artifacts).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `environment_id: optional string or null`

  Restrict the listing to artifacts produced by this environment.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of SessionArtifact`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `id: string`

    The immutable artifact ID.

    `minLength: 0`

  - `created_at: integer`

    The Unix timestamp, in seconds, when the artifact was published.

    `format: int64`

  - `environment_id: string`

    The ID of the environment that produced the artifact.

    `minLength: 0`

  - `object: "agent.session.artifact" (default: "agent.session.artifact")`

    The object type. Always `agent.session.artifact`.

    - `"agent.session.artifact"`

  - `path: string`

    The original absolute file path in the execution environment.

    `minLength: 0`

  - `session_id: string`

    The ID of the session that owns the artifact.

    `minLength: 0`

  - `size_bytes: integer`

    The immutable artifact size in bytes.

    `format: int64`, `minimum: 0`

  - `turn_id: string`

    The ID of the completed turn that published the artifact.

    `minLength: 0`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/artifacts \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "created_at": 0,
      "environment_id": "environment_id",
      "object": "agent.session.artifact",
      "path": "path",
      "session_id": "session_id",
      "size_bytes": 0,
      "turn_id": "turn_id"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

## Retrieve an agent session artifact

**get** `/agents/sessions/{session_id}/artifacts/{artifact_id}`

Retrieves immutable metadata for one durable session artifact. See [session artifacts](/api/docs/guides/agents-api/environments/files#openai-hosted-artifacts).

### Path Parameters

- `session_id: string`

  The ID of the session that owns the artifact.

  `minLength: 0`, `maxLength: 1048576`

- `artifact_id: string`

  The immutable session artifact ID.

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `SessionArtifact object { id, created_at, environment_id, 5 more }`

  An immutable file published by a completed hosted session turn.

  - `id: string`

    The immutable artifact ID.

    `minLength: 0`

  - `created_at: integer`

    The Unix timestamp, in seconds, when the artifact was published.

    `format: int64`

  - `environment_id: string`

    The ID of the environment that produced the artifact.

    `minLength: 0`

  - `object: "agent.session.artifact" (default: "agent.session.artifact")`

    The object type. Always `agent.session.artifact`.

    - `"agent.session.artifact"`

  - `path: string`

    The original absolute file path in the execution environment.

    `minLength: 0`

  - `session_id: string`

    The ID of the session that owns the artifact.

    `minLength: 0`

  - `size_bytes: integer`

    The immutable artifact size in bytes.

    `format: int64`, `minimum: 0`

  - `turn_id: string`

    The ID of the completed turn that published the artifact.

    `minLength: 0`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/artifacts/$ARTIFACT_ID \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "created_at": 0,
  "environment_id": "environment_id",
  "object": "agent.session.artifact",
  "path": "path",
  "session_id": "session_id",
  "size_bytes": 0,
  "turn_id": "turn_id"
}
```

## Domain Types

### Session Artifact

- `SessionArtifact object { id, created_at, environment_id, 5 more }`

  An immutable file published by a completed hosted session turn.

  - `id: string`

    The immutable artifact ID.

    `minLength: 0`

  - `created_at: integer`

    The Unix timestamp, in seconds, when the artifact was published.

    `format: int64`

  - `environment_id: string`

    The ID of the environment that produced the artifact.

    `minLength: 0`

  - `object: "agent.session.artifact" (default: "agent.session.artifact")`

    The object type. Always `agent.session.artifact`.

    - `"agent.session.artifact"`

  - `path: string`

    The original absolute file path in the execution environment.

    `minLength: 0`

  - `session_id: string`

    The ID of the session that owns the artifact.

    `minLength: 0`

  - `size_bytes: integer`

    The immutable artifact size in bytes.

    `format: int64`, `minimum: 0`

  - `turn_id: string`

    The ID of the completed turn that published the artifact.

    `minLength: 0`

### Session Artifact Deleted

- `SessionArtifactDeleted object { id, deleted, object }`

  Confirmation that an immutable session artifact was deleted.

  - `id: string`

    The ID of the deleted session artifact.

    `minLength: 0`

  - `deleted: boolean`

    Whether the session artifact was deleted. Always `true`.

  - `object: "agent.session.artifact.deleted" (default: "agent.session.artifact.deleted")`

    The object type. Always `agent.session.artifact.deleted`.

    - `"agent.session.artifact.deleted"`

# Events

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

## Stream agent session events

**get** `/agents/sessions/{session_id}/events`

Streams live events for an agent session. See [session events](/api/docs/guides/agents-api/sessions/events).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `include_obfuscation: optional boolean (default: true)`

  Whether to include obfuscation padding in events on this connection. Defaults to `true`.

### Returns

- `AgentSessionEvent = AgentSessionOutcomeSet { event_id, outcome_id, session_id, 2 more }  or AgentSessionOutcomeCleared { event_id, outcome_id, session_id, 2 more }  or AgentSessionOutcomeEvaluationStarted { evaluation, event_id, session_id, 3 more }  or 40 more`

  An event emitted by a Managed Agents session.

  - `AgentSessionOutcomeSet object { event_id, outcome_id, session_id, 2 more }`

    The outcome is available for evaluation lookups, even before the first turn.

    - `event_id: string`

      `minLength: 0`

    - `outcome_id: string`

      `minLength: 0`

    - `session_id: string`

      `minLength: 0`

    - `type: "agent.session.outcome.set" (default: "agent.session.outcome.set")`

      The type of the object. Always `agent.session.outcome.set`.

      - `"agent.session.outcome.set"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionOutcomeCleared object { event_id, outcome_id, session_id, 2 more }`

    The outcome removed by a clear_outcome command.

    - `event_id: string`

      `minLength: 0`

    - `outcome_id: string`

      `minLength: 0`

    - `session_id: string`

      `minLength: 0`

    - `type: "agent.session.outcome.cleared" (default: "agent.session.outcome.cleared")`

      The type of the object. Always `agent.session.outcome.cleared`.

      - `"agent.session.outcome.cleared"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionOutcomeEvaluationStarted object { evaluation, event_id, session_id, 3 more }`

    - `evaluation: OutcomeEvaluation`

      - `id: string`

        `minLength: 0`

      - `error: object { code, message }  or null`

        - `code: string`

          `minLength: 0`

        - `message: string`

          `minLength: 0`

      - `feedback: string or null`

        `minLength: 0`

      - `iteration: integer`

        `format: int64`, `minimum: 0`, `maximum: 4294967295`

      - `outcome_id: string`

        `minLength: 0`

      - `session_id: string`

        `minLength: 0`

      - `status: "queued" or "in_progress" or "completed" or 2 more`

        - `"queued"`

        - `"in_progress"`

        - `"completed"`

        - `"interrupted"`

        - `"failed"`

      - `turn_id: string`

        `minLength: 0`

      - `usage: TokenUsage or null`

        Tokens used by this evaluation alone, or null when unavailable.

        - `input_tokens: integer`

          The number of input tokens used by the agent.

          `format: int64`

        - `input_tokens_details: object { cached_tokens }`

          A breakdown of the agent's input token usage.

          - `cached_tokens: integer`

            The number of input tokens retrieved from the prompt cache.

            `format: int64`

        - `output_tokens: integer`

          The number of output tokens generated by the agent.

          `format: int64`

        - `output_tokens_details: object { reasoning_tokens }`

          A breakdown of the agent's output token usage.

          - `reasoning_tokens: integer`

            The number of output tokens used for reasoning.

            `format: int64`

        - `total_tokens: integer`

          The total number of input and output tokens used by the agent.

          `format: int64`

      - `verdict: "pass" or "needs_revision" or null`

        - `"pass"`

        - `"needs_revision"`

    - `event_id: string`

      `minLength: 0`

    - `session_id: string`

      `minLength: 0`

    - `turn_id: string`

      `minLength: 0`

    - `type: "agent.session.outcome.evaluation.started" (default: "agent.session.outcome.evaluation.started")`

      The type of the object. Always `agent.session.outcome.evaluation.started`.

      - `"agent.session.outcome.evaluation.started"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionOutcomeEvaluationHeartbeat object { evaluation, event_id, session_id, 3 more }`

    - `evaluation: OutcomeEvaluation`

    - `event_id: string`

      `minLength: 0`

    - `session_id: string`

      `minLength: 0`

    - `turn_id: string`

      `minLength: 0`

    - `type: "agent.session.outcome.evaluation.heartbeat" (default: "agent.session.outcome.evaluation.heartbeat")`

      The type of the object. Always `agent.session.outcome.evaluation.heartbeat`.

      - `"agent.session.outcome.evaluation.heartbeat"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionOutcomeEvaluationCompleted object { evaluation, event_id, session_id, 3 more }`

    - `evaluation: OutcomeEvaluation`

    - `event_id: string`

      `minLength: 0`

    - `session_id: string`

      `minLength: 0`

    - `turn_id: string`

      `minLength: 0`

    - `type: "agent.session.outcome.evaluation.completed" (default: "agent.session.outcome.evaluation.completed")`

      The type of the object. Always `agent.session.outcome.evaluation.completed`.

      - `"agent.session.outcome.evaluation.completed"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionOutcomeEvaluationFailed object { evaluation, event_id, session_id, 3 more }`

    - `evaluation: OutcomeEvaluation`

    - `event_id: string`

      `minLength: 0`

    - `session_id: string`

      `minLength: 0`

    - `turn_id: string`

      `minLength: 0`

    - `type: "agent.session.outcome.evaluation.failed" (default: "agent.session.outcome.evaluation.failed")`

      The type of the object. Always `agent.session.outcome.evaluation.failed`.

      - `"agent.session.outcome.evaluation.failed"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionOutcomeEvaluationInterrupted object { evaluation, event_id, session_id, 3 more }`

    - `evaluation: OutcomeEvaluation`

    - `event_id: string`

      `minLength: 0`

    - `session_id: string`

      `minLength: 0`

    - `turn_id: string`

      `minLength: 0`

    - `type: "agent.session.outcome.evaluation.interrupted" (default: "agent.session.outcome.evaluation.interrupted")`

      The type of the object. Always `agent.session.outcome.evaluation.interrupted`.

      - `"agent.session.outcome.evaluation.interrupted"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionErrorEvent object { error, event_id, session_id, 2 more }`

    Emitted when a turn or session fails.

    - `error: SessionError`

      The error that occurred.

      - `code: string or null`

        The machine-readable error code, if any.

        `minLength: 0`

      - `message: string`

        A customer-safe explanation of the error.

        `minLength: 0`

      - `param: string or null`

        The request parameter associated with the error, if any.

        `minLength: 0`

      - `type: string`

        The error type.

        `minLength: 0`

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `type: "error" (default: "error")`

      The type of the object. Always `error`.

      - `"error"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionBudgetConsumedPercentageEvent object { event_id, session_id, spend_control, 3 more }`

    Emitted when recorded spend crosses an OpenAI-defined percentage of the session limit. A jump across several thresholds emits only the highest newly crossed threshold.

    - `event_id: string`

      The unique event ID. Retries of this crossing retain the same ID.

      `minLength: 0`

    - `session_id: string`

      The session whose spending crossed the threshold.

      `minLength: 0`

    - `spend_control: object { currency, limit }`

      The limit used for this crossing, unaffected by later budget edits.

      - `currency: "usd" (default: "usd")`

        The currency of the limit, always USD.

        - `"usd"`

      - `limit: integer`

        The positive limit in USD cents at the time of this event.

        `format: int64`, `minimum: 1`, `maximum: 4503599627370495`

    - `threshold_percentage: integer`

      The highest newly crossed integer percentage. Additional values may be enabled.

      `format: int64`, `minimum: 1`, `maximum: 100`

    - `type: "agent.session.budget_consumed_percentage" (default: "agent.session.budget_consumed_percentage")`

      The type of the object. Always `agent.session.budget_consumed_percentage`.

      - `"agent.session.budget_consumed_percentage"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionEnvironmentReadyEvent object { environment, event_id, session_id, 3 more }`

    Emitted when a hosted session environment is ready to connect.

    - `environment: AgentSessionEnvironmentState`

      The current environment state.

      - `id: string`

        The public ID of the environment.

        `minLength: 0`

      - `error: object { code, message, type }  or null`

        The error reported while preparing the environment, if any.

        - `code: string`

          A machine-readable error code.

          `minLength: 0`

        - `message: string`

          A human-readable error message.

          `minLength: 0`

        - `type: string`

          The error type.

          `minLength: 0`

      - `status: "pending" or "ready" or "connected" or 4 more`

        The environment's connection status.

        - `"pending"`

          The environment is being prepared.

        - `"ready"`

          The environment is ready to connect.

        - `"connected"`

          The environment is connected.

        - `"disconnected"`

          The environment is disconnected.

        - `"suspended"`

          The environment is stopped and can be resumed from its private checkpoint.

        - `"expired"`

          The environment and its private checkpoint have expired.

        - `"failed"`

          The environment failed to connect.

      - `type: string`

        The environment type.

        `minLength: 0`

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.environment.ready" (default: "agent.session.environment.ready")`

      The type of the object. Always `agent.session.environment.ready`.

      - `"agent.session.environment.ready"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionEnvironmentSuspendedEvent object { environment, event_id, session_id, 3 more }`

    Emitted after an idle hosted session environment is checkpointed and stopped.

    - `environment: AgentSessionEnvironmentState`

      The current environment state.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.environment.suspended" (default: "agent.session.environment.suspended")`

      The type of the object. Always `agent.session.environment.suspended`.

      - `"agent.session.environment.suspended"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionEnvironmentExpiredEvent object { environment, event_id, session_id, 3 more }`

    Emitted after a suspended hosted session environment and its checkpoint expire.

    - `environment: AgentSessionEnvironmentState`

      The current environment state.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.environment.expired" (default: "agent.session.environment.expired")`

      The type of the object. Always `agent.session.environment.expired`.

      - `"agent.session.environment.expired"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionEnvironmentResetEvent object { environment_id, event_id, reset_count, 4 more }`

    Emitted after a hosted sandbox is replaced. Conversation history survives; changes to the previous sandbox's files and processes do not.

    - `environment_id: string`

      The stable environment ID, retained across sandbox replacements.

      `minLength: 0`

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `reset_count: integer`

      Monotonically increasing reset number. Repeated notifications share this number.

      `format: int64`, `minimum: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The associated turn, when applicable.

      `minLength: 0`

    - `type: "agent.session.environment.reset" (default: "agent.session.environment.reset")`

      The type of the object. Always `agent.session.environment.reset`.

      - `"agent.session.environment.reset"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentOutputCommandExecutionOutputDeltaEvent object { delta, event_id, item_id, 5 more }`

    Emitted when command execution produces an output delta.

    - `delta: string`

      The output text that was appended.

      `minLength: 0`

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item_id: string`

      The ID of the command execution item.

      `minLength: 0`

    - `output_index: integer`

      The index of the item in the turn output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.output.command_execution_output.delta" (default: "agent.output.command_execution_output.delta")`

      The type of the object. Always `agent.output.command_execution_output.delta`.

      - `"agent.output.command_execution_output.delta"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionCreatedEvent object { event_id, session, type, obfuscation }`

    Emitted when a session is created.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session: AgentSession`

      The session that was created.

      - `id: string`

        The ID of the session.

        `minLength: 0`

      - `agent: object { id, instructions, model, 8 more }`

        The agent running in the session.

        - `id: string`

          The ID of the agent.

          `minLength: 0`

        - `instructions: string or null`

          Custom instructions appended to the agent's default base instructions.

          `minLength: 0`

        - `model: string`

          The model used by the agent.

          `minLength: 0`

        - `multi_agent: MultiAgentConfig`

          Configuration for creating and coordinating subagents.

          - `enabled: boolean`

            Whether subagent tools are enabled. Defaults to false.

          - `max_concurrent_subagents: integer or null`

            Maximum number of subagents that may run concurrently, or null when disabled. Defaults to 6 when enabled.

            `format: int64`, `minimum: 1`, `maximum: 4294967295`

        - `name: string or null`

          The reusable agent's name when the session was created, or null if no name was saved. Later changes to the agent's name do not affect this value.

          `minLength: 0`

        - `reasoning: AgentReasoning`

          The agent's reasoning configuration.

          - `effort: "none" or "minimal" or "low" or 5 more or null`

            The requested reasoning effort, or `null` when the model selects its own default.

            - `"none"`

            - `"minimal"`

            - `"low"`

            - `"medium"`

            - `"high"`

            - `"xhigh"`

            - `"max"`

            - `"persistent"`

          - `summary: "concise" or "detailed" or "auto" or null`

            The requested reasoning summary format, or `null` when summaries are disabled.

            - `"concise"`

              Returns a concise reasoning summary when supported.

            - `"detailed"`

              Returns a detailed reasoning summary when supported.

            - `"auto"`

              Automatically selects the most detailed summary supported by the model.

        - `service_tier: "auto" or "default" or "flex" or 3 more`

          The effective service-tier policy for model requests. Defaults to `auto`.

          - `"auto"`

          - `"default"`

          - `"flex"`

          - `"priority"`

          - `"fast"`

          - `"ultrafast"`

        - `text: AgentText`

          Configuration for text generated by the agent.

          - `format: TextFormat`

            The effective output format. Defaults to ordinary text.

            - `Text object { type }`

              Generates ordinary text without a structured-output constraint.

              - `type: "text" (default: "text")`

                The type of the object. Always `text`.

                - `"text"`

            - `JSONSchema object { schema, type }`

              Constrains generated text to a JSON Schema.

              - `schema: map[unknown]`

                The JSON Schema that generated text must match.

              - `type: "json_schema" (default: "json_schema")`

                The type of the object. Always `json_schema`.

                - `"json_schema"`

          - `verbosity: "low" or "medium" or "high"`

            The amount of text produced by the agent. Defaults to `medium`.

            - `"low"`

            - `"medium"`

            - `"high"`

        - `tools: array of AgentTool`

          Tools available to the agent.

          `minItems: 0`, `maxItems: 2000`

          - `Function object { defer_loading, description, name, 3 more }`

            A function defined by the application.

            - `defer_loading: boolean`

              Whether the function is deferred and discovered through tool search.

            - `description: string`

              A description of what the function does.

              `minLength: 0`

            - `name: string`

              The name of the function.

              `minLength: 0`

            - `parameters: map[unknown]`

              A JSON Schema object describing the function's arguments.

            - `type: "function" (default: "function")`

              The type of the object. Always `function`.

              - `"function"`

            - `async: optional boolean`

              Whether the agent continues without waiting for the function result.

          - `ProgrammaticToolCalling object { enabled, type }`

            Enables calling tools from model-generated code.

            - `enabled: boolean`

              Whether tools can be called from model-generated code.

            - `type: "programmatic_tool_calling" (default: "programmatic_tool_calling")`

              The type of the object. Always `programmatic_tool_calling`.

              - `"programmatic_tool_calling"`

          - `Mcp object { allowed_tools, connection_origin, credential_id, 5 more }`

            Tools provided by a remote MCP server.

            - `allowed_tools: array of string or null`

              The MCP tools the agent may call.

              `minItems: 0`, `maxItems: 2000`

            - `connection_origin: "service" or "environment"`

              Where outbound MCP HTTP connections originate.

              - `"service"`

              - `"environment"`

            - `credential_id: string or null`

              The attached vault credential selected for this MCP server, if any. Optional when exactly one attached credential matches the server URL.

              `minLength: 0`

            - `request_metadata: map[unknown]`

              Metadata included with requests to this MCP server.

            - `required: boolean`

              Whether this MCP server must initialize before the first turn.

            - `server_label: string`

              A label used to identify the MCP server in tool calls.

              `minLength: 0`

            - `transport: McpTransport`

              The transport used to connect to the MCP server.

              - `HTTP object { server_url, type }`

                Connects to an MCP server over HTTP.

                - `server_url: string`

                  The URL of the MCP server.

                  `minLength: 0`

                - `type: "http" (default: "http")`

                  The type of the object. Always `http`.

                  - `"http"`

              - `Stdio object { args, command, cwd, 2 more }`

                Starts an MCP server as a local process.

                - `args: array of string`

                  Arguments passed to the MCP server command.

                  `minItems: 0`, `maxItems: 2000`

                - `command: string`

                  The command used to start the MCP server.

                  `minLength: 0`

                - `cwd: string`

                  The working directory used to start the MCP server.

                  `minLength: 0`

                - `env_vars: array of string`

                  Environment variable names inherited from the execution environment.

                  `minItems: 0`, `maxItems: 2000`

                - `type: "stdio" (default: "stdio")`

                  The type of the object. Always `stdio`.

                  - `"stdio"`

            - `type: "mcp" (default: "mcp")`

              The type of the object. Always `mcp`.

              - `"mcp"`

          - `WebSearch object { allowed_domains, context_size, location, 2 more }`

            Web search.

            - `allowed_domains: array of string or null`

              Allowed search domains, or `null` when the search is unrestricted.

              `minItems: 0`, `maxItems: 2000`

            - `context_size: "low" or "medium" or "high"`

              The amount of search context made available to the model. Defaults to `medium`.

              - `"low"`

              - `"medium"`

              - `"high"`

            - `location: object { city, country, region, timezone }  or null`

              Approximate location used to localize search results, if provided.

              - `city: string or null`

                The city name.

                `minLength: 0`

              - `country: string or null`

                The two-letter ISO country code, such as `US`.

                `minLength: 0`

              - `region: string or null`

                The region or state name.

                `minLength: 0`

              - `timezone: string or null`

                The IANA timezone, such as `America/Los_Angeles`.

                `minLength: 0`

            - `mode: "disabled" or "cached" or "live"`

              The source used for web search results.

              - `"disabled"`

              - `"cached"`

              - `"live"`

            - `type: "web_search" (default: "web_search")`

              The type of the object. Always `web_search`.

              - `"web_search"`

          - `ComputerUse object { include_screenshots, type }`

            Browser use in an OpenAI-hosted session.

            - `include_screenshots: boolean`

              Whether computer tool outputs include screenshots.

            - `type: "computer_use" (default: "computer_use")`

              The type of the object. Always `computer_use`.

              - `"computer_use"`

          - `Automations object { type }`

            Lets the agent manage its own scheduled wakeups.

            - `type: "automations" (default: "automations")`

              The type of the object. Always `automations`.

              - `"automations"`

          - `Memory object { instructions, store_id, type, memory_store_id }`

            Enables notes in a project-owned memory store.

            - `instructions: string or null`

              Additional instructions for this memory store.

              `minLength: 0`

            - `store_id: string or null`

              Share an existing store in this project, or omit to create a store for the session.

              `minLength: 0`

            - `type: "memory" (default: "memory")`

              The type of the object. Always `memory`.

              - `"memory"`

            - `memory_store_id: optional string or null`

              Deprecated response alias for `store_id`.

              `minLength: 0`

          - `History object { store_id, type }`

            Search, list, and read indexed session history.

            - `store_id: string or null`

              `minLength: 0`

            - `type: "history" (default: "history")`

              The type of the object. Always `history`.

              - `"history"`

        - `compaction: optional object { async }`

          The effective context compaction settings.

          - `async: boolean`

            Always false. Context compaction is blocking.

        - `experimental: optional object { time_awareness }`

          The effective experimental settings for the agent.

          - `time_awareness: boolean`

            Whether the model receives periodic current-time reminders.

      - `created_at: integer`

        The Unix timestamp, in seconds, when the session was created.

        `format: int64`

      - `environment: Environment`

        The execution environment for the session.

        - `None object { type }`

          The session talks to CCA without selecting or provisioning an execution environment.

          - `type: "none" (default: "none")`

            The type of the object. Always `none`.

            - `"none"`

        - `OpenAIHosted object { id, capability_directories, desktop, 7 more }`

          An environment hosted by OpenAI.

          - `id: string`

            The public ID of the environment.

            `minLength: 0`

          - `capability_directories: array of string`

            Directories that contain capabilities exposed to the agent.

            `minItems: 0`, `maxItems: 2000`

          - `desktop: object { enabled }`

            The effective desktop configuration.

            - `enabled: boolean`

              Whether the environment provisions a desktop and browser proxy.

          - `files: array of HostedEnvironmentFile`

            Files available in the environment, excluding their contents.

            `minItems: 0`, `maxItems: 50`

            - `HostedEnvironmentFileID object { id, file_id, path, 2 more }`

              A file copied from the OpenAI Files API.

              - `id: string`

                The session-scoped ID of the file in the execution environment.

                `minLength: 0`

              - `file_id: string`

                The ID of the uploaded file.

                `minLength: 0`

              - `path: string`

                The file's absolute path inside the environment.

                `minLength: 0`

              - `size_bytes: integer`

                The decoded file size in bytes.

                `format: int64`, `minimum: 0`

              - `type: "file_id" (default: "file_id")`

                The type of the object. Always `file_id`.

                - `"file_id"`

            - `Inline object { id, path, size_bytes, type }`

              A file supplied inline when the session was created.

              - `id: string`

                The session-scoped ID of the file in the execution environment.

                `minLength: 0`

              - `path: string`

                The file's absolute path inside the environment.

                `minLength: 0`

              - `size_bytes: integer`

                The decoded file size in bytes.

                `format: int64`, `minimum: 0`

              - `type: "inline" (default: "inline")`

                The type of the object. Always `inline`.

                - `"inline"`

          - `network: object { access, allowed_domains }`

            The effective network access policy for the environment.

            - `access: "enabled" or "disabled" or "restricted"`

              The environment's network access mode.

              - `"enabled"`

                Allows unrestricted network access.

              - `"disabled"`

                Disables network access.

              - `"restricted"`

                Applies the configured domain restrictions.

            - `allowed_domains: array of string`

              Domains the environment may access when network access is restricted.

              `minItems: 0`, `maxItems: 2000`

          - `packages: object { npm, python, system }`

            Packages installed in the environment.

            - `npm: array of string`

              npm packages installed globally in the environment.

              `minItems: 0`, `maxItems: 16384`

            - `python: array of string`

              Python packages installed in the environment.

              `minItems: 0`, `maxItems: 16384`

            - `system: array of string`

              System packages installed in the environment.

              `minItems: 0`, `maxItems: 16384`

          - `plugins: array of HostedPlugin`

            Plugins installed in the environment, excluding their archive contents.

            `minItems: 0`, `maxItems: 2000`

            - `description: string`

              The installed plugin description.

              `minLength: 0`

            - `name: string`

              The installed plugin name.

              `minLength: 0`

            - `type: "inline" (default: "inline")`

              The type of the object. Always `inline`.

              - `"inline"`

          - `skills: array of HostedSkill`

            Skills installed in the environment, excluding their archive contents.

            `minItems: 0`, `maxItems: 2000`

            - `HostedSkillReference object { description, name, skill_id, 2 more }`

              A skill installed by reference.

              - `description: string`

                The installed skill description.

                `minLength: 0`

              - `name: string`

                The installed skill name.

                `minLength: 0`

              - `skill_id: string`

                The referenced skill ID.

                `minLength: 0`

              - `type: "skill_reference" (default: "skill_reference")`

                The type of the object. Always `skill_reference`.

                - `"skill_reference"`

              - `version: string`

                The concrete skill version installed for this session.

                `minLength: 0`

            - `Inline object { description, name, type }`

              A skill installed from an inline ZIP archive.

              - `description: string`

                The installed skill description.

                `minLength: 0`

              - `name: string`

                The installed skill name.

                `minLength: 0`

              - `type: "inline" (default: "inline")`

                The type of the object. Always `inline`.

                - `"inline"`

          - `type: "openai_hosted" (default: "openai_hosted")`

            The type of the object. Always `openai_hosted`.

            - `"openai_hosted"`

          - `container_size: optional "small" or "medium" or "large" or null`

            The effective CPU and memory tier, or null when unknown or outside the public tiers.

            - `"small"`

            - `"medium"`

            - `"large"`

        - `SelfHosted object { id, capability_directories, remote_url, 2 more }`

          An environment hosted by the application.

          - `id: string`

            The public ID of the environment.

            `minLength: 0`

          - `capability_directories: array of string`

            Directories that contain capabilities exposed to the agent.

            `minItems: 0`, `maxItems: 2000`

          - `remote_url: string`

            Pass this URL unchanged to `codex exec-server --remote` when connecting this environment.

            `minLength: 0`

          - `type: "self_hosted" (default: "self_hosted")`

            The type of the object. Always `self_hosted`.

            - `"self_hosted"`

          - `workspace_directory: string`

            The absolute project directory inside the environment. Defaults to `/workspace`.

            `minLength: 0`

      - `error: string or null`

        The error that caused the session to fail, if any.

        `minLength: 0`

      - `last_active_at: integer`

        The Unix timestamp, in seconds, when the session was last active.

        `format: int64`

      - `metadata: map[string]`

        Custom string key-value pairs attached to the session.

      - `object: "agent.session" (default: "agent.session")`

        The object type. Always `agent.session`.

        - `"agent.session"`

      - `required_actions: array of McpApprovalRequest { request, request_id, turn_id, type }  or ComputerUseApprovalRequest { request, request_id, turn_id, type }  or FunctionCall { arguments, call_id, name, 2 more }  or EnvironmentConnection { environment_id, type }`

        Actions that must be completed before the session can continue.

        `minItems: 0`, `maxItems: 2000`

        - `McpApprovalRequest object { request, request_id, turn_id, type }`

          Respond to an MCP tool-call approval request.

          - `request: object { arguments, message, name, 2 more }`

            Information for presenting an MCP approval.

            - `arguments: unknown`

              The tool arguments as JSON, or null when CCA does not provide them.

            - `message: string`

              `minLength: 0`

            - `name: string or null`

              The tool name, or null when CCA does not provide it.

              `minLength: 0`

            - `server_label: string`

              `minLength: 0`

            - `type: "mcp_tool_call" (default: "mcp_tool_call")`

              The type of the object. Always `mcp_tool_call`.

              - `"mcp_tool_call"`

          - `request_id: string`

            The opaque approval ID to echo when responding.

            `minLength: 0`

          - `turn_id: string`

            The turn that requested approval.

            `minLength: 0`

          - `type: "mcp_approval_request" (default: "mcp_approval_request")`

            The type of the object. Always `mcp_approval_request`.

            - `"mcp_approval_request"`

        - `ComputerUseApprovalRequest object { request, request_id, turn_id, type }`

          Respond to a computer-use request.

          - `request: BrowserAuthentication { credential_origin, fields, options, 2 more }  or BrowserOriginAccess { origin, reason, type }`

            The information needed to render the request.

            - `BrowserAuthentication object { credential_origin, fields, options, 2 more }`

              A registered form awaiting the application's response.

              - `credential_origin: string or null`

                The registered form or frame origin where values will be entered.

                `minLength: 0`

              - `fields: array of object { id, label, required, type }`

                Controls to render. All submitted values are sensitive.

                `minItems: 0`, `maxItems: 2000`

                - `id: string`

                  The field ID to submit as field_id in a fields entry.

                  `minLength: 0`

                - `label: string`

                  The label to display beside the control.

                  `minLength: 0`

                - `required: boolean`

                  Whether this control requires a nonempty value.

                - `type: string`

                  The rendering type, such as email, password, or text.

                  `minLength: 0`

              - `options: array of object { id, field_ids, label }`

                Sign-in methods. Empty for a plain form.

                `minItems: 0`, `maxItems: 2000`

                - `id: string`

                  The option ID to submit as selected_option.

                  `minLength: 0`

                - `field_ids: array of string`

                  IDs from the registered fields that this method accepts.

                  `minItems: 0`, `maxItems: 2000`

                - `label: string`

                  The method label to display.

                  `minLength: 0`

              - `reason: string or null`

                Why the agent needs the user to sign in.

                `minLength: 0`

              - `type: "browser_authentication" (default: "browser_authentication")`

                The type of the object. Always `browser_authentication`.

                - `"browser_authentication"`

            - `BrowserOriginAccess object { origin, reason, type }`

              A browser origin awaiting the application's approval decision.

              - `origin: string`

                The origin the browser needs permission to access.

                `minLength: 0`

              - `reason: string or null`

                The browser's explanation for this request, or null when unavailable.

                `minLength: 0`

              - `type: "browser_origin_access" (default: "browser_origin_access")`

                The type of the object. Always `browser_origin_access`.

                - `"browser_origin_access"`

          - `request_id: string`

            The registered request ID to echo when responding.

            `minLength: 0`

          - `turn_id: string`

            The turn that requested approval.

            `minLength: 0`

          - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

            The type of the object. Always `computer_use_approval_request`.

            - `"computer_use_approval_request"`

        - `FunctionCall object { arguments, call_id, name, 2 more }`

          Run a function tool and submit its result.

          - `arguments: unknown`

            The arguments supplied by the model.

          - `call_id: string`

            The ID to include when submitting the function result.

            `minLength: 0`

          - `name: string`

            The function name.

            `minLength: 0`

          - `turn_id: string`

            The ID of the turn that requested the function call.

            `minLength: 0`

          - `type: "function_call" (default: "function_call")`

            The type of the object. Always `function_call`.

            - `"function_call"`

        - `EnvironmentConnection object { environment_id, type }`

          Reconnect a session environment.

          - `environment_id: string`

            The ID of the environment to reconnect.

            `minLength: 0`

          - `type: "environment_connection" (default: "environment_connection")`

            The type of the object. Always `environment_connection`.

            - `"environment_connection"`

      - `spend_control: object { consumed, limit }`

        Spending limit and best-effort consumption, in USD cents. The limit is null for an unlimited session. Consumption is null when unavailable.

        - `consumed: integer or null`

          Best-effort recorded spend for the session, including its subagents, floored to whole USD cents. Null when unavailable.

          `minimum: 0`

        - `limit: integer or null`

          The configured positive limit in USD cents, or null when unlimited.

          `format: int64`, `minimum: 1`, `maximum: 4503599627370495`

      - `status: "idle" or "in_progress" or "requires_action" or 2 more`

        The current status of the session.

        - `"idle"`

          The session has no turn in progress and is ready for input. A hosted environment may still be provisioning.

        - `"in_progress"`

          The session is processing a turn.

        - `"requires_action"`

          The session is waiting for one or more required actions.

        - `"failed"`

          The session failed.

        - `"budget_reached"`

          The session is paused because its spending limit was reached.

      - `usage: TokenUsage or null`

        Best-effort token usage for the session, including its subagents, or null if unknown. Recorded usage may change.

      - `vault_ids: array of string`

        The IDs of vaults made available to the session.

        `minItems: 0`, `maxItems: 2000`

      - `access_programs: optional object { cyber }`

        Access programs explicitly selected for this session. Omitted when the session uses the model default.

        - `cyber: "standard" or "daybreak_blue" or "daybreak_red"`

          The cyber access program explicitly selected for this session.

          - `"standard"`

          - `"daybreak_blue"`

          - `"daybreak_red"`

      - `expires_after: optional AgentSessionExpiration or null`

        Inactivity timeout, or null if the session does not expire.

        - `anchor: "last_active_at" (default: "last_active_at")`

          Session timestamp from which to measure inactivity.

          - `"last_active_at"`

        - `minutes: integer`

          Minutes of inactivity before the session expires.

          `format: int64`, `minimum: 1`, `maximum: 43200`

      - `outcome: optional object { id, input, max_iterations, 2 more }  or null`

        The outcome configured by input events, if any.

        - `id: string`

          `minLength: 0`

        - `input: string or array of InputContent`

          The evaluation criteria, optionally accompanied by reference images.

          - `string`

            `minLength: 0`

          - `array of InputContent`

            `minItems: 0`, `maxItems: 2000`

            - `InputText object { text, type }`

              Text input recorded in a session item.

              - `text: string`

                The text supplied to the agent.

                `minLength: 0`

              - `type: "input_text" (default: "input_text")`

                The type of the object. Always `input_text`.

                - `"input_text"`

            - `InputImage object { image_url, type }`

              Image input recorded in a session item.

              - `image_url: string`

                The URL of the image supplied to the agent, which may be a base64-encoded data URL.

                `minLength: 0`

              - `type: "input_image" (default: "input_image")`

                The type of the object. Always `input_image`.

                - `"input_image"`

        - `max_iterations: integer`

          `format: int64`, `minimum: 0`, `maximum: 4294967295`

        - `model: string`

          `minLength: 0`

        - `remaining_iterations: integer`

          `format: int64`, `minimum: 0`, `maximum: 4294967295`

      - `prompt_cache_options: optional object { ttl }  or null`

        Default prompt cache lifetime for turns in this session, when configured.

        - `ttl: "30m" or "12h"`

          - `"30m"`

          - `"12h"`

      - `review: optional "none" or "auto_review"`

        Review applied to eligible actions in this session. Omission means none.

        - `"none"`

        - `"auto_review"`

    - `type: "agent.session.created" (default: "agent.session.created")`

      The type of the object. Always `agent.session.created`.

      - `"agent.session.created"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnCreatedEvent object { event_id, session_id, turn, 3 more }`

    Emitted when a turn is created.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn: Turn`

      The turn at the time it was created.

      - `id: string`

        The ID of the turn.

        `minLength: 0`

      - `agent_id: string`

        The ID of the agent that ran the turn.

        `minLength: 0`

      - `completed_at: integer or null`

        The Unix timestamp, in seconds, when the turn reached a terminal state.

        `format: int64`

      - `created_at: integer`

        The Unix timestamp, in seconds, used to order the turn by creation time. Subagent turns use their start time, falling back to completion time or the subagent opening time when the preceding timestamps are unavailable.

        `format: int64`

      - `error: SessionTurnError or null`

        A customer-safe error. Non-null only for a failed turn.

        - `code: "context_length_exceeded" or "max_output_tokens" or "session_budget_exceeded" or 23 more`

          A stable, machine-readable failure category.

          - `"context_length_exceeded"`

            The request exceeds the model's context window.

          - `"max_output_tokens"`

            The model reached its output token limit before finishing the response.

          - `"session_budget_exceeded"`

            The session has reached its usage budget.

          - `"usage_limit_exceeded"`

            The organization has reached a usage, plan, or billing limit.

          - `"api_key_spend_limit_exceeded"`

            The API key has reached its enforced spend limit.

          - `"project_spend_limit_exceeded"`

            The project has reached its enforced spend limit.

          - `"organization_spend_limit_exceeded"`

            The organization has reached its enforced spend limit.

          - `"organization_usage_limit_exceeded"`

            The organization has reached its OpenAI-assigned usage limit.

          - `"billing_not_active"`

            Billing is not active for the account.

          - `"credit_balance_exhausted"`

            The organization has no API credits remaining.

          - `"rate_limit_exceeded"`

            The request exceeds the available rate limit.

          - `"flex_unavailable"`

            Flex processing is temporarily unavailable.

          - `"server_overloaded"`

            The model service is temporarily overloaded.

          - `"cyber_policy"`

            The request was rejected by a safety policy.

          - `"misalignment_policy_violation"`

            The request was blocked by the safety systems.

          - `"audio_input_unavailable"`

            Audio input is unavailable for the organization.

          - `"connection_failed"`

            The request could not connect to the model service.

          - `"server_error"`

            The model service encountered an unexpected error.

          - `"authentication_error"`

            The API credentials are invalid or lack the required access.

          - `"invalid_request"`

            The request contains invalid input or configuration.

          - `"resource_not_found"`

            The requested model or resource is unavailable.

          - `"sandbox_error"`

            The request could not complete in its execution environment.

          - `"executor_version_incompatible"`

            The executor must be upgraded before it can run this turn.

          - `"active_turn_not_steerable"`

            The session cannot accept additional input while a request is running.

          - `"request_timeout"`

            The request timed out before the model service responded.

          - `"internal_error"`

            An unexpected internal error prevented the session request from completing.

        - `message: string`

          A customer-safe explanation of the failure.

          `minLength: 0`

      - `object: "agent.session.turn" (default: "agent.session.turn")`

        The object type. Always `agent.session.turn`.

        - `"agent.session.turn"`

      - `session_id: string`

        The ID of the session that owns the turn.

        `minLength: 0`

      - `started_at: integer or null`

        The Unix timestamp, in seconds, when the turn started.

        `format: int64`

      - `status: "queued" or "in_progress" or "waiting" or 3 more`

        The current status of the turn.

        - `"queued"`

          The turn is waiting to start.

        - `"in_progress"`

          The turn is in progress.

        - `"waiting"`

          The turn is waiting for external input.

        - `"completed"`

          The turn completed successfully.

        - `"failed"`

          The turn failed.

        - `"cancelled"`

          The turn was cancelled.

      - `subagent_id: string or null`

        The ID of the subagent that ran the turn, if applicable.

        `minLength: 0`

      - `usage: TokenUsage or null`

        Best-effort token usage for the turn, or null if unknown. A root turn includes usage from subagent turns attributed to it. A subagent turn reports its own usage. Recorded usage may change.

      - `prompt_cache_options: optional object { ttl }  or null`

        Prompt cache lifetime selected when this turn started, including an inherited session TTL. Null when the turn used the model default or no TTL was recorded.

        - `ttl: "30m" or "12h"`

          - `"30m"`

          - `"12h"`

    - `turn_id: string`

      The ID of the turn associated with the event.

      `minLength: 0`

    - `type: "agent.session.turn.created" (default: "agent.session.turn.created")`

      The type of the object. Always `agent.session.turn.created`.

      - `"agent.session.turn.created"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnInProgressEvent object { event_id, session_id, turn, 3 more }`

    Emitted when a turn starts running.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn: Turn`

      The turn at the time it started running.

    - `turn_id: string`

      The ID of the turn associated with the event.

      `minLength: 0`

    - `type: "agent.session.turn.in_progress" (default: "agent.session.turn.in_progress")`

      The type of the object. Always `agent.session.turn.in_progress`.

      - `"agent.session.turn.in_progress"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnCompletedEvent object { event_id, session_id, turn, 4 more }`

    Emitted when a turn completes.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn: Turn`

      The completed turn.

    - `turn_id: string`

      The ID of the turn associated with the event.

      `minLength: 0`

    - `type: "agent.session.turn.completed" (default: "agent.session.turn.completed")`

      The type of the object. Always `agent.session.turn.completed`.

      - `"agent.session.turn.completed"`

    - `usage: TokenUsage or null`

      Token usage by the root agent during the turn, when available.

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnFailedEvent object { event_id, session_id, turn, 4 more }`

    Emitted when a turn fails.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn: Turn`

      The failed turn.

    - `turn_id: string`

      The ID of the turn associated with the event.

      `minLength: 0`

    - `type: "agent.session.turn.failed" (default: "agent.session.turn.failed")`

      The type of the object. Always `agent.session.turn.failed`.

      - `"agent.session.turn.failed"`

    - `usage: TokenUsage or null`

      Token usage by the root agent during the turn, when available.

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnCancelledEvent object { event_id, session_id, turn, 4 more }`

    Emitted when a turn is cancelled.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn: Turn`

      The cancelled turn.

    - `turn_id: string`

      The ID of the turn associated with the event.

      `minLength: 0`

    - `type: "agent.session.turn.cancelled" (default: "agent.session.turn.cancelled")`

      The type of the object. Always `agent.session.turn.cancelled`.

      - `"agent.session.turn.cancelled"`

    - `usage: TokenUsage or null`

      Token usage by the root agent during the turn, when available.

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnItemAddedEvent object { event_id, item, output_index, 4 more }`

    Emitted when an item is added to a turn.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item: AgentSessionItem`

      The item that was added.

      - `AgentSessionMessage object { id, content, phase, 4 more }`

        A user or assistant message recorded in a session.

        - `id: string or null`

          The ID of this item, or null for legacy user messages whose ID was not recorded.

          `minLength: 0`

        - `content: array of AgentSessionMessageContent`

          The content of the message. User messages contain input text or images; assistant messages contain output text.

          `minItems: 0`, `maxItems: 2000`

          - `InputText object { text, type }`

            Text supplied by the user.

            - `text: string`

              The text supplied by the user.

              `minLength: 0`

            - `type: "input_text" (default: "input_text")`

              The type of the object. Always `input_text`.

              - `"input_text"`

          - `InputImage object { image_url, type }`

            An image supplied by the user.

            - `image_url: string`

              The URL of the image supplied by the user, which may be a base64-encoded data URL.

              `minLength: 0`

            - `type: "input_image" (default: "input_image")`

              The type of the object. Always `input_image`.

              - `"input_image"`

          - `OutputText object { text, type }`

            Text produced by the assistant.

            - `text: string`

              The text produced by the assistant.

              `minLength: 0`

            - `type: "output_text" (default: "output_text")`

              The type of the object. Always `output_text`.

              - `"output_text"`

        - `phase: "commentary" or "final_answer" or null`

          The phase of an assistant message. Null for user messages.

          - `"commentary"`

            Commentary produced while the agent works.

          - `"final_answer"`

            The agent's final answer.

        - `role: "user" or "assistant"`

          The role of the message author.

          - `"user"`

          - `"assistant"`

        - `status: AgentOutputItemStatus`

          The status of the message. User messages are always `completed`.

          - `"in_progress"`

            The item is in progress.

          - `"completed"`

            The item is complete.

          - `"incomplete"`

            The item stopped before completing.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "message" (default: "message")`

          The item type. Always `message`.

          - `"message"`

      - `AgentReasoningItem object { id, status, summary, 2 more }`

        A reasoning item produced by the agent.

        - `id: string`

          The ID of the reasoning item.

          `minLength: 0`

        - `status: AgentOutputItemStatus or null`

          The status of the reasoning item.

        - `summary: array of SummaryText`

          The reasoning summaries produced by the agent.

          `minItems: 0`, `maxItems: 2000`

          - `text: string`

            The reasoning summary text.

            `minLength: 0`

          - `type: "summary_text" (default: "summary_text")`

            The content type. Always `summary_text`.

            - `"summary_text"`

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "reasoning" (default: "reasoning")`

          The item type. Always `reasoning`.

          - `"reasoning"`

      - `AgentFunctionCallItem object { id, arguments, call_id, 4 more }`

        A function call produced by the agent.

        - `id: string`

          The ID of the function call item.

          `minLength: 0`

        - `arguments: unknown`

          The arguments to pass to the function.

        - `call_id: string`

          The ID used to submit the function result.

          `minLength: 0`

        - `name: string`

          The name of the function to call.

          `minLength: 0`

        - `status: AgentFunctionCallStatus`

          The status of the function call.

          - `"in_progress"`

            The call is in progress.

          - `"completed"`

            The call completed successfully.

          - `"failed"`

            The call failed.

          - `"incomplete"`

            The call stopped before completing.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "function_call" (default: "function_call")`

          The item type. Always `function_call`.

          - `"function_call"`

      - `FunctionCallOutput object { id, call_id, error, 4 more }`

        The result supplied for a function call.

        - `id: string`

          The ID of the function call output item.

          `minLength: 0`

        - `call_id: string`

          The ID of the function call that produced this output.

          `minLength: 0`

        - `error: string or null`

          The error message, if the call failed.

          `minLength: 0`

        - `output: AgentFunctionCallOutput or null`

          The function result, if the call succeeded.

          - `string`

            `minLength: 0`

          - `array of InputContent`

            `minItems: 0`, `maxItems: 2000`

            - `InputText object { text, type }`

              Text input recorded in a session item.

            - `InputImage object { image_url, type }`

              Image input recorded in a session item.

        - `status: AgentFunctionCallStatus`

          The status of the function call.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "function_call_output" (default: "function_call_output")`

          The item type. Always `function_call_output`.

          - `"function_call_output"`

      - `AgentMessage object { id, content, recipient_agent_id, 3 more }`

        A message exchanged between agent threads.

        - `id: string`

          The ID of the message.

          `minLength: 0`

        - `content: array of AgentContent`

          The content exchanged between the agents.

          `minItems: 0`, `maxItems: 2000`

          - `OutputText object { text, type }`

            A text content part produced by the agent.

            - `text: string`

              The text produced by the agent.

              `minLength: 0`

            - `type: "output_text" (default: "output_text")`

              The content type. Always `output_text`.

              - `"output_text"`

          - `EncryptedContent object { encrypted_content, type }`

            Encrypted content exchanged between agents.

            - `encrypted_content: string`

              The encrypted content payload.

              `minLength: 0`

            - `type: "encrypted_content" (default: "encrypted_content")`

              The content type. Always `encrypted_content`.

              - `"encrypted_content"`

        - `recipient_agent_id: string`

          The ID or name of the receiving agent.

          `minLength: 0`

        - `sender_agent_id: string`

          The ID or name of the sending agent.

          `minLength: 0`

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "agent_message" (default: "agent_message")`

          The item type. Always `agent_message`.

          - `"agent_message"`

      - `AgentMcpCallItem object { id, arguments, error, 6 more }`

        A call to a tool on an MCP server.

        - `id: string`

          The ID of the MCP call item.

          `minLength: 0`

        - `arguments: unknown`

          The arguments passed to the MCP tool.

        - `error: unknown`

          The error returned by the MCP tool, if any.

        - `name: string`

          The name of the MCP tool.

          `minLength: 0`

        - `output: unknown`

          The output returned by the MCP tool, if any.

        - `server_label: string`

          The label of the MCP server.

          `minLength: 0`

        - `status: AgentFunctionCallStatus`

          The status of the MCP tool call.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "mcp_call" (default: "mcp_call")`

          The item type. Always `mcp_call`.

          - `"mcp_call"`

      - `ComputerUseCall object { id, output, status, 3 more }`

        One execution of the platform-provided computer-use capability.

        - `id: string`

          The ID of the activity item.

          `minLength: 0`

        - `output: object { image_url, type }  or null`

          The last screenshot emitted by the model. Null when screenshot inclusion is disabled or the call emitted no screenshot.

          - `image_url: string`

            The complete JPEG image as a base64 data URL.

            `minLength: 0`

          - `type: "computer_screenshot" (default: "computer_screenshot")`

            The content type. Always `computer_screenshot`.

            - `"computer_screenshot"`

        - `status: AgentFunctionCallStatus`

          The execution status of the activity.

        - `title: string or null`

          A model-generated description of the activity, when available.

          `minLength: 0`

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "computer_use_call" (default: "computer_use_call")`

          The item type. Always `computer_use_call`.

          - `"computer_use_call"`

      - `ComputerUseApprovalRequest object { id, request, request_id, 2 more }`

        A credential-free history record of the emitted login request.

        - `id: string`

          The stable history item ID.

          `minLength: 0`

        - `request: object { credential_origin, fields, options, 2 more }`

          A registered form awaiting the application's response.

          - `credential_origin: string or null`

            The registered form or frame origin where values will be entered.

            `minLength: 0`

          - `fields: array of object { id, label, required, type }`

            Controls to render. All submitted values are sensitive.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The field ID to submit as field_id in a fields entry.

              `minLength: 0`

            - `label: string`

              The label to display beside the control.

              `minLength: 0`

            - `required: boolean`

              Whether this control requires a nonempty value.

            - `type: string`

              The rendering type, such as email, password, or text.

              `minLength: 0`

          - `options: array of object { id, field_ids, label }`

            Sign-in methods. Empty for a plain form.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The option ID to submit as selected_option.

              `minLength: 0`

            - `field_ids: array of string`

              IDs from the registered fields that this method accepts.

              `minItems: 0`, `maxItems: 2000`

            - `label: string`

              The method label to display.

              `minLength: 0`

          - `reason: string or null`

            Why the agent needs the user to sign in.

            `minLength: 0`

          - `type: "browser_authentication" (default: "browser_authentication")`

            The type of the object. Always `browser_authentication`.

            - `"browser_authentication"`

        - `request_id: string`

          `minLength: 0`

        - `turn_id: string`

          `minLength: 0`

        - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

          The item type. Always computer_use_approval_request.

          - `"computer_use_approval_request"`

      - `ComputerUseApprovalRequestResult object { id, request_id, response, 2 more }`

        A credential-free record of an admitted response, not proof of completion.

        - `id: string`

          The stable history item ID.

          `minLength: 0`

        - `request_id: string`

          The registered request answered by this item.

          `minLength: 0`

        - `response: Submit { action, selected_option, type }  or Cancel { action, type }`

          The admitted response, without submitted credential values.

          - `Submit object { action, selected_option, type }`

            - `action: "submit" (default: "submit")`

              - `"submit"`

            - `selected_option: string or null`

              The chosen sign-in method, or null when no options were offered.

              `minLength: 0`

            - `type: "browser_authentication" (default: "browser_authentication")`

              - `"browser_authentication"`

          - `Cancel object { action, type }`

            - `action: "cancel" (default: "cancel")`

              - `"cancel"`

            - `type: "browser_authentication" (default: "browser_authentication")`

              - `"browser_authentication"`

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "computer_use_approval_request_result" (default: "computer_use_approval_request_result")`

          - `"computer_use_approval_request_result"`

      - `AgentWebSearchCallItem object { id, action, status, 2 more }`

        A web search call produced by the agent.

        - `id: string`

          The ID of the web search call.

          `minLength: 0`

        - `action: WebSearchAction or null`

          The action performed by the web search tool.

          - `Search object { queries, query, type }`

            A search query or group of search queries.

            - `queries: array of string or null`

              The search queries, when multiple queries were used.

              `minItems: 0`, `maxItems: 2000`

            - `query: string or null`

              The search query, when a single query was used.

              `minLength: 0`

            - `type: "search" (default: "search")`

              The type of the object. Always `search`.

              - `"search"`

          - `OpenPage object { type, url }`

            Opens a web page.

            - `type: "open_page" (default: "open_page")`

              The type of the object. Always `open_page`.

              - `"open_page"`

            - `url: string or null`

              The URL of the page that was opened.

              `minLength: 0`

          - `FindInPage object { pattern, type, url }`

            Finds text within a web page.

            - `pattern: string or null`

              The text pattern that was searched for.

              `minLength: 0`

            - `type: "find_in_page" (default: "find_in_page")`

              The type of the object. Always `find_in_page`.

              - `"find_in_page"`

            - `url: string or null`

              The URL of the page that was searched.

              `minLength: 0`

          - `Other object { type }`

            Another web search action.

            - `type: "other" (default: "other")`

              The type of the object. Always `other`.

              - `"other"`

        - `status: AgentOutputItemStatus`

          The status of the web search call.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "web_search_call" (default: "web_search_call")`

          The item type. Always `web_search_call`.

          - `"web_search_call"`

      - `AgentCommandExecutionItem object { id, command, cwd, 6 more }`

        A command execution produced by the agent.

        - `id: string`

          The ID of the command execution item.

          `minLength: 0`

        - `command: string`

          The command that was executed.

          `minLength: 0`

        - `cwd: string or null`

          The working directory used to execute the command.

          `minLength: 0`

        - `duration_ms: integer or null`

          The command duration in milliseconds.

          `format: int64`

        - `exit_code: integer or null`

          The process exit code, if the command completed.

          `format: int64`

        - `output: string or null`

          The command output, if available.

          `minLength: 0`

        - `status: AgentFunctionCallStatus`

          The status of the command execution.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "command_execution" (default: "command_execution")`

          The item type. Always `command_execution`.

          - `"command_execution"`

      - `AgentCreateSubagentCallItem object { id, agent_id, content, 5 more }`

        A request to spawn a subagent.

        - `id: string`

          The ID of the tool call item.

          `minLength: 0`

        - `agent_id: string`

          The ID of the agent that requested the subagent.

          `minLength: 0`

        - `content: array of AgentContent`

          The task given to the spawned agent.

          `minItems: 0`, `maxItems: 2000`

          - `OutputText object { text, type }`

            A text content part produced by the agent.

          - `EncryptedContent object { encrypted_content, type }`

            Encrypted content exchanged between agents.

        - `model: string or null`

          The model requested for the spawned agent.

          `minLength: 0`

        - `reasoning_effort: string or null`

          The reasoning effort requested for the spawned agent.

          `minLength: 0`

        - `status: AgentFunctionCallStatus`

          The status of the tool call.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "create_subagent_call" (default: "create_subagent_call")`

          The item type. Always `create_subagent_call`.

          - `"create_subagent_call"`

      - `AgentSendSubagentInputCallItem object { id, content, recipient_agent_id, 4 more }`

        A request to send input to another agent.

        - `id: string`

          The ID of the tool call item.

          `minLength: 0`

        - `content: array of AgentContent`

          The input sent to the receiving agent.

          `minItems: 0`, `maxItems: 2000`

          - `OutputText object { text, type }`

            A text content part produced by the agent.

          - `EncryptedContent object { encrypted_content, type }`

            Encrypted content exchanged between agents.

        - `recipient_agent_id: string`

          The ID of the agent receiving the input.

          `minLength: 0`

        - `sender_agent_id: string`

          The ID of the agent sending the input.

          `minLength: 0`

        - `status: AgentFunctionCallStatus`

          The status of the tool call.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "send_subagent_input_call" (default: "send_subagent_input_call")`

          The item type. Always `send_subagent_input_call`.

          - `"send_subagent_input_call"`

      - `AgentResumeSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

        A request to resume a subagent.

        - `id: string`

          The ID of the tool call item.

          `minLength: 0`

        - `recipient_agent_id: string`

          The ID of the agent to resume.

          `minLength: 0`

        - `sender_agent_id: string`

          The ID of the agent requesting the resume.

          `minLength: 0`

        - `status: AgentFunctionCallStatus`

          The status of the tool call.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "resume_subagent_call" (default: "resume_subagent_call")`

          The item type. Always `resume_subagent_call`.

          - `"resume_subagent_call"`

      - `AgentWaitForSubagentsCallItem object { id, recipient_agent_ids, sender_agent_id, 3 more }`

        A request to wait for one or more subagents.

        - `id: string`

          The ID of the tool call item.

          `minLength: 0`

        - `recipient_agent_ids: array of string`

          The IDs of the agents to wait for.

          `minItems: 0`, `maxItems: 2000`

        - `sender_agent_id: string`

          The ID of the agent waiting for results.

          `minLength: 0`

        - `status: AgentFunctionCallStatus`

          The status of the tool call.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "wait_for_subagents_call" (default: "wait_for_subagents_call")`

          The item type. Always `wait_for_subagents_call`.

          - `"wait_for_subagents_call"`

      - `AgentInterruptSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

        A request to interrupt a subagent's current turn. The subagent remains available.

        - `id: string`

          The ID of the tool call item.

          `minLength: 0`

        - `recipient_agent_id: string`

          The ID of the agent to interrupt.

          `minLength: 0`

        - `sender_agent_id: string`

          The ID of the agent requesting the interrupt.

          `minLength: 0`

        - `status: AgentFunctionCallStatus`

          The status of the tool call.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "interrupt_subagent_call" (default: "interrupt_subagent_call")`

          The item type. Always `interrupt_subagent_call`.

          - `"interrupt_subagent_call"`

      - `AgentCloseSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

        A request to close a subagent.

        - `id: string`

          The ID of the tool call item.

          `minLength: 0`

        - `recipient_agent_id: string`

          The ID of the agent to close.

          `minLength: 0`

        - `sender_agent_id: string`

          The ID of the agent requesting the close.

          `minLength: 0`

        - `status: AgentFunctionCallStatus`

          The status of the tool call.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "close_subagent_call" (default: "close_subagent_call")`

          The item type. Always `close_subagent_call`.

          - `"close_subagent_call"`

    - `output_index: integer or null`

      The index of the item in the turn output, when the item is agent output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.turn.item.added" (default: "agent.session.turn.item.added")`

      The type of the object. Always `agent.session.turn.item.added`.

      - `"agent.session.turn.item.added"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionExpiredEvent object { event_id, session, type, obfuscation }`

    Emitted before the stream closes when the session expires.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session: AgentSession`

      The final session snapshot.

    - `type: "agent.session.expired" (default: "agent.session.expired")`

      The type of the object. Always `agent.session.expired`.

      - `"agent.session.expired"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionIdleEvent object { event_id, session, type, obfuscation }`

    Emitted when a session becomes idle.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session: AgentSession`

      The session that became idle.

    - `type: "agent.session.idle" (default: "agent.session.idle")`

      The type of the object. Always `agent.session.idle`.

      - `"agent.session.idle"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionBudgetReachedEvent object { event_id, session, type, obfuscation }`

    Emitted when a session pauses because its spending limit was reached.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session: AgentSession`

      The paused session.

    - `type: "agent.session.budget_reached" (default: "agent.session.budget_reached")`

      The type of the object. Always `agent.session.budget_reached`.

      - `"agent.session.budget_reached"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionInProgressEvent object { event_id, session, type, obfuscation }`

    Emitted when a session starts processing a turn.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session: AgentSession`

      The session that started processing.

    - `type: "agent.session.in_progress" (default: "agent.session.in_progress")`

      The type of the object. Always `agent.session.in_progress`.

      - `"agent.session.in_progress"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionRequiresActionEvent object { event_id, session, type, obfuscation }`

    Emitted when a session is waiting for one or more required actions.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session: AgentSession`

      The session and its current required actions.

    - `type: "agent.session.requires_action" (default: "agent.session.requires_action")`

      The type of the object. Always `agent.session.requires_action`.

      - `"agent.session.requires_action"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionFailedEvent object { event_id, session, type, obfuscation }`

    Emitted when a session fails.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session: AgentSession`

      The failed session.

    - `type: "agent.session.failed" (default: "agent.session.failed")`

      The type of the object. Always `agent.session.failed`.

      - `"agent.session.failed"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionEnvironmentPendingEvent object { environment, event_id, session_id, 3 more }`

    Emitted while a session environment is being prepared.

    - `environment: AgentSessionEnvironmentState`

      The current environment state.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.environment.pending" (default: "agent.session.environment.pending")`

      The type of the object. Always `agent.session.environment.pending`.

      - `"agent.session.environment.pending"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionEnvironmentConnectedEvent object { environment, event_id, session_id, 3 more }`

    Emitted when a session environment connects.

    - `environment: AgentSessionEnvironmentState`

      The current environment state.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.environment.connected" (default: "agent.session.environment.connected")`

      The type of the object. Always `agent.session.environment.connected`.

      - `"agent.session.environment.connected"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionEnvironmentDisconnectedEvent object { environment, event_id, session_id, 3 more }`

    Emitted when a session environment disconnects.

    - `environment: AgentSessionEnvironmentState`

      The current environment state.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.environment.disconnected" (default: "agent.session.environment.disconnected")`

      The type of the object. Always `agent.session.environment.disconnected`.

      - `"agent.session.environment.disconnected"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionEnvironmentFailedEvent object { environment, event_id, session_id, 3 more }`

    Emitted when a session environment fails.

    - `environment: AgentSessionEnvironmentState`

      The current environment state.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.environment.failed" (default: "agent.session.environment.failed")`

      The type of the object. Always `agent.session.environment.failed`.

      - `"agent.session.environment.failed"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionSubagentCreatedEvent object { event_id, subagent, type, obfuscation }`

    Emitted when a subagent is created.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `subagent: Subagent`

      The subagent that was created.

      - `id: string`

        The ID of the subagent.

        `minLength: 0`

      - `closed_at: integer or null`

        The Unix timestamp, in seconds, when the subagent was closed. Null while active, including after resume.

        `format: int64`

      - `instructions: array of AgentContent or null`

        Initial task content, or null when unavailable. Text may contain placeholders for images or audio when only a preview is available.

        `minItems: 0`, `maxItems: 2000`

        - `OutputText object { text, type }`

          A text content part produced by the agent.

        - `EncryptedContent object { encrypted_content, type }`

          Encrypted content exchanged between agents.

      - `name: string or null`

        The runner-assigned nickname, or null when unavailable.

        `minLength: 0`

      - `object: "agent.session.subagent" (default: "agent.session.subagent")`

        The object type. Always `agent.session.subagent`.

        - `"agent.session.subagent"`

      - `opened_at: integer`

        The Unix timestamp, in seconds, when the subagent was first opened. Resuming does not change it.

        `format: int64`

      - `parent_agent_id: string`

        The ID of the agent that created this subagent.

        `minLength: 0`

      - `session_id: string`

        The ID of the session that owns the subagent.

        `minLength: 0`

      - `status: "active" or "closed"`

        The current status of the subagent.

        - `"active"`

          The subagent remains available, including while idle between turns.

        - `"closed"`

          The subagent is closed.

      - `usage: optional TokenUsage or null`

        Best-effort token usage across this subagent's own turns, including turns after a resume. On list and retrieve, null means a subtotal is unavailable. Nested subagents have their own subtotals. Session usage already includes these tokens.

    - `type: "agent.session.subagent.created" (default: "agent.session.subagent.created")`

      The type of the object. Always `agent.session.subagent.created`.

      - `"agent.session.subagent.created"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionSubagentActiveEvent object { event_id, subagent, type, obfuscation }`

    Emitted when a closed subagent successfully resumes.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `subagent: Subagent`

      The subagent that resumed.

    - `type: "agent.session.subagent.active" (default: "agent.session.subagent.active")`

      The type of the object. Always `agent.session.subagent.active`.

      - `"agent.session.subagent.active"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionSubagentClosedEvent object { event_id, subagent, type, obfuscation }`

    Emitted when a subagent is closed.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `subagent: Subagent`

      The subagent that was closed.

    - `type: "agent.session.subagent.closed" (default: "agent.session.subagent.closed")`

      The type of the object. Always `agent.session.subagent.closed`.

      - `"agent.session.subagent.closed"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnItemDoneEvent object { event_id, item, output_index, 4 more }`

    Emitted when an output item is complete.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item: AgentOutputItem`

      The completed output item.

      - `AgentSessionAssistantMessage object { id, content, phase, 4 more }`

        An assistant message produced by the agent.

        - `id: string`

          The ID of the message.

          `minLength: 0`

        - `content: array of OutputText`

          The content of the message.

          `minItems: 0`, `maxItems: 2000`

          - `text: string`

            The text produced by the agent.

            `minLength: 0`

          - `type: "output_text" (default: "output_text")`

            The content type. Always `output_text`.

        - `phase: "commentary" or "final_answer" or null`

          The phase of the assistant message.

          - `"commentary"`

            Commentary produced while the agent works.

          - `"final_answer"`

            The agent's final answer.

        - `role: "assistant" (default: "assistant")`

          The role of the message author. Always `assistant`.

          - `"assistant"`

        - `status: AgentOutputItemStatus`

          The status of the message.

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "message" (default: "message")`

          The item type. Always `message`.

          - `"message"`

      - `AgentReasoningItem object { id, status, summary, 2 more }`

        A reasoning item produced by the agent.

      - `AgentFunctionCallItem object { id, arguments, call_id, 4 more }`

        A function call produced by the agent.

      - `AgentMcpCallItem object { id, arguments, error, 6 more }`

        A call to a tool on an MCP server.

      - `ComputerUseCall object { id, output, status, 3 more }`

        One execution of the platform-provided computer-use capability.

        - `id: string`

          The ID of the activity item.

          `minLength: 0`

        - `output: object { image_url, type }  or null`

          The last screenshot emitted by the model. Null when screenshot inclusion is disabled or the call emitted no screenshot.

          - `image_url: string`

            The complete JPEG image as a base64 data URL.

            `minLength: 0`

          - `type: "computer_screenshot" (default: "computer_screenshot")`

            The content type. Always `computer_screenshot`.

            - `"computer_screenshot"`

        - `status: AgentFunctionCallStatus`

          The execution status of the activity.

        - `title: string or null`

          A model-generated description of the activity, when available.

          `minLength: 0`

        - `turn_id: string`

          The ID of the turn that contains this item.

          `minLength: 0`

        - `type: "computer_use_call" (default: "computer_use_call")`

          The item type. Always `computer_use_call`.

          - `"computer_use_call"`

      - `ComputerUseApprovalRequest object { id, request, request_id, 2 more }`

        A credential-free history record of the emitted login request.

        - `id: string`

          The stable history item ID.

          `minLength: 0`

        - `request: object { credential_origin, fields, options, 2 more }`

          A registered form awaiting the application's response.

          - `credential_origin: string or null`

            The registered form or frame origin where values will be entered.

            `minLength: 0`

          - `fields: array of object { id, label, required, type }`

            Controls to render. All submitted values are sensitive.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The field ID to submit as field_id in a fields entry.

              `minLength: 0`

            - `label: string`

              The label to display beside the control.

              `minLength: 0`

            - `required: boolean`

              Whether this control requires a nonempty value.

            - `type: string`

              The rendering type, such as email, password, or text.

              `minLength: 0`

          - `options: array of object { id, field_ids, label }`

            Sign-in methods. Empty for a plain form.

            `minItems: 0`, `maxItems: 2000`

            - `id: string`

              The option ID to submit as selected_option.

              `minLength: 0`

            - `field_ids: array of string`

              IDs from the registered fields that this method accepts.

              `minItems: 0`, `maxItems: 2000`

            - `label: string`

              The method label to display.

              `minLength: 0`

          - `reason: string or null`

            Why the agent needs the user to sign in.

            `minLength: 0`

          - `type: "browser_authentication" (default: "browser_authentication")`

            The type of the object. Always `browser_authentication`.

            - `"browser_authentication"`

        - `request_id: string`

          `minLength: 0`

        - `turn_id: string`

          `minLength: 0`

        - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

          The item type. Always computer_use_approval_request.

          - `"computer_use_approval_request"`

      - `AgentWebSearchCallItem object { id, action, status, 2 more }`

        A web search call produced by the agent.

      - `AgentCommandExecutionItem object { id, command, cwd, 6 more }`

        A command execution produced by the agent.

      - `AgentCreateSubagentCallItem object { id, agent_id, content, 5 more }`

        A request to spawn a subagent.

      - `AgentSendSubagentInputCallItem object { id, content, recipient_agent_id, 4 more }`

        A request to send input to another agent.

      - `AgentResumeSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

        A request to resume a subagent.

      - `AgentWaitForSubagentsCallItem object { id, recipient_agent_ids, sender_agent_id, 3 more }`

        A request to wait for one or more subagents.

      - `AgentInterruptSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

        A request to interrupt a subagent's current turn. The subagent remains available.

      - `AgentCloseSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

        A request to close a subagent.

    - `output_index: integer`

      The index of the output item in the turn output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.turn.item.done" (default: "agent.session.turn.item.done")`

      The type of the object. Always `agent.session.turn.item.done`.

      - `"agent.session.turn.item.done"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnContentPartAddedEvent object { content_index, event_id, item_id, 6 more }`

    Emitted when an output text content part is added.

    - `content_index: integer`

      The index of the content part in the message.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item_id: string`

      The ID of the message item.

      `minLength: 0`

    - `output_index: integer`

      The index of the item in the turn output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `part: OutputText`

      The initial content part.

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.turn.content_part.added" (default: "agent.session.turn.content_part.added")`

      The type of the object. Always `agent.session.turn.content_part.added`.

      - `"agent.session.turn.content_part.added"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnContentPartDoneEvent object { content_index, event_id, item_id, 6 more }`

    Emitted when an output content part is complete.

    - `content_index: integer`

      The index of the content part in the message.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item_id: string`

      The ID of the message item.

      `minLength: 0`

    - `output_index: integer`

      The index of the item in the turn output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `part: OutputText`

      The completed content part.

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.turn.content_part.done" (default: "agent.session.turn.content_part.done")`

      The type of the object. Always `agent.session.turn.content_part.done`.

      - `"agent.session.turn.content_part.done"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnOutputTextDeltaEvent object { content_index, delta, event_id, 6 more }`

    Emitted when text is appended to an output text content part.

    - `content_index: integer`

      The index of the content part in the message.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `delta: string`

      The text that was appended.

      `minLength: 0`

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item_id: string`

      The ID of the message item.

      `minLength: 0`

    - `output_index: integer`

      The index of the item in the turn output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.turn.output_text.delta" (default: "agent.session.turn.output_text.delta")`

      The type of the object. Always `agent.session.turn.output_text.delta`.

      - `"agent.session.turn.output_text.delta"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnOutputTextDoneEvent object { content_index, event_id, item_id, 6 more }`

    Emitted when an output text content part is complete.

    - `content_index: integer`

      The index of the content part in the message.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item_id: string`

      The ID of the message item.

      `minLength: 0`

    - `output_index: integer`

      The index of the item in the turn output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `text: string`

      The complete output text.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.turn.output_text.done" (default: "agent.session.turn.output_text.done")`

      The type of the object. Always `agent.session.turn.output_text.done`.

      - `"agent.session.turn.output_text.done"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnReasoningSummaryPartAddedEvent object { event_id, item_id, output_index, 6 more }`

    Emitted when a reasoning summary content part is added.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item_id: string`

      The ID of the reasoning item.

      `minLength: 0`

    - `output_index: integer`

      The index of the item in the turn output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `part: SummaryText`

      The initial summary part.

      - `text: string`

        The reasoning summary text.

        `minLength: 0`

      - `type: "summary_text" (default: "summary_text")`

        The content type. Always `summary_text`.

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `summary_index: integer`

      The index of the summary content part.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.turn.reasoning_summary_part.added" (default: "agent.session.turn.reasoning_summary_part.added")`

      The type of the object. Always `agent.session.turn.reasoning_summary_part.added`.

      - `"agent.session.turn.reasoning_summary_part.added"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnReasoningSummaryPartDoneEvent object { event_id, item_id, output_index, 7 more }`

    Emitted when a reasoning summary part is complete.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item_id: string`

      The ID of the reasoning item.

      `minLength: 0`

    - `output_index: integer`

      The index of the item in the turn output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `part: SummaryText`

      The completed summary part.

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `status: "incomplete" or null`

      Present as `incomplete` when summary generation was interrupted.

      - `"incomplete"`

    - `summary_index: integer`

      The index of the summary part.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.turn.reasoning_summary_part.done" (default: "agent.session.turn.reasoning_summary_part.done")`

      The type of the object. Always `agent.session.turn.reasoning_summary_part.done`.

      - `"agent.session.turn.reasoning_summary_part.done"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnReasoningSummaryTextDeltaEvent object { delta, event_id, item_id, 6 more }`

    Emitted when text is appended to a reasoning summary.

    - `delta: string`

      The summary text that was appended.

      `minLength: 0`

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item_id: string`

      The ID of the reasoning item.

      `minLength: 0`

    - `output_index: integer`

      The index of the item in the turn output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `summary_index: integer`

      The index of the summary content part.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.turn.reasoning_summary_text.delta" (default: "agent.session.turn.reasoning_summary_text.delta")`

      The type of the object. Always `agent.session.turn.reasoning_summary_text.delta`.

      - `"agent.session.turn.reasoning_summary_text.delta"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

  - `AgentSessionTurnReasoningSummaryTextDoneEvent object { event_id, item_id, output_index, 6 more }`

    Emitted when a reasoning summary content part is complete.

    - `event_id: string`

      The unique ID of the event.

      `minLength: 0`

    - `item_id: string`

      The ID of the reasoning item.

      `minLength: 0`

    - `output_index: integer`

      The index of the item in the turn output.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `session_id: string`

      The ID of the session associated with the event.

      `minLength: 0`

    - `summary_index: integer`

      The index of the summary content part.

      `format: int64`, `minimum: 0`, `maximum: 4294967295`

    - `text: string`

      The complete reasoning summary text.

      `minLength: 0`

    - `turn_id: string or null`

      The ID of the turn associated with the event, when applicable.

      `minLength: 0`

    - `type: "agent.session.turn.reasoning_summary_text.done" (default: "agent.session.turn.reasoning_summary_text.done")`

      The type of the object. Always `agent.session.turn.reasoning_summary_text.done`.

      - `"agent.session.turn.reasoning_summary_text.done"`

    - `obfuscation: optional string`

      Random alphanumeric padding. Present when stream obfuscation is enabled.

      `minLength: 0`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/events \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

# Items

## List agent session items

**get** `/agents/sessions/{session_id}/items`

Lists items produced by the session's root agent, including its interactions with subagents. Each subagent has its own item history. See [inspecting agent output](/api/docs/guides/agents-api/observability).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of AgentSessionItem`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `AgentSessionMessage object { id, content, phase, 4 more }`

    A user or assistant message recorded in a session.

    - `id: string or null`

      The ID of this item, or null for legacy user messages whose ID was not recorded.

      `minLength: 0`

    - `content: array of AgentSessionMessageContent`

      The content of the message. User messages contain input text or images; assistant messages contain output text.

      `minItems: 0`, `maxItems: 2000`

      - `InputText object { text, type }`

        Text supplied by the user.

        - `text: string`

          The text supplied by the user.

          `minLength: 0`

        - `type: "input_text" (default: "input_text")`

          The type of the object. Always `input_text`.

          - `"input_text"`

      - `InputImage object { image_url, type }`

        An image supplied by the user.

        - `image_url: string`

          The URL of the image supplied by the user, which may be a base64-encoded data URL.

          `minLength: 0`

        - `type: "input_image" (default: "input_image")`

          The type of the object. Always `input_image`.

          - `"input_image"`

      - `OutputText object { text, type }`

        Text produced by the assistant.

        - `text: string`

          The text produced by the assistant.

          `minLength: 0`

        - `type: "output_text" (default: "output_text")`

          The type of the object. Always `output_text`.

          - `"output_text"`

    - `phase: "commentary" or "final_answer" or null`

      The phase of an assistant message. Null for user messages.

      - `"commentary"`

        Commentary produced while the agent works.

      - `"final_answer"`

        The agent's final answer.

    - `role: "user" or "assistant"`

      The role of the message author.

      - `"user"`

      - `"assistant"`

    - `status: AgentOutputItemStatus`

      The status of the message. User messages are always `completed`.

      - `"in_progress"`

        The item is in progress.

      - `"completed"`

        The item is complete.

      - `"incomplete"`

        The item stopped before completing.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "message" (default: "message")`

      The item type. Always `message`.

      - `"message"`

  - `AgentReasoningItem object { id, status, summary, 2 more }`

    A reasoning item produced by the agent.

    - `id: string`

      The ID of the reasoning item.

      `minLength: 0`

    - `status: AgentOutputItemStatus or null`

      The status of the reasoning item.

    - `summary: array of SummaryText`

      The reasoning summaries produced by the agent.

      `minItems: 0`, `maxItems: 2000`

      - `text: string`

        The reasoning summary text.

        `minLength: 0`

      - `type: "summary_text" (default: "summary_text")`

        The content type. Always `summary_text`.

        - `"summary_text"`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "reasoning" (default: "reasoning")`

      The item type. Always `reasoning`.

      - `"reasoning"`

  - `AgentFunctionCallItem object { id, arguments, call_id, 4 more }`

    A function call produced by the agent.

    - `id: string`

      The ID of the function call item.

      `minLength: 0`

    - `arguments: unknown`

      The arguments to pass to the function.

    - `call_id: string`

      The ID used to submit the function result.

      `minLength: 0`

    - `name: string`

      The name of the function to call.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the function call.

      - `"in_progress"`

        The call is in progress.

      - `"completed"`

        The call completed successfully.

      - `"failed"`

        The call failed.

      - `"incomplete"`

        The call stopped before completing.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "function_call" (default: "function_call")`

      The item type. Always `function_call`.

      - `"function_call"`

  - `FunctionCallOutput object { id, call_id, error, 4 more }`

    The result supplied for a function call.

    - `id: string`

      The ID of the function call output item.

      `minLength: 0`

    - `call_id: string`

      The ID of the function call that produced this output.

      `minLength: 0`

    - `error: string or null`

      The error message, if the call failed.

      `minLength: 0`

    - `output: AgentFunctionCallOutput or null`

      The function result, if the call succeeded.

      - `string`

        `minLength: 0`

      - `array of InputContent`

        `minItems: 0`, `maxItems: 2000`

        - `InputText object { text, type }`

          Text input recorded in a session item.

          - `text: string`

            The text supplied to the agent.

            `minLength: 0`

          - `type: "input_text" (default: "input_text")`

            The type of the object. Always `input_text`.

            - `"input_text"`

        - `InputImage object { image_url, type }`

          Image input recorded in a session item.

          - `image_url: string`

            The URL of the image supplied to the agent, which may be a base64-encoded data URL.

            `minLength: 0`

          - `type: "input_image" (default: "input_image")`

            The type of the object. Always `input_image`.

            - `"input_image"`

    - `status: AgentFunctionCallStatus`

      The status of the function call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "function_call_output" (default: "function_call_output")`

      The item type. Always `function_call_output`.

      - `"function_call_output"`

  - `AgentMessage object { id, content, recipient_agent_id, 3 more }`

    A message exchanged between agent threads.

    - `id: string`

      The ID of the message.

      `minLength: 0`

    - `content: array of AgentContent`

      The content exchanged between the agents.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

        - `text: string`

          The text produced by the agent.

          `minLength: 0`

        - `type: "output_text" (default: "output_text")`

          The content type. Always `output_text`.

          - `"output_text"`

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

        - `encrypted_content: string`

          The encrypted content payload.

          `minLength: 0`

        - `type: "encrypted_content" (default: "encrypted_content")`

          The content type. Always `encrypted_content`.

          - `"encrypted_content"`

    - `recipient_agent_id: string`

      The ID or name of the receiving agent.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID or name of the sending agent.

      `minLength: 0`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "agent_message" (default: "agent_message")`

      The item type. Always `agent_message`.

      - `"agent_message"`

  - `AgentMcpCallItem object { id, arguments, error, 6 more }`

    A call to a tool on an MCP server.

    - `id: string`

      The ID of the MCP call item.

      `minLength: 0`

    - `arguments: unknown`

      The arguments passed to the MCP tool.

    - `error: unknown`

      The error returned by the MCP tool, if any.

    - `name: string`

      The name of the MCP tool.

      `minLength: 0`

    - `output: unknown`

      The output returned by the MCP tool, if any.

    - `server_label: string`

      The label of the MCP server.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the MCP tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "mcp_call" (default: "mcp_call")`

      The item type. Always `mcp_call`.

      - `"mcp_call"`

  - `ComputerUseCall object { id, output, status, 3 more }`

    One execution of the platform-provided computer-use capability.

    - `id: string`

      The ID of the activity item.

      `minLength: 0`

    - `output: object { image_url, type }  or null`

      The last screenshot emitted by the model. Null when screenshot inclusion is disabled or the call emitted no screenshot.

      - `image_url: string`

        The complete JPEG image as a base64 data URL.

        `minLength: 0`

      - `type: "computer_screenshot" (default: "computer_screenshot")`

        The content type. Always `computer_screenshot`.

        - `"computer_screenshot"`

    - `status: AgentFunctionCallStatus`

      The execution status of the activity.

    - `title: string or null`

      A model-generated description of the activity, when available.

      `minLength: 0`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "computer_use_call" (default: "computer_use_call")`

      The item type. Always `computer_use_call`.

      - `"computer_use_call"`

  - `ComputerUseApprovalRequest object { id, request, request_id, 2 more }`

    A credential-free history record of the emitted login request.

    - `id: string`

      The stable history item ID.

      `minLength: 0`

    - `request: object { credential_origin, fields, options, 2 more }`

      A registered form awaiting the application's response.

      - `credential_origin: string or null`

        The registered form or frame origin where values will be entered.

        `minLength: 0`

      - `fields: array of object { id, label, required, type }`

        Controls to render. All submitted values are sensitive.

        `minItems: 0`, `maxItems: 2000`

        - `id: string`

          The field ID to submit as field_id in a fields entry.

          `minLength: 0`

        - `label: string`

          The label to display beside the control.

          `minLength: 0`

        - `required: boolean`

          Whether this control requires a nonempty value.

        - `type: string`

          The rendering type, such as email, password, or text.

          `minLength: 0`

      - `options: array of object { id, field_ids, label }`

        Sign-in methods. Empty for a plain form.

        `minItems: 0`, `maxItems: 2000`

        - `id: string`

          The option ID to submit as selected_option.

          `minLength: 0`

        - `field_ids: array of string`

          IDs from the registered fields that this method accepts.

          `minItems: 0`, `maxItems: 2000`

        - `label: string`

          The method label to display.

          `minLength: 0`

      - `reason: string or null`

        Why the agent needs the user to sign in.

        `minLength: 0`

      - `type: "browser_authentication" (default: "browser_authentication")`

        The type of the object. Always `browser_authentication`.

        - `"browser_authentication"`

    - `request_id: string`

      `minLength: 0`

    - `turn_id: string`

      `minLength: 0`

    - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

      The item type. Always computer_use_approval_request.

      - `"computer_use_approval_request"`

  - `ComputerUseApprovalRequestResult object { id, request_id, response, 2 more }`

    A credential-free record of an admitted response, not proof of completion.

    - `id: string`

      The stable history item ID.

      `minLength: 0`

    - `request_id: string`

      The registered request answered by this item.

      `minLength: 0`

    - `response: Submit { action, selected_option, type }  or Cancel { action, type }`

      The admitted response, without submitted credential values.

      - `Submit object { action, selected_option, type }`

        - `action: "submit" (default: "submit")`

          - `"submit"`

        - `selected_option: string or null`

          The chosen sign-in method, or null when no options were offered.

          `minLength: 0`

        - `type: "browser_authentication" (default: "browser_authentication")`

          - `"browser_authentication"`

      - `Cancel object { action, type }`

        - `action: "cancel" (default: "cancel")`

          - `"cancel"`

        - `type: "browser_authentication" (default: "browser_authentication")`

          - `"browser_authentication"`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "computer_use_approval_request_result" (default: "computer_use_approval_request_result")`

      - `"computer_use_approval_request_result"`

  - `AgentWebSearchCallItem object { id, action, status, 2 more }`

    A web search call produced by the agent.

    - `id: string`

      The ID of the web search call.

      `minLength: 0`

    - `action: WebSearchAction or null`

      The action performed by the web search tool.

      - `Search object { queries, query, type }`

        A search query or group of search queries.

        - `queries: array of string or null`

          The search queries, when multiple queries were used.

          `minItems: 0`, `maxItems: 2000`

        - `query: string or null`

          The search query, when a single query was used.

          `minLength: 0`

        - `type: "search" (default: "search")`

          The type of the object. Always `search`.

          - `"search"`

      - `OpenPage object { type, url }`

        Opens a web page.

        - `type: "open_page" (default: "open_page")`

          The type of the object. Always `open_page`.

          - `"open_page"`

        - `url: string or null`

          The URL of the page that was opened.

          `minLength: 0`

      - `FindInPage object { pattern, type, url }`

        Finds text within a web page.

        - `pattern: string or null`

          The text pattern that was searched for.

          `minLength: 0`

        - `type: "find_in_page" (default: "find_in_page")`

          The type of the object. Always `find_in_page`.

          - `"find_in_page"`

        - `url: string or null`

          The URL of the page that was searched.

          `minLength: 0`

      - `Other object { type }`

        Another web search action.

        - `type: "other" (default: "other")`

          The type of the object. Always `other`.

          - `"other"`

    - `status: AgentOutputItemStatus`

      The status of the web search call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "web_search_call" (default: "web_search_call")`

      The item type. Always `web_search_call`.

      - `"web_search_call"`

  - `AgentCommandExecutionItem object { id, command, cwd, 6 more }`

    A command execution produced by the agent.

    - `id: string`

      The ID of the command execution item.

      `minLength: 0`

    - `command: string`

      The command that was executed.

      `minLength: 0`

    - `cwd: string or null`

      The working directory used to execute the command.

      `minLength: 0`

    - `duration_ms: integer or null`

      The command duration in milliseconds.

      `format: int64`

    - `exit_code: integer or null`

      The process exit code, if the command completed.

      `format: int64`

    - `output: string or null`

      The command output, if available.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the command execution.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "command_execution" (default: "command_execution")`

      The item type. Always `command_execution`.

      - `"command_execution"`

  - `AgentCreateSubagentCallItem object { id, agent_id, content, 5 more }`

    A request to spawn a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `agent_id: string`

      The ID of the agent that requested the subagent.

      `minLength: 0`

    - `content: array of AgentContent`

      The task given to the spawned agent.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

    - `model: string or null`

      The model requested for the spawned agent.

      `minLength: 0`

    - `reasoning_effort: string or null`

      The reasoning effort requested for the spawned agent.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "create_subagent_call" (default: "create_subagent_call")`

      The item type. Always `create_subagent_call`.

      - `"create_subagent_call"`

  - `AgentSendSubagentInputCallItem object { id, content, recipient_agent_id, 4 more }`

    A request to send input to another agent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `content: array of AgentContent`

      The input sent to the receiving agent.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

    - `recipient_agent_id: string`

      The ID of the agent receiving the input.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent sending the input.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "send_subagent_input_call" (default: "send_subagent_input_call")`

      The item type. Always `send_subagent_input_call`.

      - `"send_subagent_input_call"`

  - `AgentResumeSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to resume a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to resume.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the resume.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "resume_subagent_call" (default: "resume_subagent_call")`

      The item type. Always `resume_subagent_call`.

      - `"resume_subagent_call"`

  - `AgentWaitForSubagentsCallItem object { id, recipient_agent_ids, sender_agent_id, 3 more }`

    A request to wait for one or more subagents.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_ids: array of string`

      The IDs of the agents to wait for.

      `minItems: 0`, `maxItems: 2000`

    - `sender_agent_id: string`

      The ID of the agent waiting for results.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "wait_for_subagents_call" (default: "wait_for_subagents_call")`

      The item type. Always `wait_for_subagents_call`.

      - `"wait_for_subagents_call"`

  - `AgentInterruptSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to interrupt a subagent's current turn. The subagent remains available.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to interrupt.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the interrupt.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "interrupt_subagent_call" (default: "interrupt_subagent_call")`

      The item type. Always `interrupt_subagent_call`.

      - `"interrupt_subagent_call"`

  - `AgentCloseSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to close a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to close.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the close.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "close_subagent_call" (default: "close_subagent_call")`

      The item type. Always `close_subagent_call`.

      - `"close_subagent_call"`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/items \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "content": [
        {
          "text": "text",
          "type": "input_text"
        }
      ],
      "phase": "commentary",
      "role": "user",
      "status": "in_progress",
      "turn_id": "turn_id",
      "type": "message"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

# Outcome Evaluations

## List evaluations

**get** `/agents/sessions/{session_id}/outcomes/{outcome_id}/evaluations`

Lists evaluations in turn order, including pending evaluations.

### Path Parameters

- `session_id: string`

  `minLength: 0`, `maxLength: 1048576`

- `outcome_id: string`

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of OutcomeEvaluation`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `id: string`

    `minLength: 0`

  - `error: object { code, message }  or null`

    - `code: string`

      `minLength: 0`

    - `message: string`

      `minLength: 0`

  - `feedback: string or null`

    `minLength: 0`

  - `iteration: integer`

    `format: int64`, `minimum: 0`, `maximum: 4294967295`

  - `outcome_id: string`

    `minLength: 0`

  - `session_id: string`

    `minLength: 0`

  - `status: "queued" or "in_progress" or "completed" or 2 more`

    - `"queued"`

    - `"in_progress"`

    - `"completed"`

    - `"interrupted"`

    - `"failed"`

  - `turn_id: string`

    `minLength: 0`

  - `usage: TokenUsage or null`

    Tokens used by this evaluation alone, or null when unavailable.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `verdict: "pass" or "needs_revision" or null`

    - `"pass"`

    - `"needs_revision"`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/outcomes/$OUTCOME_ID/evaluations \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "error": {
        "code": "code",
        "message": "message"
      },
      "feedback": "feedback",
      "iteration": 0,
      "outcome_id": "outcome_id",
      "session_id": "session_id",
      "status": "queued",
      "turn_id": "turn_id",
      "usage": {
        "input_tokens": 0,
        "input_tokens_details": {
          "cached_tokens": 0
        },
        "output_tokens": 0,
        "output_tokens_details": {
          "reasoning_tokens": 0
        },
        "total_tokens": 0
      },
      "verdict": "pass"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

## Get an evaluation

**get** `/agents/sessions/{session_id}/outcomes/{outcome_id}/evaluations/{evaluation_id}`

Returns one evaluation and its latest status.

### Path Parameters

- `session_id: string`

  `minLength: 0`, `maxLength: 1048576`

- `outcome_id: string`

  `minLength: 0`, `maxLength: 1048576`

- `evaluation_id: string`

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `OutcomeEvaluation object { id, error, feedback, 7 more }`

  - `id: string`

    `minLength: 0`

  - `error: object { code, message }  or null`

    - `code: string`

      `minLength: 0`

    - `message: string`

      `minLength: 0`

  - `feedback: string or null`

    `minLength: 0`

  - `iteration: integer`

    `format: int64`, `minimum: 0`, `maximum: 4294967295`

  - `outcome_id: string`

    `minLength: 0`

  - `session_id: string`

    `minLength: 0`

  - `status: "queued" or "in_progress" or "completed" or 2 more`

    - `"queued"`

    - `"in_progress"`

    - `"completed"`

    - `"interrupted"`

    - `"failed"`

  - `turn_id: string`

    `minLength: 0`

  - `usage: TokenUsage or null`

    Tokens used by this evaluation alone, or null when unavailable.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `verdict: "pass" or "needs_revision" or null`

    - `"pass"`

    - `"needs_revision"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/outcomes/$OUTCOME_ID/evaluations/$EVALUATION_ID \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "error": {
    "code": "code",
    "message": "message"
  },
  "feedback": "feedback",
  "iteration": 0,
  "outcome_id": "outcome_id",
  "session_id": "session_id",
  "status": "queued",
  "turn_id": "turn_id",
  "usage": {
    "input_tokens": 0,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens": 0,
    "output_tokens_details": {
      "reasoning_tokens": 0
    },
    "total_tokens": 0
  },
  "verdict": "pass"
}
```

## Domain Types

### Outcome Evaluation

- `OutcomeEvaluation object { id, error, feedback, 7 more }`

  - `id: string`

    `minLength: 0`

  - `error: object { code, message }  or null`

    - `code: string`

      `minLength: 0`

    - `message: string`

      `minLength: 0`

  - `feedback: string or null`

    `minLength: 0`

  - `iteration: integer`

    `format: int64`, `minimum: 0`, `maximum: 4294967295`

  - `outcome_id: string`

    `minLength: 0`

  - `session_id: string`

    `minLength: 0`

  - `status: "queued" or "in_progress" or "completed" or 2 more`

    - `"queued"`

    - `"in_progress"`

    - `"completed"`

    - `"interrupted"`

    - `"failed"`

  - `turn_id: string`

    `minLength: 0`

  - `usage: TokenUsage or null`

    Tokens used by this evaluation alone, or null when unavailable.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `verdict: "pass" or "needs_revision" or null`

    - `"pass"`

    - `"needs_revision"`

# Subagents

## List session subagents

**get** `/agents/sessions/{session_id}/subagents`

Lists subagents in a session, including nested and closed subagents. See [subagent workflows](/api/docs/guides/agents-api/multi-agent).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of Subagent`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `id: string`

    The ID of the subagent.

    `minLength: 0`

  - `closed_at: integer or null`

    The Unix timestamp, in seconds, when the subagent was closed. Null while active, including after resume.

    `format: int64`

  - `instructions: array of AgentContent or null`

    Initial task content, or null when unavailable. Text may contain placeholders for images or audio when only a preview is available.

    `minItems: 0`, `maxItems: 2000`

    - `OutputText object { text, type }`

      A text content part produced by the agent.

      - `text: string`

        The text produced by the agent.

        `minLength: 0`

      - `type: "output_text" (default: "output_text")`

        The content type. Always `output_text`.

        - `"output_text"`

    - `EncryptedContent object { encrypted_content, type }`

      Encrypted content exchanged between agents.

      - `encrypted_content: string`

        The encrypted content payload.

        `minLength: 0`

      - `type: "encrypted_content" (default: "encrypted_content")`

        The content type. Always `encrypted_content`.

        - `"encrypted_content"`

  - `name: string or null`

    The runner-assigned nickname, or null when unavailable.

    `minLength: 0`

  - `object: "agent.session.subagent" (default: "agent.session.subagent")`

    The object type. Always `agent.session.subagent`.

    - `"agent.session.subagent"`

  - `opened_at: integer`

    The Unix timestamp, in seconds, when the subagent was first opened. Resuming does not change it.

    `format: int64`

  - `parent_agent_id: string`

    The ID of the agent that created this subagent.

    `minLength: 0`

  - `session_id: string`

    The ID of the session that owns the subagent.

    `minLength: 0`

  - `status: "active" or "closed"`

    The current status of the subagent.

    - `"active"`

      The subagent remains available, including while idle between turns.

    - `"closed"`

      The subagent is closed.

  - `usage: optional TokenUsage or null`

    Best-effort token usage across this subagent's own turns, including turns after a resume. On list and retrieve, null means a subtotal is unavailable. Nested subagents have their own subtotals. Session usage already includes these tokens.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/subagents \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "closed_at": 0,
      "instructions": [
        {
          "text": "text",
          "type": "output_text"
        }
      ],
      "name": "name",
      "object": "agent.session.subagent",
      "opened_at": 0,
      "parent_agent_id": "parent_agent_id",
      "session_id": "session_id",
      "status": "active",
      "usage": {
        "input_tokens": 0,
        "input_tokens_details": {
          "cached_tokens": 0
        },
        "output_tokens": 0,
        "output_tokens_details": {
          "reasoning_tokens": 0
        },
        "total_tokens": 0
      }
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

## Retrieve a session subagent

**get** `/agents/sessions/{session_id}/subagents/{subagent_id}`

Retrieves a subagent belonging to this session. See [subagent workflows](/api/docs/guides/agents-api/multi-agent).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

- `subagent_id: string`

  The ID of the subagent in this session.

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `Subagent object { id, closed_at, instructions, 7 more }`

  A subagent created within a session.

  - `id: string`

    The ID of the subagent.

    `minLength: 0`

  - `closed_at: integer or null`

    The Unix timestamp, in seconds, when the subagent was closed. Null while active, including after resume.

    `format: int64`

  - `instructions: array of AgentContent or null`

    Initial task content, or null when unavailable. Text may contain placeholders for images or audio when only a preview is available.

    `minItems: 0`, `maxItems: 2000`

    - `OutputText object { text, type }`

      A text content part produced by the agent.

      - `text: string`

        The text produced by the agent.

        `minLength: 0`

      - `type: "output_text" (default: "output_text")`

        The content type. Always `output_text`.

        - `"output_text"`

    - `EncryptedContent object { encrypted_content, type }`

      Encrypted content exchanged between agents.

      - `encrypted_content: string`

        The encrypted content payload.

        `minLength: 0`

      - `type: "encrypted_content" (default: "encrypted_content")`

        The content type. Always `encrypted_content`.

        - `"encrypted_content"`

  - `name: string or null`

    The runner-assigned nickname, or null when unavailable.

    `minLength: 0`

  - `object: "agent.session.subagent" (default: "agent.session.subagent")`

    The object type. Always `agent.session.subagent`.

    - `"agent.session.subagent"`

  - `opened_at: integer`

    The Unix timestamp, in seconds, when the subagent was first opened. Resuming does not change it.

    `format: int64`

  - `parent_agent_id: string`

    The ID of the agent that created this subagent.

    `minLength: 0`

  - `session_id: string`

    The ID of the session that owns the subagent.

    `minLength: 0`

  - `status: "active" or "closed"`

    The current status of the subagent.

    - `"active"`

      The subagent remains available, including while idle between turns.

    - `"closed"`

      The subagent is closed.

  - `usage: optional TokenUsage or null`

    Best-effort token usage across this subagent's own turns, including turns after a resume. On list and retrieve, null means a subtotal is unavailable. Nested subagents have their own subtotals. Session usage already includes these tokens.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/subagents/$SUBAGENT_ID \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "closed_at": 0,
  "instructions": [
    {
      "text": "text",
      "type": "output_text"
    }
  ],
  "name": "name",
  "object": "agent.session.subagent",
  "opened_at": 0,
  "parent_agent_id": "parent_agent_id",
  "session_id": "session_id",
  "status": "active",
  "usage": {
    "input_tokens": 0,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens": 0,
    "output_tokens_details": {
      "reasoning_tokens": 0
    },
    "total_tokens": 0
  }
}
```

# Items

## List subagent items

**get** `/agents/sessions/{session_id}/subagents/{subagent_id}/items`

Lists this subagent's own items across all of its turns. See [subagent workflows](/api/docs/guides/agents-api/multi-agent).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

- `subagent_id: string`

  The ID of the subagent in this session.

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of AgentSessionItem`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `AgentSessionMessage object { id, content, phase, 4 more }`

    A user or assistant message recorded in a session.

    - `id: string or null`

      The ID of this item, or null for legacy user messages whose ID was not recorded.

      `minLength: 0`

    - `content: array of AgentSessionMessageContent`

      The content of the message. User messages contain input text or images; assistant messages contain output text.

      `minItems: 0`, `maxItems: 2000`

      - `InputText object { text, type }`

        Text supplied by the user.

        - `text: string`

          The text supplied by the user.

          `minLength: 0`

        - `type: "input_text" (default: "input_text")`

          The type of the object. Always `input_text`.

          - `"input_text"`

      - `InputImage object { image_url, type }`

        An image supplied by the user.

        - `image_url: string`

          The URL of the image supplied by the user, which may be a base64-encoded data URL.

          `minLength: 0`

        - `type: "input_image" (default: "input_image")`

          The type of the object. Always `input_image`.

          - `"input_image"`

      - `OutputText object { text, type }`

        Text produced by the assistant.

        - `text: string`

          The text produced by the assistant.

          `minLength: 0`

        - `type: "output_text" (default: "output_text")`

          The type of the object. Always `output_text`.

          - `"output_text"`

    - `phase: "commentary" or "final_answer" or null`

      The phase of an assistant message. Null for user messages.

      - `"commentary"`

        Commentary produced while the agent works.

      - `"final_answer"`

        The agent's final answer.

    - `role: "user" or "assistant"`

      The role of the message author.

      - `"user"`

      - `"assistant"`

    - `status: AgentOutputItemStatus`

      The status of the message. User messages are always `completed`.

      - `"in_progress"`

        The item is in progress.

      - `"completed"`

        The item is complete.

      - `"incomplete"`

        The item stopped before completing.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "message" (default: "message")`

      The item type. Always `message`.

      - `"message"`

  - `AgentReasoningItem object { id, status, summary, 2 more }`

    A reasoning item produced by the agent.

    - `id: string`

      The ID of the reasoning item.

      `minLength: 0`

    - `status: AgentOutputItemStatus or null`

      The status of the reasoning item.

    - `summary: array of SummaryText`

      The reasoning summaries produced by the agent.

      `minItems: 0`, `maxItems: 2000`

      - `text: string`

        The reasoning summary text.

        `minLength: 0`

      - `type: "summary_text" (default: "summary_text")`

        The content type. Always `summary_text`.

        - `"summary_text"`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "reasoning" (default: "reasoning")`

      The item type. Always `reasoning`.

      - `"reasoning"`

  - `AgentFunctionCallItem object { id, arguments, call_id, 4 more }`

    A function call produced by the agent.

    - `id: string`

      The ID of the function call item.

      `minLength: 0`

    - `arguments: unknown`

      The arguments to pass to the function.

    - `call_id: string`

      The ID used to submit the function result.

      `minLength: 0`

    - `name: string`

      The name of the function to call.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the function call.

      - `"in_progress"`

        The call is in progress.

      - `"completed"`

        The call completed successfully.

      - `"failed"`

        The call failed.

      - `"incomplete"`

        The call stopped before completing.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "function_call" (default: "function_call")`

      The item type. Always `function_call`.

      - `"function_call"`

  - `FunctionCallOutput object { id, call_id, error, 4 more }`

    The result supplied for a function call.

    - `id: string`

      The ID of the function call output item.

      `minLength: 0`

    - `call_id: string`

      The ID of the function call that produced this output.

      `minLength: 0`

    - `error: string or null`

      The error message, if the call failed.

      `minLength: 0`

    - `output: AgentFunctionCallOutput or null`

      The function result, if the call succeeded.

      - `string`

        `minLength: 0`

      - `array of InputContent`

        `minItems: 0`, `maxItems: 2000`

        - `InputText object { text, type }`

          Text input recorded in a session item.

          - `text: string`

            The text supplied to the agent.

            `minLength: 0`

          - `type: "input_text" (default: "input_text")`

            The type of the object. Always `input_text`.

            - `"input_text"`

        - `InputImage object { image_url, type }`

          Image input recorded in a session item.

          - `image_url: string`

            The URL of the image supplied to the agent, which may be a base64-encoded data URL.

            `minLength: 0`

          - `type: "input_image" (default: "input_image")`

            The type of the object. Always `input_image`.

            - `"input_image"`

    - `status: AgentFunctionCallStatus`

      The status of the function call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "function_call_output" (default: "function_call_output")`

      The item type. Always `function_call_output`.

      - `"function_call_output"`

  - `AgentMessage object { id, content, recipient_agent_id, 3 more }`

    A message exchanged between agent threads.

    - `id: string`

      The ID of the message.

      `minLength: 0`

    - `content: array of AgentContent`

      The content exchanged between the agents.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

        - `text: string`

          The text produced by the agent.

          `minLength: 0`

        - `type: "output_text" (default: "output_text")`

          The content type. Always `output_text`.

          - `"output_text"`

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

        - `encrypted_content: string`

          The encrypted content payload.

          `minLength: 0`

        - `type: "encrypted_content" (default: "encrypted_content")`

          The content type. Always `encrypted_content`.

          - `"encrypted_content"`

    - `recipient_agent_id: string`

      The ID or name of the receiving agent.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID or name of the sending agent.

      `minLength: 0`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "agent_message" (default: "agent_message")`

      The item type. Always `agent_message`.

      - `"agent_message"`

  - `AgentMcpCallItem object { id, arguments, error, 6 more }`

    A call to a tool on an MCP server.

    - `id: string`

      The ID of the MCP call item.

      `minLength: 0`

    - `arguments: unknown`

      The arguments passed to the MCP tool.

    - `error: unknown`

      The error returned by the MCP tool, if any.

    - `name: string`

      The name of the MCP tool.

      `minLength: 0`

    - `output: unknown`

      The output returned by the MCP tool, if any.

    - `server_label: string`

      The label of the MCP server.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the MCP tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "mcp_call" (default: "mcp_call")`

      The item type. Always `mcp_call`.

      - `"mcp_call"`

  - `ComputerUseCall object { id, output, status, 3 more }`

    One execution of the platform-provided computer-use capability.

    - `id: string`

      The ID of the activity item.

      `minLength: 0`

    - `output: object { image_url, type }  or null`

      The last screenshot emitted by the model. Null when screenshot inclusion is disabled or the call emitted no screenshot.

      - `image_url: string`

        The complete JPEG image as a base64 data URL.

        `minLength: 0`

      - `type: "computer_screenshot" (default: "computer_screenshot")`

        The content type. Always `computer_screenshot`.

        - `"computer_screenshot"`

    - `status: AgentFunctionCallStatus`

      The execution status of the activity.

    - `title: string or null`

      A model-generated description of the activity, when available.

      `minLength: 0`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "computer_use_call" (default: "computer_use_call")`

      The item type. Always `computer_use_call`.

      - `"computer_use_call"`

  - `ComputerUseApprovalRequest object { id, request, request_id, 2 more }`

    A credential-free history record of the emitted login request.

    - `id: string`

      The stable history item ID.

      `minLength: 0`

    - `request: object { credential_origin, fields, options, 2 more }`

      A registered form awaiting the application's response.

      - `credential_origin: string or null`

        The registered form or frame origin where values will be entered.

        `minLength: 0`

      - `fields: array of object { id, label, required, type }`

        Controls to render. All submitted values are sensitive.

        `minItems: 0`, `maxItems: 2000`

        - `id: string`

          The field ID to submit as field_id in a fields entry.

          `minLength: 0`

        - `label: string`

          The label to display beside the control.

          `minLength: 0`

        - `required: boolean`

          Whether this control requires a nonempty value.

        - `type: string`

          The rendering type, such as email, password, or text.

          `minLength: 0`

      - `options: array of object { id, field_ids, label }`

        Sign-in methods. Empty for a plain form.

        `minItems: 0`, `maxItems: 2000`

        - `id: string`

          The option ID to submit as selected_option.

          `minLength: 0`

        - `field_ids: array of string`

          IDs from the registered fields that this method accepts.

          `minItems: 0`, `maxItems: 2000`

        - `label: string`

          The method label to display.

          `minLength: 0`

      - `reason: string or null`

        Why the agent needs the user to sign in.

        `minLength: 0`

      - `type: "browser_authentication" (default: "browser_authentication")`

        The type of the object. Always `browser_authentication`.

        - `"browser_authentication"`

    - `request_id: string`

      `minLength: 0`

    - `turn_id: string`

      `minLength: 0`

    - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

      The item type. Always computer_use_approval_request.

      - `"computer_use_approval_request"`

  - `ComputerUseApprovalRequestResult object { id, request_id, response, 2 more }`

    A credential-free record of an admitted response, not proof of completion.

    - `id: string`

      The stable history item ID.

      `minLength: 0`

    - `request_id: string`

      The registered request answered by this item.

      `minLength: 0`

    - `response: Submit { action, selected_option, type }  or Cancel { action, type }`

      The admitted response, without submitted credential values.

      - `Submit object { action, selected_option, type }`

        - `action: "submit" (default: "submit")`

          - `"submit"`

        - `selected_option: string or null`

          The chosen sign-in method, or null when no options were offered.

          `minLength: 0`

        - `type: "browser_authentication" (default: "browser_authentication")`

          - `"browser_authentication"`

      - `Cancel object { action, type }`

        - `action: "cancel" (default: "cancel")`

          - `"cancel"`

        - `type: "browser_authentication" (default: "browser_authentication")`

          - `"browser_authentication"`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "computer_use_approval_request_result" (default: "computer_use_approval_request_result")`

      - `"computer_use_approval_request_result"`

  - `AgentWebSearchCallItem object { id, action, status, 2 more }`

    A web search call produced by the agent.

    - `id: string`

      The ID of the web search call.

      `minLength: 0`

    - `action: WebSearchAction or null`

      The action performed by the web search tool.

      - `Search object { queries, query, type }`

        A search query or group of search queries.

        - `queries: array of string or null`

          The search queries, when multiple queries were used.

          `minItems: 0`, `maxItems: 2000`

        - `query: string or null`

          The search query, when a single query was used.

          `minLength: 0`

        - `type: "search" (default: "search")`

          The type of the object. Always `search`.

          - `"search"`

      - `OpenPage object { type, url }`

        Opens a web page.

        - `type: "open_page" (default: "open_page")`

          The type of the object. Always `open_page`.

          - `"open_page"`

        - `url: string or null`

          The URL of the page that was opened.

          `minLength: 0`

      - `FindInPage object { pattern, type, url }`

        Finds text within a web page.

        - `pattern: string or null`

          The text pattern that was searched for.

          `minLength: 0`

        - `type: "find_in_page" (default: "find_in_page")`

          The type of the object. Always `find_in_page`.

          - `"find_in_page"`

        - `url: string or null`

          The URL of the page that was searched.

          `minLength: 0`

      - `Other object { type }`

        Another web search action.

        - `type: "other" (default: "other")`

          The type of the object. Always `other`.

          - `"other"`

    - `status: AgentOutputItemStatus`

      The status of the web search call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "web_search_call" (default: "web_search_call")`

      The item type. Always `web_search_call`.

      - `"web_search_call"`

  - `AgentCommandExecutionItem object { id, command, cwd, 6 more }`

    A command execution produced by the agent.

    - `id: string`

      The ID of the command execution item.

      `minLength: 0`

    - `command: string`

      The command that was executed.

      `minLength: 0`

    - `cwd: string or null`

      The working directory used to execute the command.

      `minLength: 0`

    - `duration_ms: integer or null`

      The command duration in milliseconds.

      `format: int64`

    - `exit_code: integer or null`

      The process exit code, if the command completed.

      `format: int64`

    - `output: string or null`

      The command output, if available.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the command execution.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "command_execution" (default: "command_execution")`

      The item type. Always `command_execution`.

      - `"command_execution"`

  - `AgentCreateSubagentCallItem object { id, agent_id, content, 5 more }`

    A request to spawn a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `agent_id: string`

      The ID of the agent that requested the subagent.

      `minLength: 0`

    - `content: array of AgentContent`

      The task given to the spawned agent.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

    - `model: string or null`

      The model requested for the spawned agent.

      `minLength: 0`

    - `reasoning_effort: string or null`

      The reasoning effort requested for the spawned agent.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "create_subagent_call" (default: "create_subagent_call")`

      The item type. Always `create_subagent_call`.

      - `"create_subagent_call"`

  - `AgentSendSubagentInputCallItem object { id, content, recipient_agent_id, 4 more }`

    A request to send input to another agent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `content: array of AgentContent`

      The input sent to the receiving agent.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

    - `recipient_agent_id: string`

      The ID of the agent receiving the input.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent sending the input.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "send_subagent_input_call" (default: "send_subagent_input_call")`

      The item type. Always `send_subagent_input_call`.

      - `"send_subagent_input_call"`

  - `AgentResumeSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to resume a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to resume.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the resume.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "resume_subagent_call" (default: "resume_subagent_call")`

      The item type. Always `resume_subagent_call`.

      - `"resume_subagent_call"`

  - `AgentWaitForSubagentsCallItem object { id, recipient_agent_ids, sender_agent_id, 3 more }`

    A request to wait for one or more subagents.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_ids: array of string`

      The IDs of the agents to wait for.

      `minItems: 0`, `maxItems: 2000`

    - `sender_agent_id: string`

      The ID of the agent waiting for results.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "wait_for_subagents_call" (default: "wait_for_subagents_call")`

      The item type. Always `wait_for_subagents_call`.

      - `"wait_for_subagents_call"`

  - `AgentInterruptSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to interrupt a subagent's current turn. The subagent remains available.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to interrupt.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the interrupt.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "interrupt_subagent_call" (default: "interrupt_subagent_call")`

      The item type. Always `interrupt_subagent_call`.

      - `"interrupt_subagent_call"`

  - `AgentCloseSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to close a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to close.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the close.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "close_subagent_call" (default: "close_subagent_call")`

      The item type. Always `close_subagent_call`.

      - `"close_subagent_call"`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/subagents/$SUBAGENT_ID/items \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "content": [
        {
          "text": "text",
          "type": "input_text"
        }
      ],
      "phase": "commentary",
      "role": "user",
      "status": "in_progress",
      "turn_id": "turn_id",
      "type": "message"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

# Turns

## List subagent turns

**get** `/agents/sessions/{session_id}/subagents/{subagent_id}/turns`

Lists all turns of this subagent, including turns after a resume. See [subagent workflows](/api/docs/guides/agents-api/multi-agent).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

- `subagent_id: string`

  The ID of the subagent in this session.

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of Turn`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `id: string`

    The ID of the turn.

    `minLength: 0`

  - `agent_id: string`

    The ID of the agent that ran the turn.

    `minLength: 0`

  - `completed_at: integer or null`

    The Unix timestamp, in seconds, when the turn reached a terminal state.

    `format: int64`

  - `created_at: integer`

    The Unix timestamp, in seconds, used to order the turn by creation time. Subagent turns use their start time, falling back to completion time or the subagent opening time when the preceding timestamps are unavailable.

    `format: int64`

  - `error: SessionTurnError or null`

    A customer-safe error. Non-null only for a failed turn.

    - `code: "context_length_exceeded" or "max_output_tokens" or "session_budget_exceeded" or 23 more`

      A stable, machine-readable failure category.

      - `"context_length_exceeded"`

        The request exceeds the model's context window.

      - `"max_output_tokens"`

        The model reached its output token limit before finishing the response.

      - `"session_budget_exceeded"`

        The session has reached its usage budget.

      - `"usage_limit_exceeded"`

        The organization has reached a usage, plan, or billing limit.

      - `"api_key_spend_limit_exceeded"`

        The API key has reached its enforced spend limit.

      - `"project_spend_limit_exceeded"`

        The project has reached its enforced spend limit.

      - `"organization_spend_limit_exceeded"`

        The organization has reached its enforced spend limit.

      - `"organization_usage_limit_exceeded"`

        The organization has reached its OpenAI-assigned usage limit.

      - `"billing_not_active"`

        Billing is not active for the account.

      - `"credit_balance_exhausted"`

        The organization has no API credits remaining.

      - `"rate_limit_exceeded"`

        The request exceeds the available rate limit.

      - `"flex_unavailable"`

        Flex processing is temporarily unavailable.

      - `"server_overloaded"`

        The model service is temporarily overloaded.

      - `"cyber_policy"`

        The request was rejected by a safety policy.

      - `"misalignment_policy_violation"`

        The request was blocked by the safety systems.

      - `"audio_input_unavailable"`

        Audio input is unavailable for the organization.

      - `"connection_failed"`

        The request could not connect to the model service.

      - `"server_error"`

        The model service encountered an unexpected error.

      - `"authentication_error"`

        The API credentials are invalid or lack the required access.

      - `"invalid_request"`

        The request contains invalid input or configuration.

      - `"resource_not_found"`

        The requested model or resource is unavailable.

      - `"sandbox_error"`

        The request could not complete in its execution environment.

      - `"executor_version_incompatible"`

        The executor must be upgraded before it can run this turn.

      - `"active_turn_not_steerable"`

        The session cannot accept additional input while a request is running.

      - `"request_timeout"`

        The request timed out before the model service responded.

      - `"internal_error"`

        An unexpected internal error prevented the session request from completing.

    - `message: string`

      A customer-safe explanation of the failure.

      `minLength: 0`

  - `object: "agent.session.turn" (default: "agent.session.turn")`

    The object type. Always `agent.session.turn`.

    - `"agent.session.turn"`

  - `session_id: string`

    The ID of the session that owns the turn.

    `minLength: 0`

  - `started_at: integer or null`

    The Unix timestamp, in seconds, when the turn started.

    `format: int64`

  - `status: "queued" or "in_progress" or "waiting" or 3 more`

    The current status of the turn.

    - `"queued"`

      The turn is waiting to start.

    - `"in_progress"`

      The turn is in progress.

    - `"waiting"`

      The turn is waiting for external input.

    - `"completed"`

      The turn completed successfully.

    - `"failed"`

      The turn failed.

    - `"cancelled"`

      The turn was cancelled.

  - `subagent_id: string or null`

    The ID of the subagent that ran the turn, if applicable.

    `minLength: 0`

  - `usage: TokenUsage or null`

    Best-effort token usage for the turn, or null if unknown. A root turn includes usage from subagent turns attributed to it. A subagent turn reports its own usage. Recorded usage may change.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `prompt_cache_options: optional object { ttl }  or null`

    Prompt cache lifetime selected when this turn started, including an inherited session TTL. Null when the turn used the model default or no TTL was recorded.

    - `ttl: "30m" or "12h"`

      - `"30m"`

      - `"12h"`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/subagents/$SUBAGENT_ID/turns \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "agent_id": "agent_id",
      "completed_at": 0,
      "created_at": 0,
      "error": {
        "code": "context_length_exceeded",
        "message": "message"
      },
      "object": "agent.session.turn",
      "session_id": "session_id",
      "started_at": 0,
      "status": "queued",
      "subagent_id": "subagent_id",
      "usage": {
        "input_tokens": 0,
        "input_tokens_details": {
          "cached_tokens": 0
        },
        "output_tokens": 0,
        "output_tokens_details": {
          "reasoning_tokens": 0
        },
        "total_tokens": 0
      },
      "prompt_cache_options": {
        "ttl": "30m"
      }
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

## Retrieve a subagent turn

**get** `/agents/sessions/{session_id}/subagents/{subagent_id}/turns/{turn_id}`

Retrieves a turn belonging to this subagent. See [subagent workflows](/api/docs/guides/agents-api/multi-agent).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

- `subagent_id: string`

  The ID of the subagent in this session.

  `minLength: 0`, `maxLength: 1048576`

- `turn_id: string`

  The ID of a turn belonging to this subagent.

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `Turn object { id, agent_id, completed_at, 9 more }`

  The canonical public representation of a session turn.

  - `id: string`

    The ID of the turn.

    `minLength: 0`

  - `agent_id: string`

    The ID of the agent that ran the turn.

    `minLength: 0`

  - `completed_at: integer or null`

    The Unix timestamp, in seconds, when the turn reached a terminal state.

    `format: int64`

  - `created_at: integer`

    The Unix timestamp, in seconds, used to order the turn by creation time. Subagent turns use their start time, falling back to completion time or the subagent opening time when the preceding timestamps are unavailable.

    `format: int64`

  - `error: SessionTurnError or null`

    A customer-safe error. Non-null only for a failed turn.

    - `code: "context_length_exceeded" or "max_output_tokens" or "session_budget_exceeded" or 23 more`

      A stable, machine-readable failure category.

      - `"context_length_exceeded"`

        The request exceeds the model's context window.

      - `"max_output_tokens"`

        The model reached its output token limit before finishing the response.

      - `"session_budget_exceeded"`

        The session has reached its usage budget.

      - `"usage_limit_exceeded"`

        The organization has reached a usage, plan, or billing limit.

      - `"api_key_spend_limit_exceeded"`

        The API key has reached its enforced spend limit.

      - `"project_spend_limit_exceeded"`

        The project has reached its enforced spend limit.

      - `"organization_spend_limit_exceeded"`

        The organization has reached its enforced spend limit.

      - `"organization_usage_limit_exceeded"`

        The organization has reached its OpenAI-assigned usage limit.

      - `"billing_not_active"`

        Billing is not active for the account.

      - `"credit_balance_exhausted"`

        The organization has no API credits remaining.

      - `"rate_limit_exceeded"`

        The request exceeds the available rate limit.

      - `"flex_unavailable"`

        Flex processing is temporarily unavailable.

      - `"server_overloaded"`

        The model service is temporarily overloaded.

      - `"cyber_policy"`

        The request was rejected by a safety policy.

      - `"misalignment_policy_violation"`

        The request was blocked by the safety systems.

      - `"audio_input_unavailable"`

        Audio input is unavailable for the organization.

      - `"connection_failed"`

        The request could not connect to the model service.

      - `"server_error"`

        The model service encountered an unexpected error.

      - `"authentication_error"`

        The API credentials are invalid or lack the required access.

      - `"invalid_request"`

        The request contains invalid input or configuration.

      - `"resource_not_found"`

        The requested model or resource is unavailable.

      - `"sandbox_error"`

        The request could not complete in its execution environment.

      - `"executor_version_incompatible"`

        The executor must be upgraded before it can run this turn.

      - `"active_turn_not_steerable"`

        The session cannot accept additional input while a request is running.

      - `"request_timeout"`

        The request timed out before the model service responded.

      - `"internal_error"`

        An unexpected internal error prevented the session request from completing.

    - `message: string`

      A customer-safe explanation of the failure.

      `minLength: 0`

  - `object: "agent.session.turn" (default: "agent.session.turn")`

    The object type. Always `agent.session.turn`.

    - `"agent.session.turn"`

  - `session_id: string`

    The ID of the session that owns the turn.

    `minLength: 0`

  - `started_at: integer or null`

    The Unix timestamp, in seconds, when the turn started.

    `format: int64`

  - `status: "queued" or "in_progress" or "waiting" or 3 more`

    The current status of the turn.

    - `"queued"`

      The turn is waiting to start.

    - `"in_progress"`

      The turn is in progress.

    - `"waiting"`

      The turn is waiting for external input.

    - `"completed"`

      The turn completed successfully.

    - `"failed"`

      The turn failed.

    - `"cancelled"`

      The turn was cancelled.

  - `subagent_id: string or null`

    The ID of the subagent that ran the turn, if applicable.

    `minLength: 0`

  - `usage: TokenUsage or null`

    Best-effort token usage for the turn, or null if unknown. A root turn includes usage from subagent turns attributed to it. A subagent turn reports its own usage. Recorded usage may change.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `prompt_cache_options: optional object { ttl }  or null`

    Prompt cache lifetime selected when this turn started, including an inherited session TTL. Null when the turn used the model default or no TTL was recorded.

    - `ttl: "30m" or "12h"`

      - `"30m"`

      - `"12h"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/subagents/$SUBAGENT_ID/turns/$TURN_ID \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "agent_id": "agent_id",
  "completed_at": 0,
  "created_at": 0,
  "error": {
    "code": "context_length_exceeded",
    "message": "message"
  },
  "object": "agent.session.turn",
  "session_id": "session_id",
  "started_at": 0,
  "status": "queued",
  "subagent_id": "subagent_id",
  "usage": {
    "input_tokens": 0,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens": 0,
    "output_tokens_details": {
      "reasoning_tokens": 0
    },
    "total_tokens": 0
  },
  "prompt_cache_options": {
    "ttl": "30m"
  }
}
```

# Items

## List subagent turn items

**get** `/agents/sessions/{session_id}/subagents/{subagent_id}/turns/{turn_id}/items`

Lists items belonging to one turn of this subagent. See [subagent workflows](/api/docs/guides/agents-api/multi-agent).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

- `subagent_id: string`

  The ID of the subagent in this session.

  `minLength: 0`, `maxLength: 1048576`

- `turn_id: string`

  The ID of a turn belonging to this subagent.

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of AgentSessionItem`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `AgentSessionMessage object { id, content, phase, 4 more }`

    A user or assistant message recorded in a session.

    - `id: string or null`

      The ID of this item, or null for legacy user messages whose ID was not recorded.

      `minLength: 0`

    - `content: array of AgentSessionMessageContent`

      The content of the message. User messages contain input text or images; assistant messages contain output text.

      `minItems: 0`, `maxItems: 2000`

      - `InputText object { text, type }`

        Text supplied by the user.

        - `text: string`

          The text supplied by the user.

          `minLength: 0`

        - `type: "input_text" (default: "input_text")`

          The type of the object. Always `input_text`.

          - `"input_text"`

      - `InputImage object { image_url, type }`

        An image supplied by the user.

        - `image_url: string`

          The URL of the image supplied by the user, which may be a base64-encoded data URL.

          `minLength: 0`

        - `type: "input_image" (default: "input_image")`

          The type of the object. Always `input_image`.

          - `"input_image"`

      - `OutputText object { text, type }`

        Text produced by the assistant.

        - `text: string`

          The text produced by the assistant.

          `minLength: 0`

        - `type: "output_text" (default: "output_text")`

          The type of the object. Always `output_text`.

          - `"output_text"`

    - `phase: "commentary" or "final_answer" or null`

      The phase of an assistant message. Null for user messages.

      - `"commentary"`

        Commentary produced while the agent works.

      - `"final_answer"`

        The agent's final answer.

    - `role: "user" or "assistant"`

      The role of the message author.

      - `"user"`

      - `"assistant"`

    - `status: AgentOutputItemStatus`

      The status of the message. User messages are always `completed`.

      - `"in_progress"`

        The item is in progress.

      - `"completed"`

        The item is complete.

      - `"incomplete"`

        The item stopped before completing.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "message" (default: "message")`

      The item type. Always `message`.

      - `"message"`

  - `AgentReasoningItem object { id, status, summary, 2 more }`

    A reasoning item produced by the agent.

    - `id: string`

      The ID of the reasoning item.

      `minLength: 0`

    - `status: AgentOutputItemStatus or null`

      The status of the reasoning item.

    - `summary: array of SummaryText`

      The reasoning summaries produced by the agent.

      `minItems: 0`, `maxItems: 2000`

      - `text: string`

        The reasoning summary text.

        `minLength: 0`

      - `type: "summary_text" (default: "summary_text")`

        The content type. Always `summary_text`.

        - `"summary_text"`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "reasoning" (default: "reasoning")`

      The item type. Always `reasoning`.

      - `"reasoning"`

  - `AgentFunctionCallItem object { id, arguments, call_id, 4 more }`

    A function call produced by the agent.

    - `id: string`

      The ID of the function call item.

      `minLength: 0`

    - `arguments: unknown`

      The arguments to pass to the function.

    - `call_id: string`

      The ID used to submit the function result.

      `minLength: 0`

    - `name: string`

      The name of the function to call.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the function call.

      - `"in_progress"`

        The call is in progress.

      - `"completed"`

        The call completed successfully.

      - `"failed"`

        The call failed.

      - `"incomplete"`

        The call stopped before completing.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "function_call" (default: "function_call")`

      The item type. Always `function_call`.

      - `"function_call"`

  - `FunctionCallOutput object { id, call_id, error, 4 more }`

    The result supplied for a function call.

    - `id: string`

      The ID of the function call output item.

      `minLength: 0`

    - `call_id: string`

      The ID of the function call that produced this output.

      `minLength: 0`

    - `error: string or null`

      The error message, if the call failed.

      `minLength: 0`

    - `output: AgentFunctionCallOutput or null`

      The function result, if the call succeeded.

      - `string`

        `minLength: 0`

      - `array of InputContent`

        `minItems: 0`, `maxItems: 2000`

        - `InputText object { text, type }`

          Text input recorded in a session item.

          - `text: string`

            The text supplied to the agent.

            `minLength: 0`

          - `type: "input_text" (default: "input_text")`

            The type of the object. Always `input_text`.

            - `"input_text"`

        - `InputImage object { image_url, type }`

          Image input recorded in a session item.

          - `image_url: string`

            The URL of the image supplied to the agent, which may be a base64-encoded data URL.

            `minLength: 0`

          - `type: "input_image" (default: "input_image")`

            The type of the object. Always `input_image`.

            - `"input_image"`

    - `status: AgentFunctionCallStatus`

      The status of the function call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "function_call_output" (default: "function_call_output")`

      The item type. Always `function_call_output`.

      - `"function_call_output"`

  - `AgentMessage object { id, content, recipient_agent_id, 3 more }`

    A message exchanged between agent threads.

    - `id: string`

      The ID of the message.

      `minLength: 0`

    - `content: array of AgentContent`

      The content exchanged between the agents.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

        - `text: string`

          The text produced by the agent.

          `minLength: 0`

        - `type: "output_text" (default: "output_text")`

          The content type. Always `output_text`.

          - `"output_text"`

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

        - `encrypted_content: string`

          The encrypted content payload.

          `minLength: 0`

        - `type: "encrypted_content" (default: "encrypted_content")`

          The content type. Always `encrypted_content`.

          - `"encrypted_content"`

    - `recipient_agent_id: string`

      The ID or name of the receiving agent.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID or name of the sending agent.

      `minLength: 0`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "agent_message" (default: "agent_message")`

      The item type. Always `agent_message`.

      - `"agent_message"`

  - `AgentMcpCallItem object { id, arguments, error, 6 more }`

    A call to a tool on an MCP server.

    - `id: string`

      The ID of the MCP call item.

      `minLength: 0`

    - `arguments: unknown`

      The arguments passed to the MCP tool.

    - `error: unknown`

      The error returned by the MCP tool, if any.

    - `name: string`

      The name of the MCP tool.

      `minLength: 0`

    - `output: unknown`

      The output returned by the MCP tool, if any.

    - `server_label: string`

      The label of the MCP server.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the MCP tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "mcp_call" (default: "mcp_call")`

      The item type. Always `mcp_call`.

      - `"mcp_call"`

  - `ComputerUseCall object { id, output, status, 3 more }`

    One execution of the platform-provided computer-use capability.

    - `id: string`

      The ID of the activity item.

      `minLength: 0`

    - `output: object { image_url, type }  or null`

      The last screenshot emitted by the model. Null when screenshot inclusion is disabled or the call emitted no screenshot.

      - `image_url: string`

        The complete JPEG image as a base64 data URL.

        `minLength: 0`

      - `type: "computer_screenshot" (default: "computer_screenshot")`

        The content type. Always `computer_screenshot`.

        - `"computer_screenshot"`

    - `status: AgentFunctionCallStatus`

      The execution status of the activity.

    - `title: string or null`

      A model-generated description of the activity, when available.

      `minLength: 0`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "computer_use_call" (default: "computer_use_call")`

      The item type. Always `computer_use_call`.

      - `"computer_use_call"`

  - `ComputerUseApprovalRequest object { id, request, request_id, 2 more }`

    A credential-free history record of the emitted login request.

    - `id: string`

      The stable history item ID.

      `minLength: 0`

    - `request: object { credential_origin, fields, options, 2 more }`

      A registered form awaiting the application's response.

      - `credential_origin: string or null`

        The registered form or frame origin where values will be entered.

        `minLength: 0`

      - `fields: array of object { id, label, required, type }`

        Controls to render. All submitted values are sensitive.

        `minItems: 0`, `maxItems: 2000`

        - `id: string`

          The field ID to submit as field_id in a fields entry.

          `minLength: 0`

        - `label: string`

          The label to display beside the control.

          `minLength: 0`

        - `required: boolean`

          Whether this control requires a nonempty value.

        - `type: string`

          The rendering type, such as email, password, or text.

          `minLength: 0`

      - `options: array of object { id, field_ids, label }`

        Sign-in methods. Empty for a plain form.

        `minItems: 0`, `maxItems: 2000`

        - `id: string`

          The option ID to submit as selected_option.

          `minLength: 0`

        - `field_ids: array of string`

          IDs from the registered fields that this method accepts.

          `minItems: 0`, `maxItems: 2000`

        - `label: string`

          The method label to display.

          `minLength: 0`

      - `reason: string or null`

        Why the agent needs the user to sign in.

        `minLength: 0`

      - `type: "browser_authentication" (default: "browser_authentication")`

        The type of the object. Always `browser_authentication`.

        - `"browser_authentication"`

    - `request_id: string`

      `minLength: 0`

    - `turn_id: string`

      `minLength: 0`

    - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

      The item type. Always computer_use_approval_request.

      - `"computer_use_approval_request"`

  - `ComputerUseApprovalRequestResult object { id, request_id, response, 2 more }`

    A credential-free record of an admitted response, not proof of completion.

    - `id: string`

      The stable history item ID.

      `minLength: 0`

    - `request_id: string`

      The registered request answered by this item.

      `minLength: 0`

    - `response: Submit { action, selected_option, type }  or Cancel { action, type }`

      The admitted response, without submitted credential values.

      - `Submit object { action, selected_option, type }`

        - `action: "submit" (default: "submit")`

          - `"submit"`

        - `selected_option: string or null`

          The chosen sign-in method, or null when no options were offered.

          `minLength: 0`

        - `type: "browser_authentication" (default: "browser_authentication")`

          - `"browser_authentication"`

      - `Cancel object { action, type }`

        - `action: "cancel" (default: "cancel")`

          - `"cancel"`

        - `type: "browser_authentication" (default: "browser_authentication")`

          - `"browser_authentication"`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "computer_use_approval_request_result" (default: "computer_use_approval_request_result")`

      - `"computer_use_approval_request_result"`

  - `AgentWebSearchCallItem object { id, action, status, 2 more }`

    A web search call produced by the agent.

    - `id: string`

      The ID of the web search call.

      `minLength: 0`

    - `action: WebSearchAction or null`

      The action performed by the web search tool.

      - `Search object { queries, query, type }`

        A search query or group of search queries.

        - `queries: array of string or null`

          The search queries, when multiple queries were used.

          `minItems: 0`, `maxItems: 2000`

        - `query: string or null`

          The search query, when a single query was used.

          `minLength: 0`

        - `type: "search" (default: "search")`

          The type of the object. Always `search`.

          - `"search"`

      - `OpenPage object { type, url }`

        Opens a web page.

        - `type: "open_page" (default: "open_page")`

          The type of the object. Always `open_page`.

          - `"open_page"`

        - `url: string or null`

          The URL of the page that was opened.

          `minLength: 0`

      - `FindInPage object { pattern, type, url }`

        Finds text within a web page.

        - `pattern: string or null`

          The text pattern that was searched for.

          `minLength: 0`

        - `type: "find_in_page" (default: "find_in_page")`

          The type of the object. Always `find_in_page`.

          - `"find_in_page"`

        - `url: string or null`

          The URL of the page that was searched.

          `minLength: 0`

      - `Other object { type }`

        Another web search action.

        - `type: "other" (default: "other")`

          The type of the object. Always `other`.

          - `"other"`

    - `status: AgentOutputItemStatus`

      The status of the web search call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "web_search_call" (default: "web_search_call")`

      The item type. Always `web_search_call`.

      - `"web_search_call"`

  - `AgentCommandExecutionItem object { id, command, cwd, 6 more }`

    A command execution produced by the agent.

    - `id: string`

      The ID of the command execution item.

      `minLength: 0`

    - `command: string`

      The command that was executed.

      `minLength: 0`

    - `cwd: string or null`

      The working directory used to execute the command.

      `minLength: 0`

    - `duration_ms: integer or null`

      The command duration in milliseconds.

      `format: int64`

    - `exit_code: integer or null`

      The process exit code, if the command completed.

      `format: int64`

    - `output: string or null`

      The command output, if available.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the command execution.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "command_execution" (default: "command_execution")`

      The item type. Always `command_execution`.

      - `"command_execution"`

  - `AgentCreateSubagentCallItem object { id, agent_id, content, 5 more }`

    A request to spawn a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `agent_id: string`

      The ID of the agent that requested the subagent.

      `minLength: 0`

    - `content: array of AgentContent`

      The task given to the spawned agent.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

    - `model: string or null`

      The model requested for the spawned agent.

      `minLength: 0`

    - `reasoning_effort: string or null`

      The reasoning effort requested for the spawned agent.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "create_subagent_call" (default: "create_subagent_call")`

      The item type. Always `create_subagent_call`.

      - `"create_subagent_call"`

  - `AgentSendSubagentInputCallItem object { id, content, recipient_agent_id, 4 more }`

    A request to send input to another agent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `content: array of AgentContent`

      The input sent to the receiving agent.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

    - `recipient_agent_id: string`

      The ID of the agent receiving the input.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent sending the input.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "send_subagent_input_call" (default: "send_subagent_input_call")`

      The item type. Always `send_subagent_input_call`.

      - `"send_subagent_input_call"`

  - `AgentResumeSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to resume a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to resume.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the resume.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "resume_subagent_call" (default: "resume_subagent_call")`

      The item type. Always `resume_subagent_call`.

      - `"resume_subagent_call"`

  - `AgentWaitForSubagentsCallItem object { id, recipient_agent_ids, sender_agent_id, 3 more }`

    A request to wait for one or more subagents.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_ids: array of string`

      The IDs of the agents to wait for.

      `minItems: 0`, `maxItems: 2000`

    - `sender_agent_id: string`

      The ID of the agent waiting for results.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "wait_for_subagents_call" (default: "wait_for_subagents_call")`

      The item type. Always `wait_for_subagents_call`.

      - `"wait_for_subagents_call"`

  - `AgentInterruptSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to interrupt a subagent's current turn. The subagent remains available.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to interrupt.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the interrupt.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "interrupt_subagent_call" (default: "interrupt_subagent_call")`

      The item type. Always `interrupt_subagent_call`.

      - `"interrupt_subagent_call"`

  - `AgentCloseSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to close a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to close.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the close.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "close_subagent_call" (default: "close_subagent_call")`

      The item type. Always `close_subagent_call`.

      - `"close_subagent_call"`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/subagents/$SUBAGENT_ID/turns/$TURN_ID/items \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "content": [
        {
          "text": "text",
          "type": "input_text"
        }
      ],
      "phase": "commentary",
      "role": "user",
      "status": "in_progress",
      "turn_id": "turn_id",
      "type": "message"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

# Traces

## List agent session traces

**get** `/agents/sessions/{session_id}/traces`

Lists published root-turn traces as OTLP JSON, ordered by turn creation time and ID. Unpublished traces are skipped. Each page returns data available when read; it does not wait for late traces. Pages may contain fewer traces than requested to fit the 16 MiB response limit. When `has_more` is true, pass `last_id` as `after` to continue. If the first trace exceeds 16 MiB before conversion or cannot fit on a page by itself, the API returns a `trace_too_large` error.

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of SessionTrace`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `id: string`

    The root turn ID. Use this ID as the pagination anchor.

    `minLength: 0`

  - `created_at: integer`

    The Unix timestamp in seconds when the root turn was created.

    `format: int64`

  - `object: "agent.session.trace" (default: "agent.session.trace")`

    The object type, which is always `agent.session.trace`.

    - `"agent.session.trace"`

  - `otlp: map[unknown]`

    An OTLP JSON ExportTraceServiceRequest containing resourceSpans. Only currently published data is returned; later trace updates are not awaited.

  - `session_id: string`

    The session that owns this trace.

    `minLength: 0`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/traces \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "created_at": 0,
      "object": "agent.session.trace",
      "otlp": {
        "foo": "bar"
      },
      "session_id": "session_id"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

## Domain Types

### Session Trace

- `SessionTrace object { id, created_at, object, 2 more }`

  - `id: string`

    The root turn ID. Use this ID as the pagination anchor.

    `minLength: 0`

  - `created_at: integer`

    The Unix timestamp in seconds when the root turn was created.

    `format: int64`

  - `object: "agent.session.trace" (default: "agent.session.trace")`

    The object type, which is always `agent.session.trace`.

    - `"agent.session.trace"`

  - `otlp: map[unknown]`

    An OTLP JSON ExportTraceServiceRequest containing resourceSpans. Only currently published data is returned; later trace updates are not awaited.

  - `session_id: string`

    The session that owns this trace.

    `minLength: 0`

# Turns

## List agent session turns

**get** `/agents/sessions/{session_id}/turns`

Lists turns by creation time and turn ID. The after cursor is exclusive in the selected order. See [session turns](/api/docs/guides/agents-api/sessions/manage#inspect-session-turns).

### Path Parameters

- `session_id: string`

  The ID of the session.

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of Turn`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `id: string`

    The ID of the turn.

    `minLength: 0`

  - `agent_id: string`

    The ID of the agent that ran the turn.

    `minLength: 0`

  - `completed_at: integer or null`

    The Unix timestamp, in seconds, when the turn reached a terminal state.

    `format: int64`

  - `created_at: integer`

    The Unix timestamp, in seconds, used to order the turn by creation time. Subagent turns use their start time, falling back to completion time or the subagent opening time when the preceding timestamps are unavailable.

    `format: int64`

  - `error: SessionTurnError or null`

    A customer-safe error. Non-null only for a failed turn.

    - `code: "context_length_exceeded" or "max_output_tokens" or "session_budget_exceeded" or 23 more`

      A stable, machine-readable failure category.

      - `"context_length_exceeded"`

        The request exceeds the model's context window.

      - `"max_output_tokens"`

        The model reached its output token limit before finishing the response.

      - `"session_budget_exceeded"`

        The session has reached its usage budget.

      - `"usage_limit_exceeded"`

        The organization has reached a usage, plan, or billing limit.

      - `"api_key_spend_limit_exceeded"`

        The API key has reached its enforced spend limit.

      - `"project_spend_limit_exceeded"`

        The project has reached its enforced spend limit.

      - `"organization_spend_limit_exceeded"`

        The organization has reached its enforced spend limit.

      - `"organization_usage_limit_exceeded"`

        The organization has reached its OpenAI-assigned usage limit.

      - `"billing_not_active"`

        Billing is not active for the account.

      - `"credit_balance_exhausted"`

        The organization has no API credits remaining.

      - `"rate_limit_exceeded"`

        The request exceeds the available rate limit.

      - `"flex_unavailable"`

        Flex processing is temporarily unavailable.

      - `"server_overloaded"`

        The model service is temporarily overloaded.

      - `"cyber_policy"`

        The request was rejected by a safety policy.

      - `"misalignment_policy_violation"`

        The request was blocked by the safety systems.

      - `"audio_input_unavailable"`

        Audio input is unavailable for the organization.

      - `"connection_failed"`

        The request could not connect to the model service.

      - `"server_error"`

        The model service encountered an unexpected error.

      - `"authentication_error"`

        The API credentials are invalid or lack the required access.

      - `"invalid_request"`

        The request contains invalid input or configuration.

      - `"resource_not_found"`

        The requested model or resource is unavailable.

      - `"sandbox_error"`

        The request could not complete in its execution environment.

      - `"executor_version_incompatible"`

        The executor must be upgraded before it can run this turn.

      - `"active_turn_not_steerable"`

        The session cannot accept additional input while a request is running.

      - `"request_timeout"`

        The request timed out before the model service responded.

      - `"internal_error"`

        An unexpected internal error prevented the session request from completing.

    - `message: string`

      A customer-safe explanation of the failure.

      `minLength: 0`

  - `object: "agent.session.turn" (default: "agent.session.turn")`

    The object type. Always `agent.session.turn`.

    - `"agent.session.turn"`

  - `session_id: string`

    The ID of the session that owns the turn.

    `minLength: 0`

  - `started_at: integer or null`

    The Unix timestamp, in seconds, when the turn started.

    `format: int64`

  - `status: "queued" or "in_progress" or "waiting" or 3 more`

    The current status of the turn.

    - `"queued"`

      The turn is waiting to start.

    - `"in_progress"`

      The turn is in progress.

    - `"waiting"`

      The turn is waiting for external input.

    - `"completed"`

      The turn completed successfully.

    - `"failed"`

      The turn failed.

    - `"cancelled"`

      The turn was cancelled.

  - `subagent_id: string or null`

    The ID of the subagent that ran the turn, if applicable.

    `minLength: 0`

  - `usage: TokenUsage or null`

    Best-effort token usage for the turn, or null if unknown. A root turn includes usage from subagent turns attributed to it. A subagent turn reports its own usage. Recorded usage may change.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `prompt_cache_options: optional object { ttl }  or null`

    Prompt cache lifetime selected when this turn started, including an inherited session TTL. Null when the turn used the model default or no TTL was recorded.

    - `ttl: "30m" or "12h"`

      - `"30m"`

      - `"12h"`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/turns \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "agent_id": "agent_id",
      "completed_at": 0,
      "created_at": 0,
      "error": {
        "code": "context_length_exceeded",
        "message": "message"
      },
      "object": "agent.session.turn",
      "session_id": "session_id",
      "started_at": 0,
      "status": "queued",
      "subagent_id": "subagent_id",
      "usage": {
        "input_tokens": 0,
        "input_tokens_details": {
          "cached_tokens": 0
        },
        "output_tokens": 0,
        "output_tokens_details": {
          "reasoning_tokens": 0
        },
        "total_tokens": 0
      },
      "prompt_cache_options": {
        "ttl": "30m"
      }
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

## Retrieve an agent session turn

**get** `/agents/sessions/{session_id}/turns/{turn_id}`

Retrieves a turn's current status, timestamps, usage, and error. Returns 404 if the turn does not belong to the session. See [session turns](/api/docs/guides/agents-api/sessions/manage#inspect-session-turns).

### Path Parameters

- `session_id: string`

  The ID of the session that owns the turn.

  `minLength: 0`, `maxLength: 1048576`

- `turn_id: string`

  The ID of the turn.

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `Turn object { id, agent_id, completed_at, 9 more }`

  The canonical public representation of a session turn.

  - `id: string`

    The ID of the turn.

    `minLength: 0`

  - `agent_id: string`

    The ID of the agent that ran the turn.

    `minLength: 0`

  - `completed_at: integer or null`

    The Unix timestamp, in seconds, when the turn reached a terminal state.

    `format: int64`

  - `created_at: integer`

    The Unix timestamp, in seconds, used to order the turn by creation time. Subagent turns use their start time, falling back to completion time or the subagent opening time when the preceding timestamps are unavailable.

    `format: int64`

  - `error: SessionTurnError or null`

    A customer-safe error. Non-null only for a failed turn.

    - `code: "context_length_exceeded" or "max_output_tokens" or "session_budget_exceeded" or 23 more`

      A stable, machine-readable failure category.

      - `"context_length_exceeded"`

        The request exceeds the model's context window.

      - `"max_output_tokens"`

        The model reached its output token limit before finishing the response.

      - `"session_budget_exceeded"`

        The session has reached its usage budget.

      - `"usage_limit_exceeded"`

        The organization has reached a usage, plan, or billing limit.

      - `"api_key_spend_limit_exceeded"`

        The API key has reached its enforced spend limit.

      - `"project_spend_limit_exceeded"`

        The project has reached its enforced spend limit.

      - `"organization_spend_limit_exceeded"`

        The organization has reached its enforced spend limit.

      - `"organization_usage_limit_exceeded"`

        The organization has reached its OpenAI-assigned usage limit.

      - `"billing_not_active"`

        Billing is not active for the account.

      - `"credit_balance_exhausted"`

        The organization has no API credits remaining.

      - `"rate_limit_exceeded"`

        The request exceeds the available rate limit.

      - `"flex_unavailable"`

        Flex processing is temporarily unavailable.

      - `"server_overloaded"`

        The model service is temporarily overloaded.

      - `"cyber_policy"`

        The request was rejected by a safety policy.

      - `"misalignment_policy_violation"`

        The request was blocked by the safety systems.

      - `"audio_input_unavailable"`

        Audio input is unavailable for the organization.

      - `"connection_failed"`

        The request could not connect to the model service.

      - `"server_error"`

        The model service encountered an unexpected error.

      - `"authentication_error"`

        The API credentials are invalid or lack the required access.

      - `"invalid_request"`

        The request contains invalid input or configuration.

      - `"resource_not_found"`

        The requested model or resource is unavailable.

      - `"sandbox_error"`

        The request could not complete in its execution environment.

      - `"executor_version_incompatible"`

        The executor must be upgraded before it can run this turn.

      - `"active_turn_not_steerable"`

        The session cannot accept additional input while a request is running.

      - `"request_timeout"`

        The request timed out before the model service responded.

      - `"internal_error"`

        An unexpected internal error prevented the session request from completing.

    - `message: string`

      A customer-safe explanation of the failure.

      `minLength: 0`

  - `object: "agent.session.turn" (default: "agent.session.turn")`

    The object type. Always `agent.session.turn`.

    - `"agent.session.turn"`

  - `session_id: string`

    The ID of the session that owns the turn.

    `minLength: 0`

  - `started_at: integer or null`

    The Unix timestamp, in seconds, when the turn started.

    `format: int64`

  - `status: "queued" or "in_progress" or "waiting" or 3 more`

    The current status of the turn.

    - `"queued"`

      The turn is waiting to start.

    - `"in_progress"`

      The turn is in progress.

    - `"waiting"`

      The turn is waiting for external input.

    - `"completed"`

      The turn completed successfully.

    - `"failed"`

      The turn failed.

    - `"cancelled"`

      The turn was cancelled.

  - `subagent_id: string or null`

    The ID of the subagent that ran the turn, if applicable.

    `minLength: 0`

  - `usage: TokenUsage or null`

    Best-effort token usage for the turn, or null if unknown. A root turn includes usage from subagent turns attributed to it. A subagent turn reports its own usage. Recorded usage may change.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `prompt_cache_options: optional object { ttl }  or null`

    Prompt cache lifetime selected when this turn started, including an inherited session TTL. Null when the turn used the model default or no TTL was recorded.

    - `ttl: "30m" or "12h"`

      - `"30m"`

      - `"12h"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/turns/$TURN_ID \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "agent_id": "agent_id",
  "completed_at": 0,
  "created_at": 0,
  "error": {
    "code": "context_length_exceeded",
    "message": "message"
  },
  "object": "agent.session.turn",
  "session_id": "session_id",
  "started_at": 0,
  "status": "queued",
  "subagent_id": "subagent_id",
  "usage": {
    "input_tokens": 0,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens": 0,
    "output_tokens_details": {
      "reasoning_tokens": 0
    },
    "total_tokens": 0
  },
  "prompt_cache_options": {
    "ttl": "30m"
  }
}
```

## Domain Types

### Turn

- `Turn object { id, agent_id, completed_at, 9 more }`

  The canonical public representation of a session turn.

  - `id: string`

    The ID of the turn.

    `minLength: 0`

  - `agent_id: string`

    The ID of the agent that ran the turn.

    `minLength: 0`

  - `completed_at: integer or null`

    The Unix timestamp, in seconds, when the turn reached a terminal state.

    `format: int64`

  - `created_at: integer`

    The Unix timestamp, in seconds, used to order the turn by creation time. Subagent turns use their start time, falling back to completion time or the subagent opening time when the preceding timestamps are unavailable.

    `format: int64`

  - `error: SessionTurnError or null`

    A customer-safe error. Non-null only for a failed turn.

    - `code: "context_length_exceeded" or "max_output_tokens" or "session_budget_exceeded" or 23 more`

      A stable, machine-readable failure category.

      - `"context_length_exceeded"`

        The request exceeds the model's context window.

      - `"max_output_tokens"`

        The model reached its output token limit before finishing the response.

      - `"session_budget_exceeded"`

        The session has reached its usage budget.

      - `"usage_limit_exceeded"`

        The organization has reached a usage, plan, or billing limit.

      - `"api_key_spend_limit_exceeded"`

        The API key has reached its enforced spend limit.

      - `"project_spend_limit_exceeded"`

        The project has reached its enforced spend limit.

      - `"organization_spend_limit_exceeded"`

        The organization has reached its enforced spend limit.

      - `"organization_usage_limit_exceeded"`

        The organization has reached its OpenAI-assigned usage limit.

      - `"billing_not_active"`

        Billing is not active for the account.

      - `"credit_balance_exhausted"`

        The organization has no API credits remaining.

      - `"rate_limit_exceeded"`

        The request exceeds the available rate limit.

      - `"flex_unavailable"`

        Flex processing is temporarily unavailable.

      - `"server_overloaded"`

        The model service is temporarily overloaded.

      - `"cyber_policy"`

        The request was rejected by a safety policy.

      - `"misalignment_policy_violation"`

        The request was blocked by the safety systems.

      - `"audio_input_unavailable"`

        Audio input is unavailable for the organization.

      - `"connection_failed"`

        The request could not connect to the model service.

      - `"server_error"`

        The model service encountered an unexpected error.

      - `"authentication_error"`

        The API credentials are invalid or lack the required access.

      - `"invalid_request"`

        The request contains invalid input or configuration.

      - `"resource_not_found"`

        The requested model or resource is unavailable.

      - `"sandbox_error"`

        The request could not complete in its execution environment.

      - `"executor_version_incompatible"`

        The executor must be upgraded before it can run this turn.

      - `"active_turn_not_steerable"`

        The session cannot accept additional input while a request is running.

      - `"request_timeout"`

        The request timed out before the model service responded.

      - `"internal_error"`

        An unexpected internal error prevented the session request from completing.

    - `message: string`

      A customer-safe explanation of the failure.

      `minLength: 0`

  - `object: "agent.session.turn" (default: "agent.session.turn")`

    The object type. Always `agent.session.turn`.

    - `"agent.session.turn"`

  - `session_id: string`

    The ID of the session that owns the turn.

    `minLength: 0`

  - `started_at: integer or null`

    The Unix timestamp, in seconds, when the turn started.

    `format: int64`

  - `status: "queued" or "in_progress" or "waiting" or 3 more`

    The current status of the turn.

    - `"queued"`

      The turn is waiting to start.

    - `"in_progress"`

      The turn is in progress.

    - `"waiting"`

      The turn is waiting for external input.

    - `"completed"`

      The turn completed successfully.

    - `"failed"`

      The turn failed.

    - `"cancelled"`

      The turn was cancelled.

  - `subagent_id: string or null`

    The ID of the subagent that ran the turn, if applicable.

    `minLength: 0`

  - `usage: TokenUsage or null`

    Best-effort token usage for the turn, or null if unknown. A root turn includes usage from subagent turns attributed to it. A subagent turn reports its own usage. Recorded usage may change.

    - `input_tokens: integer`

      The number of input tokens used by the agent.

      `format: int64`

    - `input_tokens_details: object { cached_tokens }`

      A breakdown of the agent's input token usage.

      - `cached_tokens: integer`

        The number of input tokens retrieved from the prompt cache.

        `format: int64`

    - `output_tokens: integer`

      The number of output tokens generated by the agent.

      `format: int64`

    - `output_tokens_details: object { reasoning_tokens }`

      A breakdown of the agent's output token usage.

      - `reasoning_tokens: integer`

        The number of output tokens used for reasoning.

        `format: int64`

    - `total_tokens: integer`

      The total number of input and output tokens used by the agent.

      `format: int64`

  - `prompt_cache_options: optional object { ttl }  or null`

    Prompt cache lifetime selected when this turn started, including an inherited session TTL. Null when the turn used the model default or no TTL was recorded.

    - `ttl: "30m" or "12h"`

      - `"30m"`

      - `"12h"`

# Items

## List agent session turn items

**get** `/agents/sessions/{session_id}/turns/{turn_id}/items`

Lists items belonging to one root-agent turn, including its interactions with subagents. See [inspecting agent output](/api/docs/guides/agents-api/observability).

### Path Parameters

- `session_id: string`

  The ID of the session that owns the turn.

  `minLength: 0`, `maxLength: 1048576`

- `turn_id: string`

  The ID of the turn.

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string`

  Return resources after this resource ID in the selected order.

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer (default: 20)`

  The maximum number of resources to return, between 1 and 100. Defaults to 20.

  `format: int64`, `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "desc")`

  The order in which resources are returned. Defaults to `desc`.

  - `"asc"`

    Returns resources in ascending order.

  - `"desc"`

    Returns resources in descending order.

### Returns

- `data: array of AgentSessionItem`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `AgentSessionMessage object { id, content, phase, 4 more }`

    A user or assistant message recorded in a session.

    - `id: string or null`

      The ID of this item, or null for legacy user messages whose ID was not recorded.

      `minLength: 0`

    - `content: array of AgentSessionMessageContent`

      The content of the message. User messages contain input text or images; assistant messages contain output text.

      `minItems: 0`, `maxItems: 2000`

      - `InputText object { text, type }`

        Text supplied by the user.

        - `text: string`

          The text supplied by the user.

          `minLength: 0`

        - `type: "input_text" (default: "input_text")`

          The type of the object. Always `input_text`.

          - `"input_text"`

      - `InputImage object { image_url, type }`

        An image supplied by the user.

        - `image_url: string`

          The URL of the image supplied by the user, which may be a base64-encoded data URL.

          `minLength: 0`

        - `type: "input_image" (default: "input_image")`

          The type of the object. Always `input_image`.

          - `"input_image"`

      - `OutputText object { text, type }`

        Text produced by the assistant.

        - `text: string`

          The text produced by the assistant.

          `minLength: 0`

        - `type: "output_text" (default: "output_text")`

          The type of the object. Always `output_text`.

          - `"output_text"`

    - `phase: "commentary" or "final_answer" or null`

      The phase of an assistant message. Null for user messages.

      - `"commentary"`

        Commentary produced while the agent works.

      - `"final_answer"`

        The agent's final answer.

    - `role: "user" or "assistant"`

      The role of the message author.

      - `"user"`

      - `"assistant"`

    - `status: AgentOutputItemStatus`

      The status of the message. User messages are always `completed`.

      - `"in_progress"`

        The item is in progress.

      - `"completed"`

        The item is complete.

      - `"incomplete"`

        The item stopped before completing.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "message" (default: "message")`

      The item type. Always `message`.

      - `"message"`

  - `AgentReasoningItem object { id, status, summary, 2 more }`

    A reasoning item produced by the agent.

    - `id: string`

      The ID of the reasoning item.

      `minLength: 0`

    - `status: AgentOutputItemStatus or null`

      The status of the reasoning item.

    - `summary: array of SummaryText`

      The reasoning summaries produced by the agent.

      `minItems: 0`, `maxItems: 2000`

      - `text: string`

        The reasoning summary text.

        `minLength: 0`

      - `type: "summary_text" (default: "summary_text")`

        The content type. Always `summary_text`.

        - `"summary_text"`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "reasoning" (default: "reasoning")`

      The item type. Always `reasoning`.

      - `"reasoning"`

  - `AgentFunctionCallItem object { id, arguments, call_id, 4 more }`

    A function call produced by the agent.

    - `id: string`

      The ID of the function call item.

      `minLength: 0`

    - `arguments: unknown`

      The arguments to pass to the function.

    - `call_id: string`

      The ID used to submit the function result.

      `minLength: 0`

    - `name: string`

      The name of the function to call.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the function call.

      - `"in_progress"`

        The call is in progress.

      - `"completed"`

        The call completed successfully.

      - `"failed"`

        The call failed.

      - `"incomplete"`

        The call stopped before completing.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "function_call" (default: "function_call")`

      The item type. Always `function_call`.

      - `"function_call"`

  - `FunctionCallOutput object { id, call_id, error, 4 more }`

    The result supplied for a function call.

    - `id: string`

      The ID of the function call output item.

      `minLength: 0`

    - `call_id: string`

      The ID of the function call that produced this output.

      `minLength: 0`

    - `error: string or null`

      The error message, if the call failed.

      `minLength: 0`

    - `output: AgentFunctionCallOutput or null`

      The function result, if the call succeeded.

      - `string`

        `minLength: 0`

      - `array of InputContent`

        `minItems: 0`, `maxItems: 2000`

        - `InputText object { text, type }`

          Text input recorded in a session item.

          - `text: string`

            The text supplied to the agent.

            `minLength: 0`

          - `type: "input_text" (default: "input_text")`

            The type of the object. Always `input_text`.

            - `"input_text"`

        - `InputImage object { image_url, type }`

          Image input recorded in a session item.

          - `image_url: string`

            The URL of the image supplied to the agent, which may be a base64-encoded data URL.

            `minLength: 0`

          - `type: "input_image" (default: "input_image")`

            The type of the object. Always `input_image`.

            - `"input_image"`

    - `status: AgentFunctionCallStatus`

      The status of the function call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "function_call_output" (default: "function_call_output")`

      The item type. Always `function_call_output`.

      - `"function_call_output"`

  - `AgentMessage object { id, content, recipient_agent_id, 3 more }`

    A message exchanged between agent threads.

    - `id: string`

      The ID of the message.

      `minLength: 0`

    - `content: array of AgentContent`

      The content exchanged between the agents.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

        - `text: string`

          The text produced by the agent.

          `minLength: 0`

        - `type: "output_text" (default: "output_text")`

          The content type. Always `output_text`.

          - `"output_text"`

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

        - `encrypted_content: string`

          The encrypted content payload.

          `minLength: 0`

        - `type: "encrypted_content" (default: "encrypted_content")`

          The content type. Always `encrypted_content`.

          - `"encrypted_content"`

    - `recipient_agent_id: string`

      The ID or name of the receiving agent.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID or name of the sending agent.

      `minLength: 0`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "agent_message" (default: "agent_message")`

      The item type. Always `agent_message`.

      - `"agent_message"`

  - `AgentMcpCallItem object { id, arguments, error, 6 more }`

    A call to a tool on an MCP server.

    - `id: string`

      The ID of the MCP call item.

      `minLength: 0`

    - `arguments: unknown`

      The arguments passed to the MCP tool.

    - `error: unknown`

      The error returned by the MCP tool, if any.

    - `name: string`

      The name of the MCP tool.

      `minLength: 0`

    - `output: unknown`

      The output returned by the MCP tool, if any.

    - `server_label: string`

      The label of the MCP server.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the MCP tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "mcp_call" (default: "mcp_call")`

      The item type. Always `mcp_call`.

      - `"mcp_call"`

  - `ComputerUseCall object { id, output, status, 3 more }`

    One execution of the platform-provided computer-use capability.

    - `id: string`

      The ID of the activity item.

      `minLength: 0`

    - `output: object { image_url, type }  or null`

      The last screenshot emitted by the model. Null when screenshot inclusion is disabled or the call emitted no screenshot.

      - `image_url: string`

        The complete JPEG image as a base64 data URL.

        `minLength: 0`

      - `type: "computer_screenshot" (default: "computer_screenshot")`

        The content type. Always `computer_screenshot`.

        - `"computer_screenshot"`

    - `status: AgentFunctionCallStatus`

      The execution status of the activity.

    - `title: string or null`

      A model-generated description of the activity, when available.

      `minLength: 0`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "computer_use_call" (default: "computer_use_call")`

      The item type. Always `computer_use_call`.

      - `"computer_use_call"`

  - `ComputerUseApprovalRequest object { id, request, request_id, 2 more }`

    A credential-free history record of the emitted login request.

    - `id: string`

      The stable history item ID.

      `minLength: 0`

    - `request: object { credential_origin, fields, options, 2 more }`

      A registered form awaiting the application's response.

      - `credential_origin: string or null`

        The registered form or frame origin where values will be entered.

        `minLength: 0`

      - `fields: array of object { id, label, required, type }`

        Controls to render. All submitted values are sensitive.

        `minItems: 0`, `maxItems: 2000`

        - `id: string`

          The field ID to submit as field_id in a fields entry.

          `minLength: 0`

        - `label: string`

          The label to display beside the control.

          `minLength: 0`

        - `required: boolean`

          Whether this control requires a nonempty value.

        - `type: string`

          The rendering type, such as email, password, or text.

          `minLength: 0`

      - `options: array of object { id, field_ids, label }`

        Sign-in methods. Empty for a plain form.

        `minItems: 0`, `maxItems: 2000`

        - `id: string`

          The option ID to submit as selected_option.

          `minLength: 0`

        - `field_ids: array of string`

          IDs from the registered fields that this method accepts.

          `minItems: 0`, `maxItems: 2000`

        - `label: string`

          The method label to display.

          `minLength: 0`

      - `reason: string or null`

        Why the agent needs the user to sign in.

        `minLength: 0`

      - `type: "browser_authentication" (default: "browser_authentication")`

        The type of the object. Always `browser_authentication`.

        - `"browser_authentication"`

    - `request_id: string`

      `minLength: 0`

    - `turn_id: string`

      `minLength: 0`

    - `type: "computer_use_approval_request" (default: "computer_use_approval_request")`

      The item type. Always computer_use_approval_request.

      - `"computer_use_approval_request"`

  - `ComputerUseApprovalRequestResult object { id, request_id, response, 2 more }`

    A credential-free record of an admitted response, not proof of completion.

    - `id: string`

      The stable history item ID.

      `minLength: 0`

    - `request_id: string`

      The registered request answered by this item.

      `minLength: 0`

    - `response: Submit { action, selected_option, type }  or Cancel { action, type }`

      The admitted response, without submitted credential values.

      - `Submit object { action, selected_option, type }`

        - `action: "submit" (default: "submit")`

          - `"submit"`

        - `selected_option: string or null`

          The chosen sign-in method, or null when no options were offered.

          `minLength: 0`

        - `type: "browser_authentication" (default: "browser_authentication")`

          - `"browser_authentication"`

      - `Cancel object { action, type }`

        - `action: "cancel" (default: "cancel")`

          - `"cancel"`

        - `type: "browser_authentication" (default: "browser_authentication")`

          - `"browser_authentication"`

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "computer_use_approval_request_result" (default: "computer_use_approval_request_result")`

      - `"computer_use_approval_request_result"`

  - `AgentWebSearchCallItem object { id, action, status, 2 more }`

    A web search call produced by the agent.

    - `id: string`

      The ID of the web search call.

      `minLength: 0`

    - `action: WebSearchAction or null`

      The action performed by the web search tool.

      - `Search object { queries, query, type }`

        A search query or group of search queries.

        - `queries: array of string or null`

          The search queries, when multiple queries were used.

          `minItems: 0`, `maxItems: 2000`

        - `query: string or null`

          The search query, when a single query was used.

          `minLength: 0`

        - `type: "search" (default: "search")`

          The type of the object. Always `search`.

          - `"search"`

      - `OpenPage object { type, url }`

        Opens a web page.

        - `type: "open_page" (default: "open_page")`

          The type of the object. Always `open_page`.

          - `"open_page"`

        - `url: string or null`

          The URL of the page that was opened.

          `minLength: 0`

      - `FindInPage object { pattern, type, url }`

        Finds text within a web page.

        - `pattern: string or null`

          The text pattern that was searched for.

          `minLength: 0`

        - `type: "find_in_page" (default: "find_in_page")`

          The type of the object. Always `find_in_page`.

          - `"find_in_page"`

        - `url: string or null`

          The URL of the page that was searched.

          `minLength: 0`

      - `Other object { type }`

        Another web search action.

        - `type: "other" (default: "other")`

          The type of the object. Always `other`.

          - `"other"`

    - `status: AgentOutputItemStatus`

      The status of the web search call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "web_search_call" (default: "web_search_call")`

      The item type. Always `web_search_call`.

      - `"web_search_call"`

  - `AgentCommandExecutionItem object { id, command, cwd, 6 more }`

    A command execution produced by the agent.

    - `id: string`

      The ID of the command execution item.

      `minLength: 0`

    - `command: string`

      The command that was executed.

      `minLength: 0`

    - `cwd: string or null`

      The working directory used to execute the command.

      `minLength: 0`

    - `duration_ms: integer or null`

      The command duration in milliseconds.

      `format: int64`

    - `exit_code: integer or null`

      The process exit code, if the command completed.

      `format: int64`

    - `output: string or null`

      The command output, if available.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the command execution.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "command_execution" (default: "command_execution")`

      The item type. Always `command_execution`.

      - `"command_execution"`

  - `AgentCreateSubagentCallItem object { id, agent_id, content, 5 more }`

    A request to spawn a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `agent_id: string`

      The ID of the agent that requested the subagent.

      `minLength: 0`

    - `content: array of AgentContent`

      The task given to the spawned agent.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

    - `model: string or null`

      The model requested for the spawned agent.

      `minLength: 0`

    - `reasoning_effort: string or null`

      The reasoning effort requested for the spawned agent.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "create_subagent_call" (default: "create_subagent_call")`

      The item type. Always `create_subagent_call`.

      - `"create_subagent_call"`

  - `AgentSendSubagentInputCallItem object { id, content, recipient_agent_id, 4 more }`

    A request to send input to another agent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `content: array of AgentContent`

      The input sent to the receiving agent.

      `minItems: 0`, `maxItems: 2000`

      - `OutputText object { text, type }`

        A text content part produced by the agent.

      - `EncryptedContent object { encrypted_content, type }`

        Encrypted content exchanged between agents.

    - `recipient_agent_id: string`

      The ID of the agent receiving the input.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent sending the input.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "send_subagent_input_call" (default: "send_subagent_input_call")`

      The item type. Always `send_subagent_input_call`.

      - `"send_subagent_input_call"`

  - `AgentResumeSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to resume a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to resume.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the resume.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "resume_subagent_call" (default: "resume_subagent_call")`

      The item type. Always `resume_subagent_call`.

      - `"resume_subagent_call"`

  - `AgentWaitForSubagentsCallItem object { id, recipient_agent_ids, sender_agent_id, 3 more }`

    A request to wait for one or more subagents.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_ids: array of string`

      The IDs of the agents to wait for.

      `minItems: 0`, `maxItems: 2000`

    - `sender_agent_id: string`

      The ID of the agent waiting for results.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "wait_for_subagents_call" (default: "wait_for_subagents_call")`

      The item type. Always `wait_for_subagents_call`.

      - `"wait_for_subagents_call"`

  - `AgentInterruptSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to interrupt a subagent's current turn. The subagent remains available.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to interrupt.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the interrupt.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "interrupt_subagent_call" (default: "interrupt_subagent_call")`

      The item type. Always `interrupt_subagent_call`.

      - `"interrupt_subagent_call"`

  - `AgentCloseSubagentCallItem object { id, recipient_agent_id, sender_agent_id, 3 more }`

    A request to close a subagent.

    - `id: string`

      The ID of the tool call item.

      `minLength: 0`

    - `recipient_agent_id: string`

      The ID of the agent to close.

      `minLength: 0`

    - `sender_agent_id: string`

      The ID of the agent requesting the close.

      `minLength: 0`

    - `status: AgentFunctionCallStatus`

      The status of the tool call.

    - `turn_id: string`

      The ID of the turn that contains this item.

      `minLength: 0`

    - `type: "close_subagent_call" (default: "close_subagent_call")`

      The item type. Always `close_subagent_call`.

      - `"close_subagent_call"`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/sessions/$SESSION_ID/turns/$TURN_ID/items \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "content": [
        {
          "text": "text",
          "type": "input_text"
        }
      ],
      "phase": "commentary",
      "role": "user",
      "status": "in_progress",
      "turn_id": "turn_id",
      "type": "message"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```
