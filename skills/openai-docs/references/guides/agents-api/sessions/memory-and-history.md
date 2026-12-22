# Reuse memory and history across sessions

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

To answer a follow-up in the same chat, [send the new message to the existing session](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#handle-a-chat-message). The session already manages the conversation history.

Use a store when a **different session** needs earlier context. For example, use `memory` to recall a traveler's preferred units or `history` to find the original message with a booking code. To look up the current booking status, [query your application](https://developers.openai.com/api/docs/guides/agents-api/tools/functions.md).

Add either or both tools to the configuration when you [create an agent](https://developers.openai.com/api/reference/resources/beta/subresources/agents/methods/create) or [create a session](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/methods/create).

| Tool      | What the store contains                               | What the agent can do                                     |
| --------- | ----------------------------------------------------- | --------------------------------------------------------- |
| `memory`  | Editable text notes, each with a path and a revision  | Search, read, create, and update notes.                   |
| `history` | Conversations from the sessions attached to the store | Search past conversations and read the original messages. |

Your application can [manage notes directly](#manage-memory-notes), [list sessions in a history store](#browse-session-history), and [inspect what each tool retrieved](#inspect-what-each-tool-retrieved).

If you’re new to the OpenAI API, start with the [Agents API quickstart](https://developers.openai.com/api/docs/guides/agents-api/quickstart.md).

## Get started with memory and history

Create a [memory store](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/memory_stores/methods/create) and a [history store](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/history_stores/methods/create). Save both IDs to attach the stores to agents and sessions.

Use a test project for this example. You can't delete a memory store through the API. [Set your API key](https://developers.openai.com/api/docs/guides/agents-api/quickstart.md#prerequisites) for that project.




Import `OpenAI` from `openai` and set `agents = OpenAI().beta.agents`.







Import `OpenAI` from `openai` and set `const agents = new OpenAI().beta.agents`.







Use the `github.com/openai/openai-go/v4` module. In a function that returns an error, set `ctx := context.Background()`, `client := openai.NewClient()`, and `agents := client.Beta.Agents`.







Initialize `agents` with `OpenAIOkHttpClient.fromEnv().beta().agents()`.







Require `openai` and set `agents = OpenAI::Client.new.beta.agents`.







Run the cURL examples in Bash with `jq` installed.






  

```typescript
const historyStoreId = (await agents.historyStores.create({})).id;
```

```python
history_store_id = agents.history_stores.create().id
```

```go
history, err := agents.HistoryStores.New(ctx, openai.BetaAgentHistoryStoreNewParams{})
if err != nil {
	return err
}
historyStoreID := history.ID
```

```java
String historyStoreId = agents.historyStores().create().id();
```

```ruby
history_store_id = agents.history_stores.create.id
```

```bash
history_store_id=$(curl -fsS https://api.openai.com/v1/agents/history_stores \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H 'OpenAI-Beta: agents=v1' \
  --json '{}' | jq -er '.id')
```

  

  

```typescript
const memoryStoreId = (await agents.memoryStores.create({})).id;
```

```python
memory_store_id = agents.memory_stores.create().id
```

```go
memory, err := agents.MemoryStores.New(ctx, openai.BetaAgentMemoryStoreNewParams{})
if err != nil {
	return err
}
memoryStoreID := memory.ID
```

```java
String memoryStoreId = agents.memoryStores().create().id();
```

```ruby
memory_store_id = agents.memory_stores.create.id
```

```bash
memory_store_id=$(curl -fsS https://api.openai.com/v1/agents/memory_stores \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H 'OpenAI-Beta: agents=v1' \
  --json '{}' | jq -er '.id')
```

  




Use the two IDs in `tools` when you [create an agent](https://developers.openai.com/api/reference/resources/beta/subresources/agents/methods/create).

```typescript
const agent = await agents.create({
  model: "gpt-6.3-astra",
  tools: [
    { type: "history", store_id: historyStoreId },
    { type: "memory", store_id: memoryStoreId },
  ],
});
```

```python
agent = agents.create(
    model="gpt-6.3-astra",
    tools=[
        {"type": "history", "store_id": history_store_id},
        {"type": "memory", "store_id": memory_store_id},
    ],
)
```

```go
agent, err := agents.New(ctx, openai.BetaAgentNewParams{
	Model: "gpt-6.3-astra",
	Tools: []openai.PersistedAgentToolParamUnion{
		{OfParamHistory: &openai.PersistedAgentToolParamHistory{StoreID: openai.String(historyStoreID)}},
		{OfParamMemory: &openai.PersistedAgentToolParamMemory{StoreID: openai.String(memoryStoreID)}},
	},
})
if err != nil {
	return err
}
```

```java
var agent =
    agents.create(
        AgentCreateParams.builder()
            .model("gpt-6.3-astra")
            .addTool(PersistedAgentToolParam.History.builder().storeId(historyStoreId).build())
            .addTool(PersistedAgentToolParam.Memory.builder().storeId(memoryStoreId).build())
            .build());
```

```ruby
agent = agents.create(
  model: "gpt-6.3-astra",
  tools: [
    {
      type: :history,
      store_id: history_store_id
    },
    {
      type: :memory,
      store_id: memory_store_id
    }
  ]
)
```

```bash
curl -fsS https://api.openai.com/v1/agents \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H 'OpenAI-Beta: agents=v1' \
  --json @- <<JSON
{
  "model": "gpt-6.3-astra",
  "tools": [
    { "type": "history", "store_id": "$history_store_id" },
    { "type": "memory", "store_id": "$memory_store_id" }
  ]
}
JSON
```


Pass the returned agent `id` as `agent_id` when you [create a session](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/methods/create). The session inherits both stores by default.

## Consider memory patterns

When using these APIs, it's helpful to consider which model of memory or history you are attempting to implement. Your desired behavior will guide both how you use the APIs, and how you write your agent instructions to guide behavior. Below we have different patterns for long- and short-term memory, and how to realize them in the Agents API.

| Memory pattern                                                    | How to configure or instruct the agent                                                                                                                                                                                | Usage example (travel agent)                                                             |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **Short-term memory** keeps context for the current task.         | Send follow-up messages to the [same session](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#continue-or-steer-the-work) using its `session_id`.                                                                                | When the traveler asks which seat to pick on this flight, suggest a window seat.         |
| **Long-term memory** makes information available across sessions. | [Reuse the relevant store](#attach-stores-to-a-session) in later sessions. Set `store_id` on `memory` to the store that holds the notes, or on `history` to the store that holds the conversations.                   | On the next trip, recall the traveler’s saved seat preference or look up a past booking. |
| **Episodic memory** recalls a specific past event.                | Attach the same `history` store to the original and later sessions. Tell the agent to search past conversations for the original message.                                                                             | Find the message where the traveler shared the Paris booking code.                       |
| **Semantic memory** captures facts and preferences.               | Enable `memory` and [set the tool’s instructions](#set-memory-instructions) to specify which facts to save and when to update a note.                                                                                 | Remember that the traveler prefers an aisle seat and update the note if that changes.    |
| **Procedural memory** records how to do a task.                   | Save a reusable checklist in a `memory` note and tell the agent when to consult it. Put steps it should always follow in [agent instructions](https://developers.openai.com/api/docs/guides/agents-api/configuration.md#set-instructions-and-output). | Consult a fare-comparison checklist when comparing flights.                              |

A travel agent saving a seat preference across trips is an example of both semantic and long-term memory. See [how the agent uses both tools in one turn](#inspect-what-each-tool-retrieved) on this page.

## Attach stores to a session

In addition to configuring memory and history stores when you create an agent, you can also override them when you create a new session.

When you send [`POST /v1/agents/sessions`](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/methods/create), add the `history` tool to [`agent.tools`](https://developers.openai.com/api/docs/guides/agents-api/configuration.md#define-the-agents-behavior). Set its `store_id` to the history store ID you just saved. This session records the traveler’s booking code so the agent can look it up later.

```typescript
const booking = await agents.sessions.create({
  agent: {
    model: "gpt-6.3-astra",
    tools: [
      { type: "history", store_id: historyStoreId },
      { type: "programmatic_tool_calling", enabled: false },
    ],
  },
  environment: { type: "none" },
  input: "My Paris booking code is ZX721.",
  stream: true,
});
```

```python
booking = agents.sessions.create(
    agent={
        "model": "gpt-6.3-astra",
        "tools": [
            {"type": "history", "store_id": history_store_id},
            {"type": "programmatic_tool_calling", "enabled": False},
        ],
    },
    environment={"type": "none"},
    input="My Paris booking code is ZX721.",
    stream=True,
)
```

```go
booking := agents.Sessions.NewStreaming(ctx, openai.BetaAgentSessionNewParams{
	Agent: openai.BetaAgentSessionNewParamsAgent{
		Model: openai.String("gpt-6.3-astra"),
		Tools: []openai.AgentToolParamUnion{
			{OfParamHistory: &openai.AgentToolParamHistory{StoreID: openai.String(historyStoreID)}},
			{OfParamProgrammaticToolCalling: &openai.AgentToolParamProgrammaticToolCalling{Enabled: openai.Bool(false)}},
		},
	},
	Environment: openai.EnvironmentParamUnion{OfParamNone: &openai.EnvironmentParamNone{}},
	Input:       openai.BetaAgentSessionNewParamsInputUnion{OfString: openai.String("My Paris booking code is ZX721.")},
})
```

```java
var booking =
    SessionCreateParams.builder()
        .agent(
            SessionCreateParams.Agent.builder()
                .model("gpt-6.3-astra")
                .addTool(AgentToolParam.History.builder().storeId(historyStoreId).build())
                .addTool(
                    AgentToolParam.ProgrammaticToolCalling.builder().enabled(false).build())
                .build())
        .environmentNone()
        .input("My Paris booking code is ZX721.")
        .build();
var bookingEvents = agents.sessions().createStreaming(booking);
```

```ruby
booking = agents.sessions.create_streaming(
  agent: {
    model: "gpt-6.3-astra",
    tools: [
      {
        type: :history,
        store_id: history_store_id
      },
      {
        type: :programmatic_tool_calling,
        enabled: false
      }
    ]
  },
  environment: { type: :none },
  input: "My Paris booking code is ZX721."
)
```

```bash
curl -sS --fail-with-body --no-buffer https://api.openai.com/v1/agents/sessions \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Content-Type: application/json" \
  --data-binary @- <<JSON
{
  "agent": {
    "model": "gpt-6.3-astra",
    "tools": [
      { "type": "history", "store_id": "$history_store_id" },
      { "type": "programmatic_tool_calling", "enabled": false }
    ]
  },
  "environment": { "type": "none" },
  "stream": true,
  "input": "My Paris booking code is ZX721."
}
JSON
```


Save `session.id` from the [`agent.session.created` event](https://developers.openai.com/api/docs/guides/agents-api/sessions/events.md#handle-updates) to identify this conversation in search results. Wait for `agent.session.turn.completed` before [searching for the booking code in another session](#inspect-what-each-tool-retrieved).

### Reuse memory with a new history store

You can configure each tool independently.

- **Use an existing store.** Set `store_id` to the ID of a store of that type in the same project.
- **Create a new store.** Include the tool and omit `store_id`. The API creates a store when it creates the session.
- **Leave out a tool.** Omit `memory` or `history` when the agent doesn’t need access to that source.

For this example, [add a note about the user’s preferred units](#create-a-note) to your memory store. Pass the memory store ID as the `memory` tool’s `store_id`. Omit `store_id` on the `history` tool to start a separate history.

```typescript
const attachment = await agents.sessions.create({
  agent: {
    model: "gpt-6.3-astra",
    tools: [
      { type: "memory", store_id: memoryStoreId },
      { type: "history" },
      { type: "programmatic_tool_calling", enabled: false },
    ],
  },
  environment: { type: "none" },
  input:
    "Which units should I use for measurements? Check my saved preferences.",
  stream: true,
});
```

```python
attachment = agents.sessions.create(
    agent={
        "model": "gpt-6.3-astra",
        "tools": [
            {"type": "memory", "store_id": memory_store_id},
            {"type": "history"},
            {"type": "programmatic_tool_calling", "enabled": False},
        ],
    },
    environment={"type": "none"},
    input="Which units should I use for measurements? Check my saved preferences.",
    stream=True,
)
```

```go
attachment := agents.Sessions.NewStreaming(ctx, openai.BetaAgentSessionNewParams{
	Agent: openai.BetaAgentSessionNewParamsAgent{
		Model: openai.String("gpt-6.3-astra"),
		Tools: []openai.AgentToolParamUnion{
			{OfParamMemory: &openai.AgentToolParamMemory{StoreID: openai.String(memoryStoreID)}},
			{OfParamHistory: &openai.AgentToolParamHistory{}},
			{OfParamProgrammaticToolCalling: &openai.AgentToolParamProgrammaticToolCalling{Enabled: openai.Bool(false)}},
		},
	},
	Environment: openai.EnvironmentParamUnion{OfParamNone: &openai.EnvironmentParamNone{}},
	Input: openai.BetaAgentSessionNewParamsInputUnion{
		OfString: openai.String("Which units should I use for measurements? Check my saved preferences."),
	},
})
```

```java
var attachment =
    SessionCreateParams.builder()
        .agent(
            SessionCreateParams.Agent.builder()
                .model("gpt-6.3-astra")
                .addTool(AgentToolParam.Memory.builder().storeId(memoryStoreId).build())
                .addTool(AgentToolParam.History.builder().build())
                .addTool(
                    AgentToolParam.ProgrammaticToolCalling.builder().enabled(false).build())
                .build())
        .environmentNone()
        .input("Which units should I use for measurements? Check my saved preferences.")
        .build();
var attachmentEvents = agents.sessions().createStreaming(attachment);
```

```ruby
attachment = agents.sessions.create_streaming(
  agent: {
    model: "gpt-6.3-astra",
    tools: [
      {
        type: :memory,
        store_id: memory_store_id
      },
      { type: :history },
      {
        type: :programmatic_tool_calling,
        enabled: false
      }
    ]
  },
  environment: { type: :none },
  input: "Which units should I use for measurements? Check my saved preferences."
)
```

```bash
curl -sS --fail-with-body --no-buffer https://api.openai.com/v1/agents/sessions \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Content-Type: application/json" \
  --data-binary @- <<JSON
{
  "agent": {
    "model": "gpt-6.3-astra",
    "tools": [
      { "type": "memory", "store_id": "$memory_store_id" },
      { "type": "history" },
      { "type": "programmatic_tool_calling", "enabled": false }
    ]
  },
  "environment": { "type": "none" },
  "stream": true,
  "input": "Which units should I use for measurements? Check my saved preferences."
}
JSON
```


When you receive `agent.session.created`, find the `history` entry in `session.agent.tools`. Save its `store_id` to reuse the new history store. Keep the ID of the store with the booking message for the later example.

```json snippet=output reason="History tool entry from session.agent.tools"
{ "type": "history", "store_id": "histstore_example" }
```

Memory tool responses can also include the deprecated alias `memory_store_id`. Use `store_id` in requests.

If you [override a saved agent’s tools](https://developers.openai.com/api/docs/guides/agents-api/configuration.md#override-settings-for-one-session), include every tool you want to keep. Providing `agent.tools` replaces the saved list.

These sessions [run without a sandbox](https://developers.openai.com/api/docs/guides/agents-api/architecture.md#start-without-an-environment) and disable [Programmatic Tool Calling](https://developers.openai.com/api/docs/guides/tools-programmatic-tool-calling.md#agents-api) so the agent calls the tools directly.

## Manage memory notes

A memory store holds notes that both the agent and your application can edit. The agent can find notes by path or content. Your application uses the note’s `id` to retrieve, update, or delete it.

### Set memory instructions

By default, the `memory` tool prompts the agent to consult relevant notes and save or update useful information. Set `instructions` on the tool in `agent.tools` to tell the agent which details to save and when to update them.

```json snippet=reference reason="Memory tool configuration with custom instructions"
{
  "type": "memory",
  "store_id": "memstore_example",
  "instructions": "Save writing preferences only when the user asks you to remember them. Update the existing note when a preference changes."
}
```

Custom instructions replace the default memory guidance for this session. Include them again in any new session that needs the same guidance.

### Create a note

To [create a note](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/memory_stores/subresources/notes/methods/create), use the ID of the memory store that should hold it. The `path` identifies the note within the store. The `content` field holds its text.




Use `OpenAI(max_retries=0)` for note edits to disable automatic retries.







Use `new OpenAI({ maxRetries: 0 })` for note edits to disable automatic retries.







Use `openai.NewClient(option.WithMaxRetries(0))` for note edits to disable automatic retries.







Use `OpenAIOkHttpClient.builder().fromEnv().maxRetries(0).build()` for note edits to disable automatic retries.







Use `OpenAI::Client.new(max_retries: 0)` for note edits to disable automatic retries.




```typescript
const note = await agents.memoryStores.notes.create(memoryStoreId, {
  path: "style.md",
  content: "Use metric units.",
});
const noteId = note.id;
let revision = note.revision;
```

```python
note = agents.memory_stores.notes.create(
    memory_store_id, path="style.md", content="Use metric units."
)
note_id = note.id
```

```go
var noteID string
var revision int64

note, err := agents.MemoryStores.Notes.New(ctx, memoryStoreID, openai.BetaAgentMemoryStoreNoteNewParams{
	Path: "style.md", Content: "Use metric units.",
})
if err != nil {
	return err
}
noteID = note.ID
revision = note.Revision
```

```java
var note =
    agents
        .memoryStores()
        .notes()
        .create(
            memoryStoreId,
            NoteCreateParams.builder().path("style.md").content("Use metric units.").build());
```

```ruby
note = agents.memory_stores.notes.create(
  memory_store_id,
  path: "style.md",
  content: "Use metric units."
)
note_id = note.id
```

```bash
curl -sS --fail-with-body \
  "https://api.openai.com/v1/agents/memory_stores/$memory_store_id/notes" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Content-Type: application/json" \
  -d '{"path": "style.md", "content": "Use metric units."}'
```


Save the returned note ID to read, edit, or delete the note.

### List and read notes

If you know the path, [list the notes](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/memory_stores/subresources/notes/methods/list) and find the matching `path` in `data`. The list returns only metadata. While `has_more` is `true`, pass `last_id` as the `after` query parameter to get the next page.

```typescript
const notes = await agents.memoryStores.notes.list(memoryStoreId);
console.log(notes.data);
```

```python
notes = agents.memory_stores.notes.list(memory_store_id)
print(notes.data)
```

```go
notes, err := agents.MemoryStores.Notes.List(ctx, memoryStoreID, openai.BetaAgentMemoryStoreNoteListParams{})
if err != nil {
	return err
}
fmt.Println(notes.Data)
```

```java
var notes = agents.memoryStores().notes().list(memoryStoreId);
```

```ruby
notes = agents.memory_stores.notes.list(memory_store_id)
p notes.data
```

```bash
curl -sS --fail-with-body \
  "https://api.openai.com/v1/agents/memory_stores/$memory_store_id/notes" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1"
```


```json snippet=output reason="Note list excerpt with metadata and pagination fields"
{
  "data": [{ "id": "note_example", "path": "style.md", "revision": 1 }],
  "last_id": "note_example",
  "has_more": false
}
```

Use the matching entry’s `id` to [retrieve the note](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/memory_stores/subresources/notes/methods/retrieve). The response includes the note’s text and current version number (`revision`).

```typescript
const current = await agents.memoryStores.notes.retrieve(noteId, {
  store_id: memoryStoreId,
});
console.log(current.content, current.revision);
```

```python
current = agents.memory_stores.notes.retrieve(note_id, store_id=memory_store_id)
print(current.content, current.revision)
```

```go
current, err := agents.MemoryStores.Notes.Get(ctx, memoryStoreID, noteID)
if err != nil {
	return err
}
fmt.Println(current.Content, current.Revision)
```

```java
var current =
    agents
        .memoryStores()
        .notes()
        .retrieve(noteId, NoteRetrieveParams.builder().storeId(memoryStoreId).build());
long revision = current.revision();
```

```ruby
current = agents.memory_stores.notes.retrieve(note_id, store_id: memory_store_id)
puts current.content, current.revision
```

```bash
curl -sS --fail-with-body \
  "https://api.openai.com/v1/agents/memory_stores/$memory_store_id/notes/$note_id" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1"
```


```json snippet=output reason="Retrieved note excerpt showing the ID, path, content, and revision"
{
  "id": "note_example",
  "path": "style.md",
  "content": "Use metric units.",
  "revision": 1
}
```

### Update a note

When you [update a note](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/memory_stores/subresources/notes/methods/update), use the `revision` from the note you just read. In the response above, the revision is `1`. Passing that value as `expected_revision` prevents the edit from overwriting a concurrent change.

```typescript
const updated = await agents.memoryStores.notes.update(noteId, {
  store_id: memoryStoreId,
  content: "Use metric units and Celsius.",
  expected_revision: current.revision,
});
revision = updated.revision;
```

```python
updated = agents.memory_stores.notes.update(
    note_id,
    store_id=memory_store_id,
    content="Use metric units and Celsius.",
    expected_revision=current.revision,
)
revision = updated.revision
```

```go
updated, err := agents.MemoryStores.Notes.Update(ctx, memoryStoreID, noteID, openai.BetaAgentMemoryStoreNoteUpdateParams{
	Content: "Use metric units and Celsius.", ExpectedRevision: current.Revision,
})
if err != nil {
	return err
}
revision = updated.Revision
```

```java
var updated =
    agents
        .memoryStores()
        .notes()
        .update(
            noteId,
            NoteUpdateParams.builder()
                .storeId(memoryStoreId)
                .content("Use metric units and Celsius.")
                .expectedRevision(revision)
                .build());
revision = updated.revision();
```

```ruby
updated = agents.memory_stores.notes.update(
  note_id,
  store_id: memory_store_id,
  content: "Use metric units and Celsius.",
  expected_revision: current.revision
)
revision = updated.revision
```

```bash
curl -sS --fail-with-body \
  "https://api.openai.com/v1/agents/memory_stores/$memory_store_id/notes/$note_id" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Content-Type: application/json" \
  --data-binary @- <<JSON
{
  "content": "Use metric units and Celsius.",
  "expected_revision": $revision
}
JSON
```


A successful edit returns the updated note. Use its new `revision` for the next edit or deletion.

If the API returns `409` or `503`, read the note again and compare the stored content and revision with your intended change before retrying. An edit can take effect before the API returns `503`.

### Delete a note

To [delete the note](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/memory_stores/subresources/notes/methods/delete), pass its latest revision as `expected_revision`.

```typescript
await agents.memoryStores.notes.delete(noteId, {
  store_id: memoryStoreId,
  expected_revision: revision,
});
```

```python
agents.memory_stores.notes.delete(
    note_id, store_id=memory_store_id, expected_revision=revision
)
```

```go
if _, err := agents.MemoryStores.Notes.Delete(ctx, memoryStoreID, noteID,
	openai.BetaAgentMemoryStoreNoteDeleteParams{ExpectedRevision: revision}); err != nil {
	return err
}
```

```java
var deleted =
    agents
        .memoryStores()
        .notes()
        .delete(
            noteId,
            NoteDeleteParams.builder()
                .storeId(memoryStoreId)
                .expectedRevision(revision)
                .build());
```

```ruby
agents.memory_stores.notes.delete(
  note_id,
  store_id: memory_store_id,
  expected_revision: revision
)
```

```bash
curl -sS --fail-with-body -X DELETE \
  "https://api.openai.com/v1/agents/memory_stores/$memory_store_id/notes/$note_id?expected_revision=$revision" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1"
```


## Browse session history

Attach the `history` tool when you create each session whose messages you want the agent to search. Reuse the same history store ID to make those sessions searchable together. To limit a search to one conversation, include its session ID in `input` and ask the agent to use the `session_id` filter.

To browse the history in your application, use the store ID on the `history` tool to [list the sessions](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/history_stores/subresources/sessions/methods/list).

```typescript
const sessions = await agents.historyStores.sessions.list(historyStoreId);
console.log(sessions.data);
```

```python
sessions = agents.history_stores.sessions.list(history_store_id)
print(sessions.data)
```

```go
page, err := agents.HistoryStores.Sessions.List(ctx, historyStoreID, openai.BetaAgentHistoryStoreSessionListParams{})
if err != nil {
	return err
}
fmt.Println(page.Data)
```

```java
var historySessions = agents.historyStores().sessions().list(historyStoreId);
```

```ruby
sessions = agents.history_stores.sessions.list(history_store_id)
p sessions.data
```

```bash
curl -sS --fail-with-body \
  "https://api.openai.com/v1/agents/history_stores/$history_store_id/sessions" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1"
```


The list returns full session objects. While `has_more` is `true`, pass `next` as the `page` query parameter. Use a session’s `id` to [retrieve its messages and tool calls](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/subresources/items/methods/list).

## Inspect what each tool retrieved

A single [turn](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#sessions-and-turns) can use both tools. This example uses an application-written note and a message from an earlier session. Use the IDs of the stores that hold those inputs.

<details>
<summary>Populate both stores with sample data</summary>

Write a note directly to the memory store.

```typescript
const preference = await agents.memoryStores.notes.create(memoryStoreId, {
  path: "preferences.md",
  content: "Prefers aisle seats.",
});
```

```python
preference = agents.memory_stores.notes.create(
    memory_store_id, path="preferences.md", content="Prefers aisle seats."
)
```

```go
preference, err := agents.MemoryStores.Notes.New(ctx, memoryStoreID, openai.BetaAgentMemoryStoreNoteNewParams{
	Path: "preferences.md", Content: "Prefers aisle seats.",
})
if err != nil {
	return err
}
```

```java
var preference =
    agents
        .memoryStores()
        .notes()
        .create(
            memoryStoreId,
            NoteCreateParams.builder()
                .path("preferences.md")
                .content("Prefers aisle seats.")
                .build());
```

```ruby
preference = agents.memory_stores.notes.create(
  memory_store_id,
  path: "preferences.md",
  content: "Prefers aisle seats."
)
```

```bash
curl -sS --fail-with-body \
  "https://api.openai.com/v1/agents/memory_stores/$memory_store_id/notes" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Content-Type: application/json" \
  -d '{"path": "preferences.md", "content": "Prefers aisle seats."}'
```


Use the history store with the booking message. If you skipped the earlier example, [send the booking message in a session with history enabled](#attach-stores-to-a-session).

</details>

Attach both stores to a new session.

```typescript
const combined = await agents.sessions.create({
  agent: {
    model: "gpt-6.3-astra",
    tools: [
      {
        type: "memory",
        store_id: memoryStoreId,
        instructions:
          "Read the user's saved seat preference. Leave the notes unchanged.",
      },
      { type: "history", store_id: historyStoreId },
      { type: "programmatic_tool_calling", enabled: false },
    ],
  },
  environment: { type: "none" },
  input:
    "Use my saved seat preference to pick 12A (window) or 12C (aisle). " +
    "Find my Paris booking code in session history and include it in your answer.",
  stream: true,
});
```

```python
combined = agents.sessions.create(
    agent={
        "model": "gpt-6.3-astra",
        "tools": [
            {
                "type": "memory",
                "store_id": memory_store_id,
                "instructions": "Read the user's saved seat preference. Leave the notes unchanged.",
            },
            {"type": "history", "store_id": history_store_id},
            {"type": "programmatic_tool_calling", "enabled": False},
        ],
    },
    environment={"type": "none"},
    input=(
        "Use my saved seat preference to pick 12A (window) or 12C (aisle). "
        "Find my Paris booking code in session history and include it in your answer."
    ),
    stream=True,
)
```

```go
combined := agents.Sessions.NewStreaming(ctx, openai.BetaAgentSessionNewParams{
	Agent: openai.BetaAgentSessionNewParamsAgent{
		Model: openai.String("gpt-6.3-astra"),
		Tools: []openai.AgentToolParamUnion{
			{OfParamMemory: &openai.AgentToolParamMemory{
				StoreID:      openai.String(memoryStoreID),
				Instructions: openai.String("Read the user's saved seat preference. Leave the notes unchanged."),
			}},
			{OfParamHistory: &openai.AgentToolParamHistory{StoreID: openai.String(historyStoreID)}},
			{OfParamProgrammaticToolCalling: &openai.AgentToolParamProgrammaticToolCalling{Enabled: openai.Bool(false)}},
		},
	},
	Environment: openai.EnvironmentParamUnion{OfParamNone: &openai.EnvironmentParamNone{}},
	Input: openai.BetaAgentSessionNewParamsInputUnion{
		OfString: openai.String("Use my saved seat preference to pick 12A (window) or 12C (aisle). " +
			"Find my Paris booking code in session history and include it in your answer."),
	},
})
```

```java
var combined =
    SessionCreateParams.builder()
        .agent(
            SessionCreateParams.Agent.builder()
                .model("gpt-6.3-astra")
                .addTool(
                    AgentToolParam.Memory.builder()
                        .storeId(memoryStoreId)
                        .instructions(
                            "Read the user's saved seat preference. Leave the notes unchanged.")
                        .build())
                .addTool(AgentToolParam.History.builder().storeId(historyStoreId).build())
                .addTool(
                    AgentToolParam.ProgrammaticToolCalling.builder().enabled(false).build())
                .build())
        .environmentNone()
        .input(
            "Use my saved seat preference to pick 12A (window) or 12C (aisle). "
                + "Find my Paris booking code in session history and include it in your answer.")
        .build();
var combinedEvents = agents.sessions().createStreaming(combined);
```

```ruby
combined = agents.sessions.create_streaming(
  agent: {
    model: "gpt-6.3-astra",
    tools: [
      {
        type: :memory,
        store_id: memory_store_id,
        instructions: "Read the user's saved seat preference. Leave the notes unchanged."
      },
      {
        type: :history,
        store_id: history_store_id
      },
      {
        type: :programmatic_tool_calling,
        enabled: false
      }
    ]
  },
  environment: { type: :none },
  input: "Use my saved seat preference to pick 12A (window) or 12C (aisle). " \
         "Find my Paris booking code in session history and include it in your answer."
)
```

```bash
curl -sS --fail-with-body --no-buffer https://api.openai.com/v1/agents/sessions \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Content-Type: application/json" \
  --data-binary @- <<JSON
{
  "agent": {
    "model": "gpt-6.3-astra",
    "tools": [
      {
        "type": "memory",
        "store_id": "$memory_store_id",
        "instructions": "Read the user's saved seat preference. Leave the notes unchanged."
      },
      { "type": "history", "store_id": "$history_store_id" },
      { "type": "programmatic_tool_calling", "enabled": false }
    ]
  },
  "environment": { "type": "none" },
  "stream": true,
  "input": "Use my saved seat preference to pick 12A (window) or 12C (aisle). Find my Paris booking code in session history and include it in your answer."
}
JSON
```


Save the new session’s `id` from `agent.session.created`. After [the turn completes](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#follow-progress-and-handle-outcomes), [list the session’s items](https://developers.openai.com/api/docs/guides/agents-api/sessions/events.md#fetch-items-and-turns).

```typescript
const items = await agents.sessions.items.list(sessionId, {
  order: "asc",
  limit: 100,
});
console.log(items.data);
```

```python
items = agents.sessions.items.list(session_id, order="asc", limit=100)
print(items.data)
```

```go
items, err := agents.Sessions.Items.List(ctx, sessionID, openai.BetaAgentSessionItemListParams{
	Order: "asc", Limit: openai.Int(100),
})
if err != nil {
	return err
}
fmt.Println(items.Data)
```

```java
var items =
    agents
        .sessions()
        .items()
        .list(
            sessionId,
            ItemListParams.builder().order(ItemListParams.Order.ASC).limit(100).build());
```

```ruby
items = agents.sessions.items.list(session_id, order: :asc, limit: 100)
p items.data
```

```bash
curl -sS --fail-with-body \
  "https://api.openai.com/v1/agents/sessions/$session_id/items?order=asc&limit=100" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1"
```


Match each tool call (`function_call`) to its result (`function_call_output`) by `call_id`. Look for results with `status` set to `completed`. In this example, `output[0].text` contains each result as JSON.

### Memory search result

The `notes.search` result groups matches by note path. Each pair in `matches` gives the line number and the text on that line.

```json snippet=output reason="Decoded output of a completed notes.search call"
{
  "results": [
    {
      "path": "preferences.md",
      "matches": [[1, "Prefers aisle seats."]],
      "match_count": 1
    }
  ],
  "returned_files": 1
}
```

### History search result

The `history.search` result includes a `hits` array of message snippets. Results can include the current session. Check `ref.session_id` to identify the source conversation and `ref.item_id` to find the original message. This excerpt shows one hit from the earlier session.

```json snippet=output reason="Selected fields from a history.search hit for the earlier user message"
{
  "ref": { "session_id": "sess_earlier", "item_id": "msg_example" },
  "snippet": "My Paris booking code is ZX721."
}
```

### Final response

The agent used the note to choose between the options in `input` and quoted the code from the earlier message. The final [`agent.session.turn.output_text.done` event](https://developers.openai.com/api/docs/guides/agents-api/sessions/events.md#handle-updates) contained this text.

```json snippet=output reason="Final output text event excerpt from the same turn"
{
  "text": "Pick **12C (aisle)** to match your saved preference. Your Paris booking code is **ZX721**."
}
```

## Manage stores

| Operation                  | Memory                                                                                                                                     | History                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| List stores in the project | [`GET /v1/agents/memory_stores`](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/memory_stores/methods/list)                | [`GET /v1/agents/history_stores`](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/history_stores/methods/list)                |
| Retrieve a store           | [`GET /v1/agents/memory_stores/{store_id}`](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/memory_stores/methods/retrieve) | [`GET /v1/agents/history_stores/{store_id}`](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/history_stores/methods/retrieve) |
| Update a store             | [`POST /v1/agents/memory_stores/{store_id}`](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/memory_stores/methods/update)  | [`POST /v1/agents/history_stores/{store_id}`](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/history_stores/methods/update)  |

For both lists, pass `next` as the `page` query parameter while `has_more` is `true`, even if `data` is empty.

To rename a store or change its metadata, send `name`, `metadata`, or both. If you send `metadata`, include every key you want to keep.

```typescript
const updatedHistory = await agents.historyStores.update(historyStoreId, {
  metadata: { team: "support", region: "eu" },
});
console.log(updatedHistory.metadata);
```

```python
history = agents.history_stores.update(
    history_store_id, metadata={"team": "support", "region": "eu"}
)
```

```go
updatedHistory, err := agents.HistoryStores.Update(ctx, historyStoreID, openai.BetaAgentHistoryStoreUpdateParams{
	Metadata: map[string]string{"team": "support", "region": "eu"},
})
if err != nil {
	return err
}
fmt.Println(updatedHistory.Metadata)
```

```java
var updatedHistory =
    agents
        .historyStores()
        .update(
            historyStoreId,
            HistoryStoreUpdateParams.builder()
                .metadata(
                    HistoryStoreUpdateParams.Metadata.builder()
                        .putAdditionalProperty("team", JsonValue.from("support"))
                        .putAdditionalProperty("region", JsonValue.from("eu"))
                        .build())
                .build());
```

```ruby
history = agents.history_stores.update(
  history_store_id,
  metadata: {
    team: "support",
    region: "eu"
  }
)
p history.metadata
```

```bash
curl -sS --fail-with-body \
  "https://api.openai.com/v1/agents/history_stores/$history_store_id" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Content-Type: application/json" \
  -d '{"metadata": {"team": "support", "region": "eu"}}'
```


### Delete a history store

To [delete a history store](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/history_stores/methods/delete), pass the store’s ID. The original sessions remain available by session ID. To remove their saved work, [delete the sessions](https://developers.openai.com/api/docs/guides/agents-api/sessions/manage.md#delete-a-session).

```typescript
await agents.historyStores.delete(historyStoreId);
```

```python
agents.history_stores.delete(history_store_id)
```

```go
if _, err := agents.HistoryStores.Delete(ctx, historyStoreID); err != nil {
	return err
}
```

```java
var deleted = agents.historyStores().delete(historyStoreId);
```

```ruby
agents.history_stores.delete(history_store_id)
```

```bash
curl -sS --fail-with-body -X DELETE \
  "https://api.openai.com/v1/agents/history_stores/$history_store_id" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "OpenAI-Beta: agents=v1"
```