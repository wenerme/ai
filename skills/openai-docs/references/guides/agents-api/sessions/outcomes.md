# Check an agent's work with outcomes

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Set an **outcome** to define what success looks like for a session. After the main agent completes a turn successfully, a separate evaluator checks its work against your criteria.

If the work falls short, the evaluator tells the main agent what to fix. The agent revises its work automatically as long as the evaluator can check it again. The cycle ends when the work passes or the evaluator reaches the limit you set.

Use outcomes for checks that require judgment. A test can verify what a script prints. An evaluator can also review how the script computes the result.

To review actions before they run, see [Automatic review](https://developers.openai.com/api/docs/guides/agents-api/sessions/approvals.md).

## Define success

In `input`, tell the agent what to do. In `outcome.input`, tell the evaluator what to review, what evidence to use, and when to request a revision.

The evaluator can read files in the shared workspace but can't see the agent's conversation. Include the facts to verify in `outcome.input` or point to source files.

In this example, the agent writes and runs a Python script that calculates π to 20 decimal places. The evaluator checks two files in `/workspace/outputs/`.

- `pi.py` must calculate π from scratch. The evaluator rejects scripts that copy the answer from a string or use a precomputed value such as `math.pi`.
- `pi.txt` must contain only `3.14159265358979323846`.

## Set an outcome

Send `agent.session.input.set_outcome` in `events` when you [create the session](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#start-work). Choose the evaluator with `outcome.model`.

Set `max_iterations` to an integer from `1` to `10`. It counts completed evaluations, including the first check. Use `1` for feedback only. Here, `2` allows one revision and a second check.

[Set your API key](https://developers.openai.com/api/docs/guides/agents-api/quickstart.md#prerequisites). For cURL, use Bash with `jq` installed.

Copy the first two examples into the same file. In Go, put the code after the imports inside `func main()`. In Java, put it inside `public static void main(String[] args)` in your class. The cURL example defines a function that the [next example](#read-the-verdict) calls to start the session.

Ask the agent to calculate π to 20 decimal places

```typescript
import OpenAI from "openai";

const client = new OpenAI();
const sessions = client.beta.agents.sessions;
const maxIterations = 2;

const stream = await sessions.create({
  agent: { model: "gpt-6-astra" },
  environment: { type: "openai_hosted" },
  input:
    "Write /workspace/outputs/pi.py to compute pi from scratch " +
    "and print it to 20 decimal places. Run the script and save " +
    "its output to /workspace/outputs/pi.txt.",
  events: [
    {
      type: "agent.session.input.set_outcome",
      outcome: {
        model: "gpt-6-astra",
        input:
          "Read pi.py and pi.txt in /workspace/outputs/. Check that " +
          "pi.txt contains only 3.14159265358979323846 and pi.py " +
          "computes pi without hardcoding the answer or using a " +
          "precomputed value like math.pi.",
        max_iterations: maxIterations,
      },
    },
  ],
  stream: true,
});
```

```python
from openai import OpenAI

client = OpenAI()
sessions = client.beta.agents.sessions
max_iterations = 2

stream = sessions.create(
    agent={"model": "gpt-6-astra"},
    environment={"type": "openai_hosted"},
    input=(
        "Write /workspace/outputs/pi.py to compute pi from scratch "
        "and print it to 20 decimal places. Run the script and save "
        "its output to /workspace/outputs/pi.txt."
    ),
    events=[
        {
            "type": "agent.session.input.set_outcome",
            "outcome": {
                "model": "gpt-6-astra",
                "input": (
                    "Read pi.py and pi.txt in /workspace/outputs/. Check that "
                    "pi.txt contains only 3.14159265358979323846 and pi.py "
                    "computes pi without hardcoding the answer or using a "
                    "precomputed value like math.pi."
                ),
                "max_iterations": max_iterations,
            },
        }
    ],
    stream=True,
)
```

```go
package main

import (
	"context"
	"fmt"
	"log"

	"github.com/openai/openai-go/v4"
)

ctx := context.Background()
client := openai.NewClient()
sessions := client.Beta.Agents.Sessions
const maxIterations = 2
outcome := openai.AgentSessionInputParamAgentSessionInputSetOutcomeOutcome{
	Model:         "gpt-6-astra",
	MaxIterations: maxIterations,
	Input: openai.AgentSessionInputParamAgentSessionInputSetOutcomeOutcomeInputUnion{
		OfString: openai.String("Read pi.py and pi.txt in /workspace/outputs/. Check that " +
			"pi.txt contains only 3.14159265358979323846 and pi.py " +
			"computes pi without hardcoding the answer or using a " +
			"precomputed value like math.pi."),
	},
}
stream := sessions.NewStreaming(ctx, openai.BetaAgentSessionNewParams{
	Agent:       openai.BetaAgentSessionNewParamsAgent{Model: openai.String("gpt-6-astra")},
	Environment: openai.EnvironmentParamUnion{OfParamOpenAIHosted: &openai.EnvironmentParamOpenAIHosted{}},
	Input: openai.BetaAgentSessionNewParamsInputUnion{
		OfString: openai.String("Write /workspace/outputs/pi.py to compute pi from scratch " +
			"and print it to 20 decimal places. Run the script and save " +
			"its output to /workspace/outputs/pi.txt."),
	},
	Events: []openai.AgentSessionInputParamUnion{
		openai.AgentSessionInputParamOfParamAgentSessionInputSetOutcome(outcome),
	},
})
defer stream.Close()
```

```java
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.agents.AgentSessionInputParam.AgentSessionInputSetOutcome.Outcome;
import com.openai.models.beta.agents.EnvironmentParam;
import com.openai.models.beta.agents.sessions.SessionCreateParams;
import com.openai.models.beta.agents.sessions.events.EventCreateParams;
import com.openai.models.beta.agents.sessions.outcomeevaluations.OutcomeEvaluation;
import com.openai.models.beta.agents.sessions.outcomeevaluations.OutcomeEvaluationListParams;
import com.openai.models.beta.agents.sessions.outcomeevaluations.OutcomeEvaluationRetrieveParams;

var client = OpenAIOkHttpClient.fromEnv();
var sessions = client.beta().agents().sessions();
int maxIterations = 2;
var outcome =
    Outcome.builder()
        .model("gpt-6-astra")
        .maxIterations(maxIterations)
        .input(
            "Read pi.py and pi.txt in /workspace/outputs/. Check that "
                + "pi.txt contains only 3.14159265358979323846 and pi.py "
                + "computes pi without hardcoding the answer or using a "
                + "precomputed value like math.pi.")
        .build();
var request =
    SessionCreateParams.builder()
        .agent(SessionCreateParams.Agent.builder().model("gpt-6-astra").build())
        .environment(EnvironmentParam.OpenAIHosted.builder().build())
        .input(
            "Write /workspace/outputs/pi.py to compute pi from scratch "
                + "and print it to 20 decimal places. Run the script and save "
                + "its output to /workspace/outputs/pi.txt.")
        .addAgentSessionInputSetOutcomeEvent(outcome)
        .build();
var stream = sessions.createStreaming(request);
```

```ruby
require "openai"

client = OpenAI::Client.new
sessions = client.beta.agents.sessions
max_iterations = 2

stream = sessions.create_streaming(
  agent: { model: "gpt-6-astra" },
  environment: { type: :openai_hosted },
  input: "Write /workspace/outputs/pi.py to compute pi from scratch " \
         "and print it to 20 decimal places. Run the script and save " \
         "its output to /workspace/outputs/pi.txt.",
  events: [
    {
      type: :"agent.session.input.set_outcome",
      outcome: {
        model: "gpt-6-astra",
        input: "Read pi.py and pi.txt in /workspace/outputs/. Check that " \
               "pi.txt contains only 3.14159265358979323846 and pi.py " \
               "computes pi without hardcoding the answer or using a " \
               "precomputed value like math.pi.",
        max_iterations: max_iterations
      }
    }
  ]
)
```

```bash
set -euo pipefail
base_url=${OPENAI_BASE_URL:-https://api.openai.com/v1}
sessions="${base_url%/}/agents/sessions"
headers=(-H "Authorization: Bearer $OPENAI_API_KEY" -H "OpenAI-Beta: agents=v1")

start_session() {
  curl --no-buffer --fail --silent --show-error "$sessions" "${headers[@]}" \
    -H "Content-Type: application/json" --data-binary @- <<'JSON'
{
  "agent": { "model": "gpt-6-astra" },
  "environment": { "type": "openai_hosted" },
  "input": "Write /workspace/outputs/pi.py to compute pi from scratch and print it to 20 decimal places. Run the script and save its output to /workspace/outputs/pi.txt.",
  "events": [
    {
      "type": "agent.session.input.set_outcome",
      "outcome": {
        "model": "gpt-6-astra",
        "input": "Read pi.py and pi.txt in /workspace/outputs/. Check that pi.txt contains only 3.14159265358979323846 and pi.py computes pi without hardcoding the answer or using a precomputed value like math.pi.",
        "max_iterations": 2
      }
    }
  ],
  "stream": true
}
JSON
}
```


## Read the verdict

Each attempt has its own turn ID. Save the session and outcome IDs from `agent.session.outcome.set` and the turn ID from `agent.session.turn.completed`. Keep reading the [event stream](https://developers.openai.com/api/docs/guides/agents-api/sessions/events.md) after the turn ends. The evaluator sends its verdict in `agent.session.outcome.evaluation.completed`.

Wait for a pass or the last check

```typescript
let sessionId, outcomeId, turnId, finalCheck;
for await (const event of stream) {
  if (event.type === "agent.session.outcome.set") {
    sessionId = event.session_id;
    outcomeId = event.outcome_id;
    console.log("Session and outcome:", sessionId, outcomeId);
  } else if (event.type === "agent.session.turn.completed") {
    turnId = event.turn_id;
    console.log("Turn:", turnId);
  } else if (event.type === "agent.session.outcome.evaluation.completed") {
    const check = event.evaluation;
    if (check.outcome_id !== outcomeId) continue;
    console.log(check.turn_id, check.verdict, check.feedback ?? "");
    if (check.verdict === "pass" || check.iteration >= maxIterations) {
      finalCheck = check;
      break;
    }
  } else if (
    [
      "agent.session.outcome.evaluation.failed",
      "agent.session.outcome.evaluation.interrupted",
      "agent.session.turn.failed",
      "agent.session.turn.cancelled",
      "agent.session.failed",
    ].includes(event.type)
  ) {
    throw new Error(event.type);
  }
}
if (!sessionId || !outcomeId || !finalCheck) {
  throw new Error("Stream closed before the final verdict");
}
turnId = finalCheck.turn_id;
```

```python
outcome_id = None
with stream:
    for event in stream:
        if event.type == "agent.session.outcome.set":
            session_id, outcome_id = event.session_id, event.outcome_id
            print("Session and outcome:", session_id, outcome_id)
        elif event.type == "agent.session.turn.completed":
            turn_id = event.turn_id
            print("Turn:", turn_id)
        elif event.type == "agent.session.outcome.evaluation.completed":
            evaluation = event.evaluation
            if evaluation.outcome_id != outcome_id:
                continue
            print(evaluation.turn_id, evaluation.verdict, evaluation.feedback or "")
            if evaluation.verdict == "pass" or evaluation.iteration >= max_iterations:
                turn_id = evaluation.turn_id
                break
        elif event.type in (
            "agent.session.outcome.evaluation.failed",
            "agent.session.outcome.evaluation.interrupted",
            "agent.session.turn.failed",
            "agent.session.turn.cancelled",
            "agent.session.failed",
        ):
            raise RuntimeError(event.type)
    else:
        raise RuntimeError("Stream closed before the final verdict")
```

```go
var sessionID, outcomeID, turnID string
finished := false
for !finished && stream.Next() {
	event := stream.Current()
	switch event.Type {
	case "agent.session.outcome.set":
		sessionID, outcomeID = event.SessionID, event.OutcomeID
		fmt.Println("Session and outcome:", sessionID, outcomeID)
	case "agent.session.turn.completed":
		turnID = event.TurnID
		fmt.Println("Turn:", turnID)
	case "agent.session.outcome.evaluation.completed":
		check := event.Evaluation
		if check.OutcomeID != outcomeID {
			continue
		}
		fmt.Println(check.TurnID, check.Verdict, check.Feedback)
		if check.Verdict == "pass" || check.Iteration >= maxIterations {
			turnID, finished = check.TurnID, true
		}
	case "agent.session.outcome.evaluation.failed", "agent.session.outcome.evaluation.interrupted",
		"agent.session.turn.failed", "agent.session.turn.cancelled", "agent.session.failed":
		log.Fatal(event.Type)
	}
}
if err := stream.Err(); err != nil {
	log.Fatal(err)
}
if !finished {
	log.Fatal("Stream closed before the final verdict")
}
```

```java
String sessionId = null, outcomeId = null, turnId = null;
boolean finished = false;
try (stream) {
  var events = stream.stream().iterator();
  while (events.hasNext()) {
    var event = events.next();
    if (event.isOutcomeSet()) {
      sessionId = event.asOutcomeSet().sessionIdOrThrow();
      outcomeId = event.asOutcomeSet().outcomeIdOrThrow();
      System.out.println("Session and outcome: " + sessionId + " " + outcomeId);
    } else if (event.isTurnCompleted()) {
      turnId = event.asTurnCompleted().turnIdOrThrow();
      System.out.println("Turn: " + turnId);
    } else if (event.isOutcomeEvaluationCompleted()) {
      var check = event.asOutcomeEvaluationCompleted().evaluationOrThrow();
      if (!check.outcomeIdOrThrow().equals(outcomeId)) continue;
      var verdict = check.verdictOrThrow();
      System.out.printf(
          "%s %s %s%n", check.turnIdOrThrow(), verdict, check.feedback().orElse(""));
      if (verdict.equals(OutcomeEvaluation.Verdict.PASS)
          || check.iterationOrThrow() >= maxIterations) {
        turnId = check.turnIdOrThrow();
        finished = true;
        break;
      }
    } else if (event.isOutcomeEvaluationFailed()
        || event.isOutcomeEvaluationInterrupted()
        || event.isTurnFailed()
        || event.isTurnCancelled()
        || event.isFailed()) {
      throw new IllegalStateException("No verdict: " + event);
    }
  }
}
if (!finished) throw new IllegalStateException("Stream closed before the final verdict");
```

```ruby
def read_verdict(stream, max_iterations)
  ids = {}
  stream.each do |event|
    case event.type.to_s
    when "agent.session.outcome.set"
      ids[:session] = event.session_id
      ids[:outcome] = event.outcome_id
      puts "Session and outcome: #{ids[:session]} #{ids[:outcome]}"
    when "agent.session.turn.completed"
      puts "Turn: #{event.turn_id}"
    when "agent.session.outcome.evaluation.completed"
      check = event.evaluation
      next unless check.outcome_id == ids[:outcome]

      puts "#{check.turn_id} #{check.verdict} #{check.feedback}"
      if check.verdict.to_s == "pass" || check.iteration >= max_iterations
        return [ids[:session], ids[:outcome], check.turn_id]
      end
    when "agent.session.outcome.evaluation.failed", "agent.session.outcome.evaluation.interrupted",
         "agent.session.turn.failed", "agent.session.turn.cancelled", "agent.session.failed"
      raise event.type.to_s
    end
  end
  raise "Stream closed before the final verdict"
ensure
  stream.close
end

session_id, outcome_id, turn_id = read_verdict(stream, max_iterations)
```

```bash
outcome_id=""
finished=false
while IFS= read -r line; do
  [[ $line == data:* ]] || continue
  event=${line#data:}
  [[ $event != " [DONE]" && $event != "[DONE]" ]] || break
  type=$(jq -r '.type' <<<"$event")
  case "$type" in
    agent.session.outcome.set)
      session_id=$(jq -r '.session_id' <<<"$event")
      outcome_id=$(jq -r '.outcome_id' <<<"$event")
      echo "Session and outcome: $session_id $outcome_id"
      ;;
    agent.session.turn.completed)
      turn_id=$(jq -r '.turn_id' <<<"$event")
      echo "Turn: $turn_id"
      ;;
    agent.session.outcome.evaluation.completed)
      check=$(jq -c '.evaluation' <<<"$event")
      [[ $(jq -r '.outcome_id' <<<"$check") == "$outcome_id" ]] || continue
      jq -r '[.turn_id, .verdict, .feedback] | join(" ")' <<<"$check"
      if jq -e '.verdict == "pass" or .iteration >= 2' <<<"$check" >/dev/null; then
        turn_id=$(jq -r '.turn_id' <<<"$check")
        finished=true
        break
      fi
      ;;
    agent.session.outcome.evaluation.failed|agent.session.outcome.evaluation.interrupted|\
    agent.session.turn.failed|agent.session.turn.cancelled|agent.session.failed)
      echo "$type" >&2
      exit 1
      ;;
  esac
done < <(start_session)
if [[ $finished != true ]]; then
  echo "Stream closed before the final verdict" >&2
  exit 1
fi
```


Run the combined example with `python outcomes.py`, `node --experimental-strip-types outcomes.mts` (Node.js 22.6 or later), `ruby outcomes.rb`, `go run main.go`, or `bash outcomes.sh`. For Java, run the class with the SDK on your classpath.

The program prints the turn ID, verdict, and feedback for each attempt. If the first script prints `math.pi` to 20 decimal places, the evaluator might return this abbreviated event.

```json
{
  "type": "agent.session.outcome.evaluation.completed",
  "evaluation": {
    "outcome_id": "outcome_123",
    "turn_id": "turn_123",
    "iteration": 1,
    "status": "completed",
    "verdict": "needs_revision",
    "feedback": "Formatting math.pi to 20 decimal places gives 3.14159265358979311600. Compute pi with higher precision, then round the result and regenerate pi.txt."
  }
}
```

- If the verdict is `needs_revision` and checks remain, the agent revises its work automatically. Here, it might use Python's `decimal` module to compute π with extra precision and rerun the script. Wait for the next verdict. A new message can interrupt the evaluation.
- If the verdict is `pass`, [download the script with the SDK](https://developers.openai.com/api/docs/guides/agents-api/environments/files.md#openai-hosted-artifacts). Match `session_id`, `evaluation.turn_id`, and `/workspace/outputs/pi.py` to get the version that passed.
- If the verdict is `needs_revision` on the last check, the agent makes no further revisions. Review the feedback before using the script.

If you receive `agent.session.outcome.evaluation.failed` or `agent.session.outcome.evaluation.interrupted`, there's no verdict.

### Recover a missed verdict

If the stream disconnects after a turn ends, use the IDs you saved to find its evaluation. The original turn and its revisions share an outcome ID, so match the turn ID before you retrieve the evaluation.

Reuse the client or the cURL variables from the first example. If you restart your program, restore the session, outcome, and turn IDs from your application’s storage. Creating another session would start a new task.

Look up the evaluation for a specific turn

```typescript
const evaluations = sessions.outcomeEvaluations;
let found = false;
for await (const item of evaluations.list(outcomeId, {
  session_id: sessionId,
})) {
  if (item.turn_id !== turnId) continue;
  found = true;
  const check = await evaluations.retrieve(item.id, {
    session_id: sessionId,
    outcome_id: outcomeId,
  });
  if (check.status === "completed") {
    console.log(check.turn_id, check.verdict, check.feedback ?? "");
  } else {
    console.log(check.status);
  }
  break;
}
if (!found) console.log("No evaluation found for this turn");
```

```python
evaluations = sessions.outcome_evaluations
for item in evaluations.list(outcome_id, session_id=session_id):
    if item.turn_id != turn_id:
        continue
    check = evaluations.retrieve(item.id, session_id=session_id, outcome_id=outcome_id)
    if check.status == "completed":
        print(check.turn_id, check.verdict, check.feedback or "")
    else:
        print(check.status)
    break
else:
    print("No evaluation found for this turn")
```

```go
evaluations := sessions.OutcomeEvaluations
page, err := evaluations.List(ctx, sessionID, outcomeID,
	openai.BetaAgentSessionOutcomeEvaluationListParams{Limit: openai.Int(100)})
if err != nil {
	log.Fatal(err)
}
found := false
for _, item := range page.Data {
	if item.TurnID != turnID {
		continue
	}
	found = true
	check, err := evaluations.Get(ctx, sessionID, outcomeID, item.ID)
	if err != nil {
		log.Fatal(err)
	}
	if check.Status == "completed" {
		fmt.Println(check.TurnID, check.Verdict, check.Feedback)
	} else {
		fmt.Println(check.Status)
	}
	break
}
if !found {
	fmt.Println("No evaluation found for this turn")
}
```

```java
var evaluations = sessions.outcomeEvaluations();
var page =
    evaluations.list(
        OutcomeEvaluationListParams.builder()
            .sessionId(sessionId)
            .outcomeId(outcomeId)
            .build());
boolean found = false;
for (var item : page.autoPager()) {
  if (!item.turnIdOrThrow().equals(turnId)) continue;
  found = true;
  var check =
      evaluations.retrieve(
          item.idOrThrow(),
          OutcomeEvaluationRetrieveParams.builder()
              .sessionId(sessionId)
              .outcomeId(outcomeId)
              .build());
  if (check.statusOrThrow().equals(OutcomeEvaluation.Status.COMPLETED)) {
    System.out.printf(
        "%s %s %s%n",
        check.turnIdOrThrow(), check.verdictOrThrow(), check.feedback().orElse(""));
  } else {
    System.out.println(check.statusOrThrow());
  }
  break;
}
if (!found) System.out.println("No evaluation found for this turn");
```

```ruby
evaluations = sessions.outcome_evaluations
page = evaluations.list(outcome_id, session_id: session_id, limit: 100)
item = page.data&.find { |evaluation| evaluation.turn_id == turn_id }
if item
  check = evaluations.retrieve(item.id, session_id: session_id, outcome_id: outcome_id)
  if check.status.to_s == "completed"
    puts "#{check.turn_id} #{check.verdict} #{check.feedback}"
  else
    puts check.status
  end
else
  puts "No evaluation found for this turn"
end
```

```bash
evaluations="$sessions/$session_id/outcomes/$outcome_id/evaluations"
evaluation_id=$(curl -fsS "$evaluations?limit=100" "${headers[@]}" |
  jq -r --arg turn "$turn_id" '.data[] | select(.turn_id == $turn) | .id')
if [[ -n $evaluation_id ]]; then
  curl -fsS "$evaluations/$evaluation_id" "${headers[@]}" |
    jq -r 'if .status == "completed" then [.turn_id, .verdict, .feedback] | join(" ")
           else .status end'
else
  echo "No evaluation found for this turn"
fi
```


If the status is `queued` or `in_progress`, retrieve the evaluation again later using its ID. Read `verdict` only when the status is `completed`.

## Reuse the session

A session can have one active outcome. A `pass` stops revisions but leaves the outcome in place. Later turns use any `remaining_iterations`.

Before starting an unrelated task, clear the outcome on the same session.

Clear the outcome before starting another task

```typescript
await sessions.events.create(sessionId, {
  events: [{ type: "agent.session.input.clear_outcome" }],
});
```

```python
sessions.events.create(
    session_id,
    events=[{"type": "agent.session.input.clear_outcome"}],
)
```

```go
clear := openai.NewAgentSessionInputParamAgentSessionInputClearOutcome()
if err := sessions.Events.New(ctx, sessionID, openai.BetaAgentSessionEventNewParams{
	Events: []openai.AgentSessionInputParamUnion{{OfParamAgentSessionInputClearOutcome: &clear}},
}); err != nil {
	log.Fatal(err)
}
```

```java
sessions.events().create(sessionId, EventCreateParams.builder().addEventClearOutcome().build());
```

```ruby
sessions.events.create(
  session_id,
  events: [{ type: :"agent.session.input.clear_outcome" }]
)
```

```bash
curl -fsS "$sessions/$session_id/events" "${headers[@]}" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"type":"agent.session.input.clear_outcome"}]}'
```


To replace the outcome, send `agent.session.input.set_outcome` with the new criteria through the same events method. This creates a new outcome ID and resets the limit. Clearing or replacing an outcome interrupts a pending evaluation without canceling the agent's current turn.