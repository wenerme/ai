# Configuring Agents

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

An agent configuration defines how the agent behaves. Start with a [prebuilt agent](#start-with-a-prebuilt-agent), define your own when you create a session, or [save a configuration for reuse](#reuse-an-agent-across-sessions). Each session keeps its own conversation.

For a [customer support chat](https://developers.openai.com/api/docs/guides/agents-api/quickstart.md), put the lookup instructions in `agent.instructions` and the function definition in `agent.tools`. Send the customer's question as `input`. On the next turn, send only the new question to the same session.

## Define the agent's behavior

Start with the model and instructions, then add the tools and controls your task needs:

- **Model:** Which model does the work.
- **Instructions:** What the agent should do and how it should behave.
- **Tools:** What actions the agent can take, such as searching the web or calling your functions.
- **Reasoning and output:** How much reasoning the model uses and the format and detail of its responses.

Pass these settings in `agent` when you create a session. This example supplies a model, instructions, and the first user message:

Configure an agent for one session

```typescript
import OpenAI from "openai";
const client = new OpenAI();

const session = await client.beta.agents.sessions.create({
  agent: {
    model: "gpt-6-astra",
    instructions: "Answer the user clearly and concisely.",
  },
  environment: {
    type: "none",
  },
  input: [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text: "What can you help with?",
        },
      ],
    },
  ],
});

console.log(session);
```

```python
from openai import OpenAI

client = OpenAI()

session = client.beta.agents.sessions.create(
    agent={
        "model": "gpt-6-astra",
        "instructions": "Answer the user clearly and concisely.",
    },
    environment={"type": "none"},
    input=[
        {
            "role": "user",
            "content": [{"type": "input_text", "text": "What can you help with?"}],
        }
    ],
)
print(session.to_json())
```

```go
import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
)

ctx := context.Background()
client := openai.NewClient()
result, err := client.Beta.Agents.Sessions.New(ctx,
	openai.BetaAgentSessionNewParams{
		Agent: openai.BetaAgentSessionNewParamsAgent{
			Model:        openai.String("gpt-6-astra"),
			Instructions: openai.String("Answer the user clearly and concisely."),
		},
		Environment: openai.EnvironmentParamUnion{OfParamNone: &openai.EnvironmentParamNone{}},
		Input: openai.BetaAgentSessionNewParamsInputUnion{
			OfArrayOfInputMessages: []openai.AgentSessionInputMessageParam{
				{
					Content: []openai.InputContentParamUnion{
						{
							OfParamInputText: &openai.InputContentParamInputText{Text: "What can you help with?"},
						},
					},
				},
			},
		},
	})
if err != nil {
	panic(err)
}
fmt.Println(result)
```

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.agents.sessions.SessionCreateParams;

OpenAIClient client = OpenAIOkHttpClient.fromEnv();
var result =
    client
        .beta()
        .agents()
        .sessions()
        .create(
            SessionCreateParams.builder()
                .agent(
                    SessionCreateParams.Agent.builder()
                        .model("gpt-6-astra")
                        .instructions("Answer the user clearly and concisely.")
                        .build())
                .environmentNone()
                .input("What can you help with?")
                .build());
System.out.println(result);
```

```ruby
require "openai"

client = OpenAI::Client.new
result = client.beta.agents.sessions.create(
  agent: {
    model: "gpt-6-astra",
    instructions: "Answer the user clearly and concisely."
  },
  environment: { type: "none" },
  input: [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text: "What can you help with?"
        }
      ]
    }
  ]
)
puts result
```


For configuration fields and values, see the [`agent` parameter in Create a session](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/methods/create#%28resource%29%20beta.agents.sessions%20%3E%20%28method%29%20create%20%3E%20%28params%29%200.non_streaming%20%3E%20%28param%29%20agent%20%3E%20%28schema%29). For setup, see [Functions](https://developers.openai.com/api/docs/guides/agents-api/tools/functions.md), [Computer use](https://developers.openai.com/api/docs/guides/agents-api/tools/computer-use.md), [MCP connections](https://developers.openai.com/api/docs/guides/agents-api/tools/mcp.md), or [Multi-agent delegation](https://developers.openai.com/api/docs/guides/agents-api/multi-agent.md).

### Choose a model

Set `agent.model` to a model your project can access. The Agents API supports these GPT-6 models, among others.

| Family  | Model IDs                                                                                                                             |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| GPT-6.3 | [`gpt-6.3-astra`](https://developers.openai.com/api/docs/models/gpt-6.3-astra)                                                                                     |
| GPT-6.2 | [`gpt-6.2-astra`](https://developers.openai.com/api/docs/models/gpt-6.2-astra), [`gpt-6.2-sol`](https://developers.openai.com/api/docs/models/gpt-6.2-sol)                                      |
| GPT-6.1 | [`gpt-6.1-sol`](https://developers.openai.com/api/docs/models/gpt-6.1-sol), [`gpt-6.1-terra`](https://developers.openai.com/api/docs/models/gpt-6.1-terra)                                      |
| GPT-6   | [`gpt-6-astra`](https://developers.openai.com/api/docs/models/gpt-6-astra), [`gpt-6-sol`](https://developers.openai.com/api/docs/models/gpt-6-sol), [`gpt-6-luna`](https://developers.openai.com/api/docs/models/gpt-6-luna) |

Check the model picker when you [configure an agent in the dashboard](https://platform.openai.com/agents/new). Compare [model capabilities](https://developers.openai.com/api/docs/models) before choosing tools, reasoning effort, or an output format. [Daybreak](#use-daybreak-in-a-session) requires separate approval.

### Set instructions and output

The managed harness appends `agent.instructions` to its base instructions. Use this field for your task, voice, and constraints. The API doesn't expose a switch to remove the base instructions or a fixed token count for them. Inspect [recorded instructions](https://developers.openai.com/api/docs/guides/agents-api/tracing.md#agent) in a trace when available. To measure total input, including tools and conversation history, check [turn usage](https://developers.openai.com/api/docs/guides/agents-api/observability.md#understand-token-usage).

For a JSON response that follows a schema, set `agent.text.format.type` to `json_schema` and put the JSON Schema directly in `agent.text.format.schema`. See [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs.md) for schema design guidance.

Read fields by name. In the Agents API, keys can appear in alphabetical order even if you supplied the schema in a different order. If one step depends on another, ask for the first result in one turn and use it in a follow-up. For an ordered list of results, use an array.

### Configuration size

Keep the combined size of your instructions and tool configuration below 4 MiB (4,194,304 bytes), leaving a little room for Agents API metadata. If session startup fails because this configuration is too large, create a new session with smaller instructions and tool configuration.

Files uploaded to the environment follow separate [file limits](https://developers.openai.com/api/docs/guides/agents-api/environments/files.md#file-limits).

## Start with a prebuilt agent

A prebuilt agent combines a model, instructions, and read-only GitHub tools for a workflow we use at OpenAI. Choose an agent based on the question you want to answer.

- Use the [code review agent](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/code-review.md) to find regressions in a pull request. Supply the PR URL, merge base, base tip, head, and changed-file count.
- Use the [CI diagnosis agent](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/ci-diagnosis.md) to investigate a failed GitHub Actions run. Supply the repository and run ID so the agent can fetch job logs and compare earlier runs.
- Use the [security review agent](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/security-review.md) to find security regressions a PR introduces or exposes. Supply the diff, the SHA of each revision, and the paths the agent may read.

### Customize a prebuilt agent

You can't edit the saved prebuilt configuration. To [override settings for one session](#override-settings-for-one-session), pass `agent` alongside `agent_id`. Omitted settings keep their defaults.

- **Delegate independent checks.** Set `agent.multi_agent.enabled` to `true` and use `agent.multi_agent.max_concurrent_subagents` to limit parallel work. See [Customize the review](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/code-review.md#customize-the-review).
- **Adjust reasoning or change models.** Set `agent.reasoning.effort` to `"medium"` for a simpler task, or set `agent.model` to a [supported model](#choose-a-model).
- **Focus the review.** Put a question in `input` to preserve the prebuilt instructions. Setting `agent.instructions` replaces them. Setting `agent.tools` replaces the entire tool list, including the GitHub tools.

To try a task without GitHub, [define your own agent](#define-the-agents-behavior) with instructions and evidence you supply and no GitHub tools. Omitting `vault_ids` alone leaves the prebuilt agent's required GitHub connection in place.

## Reuse an agent across sessions

Save an agent to reuse its configuration across sessions. [Create it once](https://developers.openai.com/api/reference/resources/beta/subresources/agents/methods/create), then pass its ID as `agent_id` when starting each session:

Reuse an agent

```typescript
import OpenAI from "openai";

