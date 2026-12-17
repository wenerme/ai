> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Webhooks

> **Note:**
>
> This feature is in [preview](/docs/models#preview).

Webhooks allow the Gemini API to push real-time notifications to your server
when asynchronous or Long-Running Operations (LROs) complete. This replaces the
need to poll the API for status updates, reducing latency and overhead.

Webhooks are available for operations like [Batch](/docs/batch-api) jobs,
[Interactions](/docs/interactions-overview) and [video generation](/docs/video).

## How it works {#how-it-works}

Instead of polling `GET /operations` repeatedly to check if a job is finished,
you can configure Gemini API Webhooks to send an HTTP POST request to your
listener URL immediately upon an event trigger.

The Gemini API supports two ways to configure webhooks:

* [**Static webhooks**](/docs/webhooks#static-webhooks): Project-level endpoints configured
  with the Gemini [WebhookService API](/api-reference/webhooks). Good for global integrations
  (e.g., notifying Slack, syncing a database).

* [**Dynamic webhooks**](/docs/webhooks#dynamic-webhooks): Request-level overrides passing a
  webhook URL in the configuration payload of a specific jobs call. Ideal for
  routing specific jobs to dedicated endpoints.


## Static webhooks {#static-webhooks}

Static webhooks are registered for a whole [project](/docs/api-key#google-cloud-projects) and trigger for any matching
event.

### Create a webhook {#create-webhook}

You can create endpoints using the SDK or REST API.

**IMPORTANT**: When creating a webhook, the API returns a **signing secret**
**only once**. You must store this securely (e.g. in your environment variables)
to verify signatures later. If you lose the signing secret, you'll have to
[rotate](/docs/webhooks#rotate-signing-secret) it.

Python

```python
from google import genai

client = genai.Client()

webhook = client.webhooks.create(
    name="MyBatchWebhook",
    subscribed_events=["batch.succeeded", "batch.failed"],
    uri="https://my-api.com/gemini-callback",
)

# Store webhook.new_signing_secret securely
webhook_secret = webhook.new_signing_secret
print(f"Created webhook: {webhook.name}, {webhook.id}")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI();

async function createWebhook() {
  const webhook = await client.webhooks.create({
    name: "MyBatchWebhook",
    subscribed_events: ["batch.succeeded", "batch.failed"],
    uri: "https://my-api.com/gemini-callback",
  });

  // Store webhook.signingSecret securely
  const webhookSecret = webhook.new_signing_secret;
  console.log(`Created webhook: ${webhook.name}, ${webhook.id}`);
}

await createWebhook();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.webhooks.Webhook;
import com.google.genai.gaos.models.webhooks.WebhookInput;
import com.google.genai.gaos.models.webhooks.WebhookSubscribedEvent;
import java.util.Arrays;

Client client = new Client();

WebhookInput input =
    WebhookInput.builder()
        .name("MyBatchWebhook")
        .subscribedEvents(
            Arrays.asList(
                WebhookSubscribedEvent.BATCH_SUCCEEDED, WebhookSubscribedEvent.BATCH_FAILED))
        .uri("https://my-api.com/gemini-callback")
        .build();

Webhook webhook = client.webhooks.create(input).webhook().get();

// Store webhook.newSigningSecret() securely
String webhookSecret = webhook.newSigningSecret().orElse("");
System.out.println(
    "Created webhook: " + webhook.name().orElse("") + ", " + webhook.id().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/operations"
    "google.golang.org/genai/interactions/models/webhooks"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Webhooks.Create(ctx, operations.CreateWebhookRequest{
        Body: webhooks.WebhookInput{
            Name: genai.Ptr("MyBatchWebhook"),
            SubscribedEvents: []webhooks.WebhookSubscribedEvent{
                webhooks.WebhookSubscribedEventBatchSucceeded,
                webhooks.WebhookSubscribedEventBatchFailed,
            },
            URI: "https://my-api.com/gemini-callback",
        },
    })
    if err != nil {
        log.Fatal(err)
    }

    webhook := res.Webhook
    // Store webhook.GetNewSigningSecret() securely
    _ = webhook.GetNewSigningSecret()
    fmt.Printf("Created webhook: %v, %v\n", webhook.GetName(), webhook.GetID())
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Webhooks;

var client = new Client();

var webhook = (await client.Webhooks.CreateAsync(new WebhookInput
{
    Name = "MyBatchWebhook",
    SubscribedEvents = new List<WebhookSubscribedEvent>
    {
        WebhookSubscribedEvent.BatchSucceeded,
        WebhookSubscribedEvent.BatchFailed,
    },
    Uri = "https://my-api.com/gemini-callback",
})).Webhook!;

// Store webhook.NewSigningSecret securely
var webhookSecret = webhook.NewSigningSecret;
Console.WriteLine($"Created webhook: {webhook.Name}, {webhook.Id}");
```

REST

```shell
curl -X POST \
  "https://generativelanguage.googleapis.com/v1/webhooks" \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -d '{
    "name": "MyBatchWebhook",
    "uri": "https://my-api.com/gemini-callback",
    "subscribed_events": ["batch.succeeded", "batch.failed"]
  }'
```

CLI

```bash
gemini-api webhooks create \
  --name MyBatchWebhook \
  --uri https://my-api.com/gemini-callback \
  --subscribed-events '["batch.succeeded","batch.failed"]'
```

For details on setting up your server to receive data, see the
[Handle webhook requests](/docs/webhooks#handle-webhook-requests) section.

### Get a webhook {#get-webhook}

Retrieve details about a specific webhook by its resource name.

Python

```python
from google import genai

client = genai.Client()

webhook = client.webhooks.get(id="")

print(f"Webhook: {webhook.name}")
print(f"URI: {webhook.uri}")
print(f"Events: {webhook.subscribed_events}")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI(); // Assumes process.env.GEMINI_API_KEY is set

async function getWebhook() {
  const webhook = await client.webhooks.get("");

  console.log(`Webhook: ${webhook.name}`);
  console.log(`URI: ${webhook.uri}`);
  console.log(`Events: ${webhook.subscribed_events}`);
}

await getWebhook();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.webhooks.Webhook;
import java.util.Collections;

Client client = new Client();

Webhook webhook = client.webhooks.get("<your_webhook_id>").webhook().get();

System.out.println("Webhook: " + webhook.name().orElse(""));
System.out.println("URI: " + webhook.uri().orElse(""));
System.out.println("Events: " + webhook.subscribedEvents().orElse(Collections.emptyList()));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Webhooks.Get(ctx, operations.GetWebhookRequest{
        ID: "<your_webhook_id>",
    })
    if err != nil {
        log.Fatal(err)
    }

    webhook := res.Webhook
    if webhook.Name != nil {
        fmt.Printf("Webhook: %s\n", *webhook.Name)
    }
    fmt.Printf("URI: %s\n", webhook.URI)
    fmt.Printf("Events: %v\n", webhook.SubscribedEvents)
}
```



C#

```csharp
using Google.GenAI;

var client = new Client();

var webhook = (await client.Webhooks.GetAsync("<your_webhook_id>")).Webhook!;

Console.WriteLine($"Webhook: {webhook.Name}");
Console.WriteLine($"URI: {webhook.Uri}");
Console.WriteLine($"Events: {string.Join(", ", webhook.SubscribedEvents ?? [])}");
```

REST

```shell
curl -X GET \
  "https://generativelanguage.googleapis.com/v1/webhooks/<your_webhook_id>" \
  -H "x-goog-api-key: $GEMINI_API_KEY"
```

CLI

```bash
gemini-api webhooks get YOUR_WEBHOOK_ID
```

### List webhooks {#list-webhooks}

List all configured webhooks for the current project, with optional pagination.

Python

```python
from google import genai

client = genai.Client()

webhooks = client.webhooks.list()

for wh in webhooks:
    print(f"{wh.id}: {wh.name} -> {wh.uri}")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI();

async function listWebhooks() {
  const webhooks = await client.webhooks.list();

  for (const wh of webhooks.webhooks || []) {
    console.log(`${wh.id}: ${wh.name} -> ${wh.uri}`);
  }
}

await listWebhooks();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.webhooks.Webhook;
import com.google.genai.gaos.models.webhooks.WebhookListResponse;
import java.util.Collections;

Client client = new Client();

WebhookListResponse response =
    client.webhooks.listDirect().webhookListResponse().orElse(new WebhookListResponse());

for (Webhook wh : response.webhooks().orElse(Collections.emptyList())) {
  System.out.println(
      wh.id().orElse("") + ": " + wh.name().orElse("") + " -> " + wh.uri().orElse(""));
}
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Webhooks.List(ctx, operations.ListWebhooksRequest{})
    if err != nil {
        log.Fatal(err)
    }

    if res.WebhookListResponse != nil {
        for _, wh := range res.WebhookListResponse.Webhooks {
            fmt.Printf("%v: %v -> %s\n", wh.GetID(), wh.GetName(), wh.URI)
        }
    }
}
```



C#

```csharp
using Google.GenAI;

var client = new Client();

var response = await client.Webhooks.ListAsync();

foreach (var wh in response.WebhookListResponse?.Webhooks ?? [])
{
    Console.WriteLine($"{wh.Id}: {wh.Name} -> {wh.Uri}");
}
```

REST

```shell
curl -X GET \
  "https://generativelanguage.googleapis.com/v1/webhooks" \
  -H "x-goog-api-key: $GEMINI_API_KEY"
```

CLI

```bash
gemini-api webhooks list
```

### Update a webhook {#update-webhook}

Update an existing webhook's properties such as the display name, target URI, or
subscribed events.

Python

```python
from google import genai

client = genai.Client()

updated_webhook = client.webhooks.update(
    id="",
    subscribed_events=["batch.succeeded", "batch.failed", "batch.cancelled"],
)

print(f"Updated webhook: {updated_webhook.name}")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI();

async function updateWebhook() {
  const updatedWebhook = await client.webhooks.update(
    "",
    {
      subscribed_events: ["batch.succeeded", "batch.failed", "batch.cancelled"],
    }
  );

  console.log(`Updated webhook: ${updatedWebhook.name}`);
}

await updateWebhook();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.webhooks.Webhook;
import com.google.genai.gaos.models.webhooks.WebhookUpdate;
import com.google.genai.gaos.models.webhooks.WebhookUpdateSubscribedEvent;
import java.util.Arrays;

Client client = new Client();

WebhookUpdate updateBody =
    WebhookUpdate.builder()
        .subscribedEvents(
            Arrays.asList(
                WebhookUpdateSubscribedEvent.BATCH_SUCCEEDED,
                WebhookUpdateSubscribedEvent.BATCH_FAILED,
                WebhookUpdateSubscribedEvent.of("batch.cancelled")))
        .build();

Webhook updatedWebhook =
    client.webhooks
        .update()
        .id("<your_webhook_id>")
        .updateMask("subscribed_events")
        .body(updateBody)
        .call()
        .webhook()
        .get();

System.out.println("Updated webhook: " + updatedWebhook.name().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/operations"
    "google.golang.org/genai/interactions/models/webhooks"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Webhooks.Update(ctx, operations.UpdateWebhookRequest{
        ID:         "<your_webhook_id>",
        UpdateMask: genai.Ptr("subscribed_events"),
        Body: &webhooks.WebhookUpdate{
            SubscribedEvents: []webhooks.WebhookUpdateSubscribedEvent{
                webhooks.WebhookUpdateSubscribedEventBatchSucceeded,
                webhooks.WebhookUpdateSubscribedEventBatchFailed,
                webhooks.WebhookUpdateSubscribedEvent("batch.cancelled"),
            },
        },
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Webhook.Name != nil {
        fmt.Printf("Updated webhook: %s\n", *res.Webhook.Name)
    }
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Requests;
using Google.GenAI.Interactions.Models.Webhooks;

var client = new Client();

var updatedWebhook = (await client.Webhooks.UpdateAsync(
    "<your_webhook_id>",
    new WebhookUpdate
    {
        SubscribedEvents = new List<WebhookUpdateSubscribedEvent>
        {
            WebhookUpdateSubscribedEvent.BatchSucceeded,
            WebhookUpdateSubscribedEvent.BatchFailed,
            WebhookUpdateSubscribedEvent.Of("batch.cancelled"),
        },
    },
    new UpdateWebhookOptions { UpdateMask = "subscribed_events" })).Webhook!;

Console.WriteLine($"Updated webhook: {updatedWebhook.Name}");
```

REST

```shell
curl -X PATCH \
  "https://generativelanguage.googleapis.com/v1/webhooks/<your_webhook_id>" \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -d '{
    "subscribed_events": ["batch.succeeded", "batch.failed", "batch.cancelled"]
  }'
```

CLI

```bash
gemini-api webhooks update YOUR_WEBHOOK_ID \
  --subscribed-events '["batch.succeeded","batch.failed","batch.expired"]'
```

### Delete a webhook {#delete-webhook}

Remove a webhook endpoint from the project. This stops future event deliveries
to that endpoint.

Python

```python
from google import genai

client = genai.Client()

client.webhooks.delete(id="")

print("Webhook deleted.")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI();

async function deleteWebhook() {
  await client.webhooks.delete("");

  console.log("Webhook deleted.");
}

await deleteWebhook();
```

Java

```java
import com.google.genai.Client;

Client client = new Client();

client.webhooks.delete("<your_webhook_id>");

System.out.println("Webhook deleted.");
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    _, err = client.Webhooks.Delete(ctx, operations.DeleteWebhookRequest{
        ID: "<your_webhook_id>",
    })
    if err != nil {
        log.Fatal(err)
    }

    fmt.Println("Webhook deleted.")
}
```



C#

```csharp
using Google.GenAI;

var client = new Client();

await client.Webhooks.DeleteAsync("<your_webhook_id>");

Console.WriteLine("Webhook deleted.");
```

REST

```shell
curl -X DELETE \
  "https://generativelanguage.googleapis.com/v1/webhooks/<your_webhook_id>" \
  -H "x-goog-api-key: $GEMINI_API_KEY"
```

CLI

```bash
gemini-api webhooks delete YOUR_WEBHOOK_ID
```

### Rotate a signing secret {#rotate-signing-secret}

Rotate the signing secret for a webhook. You can configure whether previously
active secrets are revoked immediately or after a 24-hour grace period.

**IMPORTANT**: The new signing secret is returned **only once** at rotation
time. Store it securely before updating your verification logic.

Python

```python
from google import genai
from google.genai import types

client = genai.Client()

response = client.webhooks.rotate_signing_secret(
    id="",
    revocation_behavior="revoke_previous_secrets_after_h24",
)

# Store response.secret securely, then update your server's verification config
print("New signing secret generated. Update your server configuration.")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI();

async function rotateSigningSecret() {
  const response = await client.webhooks.rotateSigningSecret(
    "",
    {
      revocation_behavior: "revoke_previous_secrets_after_h24",
    }
  );

  // Store response.secret securely, then update your server's verification config
  console.log("New signing secret generated. Update your server configuration.");
}

await rotateSigningSecret();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.webhooks.RevocationBehavior;
import com.google.genai.gaos.models.webhooks.RotateSigningSecretRequest;
import com.google.genai.gaos.models.webhooks.WebhookRotateSigningSecretResponse;

Client client = new Client();

RotateSigningSecretRequest requestBody =
    RotateSigningSecretRequest.builder()
        .revocationBehavior(RevocationBehavior.REVOKE_PREVIOUS_SECRETS_AFTER_H24)
        .build();

WebhookRotateSigningSecretResponse response =
    client.webhooks
        .rotateSigningSecret()
        .id("<your_webhook_id>")
        .body(requestBody)
        .call()
        .webhookRotateSigningSecretResponse()
        .get();

// Store response.secret() securely, then update your server's verification config
String newSecret = response.secret().orElse("");
System.out.println("New signing secret generated. Update your server configuration.");
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/operations"
    "google.golang.org/genai/interactions/models/webhooks"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Webhooks.RotateSigningSecret(ctx, operations.RotateSigningSecretRequest{
        ID: "<your_webhook_id>",
        Body: &webhooks.RotateSigningSecretRequest{
            RevocationBehavior: webhooks.RevocationBehaviorRevokePreviousSecretsAfterH24.ToPointer(),
        },
    })
    if err != nil {
        log.Fatal(err)
    }

    // Store res.WebhookRotateSigningSecretResponse.GetSecret() securely, then update your server's verification config
    _ = res.WebhookRotateSigningSecretResponse.GetSecret()
    fmt.Println("New signing secret generated. Update your server configuration.")
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Webhooks;

var client = new Client();

var response = (await client.Webhooks.RotateSigningSecretAsync(
    "<your_webhook_id>",
    new RotateSigningSecretRequest
    {
        RevocationBehavior = RevocationBehavior.RevokePreviousSecretsAfterH24,
    })).WebhookRotateSigningSecretResponse!;

// Store response.Secret securely, then update your server's verification config
var newSecret = response.Secret;
Console.WriteLine("New signing secret generated. Update your server configuration.");
```

REST

```shell
curl -X POST \
  "https://generativelanguage.googleapis.com/v1/webhooks/<your_webhook_id>:rotateSigningSecret" \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -d '{
    "revocation_behavior": "revoke_previous_secrets_after_h24"
  }'
```

CLI

```bash
gemini-api webhooks rotate-signing-secret YOUR_WEBHOOK_ID \
  --revocation-behavior revoke_previous_secrets_after_h24
```

### Handle webhook requests on a server {#handle-webhook-requests}

When an event happens that you're subscribed to, your webhook URL will receive
an HTTP POST request. Your endpoint must respond with a 2xx status
code within a few seconds to avoid a retry. To ensure delivery, the Gemini API
automatically retries failed requests for 24 hours using exponential backoff.

Gemini strictly follows the [Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks) specification for
security headers. Verify the payload on your server using the signed header
signatures and your stored static signing secret. See the [Webhook envelope](/docs/webhooks#webhook-envelope) section for the payload information.

Here is an example using Flask for the HTTP listener:

Python

```python
# pip install flask standardwebhooks
import os
from flask import Flask, request, jsonify
# Standard verification wrapper for Standard Webhook Headers
from standardwebhooks.webhooks import Webhook, WebhookVerificationError

app = Flask(__name__)

SIGNING_SECRET = os.environ.get('WEBHOOK_SIGNING_SECRET')

@app.route('/gemini-callback', methods=['POST'])
def gemini_callback():
    payload = request.get_data(as_text=True)
    headers = request.headers

    try:
        wh = Webhook(SIGNING_SECRET)
        event = wh.verify(payload, headers)
    except WebhookVerificationError as e:
        return jsonify({"error": "Signature invalid"}), 400

    # Process thin payload contents
    if event.get("type") == "batch.succeeded":
        print(f"Batch completed! ID: {event['data']['id']}")
        if event["data"].get("output_file_uri"):
            # For batch jobs with input file
            print(f"Batch file: {event['data']['output_file_uri']}")
    elif event.get("type") == "interaction.completed":
        print(f"Interaction completed! ID: {event['data']['id']}")
    elif event.get("type") == "video.generated":
        print(f"Video generated! URI: {event['data']['output_file_uri']}")

    return jsonify({"status": "received"}), 200

if __name__ == "__main__":
    app.run(port=8000)
```

JavaScript

```javascript
// npm install standardwebhooks
import { GoogleGenAI } from "@google/genai";
import { Webhook } from "standardwebhooks";
import express from "express";

const app = express();
const client = new GoogleGenAI();

// Don't use express.json() because signature verification needs the raw text body
app.use(express.text({ type: "application/json" }));

app.post("/gemini-callback", async (req, res) => {
  const payload = req.body;
  const headers = req.headers;

  try {
    const wh = new Webhook(process.env.WEBHOOK_SIGNING_SECRET || "");
    const event = wh.verify(payload, headers);
    console.log(`Event type: ${event.type}, data: ${JSON.stringify(event.data)}`);

          // Process thin payload contents
          if (event.type === "batch.succeeded") {
              console.log(`Batch completed! ID: ${event.data.id}`);
              if (event.data.output_file_uri) {
                  // For batch jobs with input file
                  console.log(`Batch file: ${event.data.output_file_uri}`);
              }
          } else if (event.type === "interaction.completed") {
              console.log(`Interaction completed! ID: ${event.data.id}`);
          } else if (event.type === "video.generated") {
              console.log(`Video generated! URI: ${event.data.output_file_uri}`);
          }

          res.status(200).json({ status: "received" });
      } catch (e) {
          console.error("Webhook verification failed:", e);
          res.status(400).send("Invalid signature");
      }
});

app.listen(8000, () => {
  console.log("Webhook server is running on port 8000");
});
```

Java

```java
import com.sun.net.httpserver.HttpServer;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

String signingSecret = System.getenv("WEBHOOK_SIGNING_SECRET");

HttpServer server = HttpServer.create(new InetSocketAddress(8000), 0);
server.createContext(
    "/gemini-callback",
    exchange -> {
      String payload =
          new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
      String msgId = exchange.getRequestHeaders().getFirst("webhook-id");
      String msgTimestamp = exchange.getRequestHeaders().getFirst("webhook-timestamp");
      String msgSignature = exchange.getRequestHeaders().getFirst("webhook-signature");

      try {
        String toSign = msgId + "." + msgTimestamp + "." + payload;
        Mac mac = Mac.getInstance("HmacSHA256");
        byte[] secretBytes =
            Base64.getDecoder().decode(signingSecret.replaceFirst("^whsec_", ""));
        mac.init(new SecretKeySpec(secretBytes, "HmacSHA256"));
        String expectedSig =
            "v1,"
                + Base64.getEncoder()
                    .encodeToString(mac.doFinal(toSign.getBytes(StandardCharsets.UTF_8)));

        if (msgSignature == null || !msgSignature.contains(expectedSig)) {
          byte[] resp = "{\"error\": \"Signature invalid\"}".getBytes(StandardCharsets.UTF_8);
          exchange.sendResponseHeaders(400, resp.length);
          try (OutputStream os = exchange.getResponseBody()) {
            os.write(resp);
          }
          return;
        }

        Matcher typeMatcher = Pattern.compile("\"type\"\\s*:\\s*\"([^\"]+)\"").matcher(payload);
        String type = typeMatcher.find() ? typeMatcher.group(1) : "";

        Matcher idMatcher = Pattern.compile("\"id\"\\s*:\\s*\"([^\"]+)\"").matcher(payload);
        String id = idMatcher.find() ? idMatcher.group(1) : "";

        Matcher uriMatcher =
            Pattern.compile("\"output_file_uri\"\\s*:\\s*\"([^\"]+)\"").matcher(payload);
        String outputFileUri = uriMatcher.find() ? uriMatcher.group(1) : "";

        if ("batch.succeeded".equals(type)) {
          System.out.println("Batch completed! ID: " + id);
          if (!outputFileUri.isEmpty()) {
            System.out.println("Batch file: " + outputFileUri);
          }
        } else if ("interaction.completed".equals(type)) {
          System.out.println("Interaction completed! ID: " + id);
        } else if ("video.generated".equals(type)) {
          System.out.println("Video generated! URI: " + outputFileUri);
        }

        byte[] resp = "{\"status\": \"received\"}".getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(200, resp.length);
        try (OutputStream os = exchange.getResponseBody()) {
          os.write(resp);
        }
      } catch (Exception e) {
        exchange.sendResponseHeaders(400, -1);
      }
    });
server.start();
```

Go

```go
package main

import (
    "crypto/hmac"
    "crypto/sha256"
    "encoding/base64"
    "encoding/json"
    "fmt"
    "io"
    "log"
    "net/http"
    "os"
    "strings"

)

func main() {
    signingSecret := os.Getenv("WEBHOOK_SIGNING_SECRET")

    http.HandleFunc("/gemini-callback", func(w http.ResponseWriter, r *http.Request) {
        payloadBytes, err := io.ReadAll(r.Body)
        if err != nil {
            http.Error(w, `{"error": "Failed to read body"}`, http.StatusBadRequest)
            return
        }
        payload := string(payloadBytes)
        msgID := r.Header.Get("webhook-id")
        msgTimestamp := r.Header.Get("webhook-timestamp")
        msgSignature := r.Header.Get("webhook-signature")

        secretBytes, err := base64.StdEncoding.DecodeString(strings.TrimPrefix(signingSecret, "whsec_"))
        if err != nil {
            http.Error(w, `{"error": "Invalid secret"}`, http.StatusBadRequest)
            return
        }

        toSign := fmt.Sprintf("%s.%s.%s", msgID, msgTimestamp, payload)
        mac := hmac.New(sha256.New, secretBytes)
        mac.Write([]byte(toSign))
        expectedSig := "v1," + base64.StdEncoding.EncodeToString(mac.Sum(nil))

        if msgSignature == "" || !strings.Contains(msgSignature, expectedSig) {
            http.Error(w, `{"error": "Signature invalid"}`, http.StatusBadRequest)
            return
        }

        var event struct {
            Type string `json:"type"`
            Data struct {
                ID            string `json:"id"`
                OutputFileURI string `json:"output_file_uri"`
            } `json:"data"`
        }
        _ = json.Unmarshal(payloadBytes, &event)

        switch event.Type {
        case "batch.succeeded":
            fmt.Printf("Batch completed! ID: %s\n", event.Data.ID)
            if event.Data.OutputFileURI != "" {
                fmt.Printf("Batch file: %s\n", event.Data.OutputFileURI)
            }
        case "interaction.completed":
            fmt.Printf("Interaction completed! ID: %s\n", event.Data.ID)
        case "video.generated":
            fmt.Printf("Video generated! URI: %s\n", event.Data.OutputFileURI)
        }

        w.Header().Set("Content-Type", "application/json")
        w.WriteHeader(http.StatusOK)
        _, _ = w.Write([]byte(`{"status": "received"}`))
    })

    log.Fatal(http.ListenAndServe(":8000", nil))
}
```



C#

```csharp
using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
var signingSecret = Environment.GetEnvironmentVariable("WEBHOOK_SIGNING_SECRET");
if (string.IsNullOrWhiteSpace(signingSecret))
{
    throw new InvalidOperationException("WEBHOOK_SIGNING_SECRET is not set.");
}
var secretBytes = Convert.FromBase64String(
    signingSecret.StartsWith("whsec_") ? signingSecret["whsec_".Length..] : signingSecret);

app.MapPost("/gemini-callback", async (HttpRequest request) =>
{
    using var reader = new StreamReader(request.Body);
    var payload = await reader.ReadToEndAsync();

    var msgId = request.Headers["webhook-id"].ToString();
    var msgTimestamp = request.Headers["webhook-timestamp"].ToString();
    var msgSignature = request.Headers["webhook-signature"].ToString();

    if (string.IsNullOrEmpty(msgId) || string.IsNullOrEmpty(msgTimestamp) || string.IsNullOrEmpty(msgSignature))
    {
        return Results.BadRequest(new { error = "Missing webhook headers" });
    }

    var now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    if (!long.TryParse(msgTimestamp, NumberStyles.Integer, CultureInfo.InvariantCulture, out var timestampSeconds) ||
        timestampSeconds < now - 300 || timestampSeconds > now + 300)
    {
        return Results.BadRequest(new { error = "Timestamp outside tolerance" });
    }

    using var hmac = new HMACSHA256(secretBytes);
    var toSign = Encoding.UTF8.GetBytes($"{msgId}.{msgTimestamp}.{payload}");
    var expectedBytes = hmac.ComputeHash(toSign);

    var isValid = false;
    foreach (var part in msgSignature.Split(' ', StringSplitOptions.RemoveEmptyEntries))
    {
        if (!part.StartsWith("v1,")) continue;
        try
        {
            var sigBytes = Convert.FromBase64String(part["v1,".Length..]);
            if (CryptographicOperations.FixedTimeEquals(sigBytes, expectedBytes))
            {
                isValid = true;
                break;
            }
        }
        catch (FormatException)
        {
        }
    }

    if (!isValid)
    {
        return Results.BadRequest(new { error = "Signature invalid" });
    }

    using var doc = JsonDocument.Parse(payload);
    var eventType = doc.RootElement.GetProperty("type").GetString();
    var data = doc.RootElement.GetProperty("data");

    if (eventType == "batch.succeeded")
    {
        Console.WriteLine($"Batch completed! ID: {data.GetProperty("id").GetString()}");
        if (data.TryGetProperty("output_file_uri", out var uri))
        {
            Console.WriteLine($"Batch file: {uri.GetString()}");
        }
    }
    else if (eventType == "interaction.completed")
    {
        Console.WriteLine($"Interaction completed! ID: {data.GetProperty("id").GetString()}");
    }
    else if (eventType == "video.generated")
    {
        Console.WriteLine($"Video generated! URI: {data.GetProperty("output_file_uri").GetString()}");
    }

    return Results.Ok(new { status = "received" });
});

app.Run("http://localhost:8000");
```

## Dynamic webhooks {#dynamic-webhooks}

Dynamic webhooks allow you to bind a webhook endpoint to a **specific request
configuration**, ideal for agent-orchestration queues. Dynamic webhooks leverage
asymmetric public-key JWKS signatures instead of symmetric secrets.

### Submit a dynamic request {#submit-dynamic-request}

Add a `webhook_config` when triggering an asynchronous job (e.g., creating a
Batch).

Python

```python
# This will only work for SDK newer than 2.0.0
from google import genai

client = genai.Client()

response = client.interactions.create(
    model='gemini-4-hydrogen',
    input='Tell me a short joke about programming.',
    background=True, # Required when webhook_config is specified
    webhook_config={
        'uris': ["https://my-api.com/gemini-webhook-dynamic"],
        'user_metadata': {"job_group": "nightly-eval", "priority": "high"}
    }
)

print(f"Interaction created! ID: {response.id}")
print(f"Status: {response.status}")
```

JavaScript

```javascript
// This will only work for SDK newer than 2.0.0
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI();

async function createInteractionWithWebhook() {
  const response = await client.interactions.create({
    model: "gemini-4-hydrogen",
    input: "Tell me a short joke about programming.",
    background: true, // Required when webhook_config is specified
    webhook_config: {
      uris: ["https://my-api.com/gemini-webhook-dynamic"],
      user_metadata: { job_group: "nightly-eval", priority: "high" },
    },
  });

  console.log(`Interaction created! ID: ${response.id}`);
  console.log(`Status: ${response.status}`);
}

await createInteractionWithWebhook();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionStatus;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.WebhookConfig;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

Client client = new Client();

Map<String, Object> userMetadata = new HashMap<>();
userMetadata.put("job_group", "nightly-eval");
userMetadata.put("priority", "high");

WebhookConfig webhookConfig =
    WebhookConfig.builder()
        .uris(Arrays.asList("https://my-api.com/gemini-webhook-dynamic"))
        .userMetadata(userMetadata)
        .build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.of("Tell me a short joke about programming."))
        .background(true) // Required when webhookConfig is specified
        .webhookConfig(webhookConfig)
        .build();

Interaction response =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

System.out.println("Interaction created! ID: " + response.id().orElse(""));
System.out.println(
    "Status: " + response.status().map(InteractionStatus::value).orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:      interactions.Model("gemini-4-hydrogen"),
            Input:      interactions.NewInteractionsInput("Tell me a short joke about programming."),
            Background: genai.Ptr(true), // Required when WebhookConfig is specified
            WebhookConfig: &interactions.WebhookConfig{
                Uris: []string{"https://my-api.com/gemini-webhook-dynamic"},
                UserMetadata: map[string]any{
                    "job_group": "nightly-eval",
                    "priority":  "high",
                },
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.ID != nil {
        fmt.Printf("Interaction created! ID: %s\n", *res.Interaction.ID)
    }
    fmt.Printf("Status: %s\n", res.Interaction.Status)
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var interaction = (await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = InteractionsInput.CreateStr("Tell me a short joke about programming."),
    Background = true, // Required when WebhookConfig is specified
    WebhookConfig = new WebhookConfig
    {
        Uris = new List<string> { "https://my-api.com/gemini-webhook-dynamic" },
        UserMetadata = new Dictionary<string, object>
        {
            ["job_group"] = "nightly-eval",
            ["priority"] = "high",
        },
    },
})).Interaction!;

Console.WriteLine($"Interaction created! ID: {interaction.Id}");
Console.WriteLine($"Status: {interaction.Status}");
```

REST

```shell
# Specifies the API revision to avoid breaking changes when they become default
curl -X POST \
  "https://generativelanguage.googleapis.com/v1/interactions" \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Tell me a short joke about programming.",
    "background": true,
    "webhook_config": {
      "uris": ["https://my-api.com/gemini-webhook-dynamic"],
      "user_metadata": {"job_group": "nightly-eval", "priority": "high"}
    }
  }'
```

CLI

```bash
gemini-api agent run "Tell me a short joke about programming." \
  -m gemini-4-hydrogen \
  --background --stream=false \
  --body '{"webhook_config": {
    "uris": ["https://my-api.com/gemini-webhook-dynamic"],
    "user_metadata": {"job_group": "nightly-eval", "priority": "high"}
  }}'
```

### Verify dynamic signatures (JWKS) {#verify-dynamic-signatures}

Gemini signs dynamic webhook requests using Ed25519 and includes the signature
in the `Webhook-Signature` header in the format `v1a,<signature>`. Gemini signs
the raw message payload constructed from the `Webhook-Id` header, the
`Webhook-Timestamp` header, and the unparsed request body:
`${webhook_id}.${webhook_timestamp}.${raw_body}`. Note that `Webhook-Id` and
`Webhook-Timestamp` are HTTP headers, distinct from the `id` and `timestamp`
fields in the JSON payload envelope.

During key rotation, Gemini includes multiple signatures separated by spaces in
the `Webhook-Signature` header. Because neither the header nor the keys specify
a Key ID (`kid`), your listener must attempt verification against each public
key in the key set until one succeeds. Note also that signatures in the header
use standard Base64 encoding, whereas public key coordinates (`x`) in the JWKS
use unpadded Base64url encoding.

To verify a dynamic webhook request, perform the following steps:

1. Validate the `Webhook-Timestamp` header against the current time to reject
   requests outside a 5-minute tolerance window.
2. Extract all `v1a,` signatures from the `Webhook-Signature` header and decode
   them using standard Base64.
3. Retrieve public keys from the Gemini API [JSON Web Key Set (JWKS)
   endpoint](https://generativelanguage.googleapis.com/.well-known/jwks.json)
   (`kty: OKP`, `crv: Ed25519`, `alg: EdDSA`), caching keys locally with a short
   time-to-live (TTL).
4. Verify the Ed25519 signature over
   `${webhook_id}.${webhook_timestamp}.${raw_body}` against the public keys.

Python

```python
# pip install cryptography flask requests
import base64
import json
import time
from cryptography.hazmat.primitives.asymmetric import ed25519
from flask import Flask, jsonify, request
import requests

app = Flask(__name__)

JWKS_URI = "https://generativelanguage.googleapis.com/.well-known/jwks.json"
CACHE_TTL_SECONDS = 300
_cached_keys = []
_cache_expires_at = 0


def get_public_keys():
  """Fetch public Ed25519 keys from the Gemini JWKS endpoint with caching."""
  global _cached_keys, _cache_expires_at
  now = time.time()
  if _cached_keys and now < _cache_expires_at:
    return _cached_keys

  response = requests.get(JWKS_URI, timeout=10)
  response.raise_for_status()
  jwks = response.json()
  keys = []
  for key in jwks.get("keys", []):
    if key.get("kty") == "OKP" and key.get("crv") == "Ed25519":
      x = key.get("x", "")
      # Add padding for urlsafe base64 decoding if required
      x += "=" * ((4 - len(x) % 4) % 4)
      key_bytes = base64.urlsafe_b64decode(x)
      keys.append(ed25519.Ed25519PublicKey.from_public_bytes(key_bytes))
  _cached_keys = keys
  _cache_expires_at = now + CACHE_TTL_SECONDS
  return keys


def verify_signature(
    webhook_id, timestamp, raw_body, signature_header, keys
):
  # Reject timestamps outside the 5-minute tolerance window
  now = int(time.time())
  if abs(now - int(timestamp)) > 300:
    raise ValueError("Timestamp outside tolerance window")

  message = f"{webhook_id}.{timestamp}.{raw_body}".encode("utf-8")

  # Extract v1a signatures (signatures may be space-separated)
  signatures = []
  for part in signature_header.split(" "):
    if part.startswith("v1a,"):
      sig_b64 = part[4:]
      signatures.append(base64.b64decode(sig_b64))

  if not signatures:
    raise ValueError("No v1a signatures found in header")

  for pub_key in keys:
    for sig in signatures:
      try:
        pub_key.verify(sig, message)
        return True
      except Exception:
        continue
  return False


@app.route("/gemini-webhook-dynamic", methods=["POST"])
def dynamic_handler():
  webhook_id = request.headers.get("Webhook-Id")
  timestamp = request.headers.get("Webhook-Timestamp")
  signature = request.headers.get("Webhook-Signature")
  raw_body = request.get_data(as_text=True)

  if not all([webhook_id, timestamp, signature]):
    return jsonify({"error": "Missing required webhook headers"}), 400

  try:
    keys = get_public_keys()
  except requests.RequestException:
    return jsonify({"error": "Failed to fetch public keys"}), 502

  try:
    if not verify_signature(
        webhook_id, timestamp, raw_body, signature, keys
    ):
      return jsonify({"error": "Invalid webhook signature"}), 400
  except Exception:
    return jsonify({"error": "Invalid webhook signature"}), 400

  # Parse the verified JSON payload
  try:
    event = json.loads(raw_body)
  except json.JSONDecodeError:
    return jsonify({"error": "Invalid JSON body"}), 400

  print(f"Verified dynamic webhook payload: {event.get('type')}")
  return jsonify({"status": "received"}), 200


if __name__ == "__main__":
  app.run(port=8000)
```

JavaScript

```javascript
// npm install express
import crypto from "crypto";
import express from "express";

const app = express();
// Signature verification requires the raw text body
app.use(express.text({ type: "application/json" }));

const JWKS_URI =
  "https://generativelanguage.googleapis.com/.well-known/jwks.json";
const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedKeys = [];
let cacheExpiresAt = 0;

async function getPublicKeys() {
  const now = Date.now();
  if (cachedKeys.length > 0 && now < cacheExpiresAt) {
    return cachedKeys;
  }

  const response = await fetch(JWKS_URI);
  if (!response.ok) {
    throw new Error(`Failed to fetch JWKS: ${response.statusText}`);
  }
  const jwks = await response.json();
  const keys = [];
  for (const key of jwks.keys || []) {
    if (key.kty === "OKP" && key.crv === "Ed25519") {
      keys.push(
        crypto.createPublicKey({
          key: {
            kty: "OKP",
            crv: "Ed25519",
            x: key.x,
          },
          format: "jwk",
        })
      );
    }
  }
  cachedKeys = keys;
  cacheExpiresAt = now + CACHE_TTL_MS;
  return keys;
}

function verifySignature(webhookId, timestamp, rawBody, signatureHeader, keys) {
  // Reject timestamps outside the 5-minute tolerance window
  const now = Math.floor(Date.now() / 1000);
  const ts = Number(timestamp);
  if (!Number.isInteger(ts) || Math.abs(now - ts) > 300) {
    throw new Error("Timestamp outside tolerance window");
  }

  const message = Buffer.from(`${webhookId}.${timestamp}.${rawBody}`, "utf8");

  // Extract all v1a signatures (signatures may be space-separated)
  const signatures = signatureHeader
    .split(" ")
    .filter((part) => part.startsWith("v1a,"))
    .map((part) => Buffer.from(part.slice(4), "base64"));

  if (signatures.length === 0) {
    throw new Error("No v1a signatures found in header");
  }

  for (const pubKey of keys) {
    for (const sig of signatures) {
      if (crypto.verify(null, message, pubKey, sig)) {
        return true;
      }
    }
  }
  return false;
}

app.post("/gemini-webhook-dynamic", async (req, res) => {
  const webhookId = req.headers["webhook-id"];
  const timestamp = req.headers["webhook-timestamp"];
  const signature = req.headers["webhook-signature"];
  const rawBody = req.body;

  if (
    !webhookId ||
    !timestamp ||
    !signature ||
    typeof rawBody !== "string"
  ) {
    res.status(400).json({ error: "Missing required webhook headers" });
    return;
  }

  let keys;
  try {
    keys = await getPublicKeys();
  } catch (err) {
    res.status(502).json({ error: "Failed to fetch public keys" });
    return;
  }

  try {
    if (!verifySignature(webhookId, timestamp, rawBody, signature, keys)) {
      res.status(400).json({ error: "Invalid webhook signature" });
      return;
    }
  } catch (err) {
    res.status(400).json({ error: "Invalid webhook signature" });
    return;
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch (err) {
    res.status(400).json({ error: "Invalid JSON body" });
    return;
  }

  console.log("Verified dynamic webhook payload:", event.type);
  res.status(200).json({ status: "received" });
});

app.listen(8000, () => {
  console.log("Webhook server is running on port 8000");
});
```

Java

```java
import com.sun.net.httpserver.HttpServer;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.PublicKey;
import java.security.Signature;
import java.security.SignatureException;
import java.security.spec.X509EncodedKeySpec;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

String jwksUri =
    "https://generativelanguage.googleapis.com/.well-known/jwks.json";
long cacheTtlSeconds = 300;
List<PublicKey> cachedKeys = new ArrayList<>();
long[] cacheExpiresAt = new long[] {0};

HttpServer server = HttpServer.create(new InetSocketAddress(8000), 0);
server.createContext(
    "/gemini-webhook-dynamic",
    exchange -> {
      String webhookId = exchange.getRequestHeaders().getFirst("Webhook-Id");
      String timestamp =
          exchange.getRequestHeaders().getFirst("Webhook-Timestamp");
      String sigHeader =
          exchange.getRequestHeaders().getFirst("Webhook-Signature");

      if (webhookId == null || timestamp == null || sigHeader == null) {
        byte[] resp =
            "{\"error\": \"Missing webhook headers\"}"
                .getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(400, resp.length);
        try (OutputStream os = exchange.getResponseBody()) {
          os.write(resp);
        }
        return;
      }

      try {
        long ts = Long.parseLong(timestamp);
        long now = Instant.now().getEpochSecond();
        if (Math.abs(now - ts) > 300) {
          throw new SecurityException("Timestamp outside tolerance window");
        }

        byte[] rawBodyBytes = exchange.getRequestBody().readAllBytes();
        String message =
            webhookId
                + "."
                + timestamp
                + "."
                + new String(rawBodyBytes, StandardCharsets.UTF_8);

        List<byte[]> signatures = new ArrayList<>();
        for (String part : sigHeader.split(" ")) {
          if (part.startsWith("v1a,")) {
            signatures.add(Base64.getDecoder().decode(part.substring(4)));
          }
        }
        if (signatures.isEmpty()) {
          throw new SecurityException("No v1a signatures found in header");
        }

        List<PublicKey> publicKeys = new ArrayList<>();
        synchronized (cachedKeys) {
          if (!cachedKeys.isEmpty() && now < cacheExpiresAt[0]) {
            publicKeys.addAll(cachedKeys);
          } else {
            byte[] derPrefix =
                new byte[] {
                  0x30, 0x2a, 0x30, 0x05, 0x06, 0x03, 0x2b, 0x65, 0x70, 0x03,
                  0x21, 0x00
                };
            KeyFactory kf = KeyFactory.getInstance("Ed25519");
            try (InputStream in = URI.create(jwksUri).toURL().openStream()) {
              String jwksJson =
                  new String(in.readAllBytes(), StandardCharsets.UTF_8);
              Matcher objMatcher =
                  Pattern.compile("\\{[^}]+\\}").matcher(jwksJson);
              Pattern xPattern =
                  Pattern.compile("\"x\"\\s*:\\s*\"([^\"]+)\"");
              Pattern ktyPattern = Pattern.compile("\"kty\"\\s*:\\s*\"OKP\"");
              Pattern crvPattern =
                  Pattern.compile("\"crv\"\\s*:\\s*\"Ed25519\"");
              while (objMatcher.find()) {
                String obj = objMatcher.group();
                if (ktyPattern.matcher(obj).find()
                    && crvPattern.matcher(obj).find()) {
                  Matcher xMatcher = xPattern.matcher(obj);
                  if (xMatcher.find()) {
                    byte[] rawPub =
                        Base64.getUrlDecoder().decode(xMatcher.group(1));
                    byte[] der = new byte[derPrefix.length + rawPub.length];
                    System.arraycopy(derPrefix, 0, der, 0, derPrefix.length);
                    System.arraycopy(
                        rawPub, 0, der, derPrefix.length, rawPub.length);
                    publicKeys.add(
                        kf.generatePublic(new X509EncodedKeySpec(der)));
                  }
                }
              }
              cachedKeys.clear();
              cachedKeys.addAll(publicKeys);
              cacheExpiresAt[0] = now + cacheTtlSeconds;
            } catch (Exception fetchErr) {
              byte[] resp =
                  "{\"error\": \"Failed to fetch public keys\"}"
                      .getBytes(StandardCharsets.UTF_8);
              exchange.sendResponseHeaders(502, resp.length);
              try (OutputStream os = exchange.getResponseBody()) {
                os.write(resp);
              }
              return;
            }
          }
        }

        boolean verified = false;
        for (PublicKey pubKey : publicKeys) {
          for (byte[] sig : signatures) {
            if (sig.length != 64) {
              continue;
            }
            try {
              Signature verifier = Signature.getInstance("Ed25519");
              verifier.initVerify(pubKey);
              verifier.update(message.getBytes(StandardCharsets.UTF_8));
              if (verifier.verify(sig)) {
                verified = true;
                break;
              }
            } catch (SignatureException e) {
              continue;
            }
          }
          if (verified) {
            break;
          }
        }

        if (!verified) {
          throw new SecurityException("Invalid webhook signature");
        }

        System.out.println(
            "Verified dynamic webhook payload: "
                + new String(rawBodyBytes, StandardCharsets.UTF_8));
        byte[] resp =
            "{\"status\": \"received\"}".getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(200, resp.length);
        try (OutputStream os = exchange.getResponseBody()) {
          os.write(resp);
        }
      } catch (Exception e) {
        byte[] resp =
            "{\"error\": \"Invalid webhook signature\"}"
                .getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(400, resp.length);
        try (OutputStream os = exchange.getResponseBody()) {
          os.write(resp);
        }
      }
    });
server.start();
```

Go

```go
package main

import (
  "crypto/ed25519"
  "encoding/base64"
  "encoding/json"
  "fmt"
  "io"
  "log"
  "net/http"
  "strconv"
  "strings"
  "sync"
  "time"
)

const jwksURI =
  "https://generativelanguage.googleapis.com/.well-known/jwks.json"

var (
  httpClient = &http.Client{Timeout: 10 * time.Second}
  keyMu      sync.RWMutex
  cachedKeys []ed25519.PublicKey
  cacheExp   time.Time
)

func getPublicKeys() ([]ed25519.PublicKey, error) {
  keyMu.RLock()
  if len(cachedKeys) > 0 && time.Now().Before(cacheExp) {
    keys := cachedKeys
    keyMu.RUnlock()
    return keys, nil
  }
  keyMu.RUnlock()

  keyMu.Lock()
  defer keyMu.Unlock()
  if len(cachedKeys) > 0 && time.Now().Before(cacheExp) {
    return cachedKeys, nil
  }

  resp, err := httpClient.Get(jwksURI)
  if err != nil {
    return nil, err
  }
  defer resp.Body.Close()
  if resp.StatusCode != http.StatusOK {
    return nil, fmt.Errorf("JWKS fetch returned status %d", resp.StatusCode)
  }

  jwksBytes, err := io.ReadAll(resp.Body)
  if err != nil {
    return nil, err
  }

  var jwks struct {
    Keys []struct {
      Kty string `json:"kty"`
      Crv string `json:"crv"`
      X   string `json:"x"`
    } `json:"keys"`
  }
  if err := json.Unmarshal(jwksBytes, &jwks); err != nil {
    return nil, err
  }

  var keys []ed25519.PublicKey
  for _, k := range jwks.Keys {
    if k.Kty == "OKP" && k.Crv == "Ed25519" {
      pubKeyBytes, err := base64.RawURLEncoding.DecodeString(k.X)
      if err == nil && len(pubKeyBytes) == ed25519.PublicKeySize {
        keys = append(keys, ed25519.PublicKey(pubKeyBytes))
      }
    }
  }
  cachedKeys = keys
  cacheExp = time.Now().Add(5 * time.Minute)
  return keys, nil
}

func main() {
  http.HandleFunc(
      "/gemini-webhook-dynamic",
      func(w http.ResponseWriter, r *http.Request) {
        webhookID := r.Header.Get("Webhook-Id")
        timestampStr := r.Header.Get("Webhook-Timestamp")
        sigHeader := r.Header.Get("Webhook-Signature")

        if webhookID == "" || timestampStr == "" || sigHeader == "" {
          http.Error(
              w, `{"error": "Missing webhook headers"}`, http.StatusBadRequest)
          return
        }

        ts, err := strconv.ParseInt(timestampStr, 10, 64)
        now := time.Now().Unix()
        if err != nil || now-ts > 300 || ts-now > 300 {
          http.Error(
              w,
              `{"error": "Timestamp outside tolerance window"}`,
              http.StatusBadRequest,
          )
          return
        }

        bodyBytes, err := io.ReadAll(r.Body)
        if err != nil {
          http.Error(
              w, `{"error": "Failed to read body"}`, http.StatusBadRequest)
          return
        }

        message := fmt.Sprintf(
            "%s.%s.%s", webhookID, timestampStr, string(bodyBytes))

        var signatures [][]byte
        for _, part := range strings.Split(sigHeader, " ") {
          if strings.HasPrefix(part, "v1a,") {
            sigBytes, err := base64.StdEncoding.DecodeString(
                strings.TrimPrefix(part, "v1a,"))
            if err == nil && len(sigBytes) == ed25519.SignatureSize {
              signatures = append(signatures, sigBytes)
            }
          }
        }
        if len(signatures) == 0 {
          http.Error(
              w,
              `{"error": "No v1a signatures found in header"}`,
              http.StatusBadRequest,
          )
          return
        }

        keys, err := getPublicKeys()
        if err != nil {
          http.Error(
              w,
              `{"error": "Failed to fetch public keys"}`,
              http.StatusBadGateway,
          )
          return
        }

        verified := false
        for _, pubKey := range keys {
          for _, sig := range signatures {
            if ed25519.Verify(pubKey, []byte(message), sig) {
              verified = true
              break
            }
          }
          if verified {
            break
          }
        }

        if !verified {
          http.Error(
              w,
              `{"error": "Invalid webhook signature"}`,
              http.StatusBadRequest,
          )
          return
        }

        var event struct {
          Type string `json:"type"`
        }
        if err := json.Unmarshal(bodyBytes, &event); err != nil {
          http.Error(
              w, `{"error": "Invalid JSON body"}`, http.StatusBadRequest)
          return
        }

        fmt.Printf(
            "Verified dynamic webhook payload: %s\n", event.Type)
        w.Header().Set("Content-Type", "application/json")
        w.WriteHeader(http.StatusOK)
        _, _ = w.Write([]byte(`{"status": "received"}`))
      })

  log.Fatal(http.ListenAndServe(":8000", nil))
}
```



C#

```csharp
// dotnet add package BouncyCastle.Cryptography
using System.Globalization;
using System.Text;
using System.Text.Json;
using Org.BouncyCastle.Math.EC.Rfc8032;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

const string jwksUri =
    "https://generativelanguage.googleapis.com/.well-known/jwks.json";
var cacheTtl = TimeSpan.FromMinutes(5);
var httpClient = new HttpClient { Timeout = TimeSpan.FromSeconds(10) };

var jwksLock = new SemaphoreSlim(1, 1);
IReadOnlyList<byte[]> cachedKeys = Array.Empty<byte[]>();
var cacheExpiresAt = DateTimeOffset.MinValue;

static byte[] Base64UrlDecode(string input)
{
    var s = input.Replace('-', '+').Replace('_', '/');
    return Convert.FromBase64String(s.PadRight(s.Length + (4 - s.Length % 4) % 4, '='));
}

async Task<IReadOnlyList<byte[]>> GetPublicKeysAsync()
{
    await jwksLock.WaitAsync();
    try
    {
        var now = DateTimeOffset.UtcNow;
        if (cachedKeys.Count > 0 && now < cacheExpiresAt)
        {
            return cachedKeys;
        }

        var jwksJson = await httpClient.GetStringAsync(jwksUri);
        using var jwksDoc = JsonDocument.Parse(jwksJson);
        var keys = new List<byte[]>();
        if (jwksDoc.RootElement.ValueKind == JsonValueKind.Object &&
            jwksDoc.RootElement.TryGetProperty("keys", out var keysProp) &&
            keysProp.ValueKind == JsonValueKind.Array)
        {
            foreach (var key in keysProp.EnumerateArray())
            {
                if (key.ValueKind == JsonValueKind.Object &&
                    key.TryGetProperty("kty", out var ktyEl) && ktyEl.ValueKind == JsonValueKind.String && ktyEl.GetString() == "OKP" &&
                    key.TryGetProperty("crv", out var crvEl) && crvEl.ValueKind == JsonValueKind.String && crvEl.GetString() == "Ed25519" &&
                    key.TryGetProperty("x", out var xEl) && xEl.ValueKind == JsonValueKind.String && xEl.GetString() is { Length: > 0 } xStr)
                {
                    try
                    {
                        var pubKeyBytes = Base64UrlDecode(xStr);
                        if (pubKeyBytes.Length == Ed25519.PublicKeySize)
                        {
                            keys.Add(pubKeyBytes);
                        }
                    }
                    catch (FormatException)
                    {
                    }
                }
            }
        }

        cachedKeys = keys;
        cacheExpiresAt = now.Add(cacheTtl);
        return keys;
    }
    finally
    {
        jwksLock.Release();
    }
}

app.MapPost("/gemini-webhook-dynamic", async (HttpRequest request) =>
{
    var webhookId = request.Headers["Webhook-Id"].ToString();
    var timestamp = request.Headers["Webhook-Timestamp"].ToString();
    var sigHeader = request.Headers["Webhook-Signature"].ToString();

    if (string.IsNullOrEmpty(webhookId) ||
        string.IsNullOrEmpty(timestamp) ||
        string.IsNullOrEmpty(sigHeader))
    {
        return Results.BadRequest(new { error = "Missing required webhook headers" });
    }

    // Reject timestamps outside the 5-minute tolerance window
    var now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    if (!long.TryParse(timestamp, NumberStyles.Integer, CultureInfo.InvariantCulture, out var ts) ||
        ts < now - 300 || ts > now + 300)
    {
        return Results.BadRequest(new { error = "Timestamp outside tolerance window" });
    }

    using var reader = new StreamReader(request.Body, Encoding.UTF8);
    var rawBody = await reader.ReadToEndAsync();
    var messageBytes = Encoding.UTF8.GetBytes($"{webhookId}.{timestamp}.{rawBody}");

    // Extract all v1a signatures (signatures may be space-separated)
    var signatures = new List<byte[]>();
    foreach (var part in sigHeader.Split(' ', StringSplitOptions.RemoveEmptyEntries))
    {
        if (!part.StartsWith("v1a,", StringComparison.Ordinal)) continue;
        try
        {
            var sigBytes = Convert.FromBase64String(part["v1a,".Length..]);
            if (sigBytes.Length == Ed25519.SignatureSize)
            {
                signatures.Add(sigBytes);
            }
        }
        catch (FormatException)
        {
        }
    }

    if (signatures.Count == 0)
    {
        return Results.BadRequest(new { error = "No v1a signatures found in header" });
    }

    IReadOnlyList<byte[]> keys;
    try
    {
        keys = await GetPublicKeysAsync();
    }
    catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException or JsonException)
    {
        return Results.Json(
            new { error = "Failed to fetch public keys" },
            statusCode: StatusCodes.Status502BadGateway);
    }

    var verified = false;
    foreach (var pubKey in keys)
    {
        foreach (var sig in signatures)
        {
            if (Ed25519.Verify(sig, 0, pubKey, 0, messageBytes, 0, messageBytes.Length))
            {
                verified = true;
                break;
            }
        }
        if (verified) break;
    }

    if (!verified)
    {
        return Results.BadRequest(new { error = "Invalid webhook signature" });
    }

    string? eventType = null;
    try
    {
        using var doc = JsonDocument.Parse(rawBody);
        if (doc.RootElement.ValueKind == JsonValueKind.Object &&
            doc.RootElement.TryGetProperty("type", out var typeProp) &&
            typeProp.ValueKind == JsonValueKind.String)
        {
            eventType = typeProp.GetString();
        }
    }
    catch (JsonException)
    {
        return Results.BadRequest(new { error = "Invalid JSON body" });
    }

    Console.WriteLine($"Verified dynamic webhook payload: {eventType}");
    return Results.Ok(new { status = "received" });
});

app.Run("http://localhost:8000");
```

## Webhook envelope {#webhook-envelope}

To avoid bandwidth congestion, Gemini webhooks use a **thin payload** model to
deliver data.
deliveries send a snapshot containing status details and pointers to results,
rather than the raw output file itself.

Here is an example payload format:

```json
{
  "type": "batch.succeeded",
  "version": "v1",
  "timestamp": "2026-01-22T12:00:00Z",
  "data": {
    "id": "batch_123456",
    "output_file_uri": "gs://my-bucket/results.jsonl"
  }
}
```

## Event catalog reference {#event-catalog}

The following events are triggered for supporting jobs:

| Event type | Trigger | Payload item (`data`) |
| :--- | :--- | :--- |
| `batch.succeeded` | Processing finished successfully. | `id`, `output_file_uri` |
| `batch.cancelled` | User cancelled request | `id` |
| `batch.expired` | Batch has not been processed (finished) in 24h timeframe | `id` |
| `batch.failed` | Batch job failed (system or validation error). | `id`, `error_code`, `error_message` |
| `interaction.requires_action` | Function call, user needs to do something | `id` |
| `interaction.completed` | LRO in interactions API succeeded | `id` |
| `interaction.failed` | LRO in interactions API failed (system or validation error). | `id`, `error_code`, `error_message` |
| `interaction.cancelled` | LRO in interactions API cancelled | `id` |
| `video.generated` | Video generation LRO completed. | `id`, `output_file_uri`, `file_name` |

## Best practices {#best-practices}

To ensure reliable, scalable operation:

* **Strict replay protection check**: All requests carry a `webhook-timestamp`
  header. Always validate this timestamp on your server configuration layer to
  reject payloads older than **5 minutes** (to mitigate replay attacks).

* **Cache JWKS public keys**: Cache public keys from the JWKS endpoint in
  memory with a short TTL (such as 5 minutes) to avoid network latency and
  protect your endpoint from outbound fetch amplification on every webhook.

* **Process asynchronously**: Respond with `2xx OK` immediately upon valid
  signature detection, and queue parsing operations internally. Prolonged listener
  hold times will trigger a delivery retry cycle.

* **Deduplication handling**: Standard webhooks deliver "At-least-once". Use the
  consistent `webhook-id` header to handle potential duplicates in higher
  congestion flows.


## What's next? {#whats-next}

* [Batch API](/docs/batch-api): Utilize webhooks to automate high volume endpoints.
