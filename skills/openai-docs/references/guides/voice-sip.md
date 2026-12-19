# Telephony and SIP

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

You are responsible for ensuring that your and your End Users’ API use complies with all applicable laws and regulations, including obtaining required consent, honoring applicable do-not-call, time-of-day, and opt-out requirements, and providing required disclosures.

Choose your API to see its connection steps and session events.



Connect incoming and outgoing phone calls to GPT-Live through a SIP trunk. Your provider exchanges call audio with OpenAI, while your backend handles session configuration, call controls, and business logic. SIP signaling uses TLS, and GPT-Live requires SRTP for call audio.

- [Handle an inbound call](#handle-an-inbound-call): receive an incoming-call webhook, then accept or reject the call.
- [Place an outbound call](#place-an-outbound-call): create a session to dial a phone number through your provider. No incoming-call webhook or accept request is needed.

Use a [sideband connection](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live) when your backend needs to receive session events or send commands. It attaches to the existing conversation while SIP carries the audio. Assign one handler to each action so that duplicate webhook deliveries or events observed on multiple connections don't execute tools twice.

## Handle an inbound call

Route incoming phone calls from your SIP provider to your OpenAI project. Your backend receives a webhook and decides whether to accept each call.

### Configure your phone number and trunk

Use a SIP trunking provider, such as Twilio, to connect a phone number to GPT-Live. After purchasing a number from your provider:

1. Open your project in [OpenAI settings](https://platform.openai.com/settings). Under **Webhooks**, create a [webhook endpoint](https://developers.openai.com/api/docs/guides/webhooks.md) subscribed to `live.transport.incoming`.
2. Find your project ID under **General**. It starts with `proj_`; use the same project that owns the webhook.
3. Point your provider's SIP trunk at the global SIP URI, `sip:$PROJECT_ID@sip.api.openai.com;transport=tls`, or use one of these regional endpoints:
   - For European data residency, use `sip:$PROJECT_ID@sip-eu.api.openai.com;transport=tls`.
   - For SIP hosts physically located in India, use `sip:$PROJECT_ID@sip-in.api.openai.com;transport=tls`.

Confirm that GPT-Live SIP support is enabled for your project and that your
  provider's SIP trunk is routed to that project before using this flow.

### Receive the incoming call

When OpenAI receives a call for your project, it sends a `live.transport.incoming` event to your webhook endpoint. Verify the webhook signature and deduplicate deliveries, then accept or reject the call.

The webhook identifies a SIP call with `data.type: "sip"` and provides `data.session_id`. Use that session ID unchanged for every Live call action. Treat `data.sip_headers` as untrusted caller metadata, not authorization.

For example, the webhook body contains:

```json
{
  "object": "event",
  "id": "evt_abc123",
  "type": "live.transport.incoming",
  "created_at": 1750287018,
  "data": {
    "type": "sip",
    "session_id": "live_123",
    "sip_headers": [
      { "name": "From", "value": "sip:+14155550123@sip.example.com" },
      { "name": "To", "value": "sip:+18005550100@sip.example.com" },
      { "name": "Call-ID", "value": "call-123@example.com" }
    ]
  }
}
```

The `created_at` field is a Unix timestamp in seconds. Delivery headers include `webhook-id` for deduplication, `webhook-timestamp` for the delivery attempt, and `webhook-signature` for signature verification. See [webhook verification examples](https://developers.openai.com/api/docs/guides/webhooks.md#verifying-webhook-signatures) for server-side handlers.

Existing integrations may still receive the deprecated `live.call.incoming` event, which has no `data.type`. During migration, handle both names and retain the old subscription until legacy deliveries and retries have drained. The same pending call can also emit a Realtime webhook; assign one handler to the accept/reject decision rather than accepting through both APIs.

### Accept or reject the call

Apply your application's authorization and routing rules. To [accept the call](https://developers.openai.com/api/reference/resources/live/subresources/sessions/methods/accept), send an authenticated `POST /v1/live/sessions/{session_id}/accept` request with a top-level `session` object:

```json
{
  "session": {
    "type": "live",
    "model": "gpt-live-1.1",
    "instructions": "You are answering an inbound support call.",
    "audio": { "output": { "voice": "marin" } },
    "delegation": { "type": "client" }
  }
}
```

Use `Authorization: Bearer $OPENAI_API_KEY` from your trusted backend for call-control requests. Choose the voice and delegation mode at acceptance. SIP negotiates the audio format, so omit `audio.format`. The example selects client delegation; your backend must handle delegated work. See [Delegation and tools](https://developers.openai.com/api/docs/guides/live-delegation.md) for client and Responses configurations.

A successful acceptance returns `200 OK` with an empty body after session initialization. Handle HTTP errors before treating the call as accepted.

To [reject the call](https://developers.openai.com/api/reference/resources/live/subresources/sessions/methods/reject), send `POST /v1/live/sessions/{session_id}/reject` with a SIP status, such as `{ "status_code": 486 }` for busy. The status must be an integer from 300 through 699. The first accept or reject decision wins; a later competing decision returns `decision_already_made`.

### Attach your backend

After acceptance, connect a [sideband WebSocket](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live) at `wss://api.openai.com/v1/live/sessions/{session_id}/attach`. Use the accepted session ID and the same project authentication and connection headers. Do not send `session.start` again.

SIP carries the call audio. Use the sideband for transcripts, delegation, tools, commands, and reflected audio. Choose one owner for each side effect, even if multiple connections observe an event.

Once connected, use the [active call controls](#manage-an-active-call) to send keypad tones, transfer the call, or hang up.

## Place an outbound call

Call a phone number through your SIP provider with [Create session](https://developers.openai.com/api/reference/resources/live/methods/create). Your provider handles the phone network connection while GPT-Live carries the conversation.

Outbound SIP calling is available to all organizations through the Live API,
  not the Realtime API call-creation endpoint.

### Configure your trunk

Use a trunk that supports TLS signaling and SDES-SRTP media. Enable SRTP in your provider's settings before placing a call.

Supply the trunk configuration with each request:

| Field                           | Value                                                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `transport.destination`         | The phone number to call, in E.164 format, such as `+14155550123`. SIP URI destinations aren't supported.          |
| `transport.trunk.provider_url`  | A provider endpoint such as `sips:sip.example.com:5061`. The default port is `5061`; `;transport=tcp` is optional. |
| `transport.trunk.auth.type`     | `digest` for SIP Digest authentication.                                                                            |
| `transport.trunk.auth.username` | Your provider's SIP username.                                                                                      |
| `transport.trunk.auth.password` | Your provider's SIP password.                                                                                      |
| `transport.trunk.caller_number` | The caller phone number to send to your provider, in E.164 format.                                                 |

The provider endpoint must use `sips:` for TLS signaling. Don't include credentials, paths, URI headers, or other URI parameters in the URL. Local hostnames and literal private or local IP addresses are rejected. Keep your OpenAI API key and SIP credentials on your server.

### Create the session

Send `POST /v1/live/sessions` with your session configuration and `transport.type: "sip"`. Choose the voice and delegation mode when creating the session. Omit `audio.format` because SIP negotiates the audio format.

This example uses `curl` and `jq`. Set `OPENAI_API_KEY`, `SIP_USERNAME`, and `SIP_PASSWORD` in your server environment, and replace the example provider endpoint and phone numbers with your own values. The example selects client delegation; your backend must handle [delegated work](https://developers.openai.com/api/docs/guides/live-delegation.md).

```bash
jq -n \
  --arg username "$SIP_USERNAME" \
  --arg password "$SIP_PASSWORD" \
  '{
    "session": {
      "model": "gpt-live-1.1",
      "instructions": "Help the user schedule an appointment.",
      "audio": { "output": { "voice": "marin" } },
      "delegation": { "type": "client" }
    },
    "transport": {
      "type": "sip",
      "destination": "+14155550123",
      "trunk": {
        "provider_url": "sips:sip.example.com:5061",
        "auth": {
          "type": "digest",
          "username": $username,
          "password": $password
        },
        "caller_number": "+14155550100"
      }
    }
  }' | curl https://api.openai.com/v1/live/sessions \
    -H "Authorization: Bearer $OPENAI_API_KEY" \
    -H "Content-Type: application/json" \
    --data-binary @-
```

The API returns `201 Created` when the session initializes. Retrying the request can place a second call.

```json
{
  "session": { "id": "live_123" },
  "transport": { "type": "sip" }
}
```

The response contains no SDP or trunk credentials. Use `session.id` unchanged for the sideband connection and call controls. Wait for `transport.answered` to confirm pickup. You don't need an incoming-call webhook or an accept request for an outbound call.

### Monitor and end the call

Attach your backend to `wss://api.openai.com/v1/live/sessions/{session_id}/attach` using your OpenAI API key. Don't send `session.start` again. The [sideband connection](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live) carries conversation events, delegated work, and call progress while SIP carries the audio.

| Event                | Meaning                                                                                   |
| -------------------- | ----------------------------------------------------------------------------------------- |
| `transport.ringing`  | The provider reports ringing or early media.                                              |
| `transport.answered` | The call has been answered and media is established.                                      |
| `transport.failed`   | Call setup failed after session initialization. Inspect `error.code` and `error.message`. |

Each call-progress event includes `event_id` and `session_id`. Attach immediately after creation: the sideband first replays events from the preceding 3 seconds, then continues with new events, so a later attachment can miss earlier call progress. This replay window also applies to conversation events and reflected audio. Replayed call-progress events retain their original event IDs. Deduplicate them by `event_id`. See [Replay on attachment](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live#replay-on-attachment) for details.

Once connected, use the [active call controls](#manage-an-active-call) to send keypad tones, transfer the call, or hang up. Keep the sideband open for `session.closed` and final usage as described in [Usage and graceful close](https://developers.openai.com/api/docs/guides/live-conversations.md#usage-and-graceful-close).

### Handle limits and errors

Ringing is limited to 3 minutes, and a connected call is limited to 2 hours. These limits aren't configurable in the creation request.

Invalid session configuration is returned on the creation request. Transport setup failures can return `502`, and initialization timeouts return `504`. After creation succeeds, monitor `transport.failed` for asynchronous setup failures.

## Manage an active call

These controls apply to both inbound and outbound SIP calls.





### Send and receive keypad events

The sideband receives [`transport.dtmf.received`](https://developers.openai.com/api/reference/resources/live/sideband-websocket#transport.dtmf.received) when the caller presses a key. To send a DTMF tone to the SIP trunk, send a [`transport.dtmf.send` client event](https://developers.openai.com/api/reference/resources/live/sideband-websocket#transport.dtmf.send) over the sideband WebSocket. After the tone is successfully sent, the sideband receives [`transport.dtmf.sent`](https://developers.openai.com/api/reference/resources/live/sideband-websocket#transport.dtmf.sent).

If you supply an `event_id`, the notification includes it as `client_event_id`; failures return an `error` event with `error.client_event_id`.

### Transfer or end the call

To [transfer the call](https://developers.openai.com/api/reference/resources/live/subresources/sessions/methods/refer), send `POST /v1/live/sessions/{session_id}/refer` with `{ "target_uri": "sip:agent@example.com" }` for your destination. To [hang up](https://developers.openai.com/api/reference/resources/live/subresources/sessions/methods/hangup), send `POST /v1/live/sessions/{session_id}/hangup` with no request body. Both return `200 OK` with an empty body on success.

The transfer target becomes the SIP `Refer-To` header and can be a telephone URI such as `tel:+14155550123` or a SIP URI such as `sip:agent@example.com`. Your provider handles the remaining transfer flow.

Keep the sideband open until `session.closed` supplies final usage. See [Usage and graceful close](https://developers.openai.com/api/docs/guides/live-conversations.md#usage-and-graceful-close) for usage reporting and close reasons.

## SIP network requirements

GPT-Live SIP calls use separate network paths for signaling and media. Configure your network to allow both:

- **SIP signaling:** `sip.api.openai.com` and `sip-eu.api.openai.com` are GeoIP-routed endpoints. The India endpoint, `sip-in.api.openai.com`, routes to SIP hosts in India. Allow outbound TCP/TLS traffic to the addresses returned by DNS for your chosen endpoint on port `5061`.
- **SRTP media:** The API specifies a separate media IP address and UDP port in the negotiated SDP. Allow bidirectional SRTP traffic over UDP to and from the following CIDRs:
  - `13.79.45.80/28`
  - `20.204.17.112/28`
  - `23.98.140.64/28`
  - `40.67.149.176/28`
  - `40.83.204.240/28`

## Next steps with GPT-Live

- [Prompting guide](https://developers.openai.com/api/docs/guides/voice-prompting.md?api=live): write instructions for your voice agent.
- [Webhooks and server-side controls](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live): manage a session from your backend.
- [Delegation and tools](https://developers.openai.com/api/docs/guides/live-delegation.md): connect speech to your reasoning and tool backend.
- [Managing sessions](https://developers.openai.com/api/docs/guides/live-conversations.md): handle transcripts, session state, and close.
- [Latency and cost](https://developers.openai.com/api/docs/guides/voice-latency-cost.md?api=live): understand latency and usage.
- [GPT-Live partner integrations](https://developers.openai.com/api/docs/guides/live-partner-integrations.md): find provider-specific setup guides and examples.






[SIP](https://en.wikipedia.org/wiki/Session_Initiation_Protocol) is a
protocol used to make phone calls over the internet. With SIP and the
Realtime API you can direct incoming phone calls to the API.

## Overview

If you want to connect a phone number to the Realtime API,
use a SIP trunking provider (for example, Twilio). This is a service that converts your phone call
to IP traffic. After you purchase a phone number from your SIP trunking
provider, follow the instructions below.

Start by creating a [webhook](https://developers.openai.com/api/docs/guides/webhooks.md) for incoming calls, through your **platform.openai.com** [settings](https://platform.openai.com/settings) > Project > **Webhooks**.
Then, point your SIP trunk at the global OpenAI SIP URI, `sip:$PROJECT_ID@sip.api.openai.com;transport=tls`,
using the project ID for which you configured the webhook. For regional routing, use one of these endpoints:

- For European data residency, use `sip:$PROJECT_ID@sip-eu.api.openai.com;transport=tls`.
- For SIP hosts physically located in India, use `sip:$PROJECT_ID@sip-in.api.openai.com;transport=tls`.

To find your `$PROJECT_ID`, visit [settings](https://platform.openai.com/settings) > Project > **General**. That page will display the project ID, which
will have a `proj_` prefix.

When OpenAI receives SIP traffic associated with your project,
your webhook will be fired. The event fired will be a
[`realtime.call.incoming`](https://developers.openai.com/api/reference/resources/webhooks#realtime.call.incoming) event,
like the example below:

```text
POST https://my_website.com/webhook_endpoint
user-agent: OpenAI/1.0 (+https://platform.openai.com/docs/webhooks)
content-type: application/json
webhook-id: wh_685342e6c53c8190a1be43f081506c52 # unique id for idempotency
webhook-timestamp: 1750287078 # timestamp of delivery attempt
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4= # signature to verify authenticity from OpenAI

{
  "object": "event",
  "id": "evt_685343a1381c819085d44c354e1b330e",
  "type": "realtime.call.incoming",
  "created_at": 1750287018, // Unix timestamp
  "data": {
    "call_id": "some_unique_id",
    "sip_headers": [
      { "name": "From", "value": "sip:+142555512112@sip.example.com" },
      { "name": "To", "value": "sip:+18005551212@sip.example.com" },
      { "name": "Call-ID", "value": "03782086-4ce9-44bf-8b0d-4e303d2cc590"}
    ]
  }
}
```

From this webhook, you can accept or reject the call, using the `call_id` value from the webhook.
When accepting the call, you'll provide the needed configuration
(instructions, voice, etc) for the Realtime API session.
Once established, you can set up a WebSocket and monitor the session as usual. The APIs to
accept, reject, monitor, refer, and hangup the call are documented below.

## Accept the call

Use the [Accept call endpoint](https://developers.openai.com/api/reference/resources/realtime/subresources/calls/methods/accept) to
approve the inbound call and configure the realtime session that will answer it.
Send the fields from the [client secret’s `session` object](https://developers.openai.com/api/reference/resources/realtime/subresources/client_secrets/methods/create#%28resource%29%20realtime.client_secrets%20%3E%20%28method%29%20create%20%3E%20%28params%29%200%20%3E%20%28param%29%20session%20%3E%20%28schema%29) at the top level of the request body. Set the model, voice, tools, or instructions before you bridge the call to the model.

```bash
curl -X POST "https://api.openai.com/v1/realtime/calls/$CALL_ID/accept" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
        "type": "realtime",
        "model": "gpt-realtime-2.1",
        "instructions": "You are Alex, a friendly concierge for Example Corp."
      }'
```


The request path must include the `call_id` from the
[`realtime.call.incoming`](https://developers.openai.com/api/reference/resources/webhooks#realtime.call.incoming)
webhook, and every request requires the `Authorization` header shown above. The
endpoint returns `200 OK` once the SIP leg is ringing and the realtime session
is being established.




## Decline the call

Use the [`reject` endpoint](https://developers.openai.com/api/reference/resources/realtime/subresources/calls/methods/reject) to
decline an invite when you do not want to handle the incoming call (for example, from
an unsupported country code). Supply the `call_id` path parameter
and an optional SIP `status_code` (for example, `486` to indicate "busy") in the JSON
body to control the response sent back to the carrier.

```bash
curl -X POST "https://api.openai.com/v1/realtime/calls/$CALL_ID/reject" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"status_code": 486}'
```


If no status code is supplied the API uses `603 Decline` by default. A
successful request responds with `200 OK` after OpenAI delivers the SIP
response.

## Monitor call events

After you accept a call, open a WebSocket connection to the same session to
stream events and issue realtime commands. Note that when connecting to an existing
call using the `call_id` parameter, the `model` argument is not used (as it has already been configured
via the `accept` endpoint).

### WebSocket request

`GET wss://api.openai.com/v1/realtime?call_id={call_id}`

### Query parameters

| Parameter | Type   | Description                                           |
| --------- | ------ | ----------------------------------------------------- |
| `call_id` | string | Identifier from the `realtime.call.incoming` webhook. |

### Headers

- `Authorization: Bearer YOUR_API_KEY`

The WebSocket behaves exactly like any other Realtime API connection. Send
[`response.create`](https://developers.openai.com/api/reference/resources/realtime/client-events#response.create),
and other client events to control the call, and listen for server events to
track progress. See [Webhooks and server-side controls](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=realtime)
for more information.

```typescript
import WebSocket from "ws";

const callId = "rtc_u1_9c6574da8b8a41a18da9308f4ad974ce";
const ws = new WebSocket(`wss://api.openai.com/v1/realtime?call_id=${callId}`, {
  headers: {
    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
  },
});

ws.on("open", () => {
  ws.send(
    JSON.stringify({
      type: "response.create",
    })
  );
});
```


## Redirect the call

Transfer an active call using the
[Refer call endpoint](https://developers.openai.com/api/reference/resources/realtime/subresources/calls/methods/refer). Provide the
`call_id` as well as the `target_uri` that should be placed in the SIP `Refer-To`
header (for example `tel:+14155550123` or `sip:agent@example.com`).

```bash
curl -X POST "https://api.openai.com/v1/realtime/calls/$CALL_ID/refer" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"target_uri": "tel:+14155550123"}'
```


OpenAI returns `200 OK` once the REFER is relayed to your SIP provider. The
downstream system handles the rest of the call flow for the caller.

## Hang up the call

End the session with the [Hang up endpoint](https://developers.openai.com/api/reference/resources/realtime/subresources/calls/methods/hangup)
when your application should disconnect the caller. This endpoint can be used to
terminate both SIP and WebRTC realtime sessions.

```bash
curl -X POST "https://api.openai.com/v1/realtime/calls/$CALL_ID/hangup" \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```


The API responds with `200 OK` when it starts tearing down the call.

<a id="dedicated-sip-ip-ranges"></a>

## SIP signaling and media IP ranges

Realtime SIP calls use separate network paths for signaling and media. To ensure proper operation,
configure your network to allow signaling and media traffic as described below.

### SIP signaling

`sip.api.openai.com` and `sip-eu.api.openai.com` are GeoIP-routed endpoints. The India endpoint,
`sip-in.api.openai.com`, routes to SIP hosts in India. Your network must allow outbound TCP/TLS
traffic to the addresses returned by DNS for your chosen endpoint on port `5061`.

### SRTP media

The API specifies a separate media IP address and UDP port in the negotiated SDP. Your network must
allow bidirectional SRTP traffic over UDP to and from the following CIDRs:

- `13.79.45.80/28`
- `20.204.17.112/28`
- `23.98.140.64/28`
- `40.67.149.176/28`
- `40.83.204.240/28`

## Server examples

These `realtime.call.incoming` handlers accept an incoming call and greet the caller.




For the Ruby example, set the `OPENAI_API_KEY` and `OPENAI_WEBHOOK_SECRET`
environment variables, then install the required dependencies with
`gem install openai webrick async-websocket`.







For TypeScript, install the dependencies with `npm install openai express ws`. Save the complete example below as `sip-realtime-api-webhook.ts` in the directory where you installed the dependencies. Set `OPENAI_API_KEY` and `OPENAI_WEBHOOK_SECRET`, then run `node --experimental-strip-types sip-realtime-api-webhook.ts`. Forward requests from your configured HTTPS webhook endpoint to `http://127.0.0.1:8000/webhook`, preserving the raw request body and signature headers. The example deduplicates accepted call IDs in memory; production deployments need shared, durable deduplication across instances and restarts.




Handle an incoming SIP call

```typescript
import express from "express";
import OpenAI from "openai";
import { OpenAIRealtimeWS } from "openai/realtime/ws";

const client = new OpenAI({ webhookSecret: process.env.OPENAI_WEBHOOK_SECRET });
if (!process.env.OPENAI_WEBHOOK_SECRET)
  throw new Error("Set OPENAI_WEBHOOK_SECRET");
const app = express();
// Persist accepted call IDs in production for deduplication across restarts.
const accepted = new Map<string, Promise<void>>();

async function greetCaller(callID: string) {
  const connection = new OpenAIRealtimeWS({ callID }, client);
  try {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error("Greeting timed out")),
        120000
      );
      const finish = (error?: Error) => {
        clearTimeout(timer);
        if (error) reject(error);
        else resolve();
      };
      connection.on("error", () =>
        finish(new Error("Realtime greeting failed"))
      );
      connection.socket.on("close", () =>
        finish(new Error("Call closed before greeting completed"))
      );
      connection.socket.once("open", () => {
        connection.send({
          type: "response.create",
          response: {
            instructions: "Thank the caller and ask how you can help.",
            output_modalities: ["audio"],
          },
        });
      });
      connection.on("response.done", (event) => {
        if (event.response.status !== "completed")
          finish(new Error("Greeting did not complete"));
        else finish();
      });
    });
    console.log("Call greeting completed");
  } finally {
    connection.close();
  }
}

app.post(
  "/webhook",
  express.text({ type: "application/json", limit: "1mb" }),
  async (req, res) => {
    let event;
    try {
      if (typeof req.body !== "string") throw new Error("Expected JSON text");
      const headers = new Headers();
      for (const [key, value] of Object.entries(req.headers)) {
        if (value !== undefined)
          headers.set(key, Array.isArray(value) ? value.join(",") : value);
      }
      event = await client.webhooks.unwrap(req.body, headers);
    } catch {
      res.status(400).send("Invalid webhook");
      return;
    }
    if (event.type !== "realtime.call.incoming") {
      res.sendStatus(200);
      return;
    }
    const callID = event.data.call_id;
    try {
      let attempt = accepted.get(callID);
      if (!attempt) {
        // Bound this demo's in-memory deduplication storage without forgetting calls.
        if (accepted.size >= 10000) {
          res.sendStatus(503);
          return;
        }
        attempt = client.realtime.calls
          .accept(callID, {
            type: "realtime",
            model: "gpt-realtime-2.1",
            instructions: "You are a helpful support agent.",
          })
          .then(() => {
            void greetCaller(callID).catch(() =>
              console.error("Call greeting failed")
            );
          })
          .catch((error) => {
            accepted.delete(callID);
            throw error;
          });
        accepted.set(callID, attempt);
      }
      await attempt;
      res.sendStatus(200);
    } catch {
      res.status(502).send("Could not accept call");
    }
  }
);
app.listen(8000, "127.0.0.1", () =>
  console.log("SIP webhook listening on port 8000")
);
```

```python
from flask import Flask, request, Response, jsonify, make_response
from openai import OpenAI, InvalidWebhookSignatureError
import asyncio
import json
import os
import requests
import time
import threading
import websockets

app = Flask(__name__)
client = OpenAI(webhook_secret=os.environ["OPENAI_WEBHOOK_SECRET"])

AUTH_HEADER = {"Authorization": "Bearer " + os.environ["OPENAI_API_KEY"]}

call_accept = {
    "type": "realtime",
    "instructions": "You are a support agent.",
    "model": "gpt-realtime-2.1",
}

response_create = {
    "type": "response.create",
    "response": {
        "instructions": ("Say to the user 'Thank you for calling, how can I help you'")
    },
}


async def websocket_task(call_id):
    try:
        async with websockets.connect(
            "wss://api.openai.com/v1/realtime?call_id=" + call_id,
            additional_headers=AUTH_HEADER,
        ) as websocket:
            await websocket.send(json.dumps(response_create))

            while True:
                response = await websocket.recv()
                print(f"Received from WebSocket: {response}")
    except Exception as e:
        print(f"WebSocket error: {e}")


@app.route("/", methods=["POST"])
def webhook():
    try:
        event = client.webhooks.unwrap(request.data, request.headers)
    except (InvalidWebhookSignatureError, ValueError) as e:
        print("Invalid signature", e)
        return Response("Invalid signature", status=400)

    if event.type == "realtime.call.incoming":
        requests.post(
            "https://api.openai.com/v1/realtime/calls/"
            + event.data.call_id
            + "/accept",
            headers={**AUTH_HEADER, "Content-Type": "application/json"},
            json=call_accept,
        ).raise_for_status()
        threading.Thread(
            target=lambda: asyncio.run(websocket_task(event.data.call_id)),
            daemon=True,
        ).start()
    return Response(status=200)


if __name__ == "__main__":
    app.run(port=8000)
```

```go
func handler(client openai.Client) http.Handler {
	var mu sync.Mutex
	type acceptance struct {
		done chan struct{}
		err  error
	}
	calls := make(map[string]*acceptance)
	mux := http.NewServeMux()
	mux.HandleFunc("POST /webhook", func(w http.ResponseWriter, r *http.Request) {
		body, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 1<<20))
		if err != nil {
			http.Error(w, "Invalid webhook body", 400)
			return
		}
		event, err := client.Webhooks.Unwrap(body, r.Header)
		if err != nil {
			http.Error(w, "Invalid webhook signature", 400)
			return
		}
		if event.Type != "realtime.call.incoming" {
			w.WriteHeader(200)
			return
		}
		callID := event.Data.CallID
		mu.Lock()
		attempt, exists := calls[callID]
		if !exists {
			attempt = &acceptance{done: make(chan struct{})}
			calls[callID] = attempt
		}
		mu.Unlock()
		if exists {
			select {
			case <-attempt.done:
			case <-r.Context().Done():
				http.Error(w, "Request canceled", http.StatusRequestTimeout)
				return
			}
		} else {
			// Share this attempt's result only with retries of the same call.
			// Persist accepted call IDs in production for deduplication across restarts.
			attempt.err = client.Realtime.Calls.Accept(r.Context(), callID, realtime.CallAcceptParams{
				RealtimeSessionCreateRequest: realtime.RealtimeSessionCreateRequestParam{
					Model:        "gpt-realtime-2.1",
					Instructions: openai.String("You are a helpful support agent."),
				},
			})
			mu.Lock()
			if attempt.err != nil {
				delete(calls, callID) // Allow a later delivery to retry a failed attempt.
			}
			close(attempt.done)
			mu.Unlock()
			if attempt.err == nil {
				go func() {
					if err := greetCaller(client, callID); err != nil {
						log.Print("Call greeting failed: ", err)
					}
				}()
			}
		}
		if attempt.err != nil {
			http.Error(w, "Could not accept call", 502)
			return
		}
		w.WriteHeader(200)
	})
	return mux
}

func greetCaller(client openai.Client, callID string) error {
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
	defer cancel()
	conn, err := client.Realtime.Connect(ctx, realtime.RealtimeConnectionOptions{}, option.WithQuery("call_id", callID))
	if err != nil {
		return err
	}
	defer conn.Close()
	if err := conn.Send(ctx, realtime.RealtimeClientEventUnionParam{
		OfResponseCreate: &realtime.ResponseCreateEventParam{
			Response: realtime.RealtimeResponseCreateParams{
				Instructions:     openai.String("Thank the caller and ask how you can help."),
				OutputModalities: []string{"audio"},
			},
		},
	}); err != nil {
		return err
	}
	for {
		event, err := conn.Recv(ctx)
		if err != nil {
			return err
		}
		if event.Type == "error" {
			return fmt.Errorf("Realtime API error: %s", event.OfRealtimeErrorEvent.Error.Message)
		}
		if event.Type == "response.done" {
			if event.OfResponseDoneEvent.Response.Status != "completed" {
				return fmt.Errorf("greeting did not complete")
			}
			return nil
		}
	}
}
```

```java
import com.openai.client.OpenAIClient;
import com.openai.core.ClientOptions;
import com.openai.core.http.Headers;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import com.openai.models.realtime.calls.CallAcceptParams;
import com.openai.models.webhooks.WebhookVerificationParams;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.*;

public final class RealtimeSipRealtimeApiWebhookExample {

  public static void serve(OpenAIClient client, ClientOptions options, String secret)
      throws Exception {
    HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", 8000), 0);
    ExecutorService requests = Executors.newFixedThreadPool(8);
    ExecutorService calls = Executors.newFixedThreadPool(8);
    ExecutorService greetings = Executors.newFixedThreadPool(8);
    // Persist accepted call IDs in production for deduplication across restarts.
    Map<String, CompletableFuture<Void>> accepted = new HashMap<>();
    server.setExecutor(requests);
    server.createContext(
        "/webhook",
        exchange -> {
          try (exchange) {
            if (!exchange.getRequestURI().getPath().equals("/webhook")) {
              reply(exchange, 404, "Not found");
              return;
            }
            if (!exchange.getRequestMethod().equals("POST")) {
              reply(exchange, 405, "Method not allowed");
              return;
            }
            com.openai.models.webhooks.UnwrapWebhookEvent event;
            try {
              String contentType = exchange.getRequestHeaders().getFirst("Content-Type");
              if (contentType == null
                  || !contentType.split(";", 2)[0].trim().equalsIgnoreCase("application/json"))
                throw new IllegalArgumentException("Expected JSON");
              byte[] rawBody = exchange.getRequestBody().readNBytes(1024 * 1024 + 1);
              if (rawBody.length > 1024 * 1024)
                throw new IllegalArgumentException("Webhook too large");
              var headers = Headers.builder();
              exchange.getRequestHeaders().forEach((name, values) -> headers.put(name, values));
              event =
                  client
                      .webhooks()
                      .unwrap(
                          WebhookVerificationParams.builder()
                              .payload(rawBody)
                              .headers(headers.build())
                              .secret(secret)
                              .build());
            } catch (Exception error) {
              reply(exchange, 400, "Invalid webhook");
              return;
            }
            if (event.realtimeCallIncoming().isEmpty()) {
              reply(exchange, 200, "OK");
              return;
            }
            String callID = event.realtimeCallIncoming().orElseThrow().data().callId();
            CompletableFuture<Void> attempt;
            synchronized (accepted) {
              attempt = accepted.get(callID);
              if (attempt == null) {
                if (accepted.size() >= 10000) {
                  reply(exchange, 503, "Call capacity reached");
                  return;
                }
                attempt = new CompletableFuture<>();
                accepted.put(callID, attempt);
                CompletableFuture<Void> pending = attempt;
                calls.execute(
                    () -> {
                      try {
                        client
                            .realtime()
                            .calls()
                            .accept(
                                callID,
                                CallAcceptParams.builder()
                                    .realtimeSessionCreateRequest(
                                        RealtimeSessionCreateRequest.builder()
                                            .model("gpt-realtime-2.1")
                                            .instructions("You are a helpful support agent.")
                                            .build())
                                    .build());
                      } catch (Exception error) {
                        synchronized (accepted) {
                          accepted.remove(callID, pending);
                        }
                        pending.completeExceptionally(error);
                        return;
                      }
                      pending.complete(null);
                      try {
                        greetings.execute(
                            () -> {
                              try {
                                greetCaller(callID, options);
                              } catch (Exception error) {
                                System.err.println("Call greeting failed");
                              }
                            });
                      } catch (RejectedExecutionException error) {
                        System.err.println("Call greeting failed");
                      }
                    });
              }
            }
            try {
              attempt.get(120, TimeUnit.SECONDS);
              reply(exchange, 200, "OK");
            } catch (Exception error) {
              reply(exchange, 502, "Could not accept call");
            }
          }
        });
    Runtime.getRuntime()
        .addShutdownHook(
            new Thread(
                () -> {
                  server.stop(0);
                  requests.shutdownNow();
                  calls.shutdownNow();
                  greetings.shutdownNow();
                  client.close();
                  options.close();
                }));
    server.start();
    System.out.println("SIP webhook listening on port 8000");
  }

  static void greetCaller(String callID, ClientOptions options) throws Exception {
    try (var connection =
        RealtimeConnection.connect(
            options, RealtimeWebSocketOptions.builder().callId(callID).build())) {
      connection.send(
          RealtimeClientEvent.ofResponseCreate(
              ResponseCreateEvent.builder()
                  .response(
                      RealtimeResponseCreateParams.builder()
                          .instructions("Thank the caller and ask how you can help.")
                          .addOutputModality(RealtimeResponseCreateParams.OutputModality.AUDIO)
                          .build())
                  .build()));
      long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(120);
      while (true) {
        var event =
            connection
                .receiveAsync()
                .get(Math.max(0, deadline - System.nanoTime()), TimeUnit.NANOSECONDS);
        if (event.error().isPresent()) throw new IllegalStateException("Realtime greeting failed");
        if (event.responseDone().isPresent()) {
          var response = event.responseDone().orElseThrow().response();
          if (!response.status().filter(RealtimeResponse.Status.COMPLETED::equals).isPresent())
            throw new IllegalStateException("Greeting did not complete");
          System.out.println("Call greeting completed");
          return;
        }
      }
    }
  }

  static void reply(HttpExchange exchange, int status, String text) throws java.io.IOException {
    byte[] body = text.getBytes(StandardCharsets.UTF_8);
    exchange.getResponseHeaders().set("Content-Type", "text/plain; charset=utf-8");
    exchange.sendResponseHeaders(status, body.length);
    exchange.getResponseBody().write(body);
  }
}
```

```ruby
require "openai"
require "webrick"

client = OpenAI::Client.new(webhook_secret: ENV.fetch("OPENAI_WEBHOOK_SECRET"))
server = WEBrick::HTTPServer.new(
  BindAddress: "127.0.0.1",
  Port: Integer(ENV.fetch("OPENAI_WEBHOOK_PORT", "8000")),
  Logger: WEBrick::Log.new($stderr, WEBrick::BasicLog::WARN),
  AccessLog: []
)
sideband_workers = []

server.mount_proc("/webhook") do |request, response|
  if request.request_method != "POST"
    response.status = 405
    next
  end

  headers = request.header.transform_values(&:first)
  event = client.webhooks.unwrap(request.body, headers)

  if event.is_a?(OpenAI::Models::Webhooks::RealtimeCallIncomingWebhookEvent)
    call_id = event.data.call_id
    sideband_workers.select!(&:alive?)
    sideband_workers << Thread.new(call_id) do |active_call_id|
      client.realtime.calls.accept(
        active_call_id,
        type: :realtime,
        model: "gpt-realtime-2.1",
        instructions: "You are a helpful support agent."
      )

      client.realtime.connect_to_call(call_id: active_call_id) do |connection|
        connection.response.create(
          instructions: "Thank the caller and ask how you can help."
        )
        connection.each do |server_event|
          puts "Realtime event: #{server_event.type}"
        end
      end
    end
  end

  response.status = 200
  response.body = "ok"
rescue OpenAI::Errors::InvalidWebhookSignatureError, ArgumentError
  response.status = 400
  response.body = "Invalid signature"
ensure
  server.shutdown if ENV["OPENAI_WEBHOOK_EXIT_AFTER_REQUEST"] == "1"
end

Signal.trap("INT") do
  sideband_workers.each(&:kill)
  server.shutdown
end
port = server.listeners.first.addr[1]
puts "Webhook server listening on http://127.0.0.1:#{port}/webhook"
$stdout.flush
server.start
sideband_workers.each(&:join)
```


## Next steps

Now that you've connected over SIP, use the left navigation or click into these pages to start building your realtime application.

- [Realtime prompting guide](https://developers.openai.com/api/docs/guides/voice-prompting.md)
- [Managing conversations](https://developers.openai.com/api/docs/guides/realtime-conversations.md)
- [Webhooks and server-side controls](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=realtime)
- [Managing costs](https://developers.openai.com/api/docs/guides/voice-latency-cost.md?api=realtime)
- [Realtime transcription](https://developers.openai.com/api/docs/guides/realtime-transcription.md)

### Additional Resources

- [JavaScript demo](https://hello-realtime.val.run/)
- [Connect the Realtime SIP Connector to Twilio Elastic SIP Trunking](https://www.twilio.com/en-us/blog/developers/tutorials/product/openai-realtime-api-elastic-sip-trunking)