const client = new OpenAI();
const agent = await client.beta.agents.create({
  model: "gpt-6-astra",
  instructions: "Answer technical questions accurately.",
  reasoning: {
    summary: "auto",
  },
});
const session = await client.beta.agents.sessions.create({
  agent_id: agent.id,
  environment: { type: "none" },
  input: "Explain how an agent connects to an MCP server.",
});
console.log(session);
```

```python
from openai import OpenAI

client = OpenAI()
agent = client.beta.agents.create(
    model="gpt-6-astra",
    instructions="Answer technical questions accurately.",
    reasoning={"summary": "auto"},
    timeout=360,
)
session = client.beta.agents.sessions.create(
    agent_id=agent.id,
    environment={"type": "none"},
    input="Explain how an agent connects to an MCP server.",
)
print(session.to_json())
```

```go
import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
)

ctx := context.Background()
client := openai.NewClient()
agent, err := client.Beta.Agents.New(ctx,
	openai.BetaAgentNewParams{
		Model:        "gpt-6-astra",
		Instructions: openai.String("Answer technical questions accurately."),
		Reasoning:    openai.AgentReasoningParam{Summary: "auto"},
	})
if err != nil {
	panic(err)
}
result, err := client.Beta.Agents.Sessions.New(ctx,
	openai.BetaAgentSessionNewParams{
		AgentID:     openai.String(agent.ID),
		Environment: openai.EnvironmentParamUnion{OfParamNone: &openai.EnvironmentParamNone{}},
		Input:       openai.BetaAgentSessionNewParamsInputUnion{OfString: openai.String("Explain how an agent connects to an MCP server.")},
	})
