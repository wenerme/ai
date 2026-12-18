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
