# Assistants migration guide

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

The Assistants API was officially sunset on August 26, 2026, and is no longer available. Use the [Responses API](https://developers.openai.com/api/docs/guides/migrate-to-responses.md) for new integrations.




Thank you to everyone who used the Assistants API. We appreciate everything you built and the feedback you shared along the way.

Use this guide to migrate your integration to the [Responses API](https://developers.openai.com/api/docs/guides/migrate-to-responses.md).

Responses are simpler—send input items and get output items back. With the Responses API, you also get better performance and new features like [web search](https://developers.openai.com/api/docs/guides/tools-web-search.md), [MCP](https://developers.openai.com/api/docs/guides/tools-connectors-mcp.md), and [computer use](https://developers.openai.com/api/docs/guides/tools-computer-use.md). This change also lets you manage conversations instead of passing back `previous_response_id`.

### What's changed?

<table>
  <thead>
    <tr>
      <th>Before</th>
      <th>Now</th>
      <th>Why?</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>`Assistants`</td>
      <td>Responses request configuration</td>
      <td>
        Keep the model, instructions, and tools in your application and pass
        them in the request.
      </td>
    </tr>
    <tr>
      <td>`Threads`</td>
      <td>`Conversations`</td>
      <td>Streams of items instead of just messages</td>
    </tr>
    <tr>
      <td>`Runs`</td>
      <td>`Responses`</td>
      <td>
        Responses send input items or use a conversation object and receive
        output items; tool call loops are explicitly managed
      </td>
    </tr>
    <tr>
      <td>`Run steps`</td>
      <td>`Items`</td>
      <td>
        Generalized objects—can be messages, tool calls, outputs, and more
      </td>
    </tr>
  </tbody>
</table>

## Migrate Ruby applications

The [Ruby SDK migration guide](https://developers.openai.com/api/docs/guides/ruby-sdk-migration.md) lists
the retired Assistants and Threads bindings. Keep your model choice,
instructions, and tool definitions in your application. Pass them as
`model:`, `instructions:`, and `tools:` when you call
`client.responses.create`.

Create a Conversation for each thread you migrate. Convert messages and tool
results from your own stored history to Conversation items and keep them in
their original order. Store the new Conversation ID with the original thread
ID.

Create a Conversation with saved messages

```ruby
require "openai"

client = OpenAI::Client.new
conversation = client.conversations.create(
  items: [
    {
      role: :user,
      content: "What are the five Ds of dodgeball?"
    }
  ],
  metadata: { user_id: "peter_le_fleur" }
)
puts(conversation.id)
```


Pass the returned ID as `conversation:` on later requests. For
application-run function tools, send each result as a `function_call_output`
item with the matching `call_id`.

Continue the Conversation with a Response

```ruby
require "openai"

client = OpenAI::Client.new
response = client.responses.create(
  model: "gpt-6.3-astra",
  input: [
    {
      role: :user,
      content: "What are the five Ds of dodgeball?"
    }
  ],
  conversation: "conv_abc123"
)
puts(response.output_text)
```


## From assistants to prompts

Assistants bundled model choice, instructions, and tool definitions. Move that configuration into a versioned module in your application and pass it with each Responses API request.

1. Identify the model, instructions, tools, and output schema from your application's Assistant configuration.
1. Pass the model as `model`, instructions as `instructions`, and tool definitions as `tools`. Use `text.format` for a structured output schema.
1. Test the new configuration against representative inputs before rolling it out. If your integration already moved to saved prompt IDs, follow [Migrate from prompt objects](https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object.md).

---

## From threads to conversations

A thread was a collection of messages stored server-side. Threads could _only_ store messages. Conversations store items, which can include messages, tool calls, tool outputs, and other data.

### Request example

#### Python



#### Thread object

```python
thread = openai.beta.threads.create(
    messages=[{"role": "user", "content": "what are the 5 Ds of dodgeball?"}],
    metadata={"user_id": "peter_le_fleur"},
)
```

#### Conversation object

```python
conversation = openai.conversations.create(
    items=[{"role": "user", "content": "what are the 5 Ds of dodgeball?"}],
    metadata={"user_id": "peter_le_fleur"},
)
```



#### Go



#### Thread object (Go)

```go
thread, err := client.Beta.Threads.New(context.Background(), openai.BetaThreadNewParams{
	Messages: []openai.BetaThreadNewParamsMessage{{
		Role: "user",
		Content: openai.BetaThreadNewParamsMessageContentUnion{
			OfString: openai.String("what are the 5 Ds of dodgeball?"),
		},
	}},
	Metadata: shared.Metadata{"user_id": "peter_le_fleur"},
})
if err != nil {
	panic(err)
}
```

#### Conversation object (Go)

```go
conversation, err := client.Conversations.New(context.Background(), conversations.ConversationNewParams{
	Items: []responses.ResponseInputItemUnionParam{
		responses.ResponseInputItemParamOfMessage("what are the 5 Ds of dodgeball?", responses.EasyInputMessageRoleUser),
	},
	Metadata: shared.Metadata{"user_id": "peter_le_fleur"},
})
if err != nil {
	panic(err)
}
```



#### TypeScript



#### Thread object (TypeScript)

```typescript
import OpenAI from "openai";

const client = new OpenAI();
const thread = await client.beta.threads.create({
  messages: [{ role: "user", content: "what are the 5 Ds of dodgeball?" }],
  metadata: { user_id: "peter_le_fleur" },
});
console.log(thread.id);
```

#### Conversation object (TypeScript)

```typescript
import OpenAI from "openai";

const client = new OpenAI();

const conversation = await client.conversations.create({
  items: [{ role: "user", content: "What are the five Ds of dodgeball?" }],
  metadata: { user_id: "peter_le_fleur" },
});

console.log(conversation.id);
```



#### Ruby

The "before" example uses OpenAI Ruby SDK 0.127.0 and the retired Assistants API.
Ruby SDK 1.0 removed these bindings. Use the "now" example with the current SDK.



#### Before: Thread (Ruby SDK 0.127.0, retired)

```ruby
# Historical OpenAI Ruby SDK 0.127.0 example.
# The Assistants API is retired; these bindings were removed in SDK 1.0.
require "openai"

client = OpenAI::Client.new
thread = client.beta.threads.create(
  messages: [
    {
      role: :user,
      content: "What are the five Ds of dodgeball?"
    }
  ],
  metadata: { user_id: "peter_le_fleur" }
)
puts(thread.id)
```

#### Now: Conversation (Ruby)

```ruby
require "openai"

client = OpenAI::Client.new
conversation = client.conversations.create(
  items: [
    {
      role: :user,
      content: "What are the five Ds of dodgeball?"
    }
  ],
  metadata: { user_id: "peter_le_fleur" }
)
puts(conversation.id)
```



#### Java

The "before" example uses OpenAI Java SDK 4.52.0 and the retired Assistants API.
Java SDK 5.0 removed these bindings. In both examples, initialize `client`
with `OpenAIClient client = OpenAIOkHttpClient.fromEnv();`.



#### Before: Thread (Java SDK 4.52.0, retired)

```java
// Historical example for OpenAI Java SDK 4.52.0. The Assistants API is retired.
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.core.JsonValue;
import com.openai.models.beta.threads.ThreadCreateParams;

var thread =
    client
        .beta()
        .threads()
        .create(
            ThreadCreateParams.builder()
                .addMessage(
                    ThreadCreateParams.Message.builder()
                        .role(ThreadCreateParams.Message.Role.USER)
                        .content("What are the five Ds of dodgeball?")
                        .build())
                .metadata(
                    ThreadCreateParams.Metadata.builder()
                        .putAdditionalProperty("user_id", JsonValue.from("peter_le_fleur"))
                        .build())
                .build());

System.out.println(thread.id());
```

#### Now: Conversation (Java SDK 5.10.0)

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.core.JsonValue;
import com.openai.models.conversations.ConversationCreateParams;
import com.openai.models.responses.EasyInputMessage;

var conversation =
    client
        .conversations()
        .create(
            ConversationCreateParams.builder()
                .addItem(
                    EasyInputMessage.builder()
                        .role(EasyInputMessage.Role.USER)
                        .content("What are the five Ds of dodgeball?")
                        .build())
                .metadata(
                    ConversationCreateParams.Metadata.builder()
                        .putAdditionalProperty("user_id", JsonValue.from("peter_le_fleur"))
                        .build())
                .build());

System.out.println(conversation.idOrThrow());
```



### Response example



#### Thread object

```json
{
  "id": "thread_CrXtCzcyEQbkAcXuNmVSKFs1",
  "object": "thread",
  "created_at": 1752855924,
  "metadata": {
    "user_id": "peter_le_fleur"
  },
  "tool_resources": {}
}
```

#### Conversation object

```json
{
	"id": "conv_68542dc602388199a30af27d040cefd4087a04b576bfeb24",
	"object": "conversation",
	"created_at": 1752855924,
	"metadata": {
		"user_id": "peter_le_fleur"
	}
}
```



---

## From runs to responses

Runs were asynchronous processes that executed against threads. See the example below. Responses are simpler: provide a set of input items to execute, and get a list of output items back.

Use a conversation to store context across Responses API requests. Pass configuration such as instructions and tool definitions with each request.

### Request example

#### Python



#### Run object

```python
# Replace the illustrative IDs and URLs below with your own resource values.
import time

from openai import OpenAI

openai = OpenAI()
thread_id = "thread_123"
assistant_id = "asst_123"

run = openai.beta.threads.runs.create(
    thread_id=thread_id,
    assistant_id=assistant_id,
)

while run.status in ("queued", "in_progress"):
    time.sleep(1)
    run = openai.beta.threads.runs.retrieve(thread_id=thread_id, run_id=run.id)
```

#### Response object

```python
# Replace the illustrative IDs and URLs below with your own resource values.

from openai import OpenAI

openai = OpenAI()
conversation_id = "conv_123"

response = openai.responses.create(
    model="gpt-6.3-astra",
    input=[{"role": "user", "content": "What are the 5 Ds of dodgeball?"}],
    conversation=conversation_id,
)
```



#### Go



#### Run object (Go)

```go
run, err := client.Beta.Threads.Runs.New(context.Background(), "thread_abc123", openai.BetaThreadRunNewParams{
	AssistantID: "asst_abc123",
})
if err != nil {
	panic(err)
}
for run.Status == openai.RunStatusQueued || run.Status == openai.RunStatusInProgress {
	time.Sleep(time.Second)
	run, err = client.Beta.Threads.Runs.Get(context.Background(), "thread_abc123", run.ID)
	if err != nil {
		panic(err)
	}
}
```

#### Response object (Go)

```go
_, err := client.Responses.New(context.Background(), responses.ResponseNewParams{
	Model: "gpt-6.3-astra",
	Input: responses.ResponseNewParamsInputUnion{OfInputItemList: responses.ResponseInputParam{
		responses.ResponseInputItemParamOfMessage("What are the 5 Ds of dodgeball?", responses.EasyInputMessageRoleUser),
	}},
	Conversation: responses.ResponseNewParamsConversationUnion{OfString: openai.String("conv_abc123")},
})
if err != nil {
	panic(err)
}
```



#### TypeScript



#### Run object (TypeScript)

```typescript
import { setTimeout } from "node:timers/promises";
import OpenAI from "openai";

const client = new OpenAI();
// Replace these illustrative IDs with your own resources.
const threadId = "thread_123";
const assistantId = "asst_123";
let run = await client.beta.threads.runs.create(threadId, {
  assistant_id: assistantId,
});
while (run.status === "queued" || run.status === "in_progress") {
  await setTimeout(1000);
  run = await client.beta.threads.runs.retrieve(run.id, {
    thread_id: threadId,
  });
}
console.log(run.status);
```

#### Response object (TypeScript)

```typescript
// Replace the illustrative IDs and URLs below with your own resource values.
import OpenAI from "openai";

const client = new OpenAI();
const conversationId = "conv_123";

const response = await client.responses.create({
  model: "gpt-6.3-astra",
  input: [{ role: "user", content: "What are the five Ds of dodgeball?" }],
  conversation: conversationId,
});

console.log(response.output_text);
```



#### Ruby

The "before" example uses OpenAI Ruby SDK 0.127.0 and the retired Assistants API.
Ruby SDK 1.0 removed these bindings. Use the "now" example with the current SDK.



#### Before: Run (Ruby SDK 0.127.0, retired)

```ruby
# Historical OpenAI Ruby SDK 0.127.0 example.
# The Assistants API is retired; these bindings were removed in SDK 1.0.
require "openai"

client = OpenAI::Client.new
thread_id = "thread_abc123"
run = client.beta.threads.runs.create(thread_id, assistant_id: "asst_abc123")
while %i[queued in_progress].include?(run.status)
  sleep(1)
  run = client.beta.threads.runs.retrieve(run.id, thread_id: thread_id)
end
puts(run.id)
```

#### Now: Response (Ruby)

```ruby
require "openai"

client = OpenAI::Client.new
response = client.responses.create(
  model: "gpt-6.3-astra",
  input: [
    {
      role: :user,
      content: "What are the five Ds of dodgeball?"
    }
  ],
  conversation: "conv_abc123"
)
puts(response.output_text)
```



#### Java

The "before" example uses OpenAI Java SDK 4.52.0 and the retired Assistants API.
Java SDK 5.0 removed these bindings. In both examples, initialize `client`
with `OpenAIClient client = OpenAIOkHttpClient.fromEnv();`.

The old polling loop requires handling or declaring `InterruptedException`.
For the standalone Responses request, use the ID of an empty conversation
so you send the question only once.



#### Before: Run (Java SDK 4.52.0, retired)

```java
// Historical example for OpenAI Java SDK 4.52.0. The Assistants API is retired.
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.threads.runs.RunCreateParams;
import com.openai.models.beta.threads.runs.RunRetrieveParams;
import com.openai.models.beta.threads.runs.RunStatus;

String threadId = "thread_abc123";
String assistantId = "asst_abc123";

var runs = client.beta().threads().runs();
var run = runs.create(threadId, RunCreateParams.builder().assistantId(assistantId).build());
var retrieveParams = RunRetrieveParams.builder().threadId(threadId).build();
while (RunStatus.QUEUED.equals(run.status()) || RunStatus.IN_PROGRESS.equals(run.status())) {
  Thread.sleep(1000);
  run = runs.retrieve(run.id(), retrieveParams);
}

System.out.println(run.id());
```

#### Now: Response (Java SDK 5.10.0)

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.responses.ResponseCreateParams;

String conversationId = "conv_abc123";

ResponseCreateParams params =
    ResponseCreateParams.builder()
        .model("gpt-6.3-astra")
        .input("What are the five Ds of dodgeball?")
        .conversation(conversationId)
        .build();

client.responses().create(params).outputOrThrow().stream()
    .flatMap(item -> item.message().stream())
    .flatMap(message -> message.contentOrThrow().stream())
    .flatMap(content -> content.outputText().stream())
    .forEach(text -> System.out.println(text.textOrThrow()));
```



### Response example



#### Run object

```json
{
  "id": "run_FKIpcs5ECSwuCmehBqsqkORj",
  "assistant_id": "asst_8fVY45hU3IM6creFkVi5MBKB",
  "cancelled_at": null,
  "completed_at": 1752857327,
  "created_at": 1752857322,
  "expires_at": null,
  "failed_at": null,
  "incomplete_details": null,
  "instructions": null,
  "last_error": null,
  "max_completion_tokens": null,
  "max_prompt_tokens": null,
  "metadata": {},
  "model": "gpt-4.1",
  "object": "thread.run",
  "parallel_tool_calls": true,
  "required_action": null,
  "response_format": "auto",
  "started_at": 1752857324,
  "status": "completed",
  "thread_id": "thread_CrXtCzcyEQbkAcXuNmVSKFs1",
  "tool_choice": "auto",
  "tools": [],
  "truncation_strategy": {
    "type": "auto",
    "last_messages": null
  },
  "usage": {
    "completion_tokens": 130,
    "prompt_tokens": 34,
    "total_tokens": 164,
    "prompt_token_details": {
      "cached_tokens": 0
    },
    "completion_tokens_details": {
      "reasoning_tokens": 0
    }
  },
  "temperature": 1.0,
  "top_p": 1.0,
  "tool_resources": {},
  "reasoning_effort": null
}
```

#### Response object

```json
{
  "id": "resp_687a7b53036c819baad6012d58b39bcb074adcd9e24850fc",
  "created_at": 1752857427,
  "conversation": {
    "id": "conv_689667905b048191b4740501625afd940c7533ace33a2dab"
  },
  "error": null,
  "incomplete_details": null,
  "instructions": null,
  "metadata": {},
  "model": "gpt-5.5",
  "object": "response",
  "output": [
    {
      "id": "msg_687a7b542948819ba79e77e14791ef83074adcd9e24850fc",
      "content": [
        {
          "annotations": [],
          "text": "The \"5 Ds of Dodgeball\" are a humorous set of rules made famous by the 2004 comedy film **\"Dodgeball: A True Underdog Story.\"** In the movie, dodgeball coach Patches O’Houlihan teaches these basics to his team. The **5 Ds** are:\n\n1. **Dodge**\n2. **Duck**\n3. **Dip**\n4. **Dive**\n5. **Dodge** (yes, dodge is listed twice for emphasis!)\n\nIn summary:  \n> **“If you can dodge a wrench, you can dodge a ball!”**\n\nThese 5 Ds are not official competitive rules, but have become a fun and memorable pop culture reference for the sport of dodgeball.",
          "type": "output_text",
          "logprobs": []
        }
      ],
      "role": "assistant",
      "status": "completed",
      "type": "message"
    }
  ],
  "parallel_tool_calls": true,
  "temperature": 1.0,
  "tool_choice": "auto",
  "tools": [],
  "top_p": 1.0,
  "background": false,
  "max_output_tokens": null,
  "previous_response_id": null,
  "reasoning": {
    "effort": null,
    "generate_summary": null,
    "summary": null
  },
  "service_tier": "scale",
  "status": "completed",
  "text": {
    "format": {
      "type": "text"
    }
  },
  "truncation": "disabled",
  "usage": {
    "input_tokens": 17,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens": 150,
    "output_tokens_details": {
      "reasoning_tokens": 0
    },
    "total_tokens": 167
  },
  "user": null,
  "max_tool_calls": null,
  "store": true,
  "top_logprobs": 0
}
```



---

## Migrating your integration

Follow the migration steps below to move from the Assistants API to the Responses API.

For Ruby, follow [Migrate Ruby applications](#migrate-ruby-applications) to
pass your application configuration directly in the request.

### 1. Move assistant configuration into code

Use the [assistant configuration steps](#from-assistants-to-prompts) to build Responses API requests with your existing instructions and tools.

### 2. Move new user chats over to conversations and responses

Start new chats with the Conversations API and Responses API. To preserve earlier conversation history, use messages already stored by your application.

The example below shows how thread history could be migrated before the sunset. The Assistants API call that retrieves thread messages no longer works; use your stored messages instead.

```python
# Replace the illustrative IDs and URLs below with your own resource values.

from openai import OpenAI

openai = OpenAI()
messages = []
thread_id = "thread_123"

for page in openai.beta.threads.messages.list(
    thread_id=thread_id, order="asc"
).iter_pages():
    messages += page.data

items = []
for m in messages:
    item = {"role": m.role}
    item_content = []

    for content in m.content:
        match content.type:
            case "text":
                item_content_type = "input_text" if m.role == "user" else "output_text"
                item_content += [
                    {"type": item_content_type, "text": content.text.value}
                ]
            case "image_url":
                item_content += [
                    {
                        "type": "input_image",
                        "image_url": content.image_url.url,
                        "detail": content.image_url.detail,
                    }
                ]

    item |= {"content": item_content}
    items.append(item)

# create a conversation with your converted items
conversation = openai.conversations.create(items=items)
```


## Comparing full examples

Select **Responses API** and **Java** to see a chat app that sends a model and instructions on every turn. It keeps a separate conversation for each session.

The other chat apps below are historical examples. They use retired Assistants endpoints or saved prompt IDs. For new integrations, [configure the request in code](#from-assistants-to-prompts).

### User chat app

<details>
<summary>Compare chat app examples</summary>



Assistants API

```python
# Replace the illustrative IDs and URLs below with your own resource values.
threads_by_session: dict[str, str] = {}


@app.post("/messages")
async def message(message: Message):
    thread_id = threads_by_session.get(message.session_id)
    if thread_id is None:
        thread_id = openai.beta.threads.create().id
        threads_by_session[message.session_id] = thread_id

    openai.beta.threads.messages.create(
        thread_id=thread_id,
        role="user",
        content=message.content,
    )

    example_assistant_id = "asst_123"
    run = openai.beta.threads.runs.create(
        assistant_id=example_assistant_id,
        thread_id=thread_id,
    )
    while run.status in ("queued", "in_progress"):
        await asyncio.sleep(1)
        run = openai.beta.threads.runs.retrieve(
            thread_id=thread_id,
            run_id=run.id,
        )

    messages = openai.beta.threads.messages.list(
        order="desc",
        limit=1,
        thread_id=thread_id,
    )

    return {"content": messages.data[0].content}
```


  

  

    
Responses API

```python
# Replace the illustrative IDs and URLs below with your own resource values.
conversations_by_session: dict[str, str] = {}


@app.post("/messages")
async def message(message: Message):
    if not message.session_id.strip() or not message.content.strip():
        raise HTTPException(
            status_code=400, detail="session_id and content are required"
        )
    conversation_id = conversations_by_session.get(message.session_id)
    if conversation_id is None:
        conversation_id = openai.conversations.create().id
        conversations_by_session[message.session_id] = conversation_id

    example_prompt_id = "pmpt_123"
    response = openai.responses.create(
        prompt={"id": example_prompt_id},
        input=[{"role": "user", "content": message.content}],
        conversation=conversation_id,
    )

    return {"content": response.output_text}
```

```go
func main() {
	client := openai.NewClient()
	server := &http.Server{
		Addr:              "127.0.0.1:8000",
		Handler:           newChatHandler(client),
		ReadHeaderTimeout: 5 * time.Second,
	}
	log.Fatal(server.ListenAndServe())
}

func newChatHandler(client openai.Client) http.Handler {
	var mutex sync.Mutex
	type sessionConversation struct {
		ready        chan struct{}
		id           string
		err          error
		responseSlot chan struct{}
	}
	conversationsBySession := map[string]*sessionConversation{}
	mux := http.NewServeMux()
	mux.HandleFunc("POST /messages", func(w http.ResponseWriter, r *http.Request) {
		var message struct {
			Content   string `json:"content"`
			SessionID string `json:"session_id"`
		}
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&message); err != nil || strings.TrimSpace(message.Content) == "" || strings.TrimSpace(message.SessionID) == "" {
			http.Error(w, "content and session_id must be non-empty strings", 400)
			return
		}
		// A demo session map. Bind session IDs to authenticated users in your application.
		mutex.Lock()
		session, exists := conversationsBySession[message.SessionID]
		if !exists {
			session = &sessionConversation{ready: make(chan struct{}), responseSlot: make(chan struct{}, 1)}
			conversationsBySession[message.SessionID] = session
		}
		mutex.Unlock()
		if !exists {
			go func() {
				// Creation belongs to the shared session, not the first HTTP request.
				ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
				defer cancel()
				conversation, err := client.Conversations.New(ctx, conversations.ConversationNewParams{})
				session.err = err
				if err == nil {
					session.id = conversation.ID
				}
				mutex.Lock()
				if err != nil {
					delete(conversationsBySession, message.SessionID)
				}
				close(session.ready)
				mutex.Unlock()
			}()
		}
		select {
		case <-r.Context().Done():
			http.Error(w, "Request cancelled", http.StatusRequestTimeout)
			return
		case <-session.ready:
		}
		if session.err != nil {
			http.Error(w, "Could not create conversation", http.StatusInternalServerError)
			return
		}
		// Serialize responses within this conversation; waiting requests can cancel.
		select {
		case session.responseSlot <- struct{}{}:
			defer func() { <-session.responseSlot }()
		case <-r.Context().Done():
			http.Error(w, "Request cancelled", http.StatusRequestTimeout)
			return
		}
		if r.Context().Err() != nil {
			http.Error(w, "Request cancelled", http.StatusRequestTimeout)
			return
		}
		// Replace this illustrative stored prompt ID with your prompt.
		result, err := client.Responses.New(r.Context(), responses.ResponseNewParams{
			Prompt: responses.ResponsePromptParam{
				ID: "pmpt_123",
			},
			Input: responses.ResponseNewParamsInputUnion{
				OfString: openai.String(message.Content),
			},
			Conversation: responses.ResponseNewParamsConversationUnion{
				OfString: openai.String(session.id),
			},
		})
		if err != nil || result.Status != responses.ResponseStatusCompleted {
			http.Error(w, "Could not create response", 500)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		if err := json.NewEncoder(w).Encode(map[string]string{
			"content": result.OutputText(),
		}); err != nil {
			log.Print(err)
		}
	})
	return mux
}
```

```java
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.openai.client.OpenAIClient;
import com.openai.core.ObjectMappers;
import com.openai.models.ChatModel;
import com.openai.models.conversations.ConversationCreateParams;
import com.openai.models.responses.ResponseCreateParams;
import com.openai.models.responses.ResponseStatus;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.stream.Collectors;

public final class AssistantsMigrationResponsesChatAppExample {
  private AssistantsMigrationResponsesChatAppExample() {}

  private static final int MAX_REQUEST_BYTES = 65_536;

  private static final class Session {
    private String conversationId;
  }

  public static void serve(OpenAIClient client) throws IOException {
    // This process-local map preserves a separate conversation for each session.
    var sessions = new ConcurrentHashMap<String, Session>();
    // Authenticate users and authorize session ownership before public deployment.
    var server = HttpServer.create(new InetSocketAddress("127.0.0.1", 8000), 0);
    var executor = Executors.newFixedThreadPool(8);
    server.setExecutor(executor);
    server.createContext("/messages", exchange -> handleMessage(exchange, client, sessions));
    Runtime.getRuntime()
        .addShutdownHook(
            new Thread(
                () -> {
                  server.stop(1);
                  executor.shutdownNow();
                  client.close();
                }));
    server.start();
  }

  private static void handleMessage(
      HttpExchange exchange, OpenAIClient client, ConcurrentHashMap<String, Session> sessions)
      throws IOException {
    try (exchange) {
      if (!exchange.getRequestURI().getPath().equals("/messages")) {
        sendJson(exchange, 404, Map.of("error", "Not found."));
        return;
      }
      if (!exchange.getRequestMethod().equals("POST")) {
        exchange.getResponseHeaders().set("Allow", "POST");
        sendJson(exchange, 405, Map.of("error", "Method not allowed."));
        return;
      }
      byte[] body = exchange.getRequestBody().readNBytes(MAX_REQUEST_BYTES + 1);
      if (body.length > MAX_REQUEST_BYTES) {
        sendJson(exchange, 413, Map.of("error", "Request body too large."));
        return;
      }
      JsonNode request;
      try {
        request = ObjectMappers.jsonMapper().readTree(body);
      } catch (JsonProcessingException error) {
        sendJson(exchange, 400, Map.of("error", "Request body must be valid JSON."));
        return;
      }
      if (request == null
          || !request.isObject()
          || !nonBlankText(request.get("content"))
          || !nonBlankText(request.get("session_id"))) {
        sendJson(
            exchange, 400, Map.of("error", "content and session_id must be non-empty strings."));
        return;
      }
      String content = request.get("content").textValue();
      String sessionId = request.get("session_id").textValue();
      String answer;
      try {
        Session session = sessions.computeIfAbsent(sessionId, ignored -> new Session());
        // Serialize turns within each session, including its initial conversation creation.
        synchronized (session) {
          if (session.conversationId == null) {
            session.conversationId =
                client
                    .conversations()
                    .create(ConversationCreateParams.builder().build())
                    .idOrThrow();
          }
          var result =
              client
                  .responses()
                  .create(
                      ResponseCreateParams.builder()
                          .model(ChatModel.GPT_6_LUNA)
                          .instructions("Answer concisely using the conversation history.")
                          // A string input is a user message in the Responses API.
                          .input(content)
                          .conversation(session.conversationId)
                          .build());
          if (!result.status().filter(ResponseStatus.COMPLETED::equals).isPresent()) {
            throw new IllegalStateException("The response did not complete.");
          }
          answer =
              result.outputOrThrow().stream()
                  .flatMap(item -> item.message().stream())
                  .flatMap(message -> message.contentOrThrow().stream())
                  .flatMap(part -> part.outputText().stream())
                  .map(text -> text.textOrThrow())
                  .collect(Collectors.joining());
          if (answer.isBlank()) {
            throw new IllegalStateException("The response contained no answer text.");
          }
        }
      } catch (RuntimeException error) {
        System.err.println(
            "Could not generate a chat response: " + error.getClass().getSimpleName());
        sendJson(exchange, 502, Map.of("error", "Could not generate a chat response."));
        return;
      }
      sendJson(exchange, 200, Map.of("content", answer));
    }
  }

  private static boolean nonBlankText(JsonNode value) {
    return value != null && value.isTextual() && !value.textValue().isBlank();
  }

  private static void sendJson(HttpExchange exchange, int status, Map<String, String> value)
      throws IOException {
    byte[] body = ObjectMappers.jsonMapper().writeValueAsBytes(value);
    exchange.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
    exchange.getResponseHeaders().set("Cache-Control", "no-store");
    exchange.sendResponseHeaders(status, body.length);
    exchange.getResponseBody().write(body);
  }
}
```

```typescript
// Replace the illustrative IDs and URLs below with your own resource values.
import express from "express";
import OpenAI from "openai";

const app = express();
const client = new OpenAI();
const conversationsBySession = new Map<string, Promise<string>>();

app.use(express.json());

app.post("/messages", async (request, response) => {
  const { content, session_id: sessionId } = request.body ?? {};
  if (
    typeof content !== "string" ||
    !content.trim() ||
    typeof sessionId !== "string" ||
    !sessionId.trim()
  ) {
    response.status(400).json({
      error: "content and session_id must be non-empty strings.",
    });
    return;
  }

  let conversationIdPromise = conversationsBySession.get(sessionId);

  if (!conversationIdPromise) {
    conversationIdPromise = client.conversations
      .create()
      .then((conversation) => conversation.id)
      .catch((error) => {
        conversationsBySession.delete(sessionId);
        throw error;
      });
    conversationsBySession.set(sessionId, conversationIdPromise);
  }
  const conversationId = await conversationIdPromise;

  const promptId = "pmpt_123";

  const result = await client.responses.create({
    prompt: { id: promptId },
    input: [{ role: "user", content }],
    conversation: conversationId,
  });

  response.json({ content: result.output_text });
});

app.listen(Number(process.env.OPENAI_EXAMPLE_PORT ?? 8000), "127.0.0.1");
```



</details>

<details>
  <summary>Earlier Ruby example using a reusable prompt</summary>

For new Ruby integrations, use the application-owned configuration in
[Migrate Ruby applications](#migrate-ruby-applications).

```ruby
# Replace the illustrative IDs and URLs below with your own resource values.
require "openai"

client = OpenAI::Client.new
conversations_by_session = {}

handle_message = lambda do |session_id:, content:|
  unless session_id.is_a?(String) && !session_id.strip.empty? && content.is_a?(String) && !content.strip.empty?
    raise ArgumentError, "session_id and content are required"
  end

  conversation_id = conversations_by_session[session_id]
  unless conversation_id
    conversation_id = client.conversations.create.id
    conversations_by_session[session_id] = conversation_id
  end

  response = client.responses.create(
    prompt: { id: "pmpt_123" },
    input: [
      {
        role: :user,
        content: content
      }
    ],
    conversation: conversation_id
  )
  { content: response.output_text }
end

puts(
  handle_message.call(
    session_id: "example-session",
    content: "What are the five Ds of dodgeball?"
  )
)
```

</details>