if err != nil {
	panic(err)
}
fmt.Println(result)
```

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.agents.AgentCreateParams;
import com.openai.models.beta.agents.AgentReasoningParam;
import com.openai.models.beta.agents.sessions.SessionCreateParams;

OpenAIClient client = OpenAIOkHttpClient.fromEnv();
var agent =
    client
        .beta()
        .agents()
        .create(
            AgentCreateParams.builder()
                .model("gpt-6-astra")
                .instructions("Answer technical questions accurately.")
                .reasoning(
                    AgentReasoningParam.builder()
                        .summary(AgentReasoningParam.Summary.of("auto"))
                        .build())
                .build());
var result =
    client
        .beta()
        .agents()
        .sessions()
        .create(
            SessionCreateParams.builder()
                .agentId(agent.id())
                .environmentNone()
                .input("Explain how an agent connects to an MCP server.")
                .build());
System.out.println(result);
```

```ruby
require "openai"

client = OpenAI::Client.new
agent = client.beta.agents.create(
  model: "gpt-6-astra",
  instructions: "Answer technical questions accurately.",
  reasoning: { summary: "auto" }
)
result = client.beta.agents.sessions.create(
  agent_id: agent.id,
  environment: { type: "none" },
  input: "Explain how an agent connects to an MCP server."
)
puts result
```


