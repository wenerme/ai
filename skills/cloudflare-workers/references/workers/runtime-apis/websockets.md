---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Communicate in real time with your Cloudflare Workers.
title: WebSockets
image: https://developers.cloudflare.com/workers/runtime-apis/websockets/og.png?v=49b51a22cdccba75
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# WebSockets

## Background

WebSockets allow you to communicate in real time with your Cloudflare Workers serverless functions. For a complete example, refer to [Using the WebSockets API](https://developers.cloudflare.com/workers/examples/websockets/).

Note

If your application needs to coordinate among multiple WebSocket connections, such as a chat room or game match, you will need clients to send messages to a single-point-of-coordination. Durable Objects provide a single-point-of-coordination for Cloudflare Workers, and are often used in parallel with WebSockets to persist state over multiple clients and connections. In this case, refer to [Durable Objects](https://developers.cloudflare.com/durable-objects/) to get started, and prefer using the Durable Objects' extended [WebSockets API](https://developers.cloudflare.com/durable-objects/best-practices/websockets/).

## Constructor

```js
// { 0: <WebSocket>, 1: <WebSocket> }
let websocketPair = new WebSocketPair();
```

The WebSocketPair returned from this constructor is an Object, with two WebSockets at keys `0` and `1`.

These WebSockets are commonly referred to as `client` and `server`. The below example combines `Object.values` and ES6 destructuring to retrieve the WebSockets as `client` and `server`:

```js
let [client, server] = Object.values(new WebSocketPair());
```

## Methods

### accept

- `accept(options?)`
  - Accepts the WebSocket connection and begins terminating requests for the WebSocket on Cloudflare's global network. This effectively enables the Workers runtime to begin responding to and handling WebSocket requests.

#### Parameters

- `options` object optional
  - An optional configuration object with the following properties:
    - `allowHalfOpen` boolean optional — When `true`, the runtime will not automatically send a reciprocal Close frame when a Close frame is received from the peer. Instead, `readyState` remains `CLOSING` until you explicitly call `close()`. This is useful for [WebSocket proxying](#close-behavior) where you need to coordinate the close across both sides of the proxy. Defaults to `false`.

### addEventListener

- `addEventListener(eventWebSocketEvent, callbackFunctionFunction)`
  - Add callback functions to be executed when an event has occurred on the WebSocket.

#### Parameters

- `event` WebSocketEvent
  - The WebSocket event (refer to [Events](https://developers.cloudflare.com/workers/runtime-apis/websockets/#events)) to listen to.
- `callbackFunction(messageMessage)` Function
  - A function to be called when the WebSocket responds to a specific event.

### close

- `close(codenumber, reasonstring)`
  - Close the WebSocket connection.

#### Parameters

- `codeinteger` optional
  - An integer indicating the close code sent by the server. This should match an option from the [list of status codes ↗︎](https://developer.mozilla.org/en-US/docs/Web/API/CloseEvent#status_codes) provided by the WebSocket spec.
- `reasonstring` optional
  - A human-readable string indicating why the WebSocket connection was closed.

By default, Workers accepts close codes from `1000` through `4999`, except `1004`, `1005`, `1006`, and `1015`. These reserved codes cannot be sent in a Close frame. Do not pass every received close code back to `close()`. An invalid code throws an `InvalidAccessError`.

With the `pedantic_wpt` compatibility flag, `close()` accepts only `1000` or codes from `3000` through `4999`, matching the [WebSocket standard ↗︎](https://websockets.spec.whatwg.org/#dom-websocket-close). For application-defined codes, use the private-use range `4000–4999`; `3000–3999` is reserved for registered libraries, frameworks, and applications.

If you provide a reason, also provide a code. Otherwise, `close()` throws an `InvalidAccessError`. With the `websocket_close_reason_byte_limit` compatibility flag (enabled by default on compatibility dates on or after `2026-03-03`), a reason longer than 123 UTF-8 bytes throws a `SyntaxError`.

The runtime validates arguments before checking the connection state. These errors can also occur when the WebSocket is already closing or closed.

For automatic replies to Close frames, refer to [Close behavior](#close-behavior).

### send

- `send(messagestring | ArrayBuffer | ArrayBufferView)`
  - Send a message to the other WebSocket in this WebSocket pair.

Calling `send()` after sending a Close frame throws a `TypeError`. This includes automatic replies to received Close frames. Refer to [State and error behavior](#state-and-error-behavior) for other connection states.

#### Parameters

- `messagestring`
  - The message to send down the WebSocket connection to the corresponding client. This should be a string or something coercible into a string; for example, strings and numbers will be simply cast into strings, but objects and arrays should be cast to JSON strings using `JSON.stringify`, and parsed in the client.

---

## Properties

### readyState

- `readyState` number
  - Returns the current state of the WebSocket connection. Possible values:

    | Constant | Value | Description |
    | --- | --- | --- |
    | `WebSocket.CONNECTING` | `0` | The connection is not yet open. |
    | `WebSocket.OPEN` | `1` | The connection is open and ready to communicate. |
    | `WebSocket.CLOSING` | `2` | The connection is in the process of closing. |
    | `WebSocket.CLOSED` | `3` | The connection is closed. |

### binaryType

- `binaryType` string
  - Controls how binary frames received on this WebSocket are surfaced to the `message` event. Valid values are `"blob"` and `"arraybuffer"`. The value is consulted when each incoming binary frame is dispatched, so assigning a new value affects subsequent messages only. The default is controlled by the [`websocket_standard_binary_type`](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#websocket-standard-binary-type) compatibility flag. Refer to [Binary messages](#binary-messages) for details.

---

## Events

- `close`
  - An event indicating the WebSocket has closed. The `CloseEvent` includes `code` (number), `reason` (string), and `wasClean` (boolean) properties.
- `error`
  - An event indicating there was an error with the WebSocket.
- `message`
  - An event indicating a new message received from the client, including the data passed by the client.

Note

WebSocket messages received by a Worker have a size limit of 32 MiB (33,554,432 bytes). If a larger message is sent, the WebSocket will be automatically closed with a `1009` "Message is too large" response.

## Types

### Message

- `data` any - The data passed back from the other WebSocket in your pair.
- `type` string - Defaults to `message`.

---

## Connection lifetime

WebSocket connections can end when a client disconnects or loses network connectivity. A disconnect does not necessarily mean the server shut down.

### Close code 1006

A client reports close code `1006` when the connection ends without receiving a Close frame. The client reports this code itself; the server does not send it ([RFC 6455, section 7.4.1 ↗︎](https://www.rfc-editor.org/rfc/rfc6455#section-7.4.1)).

The code alone does not identify the cause of the disconnection.

### Reconnect and restore state

After an unexpected disconnect, [reconnect with backoff and jitter ↗︎](https://www.rfc-editor.org/rfc/rfc6455#section-7.2.3). Restore the application session when the new connection is established.

### Runtime updates

During routine Workers runtime updates, existing WebSocket connections to Workers can remain open until the process running the previous version of the Workers runtime exits. Connections still open when the [grace period for runtime updates](https://developers.cloudflare.com/workers/platform/limits/#runtime-updates) ends are disconnected. Crashes and shutdowns can disconnect clients earlier.

## Close behavior

With the [`web_socket_auto_reply_to_close`](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#websocket-auto-reply-to-close) compatibility flag (enabled by default on compatibility dates on or after `2026-04-07`), the Workers runtime automatically sends a reciprocal Close frame when it receives a Close frame from the peer. The `readyState` transitions to `CLOSED` before the `close` event fires. This matches the [WebSocket specification ↗︎](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/close_event) and standard browser behavior.

Calling `close()` inside the `close` event handler does nothing, provided its arguments are valid. Refer to [`close()`](#close) for argument restrictions.

```js
server.addEventListener("close", (event) => {
  // readyState is already CLOSED — no need to call server.close().
  console.log(server.readyState); // WebSocket.CLOSED
  console.log(event.code);        // 1000
  console.log(event.wasClean);    // true
});
```

### State and error behavior

The following behaviors apply to accepted Worker WebSockets, including [hibernatable WebSockets](https://developers.cloudflare.com/durable-objects/best-practices/websockets/) accepted with `DurableObjectState.acceptWebSocket()`.

`readyState` alone does not determine whether `send()` throws. In particular, `CLOSING` can mean that either side has sent a Close frame:

| State or condition | `send()` | `close()` with valid arguments |
| --- | --- | --- |
| `OPEN` after acceptance | Queues the message. | Starts the closing handshake. |
| `CLOSING` after sending a Close frame | Throws `TypeError`. | Does nothing. |
| `CLOSING` after receiving a Close frame, before replying, while the connection is still writable | Queues the message. | Sends a Close frame to complete the handshake. |
| `CLOSED` after sending and receiving Close frames | Throws `TypeError`. | Does nothing. |

After a connection failure, `send()` may silently discard messages. A non-throwing call does not guarantee delivery.

The receive-only `CLOSING` case applies to manual-reply and half-open modes, and to hibernatable WebSockets. For standard WebSockets with automatic replies enabled, the runtime closes the outgoing side before delivering the `close` event.

When a hibernatable WebSocket receives a Close frame, reply with `ws.close()` in `webSocketClose()`, unless you have already closed the outgoing side. This is required even when `web_socket_auto_reply_to_close` is enabled. Before your reply, `readyState` is `CLOSING`; afterward, it is `CLOSED`. An abnormal disconnection reported as `1006` has no Close frame to acknowledge.

Before accepting the server side of a `WebSocketPair`, `send()` throws `TypeError`. A `close()` call with valid arguments also throws `TypeError`. Call `accept()` or `DurableObjectState.acceptWebSocket()` first.

### Half-open mode for proxying

The automatic close behavior can interfere with WebSocket proxying, where a Worker sits between a client and a backend and needs to coordinate the close on both sides independently. To support this, pass `{ allowHalfOpen: true }` to `accept()`. This example assumes the `pedantic_wpt` compatibility flag is disabled:

```js
server.accept({ allowHalfOpen: true });

server.addEventListener("close", (event) => {
  // readyState is still CLOSING here, giving you time
  // to coordinate the close on the other side.
  console.log(server.readyState); // WebSocket.CLOSING

  // Preserve the peer's code and reason when they can be sent.
  if (event.code >= 1000 && event.code < 5000 &&
      ![1004, 1005, 1006, 1015].includes(event.code)) {
    server.close(event.code, event.reason);
  } else {
    server.close();
  }
});
```

Preserve a sendable peer code and its reason when replying manually. Replacing every code with `1000` loses distinctions such as going away (`1001`), policy violations (`1008`), and application-defined errors. With `pedantic_wpt` enabled, you cannot manually forward protocol codes such as `1001` or `1008` unchanged through `close()`.

The example omits both arguments for codes that cannot be sent. For `1005`, calling `close()` preserves the absence of a status code. Codes such as `1006` describe a local failure and cannot be forwarded as Close frames. If a backend disconnects abnormally, a proxy can close its downstream client connection with `1011` to report an unexpected server condition. Choose an error code appropriate to the connection and application instead of reporting normal closure (`1000`).

Note

WebSockets created with `new WebSocket(url)` always auto-reply to Close frames after this flag takes effect. There is no way to pass `allowHalfOpen` because these WebSockets are automatically accepted. If you need half-open behavior for a client WebSocket, use `fetch()` with the `Upgrade: websocket` header instead, then call `resp.webSocket.accept({ allowHalfOpen: true })`.

### Prior behavior

On compatibility dates before `2026-04-07` (or with the `web_socket_manual_reply_to_close` flag), receiving a Close frame leaves the WebSocket in `CLOSING` state, and your code must call `close()` to complete the handshake. Failing to do so can result in `1006` abnormal closure errors on the client.

---

## Binary messages

WebSocket frames carry either text or binary payloads, and the choice between the two is made by the sender at the time the frame is sent. Text frames are always delivered to the `message` event as JavaScript strings. Binary frames are delivered either as [`Blob` ↗︎](https://developer.mozilla.org/en-US/docs/Web/API/Blob) or as [`ArrayBuffer` ↗︎](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer), depending on the WebSocket's `binaryType`.

With the [`websocket_standard_binary_type`](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#websocket-standard-binary-type) compatibility flag (enabled by default on compatibility dates on or after `2026-03-17`), `binaryType` defaults to `"blob"` and binary frames are delivered as `Blob` objects. This matches the [WebSocket specification ↗︎](https://websockets.spec.whatwg.org/) and standard browser behavior. Without the flag, `binaryType` defaults to `"arraybuffer"` and binary frames are delivered as `ArrayBuffer`, matching the runtime's historical behavior.

The `binaryType` property itself is always available. To opt back into `ArrayBuffer` delivery for a single WebSocket, assign `binaryType` before calling `accept()`:

```js
const resp = await fetch("https://example.com", {
  headers: { Upgrade: "websocket" },
});
const ws = resp.webSocket;

// Opt back into ArrayBuffer delivery for this WebSocket.
ws.binaryType = "arraybuffer";
ws.accept();

ws.addEventListener("message", (event) => {
  if (typeof event.data === "string") {
    // Text frame.
  } else {
    // event.data is an ArrayBuffer because we set binaryType above.
  }
});
```

### Reading binary payloads

An incoming binary frame is fully buffered before the `message` event fires, regardless of `binaryType`. The choice between `Blob` and `ArrayBuffer` does not change when or whether the frame is received — only how you access its bytes:

- With `"arraybuffer"`, `event.data` is an [`ArrayBuffer` ↗︎](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer). You can inspect its size and read bytes synchronously (for example, `new Uint8Array(event.data)`).
- With `"blob"`, `event.data` is a [`Blob` ↗︎](https://developer.mozilla.org/en-US/docs/Web/API/Blob). Reading the bytes is asynchronous — for example, `await event.data.arrayBuffer()` or `await event.data.bytes()`.

Under the new default, a binary message handler must be `async` in order to read the payload. If you want to keep an existing synchronous handler, set `binaryType` to `"arraybuffer"` on the WebSocket.

### When the value takes effect

Per the [WebSocket specification ↗︎](https://websockets.spec.whatwg.org/#feedback-from-the-protocol), `binaryType` is mutable: the value is consulted at the moment each binary frame is dispatched to the `message` event, so assigning a new value affects only subsequent messages. If you want every binary message on a WebSocket to be delivered as the same type, assign `binaryType` before calling `accept()`. That guarantees the setting is in place before the runtime starts dispatching any incoming frames.

### Worker-wide opt-out

If you are not ready to migrate and want to keep `ArrayBuffer` as the default for every WebSocket in your Worker, add the `no_websocket_standard_binary_type` flag to your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/). Individual WebSockets can still override the default by assigning `binaryType`.

Note

This flag has no effect on the Durable Object hibernatable WebSocket [`webSocketMessage`](https://developers.cloudflare.com/durable-objects/best-practices/websockets/) handler. That handler always receives binary data as `ArrayBuffer`, since it operates outside the normal WebSocket read loop.

---

## Related resources

- [Mozilla Developer Network's (MDN) documentation on the WebSocket class ↗︎](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)
- [Our WebSocket template for building applications on Workers using WebSockets ↗︎](https://github.com/cloudflare/websocket-template)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/runtime-apis/websockets/#page","headline":"WebSockets","description":"Communicate in real time with your Cloudflare Workers.","url":"https://developers.cloudflare.com/workers/runtime-apis/websockets/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/runtime-apis/websockets/og.png?v=49b51a22cdccba75","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