Each session has its own conversation and work. To share notes or conversation history across sessions, attach [memory and history stores](https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history.md). You can [list](https://developers.openai.com/api/reference/resources/beta/subresources/agents/methods/list), [retrieve](https://developers.openai.com/api/reference/resources/beta/subresources/agents/methods/retrieve), [update](https://developers.openai.com/api/reference/resources/beta/subresources/agents/methods/update), or [delete](https://developers.openai.com/api/reference/resources/beta/subresources/agents/methods/delete) saved agents. Credentials stay in [vaults](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults.md), separate from the saved configuration.

## Update a saved agent

Saved-agent updates apply only to new sessions. Each session copies the saved configuration when you create it and keeps those settings for later turns. To change an existing session, [update its settings](#update-settings-for-an-existing-session).

When updating a saved agent:

- Omitted fields keep their saved values. Changing only `model` preserves `reasoning`, `service_tier`, and `text`.
- Supplied objects replace the whole field. Supplying `reasoning` with only `effort` also clears the saved `summary`.
- `null` resets fields that accept it. For example, `reasoning: null` restores the model's default effort.

Change or reset any settings the new model does not support in the same request.

## Override settings for one session

Include both `agent_id` and `agent` when creating a session to customize a saved agent's configuration. The session copies omitted settings, including the model, from the saved agent at creation time.

Replace the illustrative `agent_123` value with the saved agent's ID before running this example:

Override an agent for one session

```typescript
// Replace the illustrative IDs and URLs below with your own resource values.
import OpenAI from "openai";
const client = new OpenAI();

const agentId = "agent_123";
const session = await client.beta.agents.sessions.create({
  agent_id: agentId,
  agent: {
    instructions: "Answer this question in one concise paragraph.",
  },
  environment: {
    type: "none",
  },
  input: [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text: "Explain how an agent connects to an MCP server.",
        },
      ],
    },
  ],
});

console.log(session);
```

```python
# Replace the illustrative IDs and URLs below with your own resource values.
from openai import OpenAI

client = OpenAI()

agent_id = "agent_123"
session = client.beta.agents.sessions.create(
    agent_id=agent_id,
    agent={"instructions": "Answer this question in one concise paragraph."},
    environment={"type": "none"},
    input=[
        {
            "role": "user",
            "content": [
                {
                    "type": "input_text",
                    "text": "Explain how an agent connects to an MCP server.",
                }
            ],
        }
    ],
)
print(session.to_json())
```

```go
// Replace the illustrative IDs and URLs below with your own resource values.
import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
)

ctx := context.Background()
client := openai.NewClient()
result, err := client.Beta.Agents.Sessions.New(ctx,
	openai.BetaAgentSessionNewParams{
		AgentID:     openai.String("agent_123"),
		Agent:       openai.BetaAgentSessionNewParamsAgent{Instructions: openai.String("Answer this question in one concise paragraph.")},
		Environment: openai.EnvironmentParamUnion{OfParamNone: &openai.EnvironmentParamNone{}},
		Input: openai.BetaAgentSessionNewParamsInputUnion{
			OfArrayOfInputMessages: []openai.AgentSessionInputMessageParam{
				{
					Content: []openai.InputContentParamUnion{
						{
							OfParamInputText: &openai.InputContentParamInputText{Text: "Explain how an agent connects to an MCP server."},
						},
					},
				},
			},
		},
	})
if err != nil {
	panic(err)
}
fmt.Println(result)
```

```java
// Replace the illustrative IDs and URLs below with your own resource values.
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.agents.sessions.SessionCreateParams;

OpenAIClient client = OpenAIOkHttpClient.fromEnv();
var result =
    client
        .beta()
        .agents()
        .sessions()
        .create(
            SessionCreateParams.builder()
                .agentId("agent_123")
                .agent(
                    SessionCreateParams.Agent.builder()
                        .instructions("Answer this question in one concise paragraph.")
                        .build())
                .environmentNone()
                .input("Explain how an agent connects to an MCP server.")
                .build());
System.out.println(result);
```

```ruby
# Replace the illustrative IDs and URLs below with your own resource values.
require "openai"

client = OpenAI::Client.new
result = client.beta.agents.sessions.create(
  agent_id: "agent_123",
  agent: { instructions: "Answer this question in one concise paragraph." },
  environment: { type: "none" },
  input: [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text: "Explain how an agent connects to an MCP server."
        }
      ]
    }
  ]
)
puts result
```


Overrides apply only to that session. They do not change the saved agent or other sessions. Supplied objects and arrays replace the entire field rather than merging with the saved value. For example, supplying `tools` replaces the saved tool list.

See the [Create session reference](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/methods/create) for request fields.

## Update settings for an existing session

Send `POST /v1/agents/sessions/{session_id}` with an `agent` object to change `tools`, `model`, `reasoning.effort`, or `service_tier` for one session. These settings are available in the beta and GA API contracts. You can update `metadata` in the same request.

Model, reasoning effort, and service tier changes apply to new turns started by messages sent after the update completes. Messages already in flight can use the previous settings. An active turn keeps those settings, including when you send a steering message. The session keeps its conversation history. The selected model must support the resulting settings, or the update fails.

- The `agent` and `reasoning` objects merge supplied fields into the current settings. Omitted fields stay unchanged, including reasoning summary. Changing only `model` preserves the session's reasoning effort and service tier.
- `tools` replaces the full tool list. Functions and MCP servers change on the next model call. Built-in tools change by the next turn. Omit `tools` to preserve the current tools, or pass `null` or `[]` to clear them.
- `reasoning.effort: null` resets effort to the selected model's default.
- `service_tier: null` restores automatic tier selection.
- A model must remain set, so you cannot supply `model: null`. The `agent` and `reasoning` objects also reject `null`.
- `metadata` replaces the full map. Omit it to preserve metadata, or pass `null` or `{}` to clear it.

For example, this request changes reasoning effort and lets the API select the service tier automatically:

```json
{
  "agent": {
    "reasoning": { "effort": "low" },
    "service_tier": null
  }
}
```

Updating a session does not change the saved agent or other sessions. Later saved-agent updates do not change the session.

You cannot update `reasoning.summary`, `text`, `instructions`, or `multi_agent` through this endpoint. Create a new session to change those settings. See the [Update session reference](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/methods/update) for request fields.

## Use Daybreak in a session

The Agents API supports Daybreak Blue and Daybreak Red. Your API organization needs [Daybreak approval](https://developers.openai.com/api/docs/guides/daybreak.md). Use an API key from a project in that organization with the required program enabled. The project must also have access to your [chosen model](https://developers.openai.com/api/docs/guides/daybreak.md#choose-the-model-and-access-program).

When you [create a session](https://developers.openai.com/api/docs/guides/agents-api/quickstart.md#run-a-script-in-a-sandbox), include the fields for your program in the request body.

**Daybreak Blue**

```json
{
  "agent": { "model": "gpt-6-sol" },
  "access_programs": { "cyber": "daybreak_blue" }
}
```

**Daybreak Red**

```json
{
  "agent": { "model": "gpt-5.6-cyber" },
  "access_programs": { "cyber": "daybreak_red" }
}
```

## Automatic action review

Set the session-level `review` field to `"auto_review"` to automatically review supported approval requests. Set it alongside `agent` or `agent_id`, rather than inside the agent configuration. If you omit `review` when creating a session, the value defaults to `"none"`.

Automatic review also changes execution permissions. Check the [environment prerequisites](https://developers.openai.com/api/docs/guides/agents-api/sessions/approvals.md#prepare-the-execution-environment) before enabling it.

You can update `review` when the main task is idle and input submission has settled. Subsequent execution and recovery use the new setting. A request to change the mode before those conditions are met returns `409 Conflict` and applies no changes. Use a project with automatic review enabled and a session that supports it. See [Automatic review](https://developers.openai.com/api/docs/guides/agents-api/sessions/approvals.md) for configuration and approval handling.

## Environment settings

The environment determines where the agent runs commands and works with files. Set `environment` alongside `agent` or `agent_id` when you create a session.

Code review, CI diagnosis, and security review all default to no sandbox. The Agents API connects directly to GitHub with the credential in your vault. If your SDK requires `environment`, set its `type` to `"none"`. Otherwise, omit `environment` to use the prebuilt agent's default.












Use `none` for chat, [function tools](https://developers.openai.com/api/docs/guides/agents-api/tools/functions.md), and remote [MCP servers](https://developers.openai.com/api/docs/guides/agents-api/tools/mcp.md) when the agent doesn't need a workspace. Include the first message when you create the session. If the agent needs to run commands or edit files, [choose an OpenAI-hosted or self-hosted sandbox](https://developers.openai.com/api/docs/guides/agents-api/architecture.md).

For an OpenAI-hosted environment, [choose a container size](https://developers.openai.com/api/docs/guides/agents-api/environments/openai-hosted.md#choose-a-container-size) and configure the packages, initial files, and network access the task needs. You can reuse an environment template across sessions. For a self-hosted environment, prepare your compute and [connect an executor](https://developers.openai.com/api/docs/guides/agents-api/environments/self-hosted.md).

See the [Create session reference](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/methods/create) for environment fields and [Plugins](https://developers.openai.com/api/docs/guides/agents-api/tools/plugins.md) for skills, plugins, and templates. See [Session artifacts](https://developers.openai.com/api/docs/guides/agents-api/environments/files.md) for files you want to keep after execution.