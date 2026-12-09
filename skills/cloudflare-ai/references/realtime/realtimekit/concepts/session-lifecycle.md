---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Understand the lifecycle of a peer in a RealtimeKit session from setup to disconnect.
title: Session Lifecycle
image: https://developers.cloudflare.com/realtime/realtimekit/concepts/session-lifecycle/og.png?v=335a8e760e6c9d76
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Session Lifecycle

The [Session Guide](https://developers.cloudflare.com/realtime/realtimekit/concepts/meeting/#session) explains what a session is and how to initialize one. In this guide we will talk about what happens to a peer as they move through a session, when do they go to the setup screen, waitlist screen, ended screen or any other screen, and how you can hook into these events to perform custom actions.

### Lifecycle of a Peer in a Session

A peer starts on the Setup screen (init). Calling join() moves them to the Meeting (joined), or to the Waiting screen (waitlisted) when the waiting room is on. From the waitlist, the host accepts them into the meeting or rejects them (rejected). In the meeting, a network drop moves them to disconnected, and they return to joined when they reconnect, or to failed when reconnecting gives up. Being rejected, kicked, leaving, or the meeting ending shows the Ended screen.

session ends

initSetup screen

waitlistedWaiting screen

joinedMeeting (Stage)

disconnectedDisconnected

failedReconnect failed

kicked · left · endedEnded screen

rejectedEnded screenjoin()waiting room onhost acceptshost rejectsnetwork dropsreconnects

*Bold text is what the peer sees in UI Kit. The small label above it is the value of `meeting.self.roomState` at that point. A peer who reaches a card in the "session ends" box has left the meeting.*

### Peer states

`meeting.self.roomState` holds the local peer's current state. Each time it changes, the SDK emits an event on `meeting.self`. The `roomLeft` event passes the new state as `state`, for example `{ state: "kicked" }`.

#### Before joining

| State | How the peer gets here | What UI Kit shows | Event |
| --- | --- | --- | --- |
| `init` | The SDK is initialized. The peer previews their audio and video. | Setup screen | None |
| `waitlisted` | The peer calls `meeting.join()` and their [preset](https://developers.cloudflare.com/realtime/realtimekit/concepts/preset/) sends them to the [waiting room](https://developers.cloudflare.com/realtime/realtimekit/humans/core/waiting-room/). | Waiting screen: "You are in the waiting room, the host will let you in soon." | `waitlisted` |

#### In the meeting

| State | How the peer gets here | What UI Kit shows | Event |
| --- | --- | --- | --- |
| `joined` | The peer calls `meeting.join()` and no waiting room applies, a host accepts them from the waiting room, or the SDK reconnects after `disconnected`. | Meeting (Stage) | `roomJoined` |
| `disconnected` | The peer's connection drops. The SDK tries to reconnect. | The meeting stays open. If media also drops, the video grid shows "You're offline". | `roomLeft` |

After a reconnect, `roomJoined` passes `{ reconnected: true }`.

#### Out of the session

| State | How the peer gets here | What UI Kit shows | Event |
| --- | --- | --- | --- |
| `rejected` | A host rejects the peer from the waiting room. | Ended screen: "Your request to join the meeting was denied." | `roomLeft` |
| `kicked` | A host calls `participant.kick()`, or your backend calls the [Kick participants API](https://developers.cloudflare.com/api/resources/realtime_kit/subresources/active-session/methods/kick_participants/). | Ended screen: "You were removed from the meeting." | `roomLeft` |
| `left` | The peer calls `meeting.leave()`. | Ended screen: "You left the meeting." | `roomLeft` |
| `ended` | The meeting ends for everyone. A host calls `meeting.participants.kickAll()`, or your backend calls the [Kick all participants API](https://developers.cloudflare.com/api/resources/realtime_kit/subresources/active-session/methods/kick_all_participants/) or sets the meeting status to `INACTIVE`. Refer to [End a session](https://developers.cloudflare.com/realtime/realtimekit/humans/core/end-a-session/). | Ended screen: "The meeting ended." | `roomLeft` |
| `failed` | The SDK runs out of reconnect attempts. To rejoin, call `RealtimeKitClient.init()` again. | The video grid shows "You've been disconnected" and asks the peer to rejoin. | `roomLeft` |
| `connected-meeting` | The peer moves to a connected meeting, such as a [breakout room](https://developers.cloudflare.com/realtime/realtimekit/humans/core/breakout-rooms/). | Ended screen: "Joining Breakout Room..." or "Joining Main Room..." | `roomLeft` |

The `roomState` type also includes `stageLeft`. The SDK does not set it during the lifecycle above.

### React to state changes

UI Kit switches screens for you. If you build your own UI, listen for these events on `meeting.self`:

```js
meeting.self.on("waitlisted", () => {
	// Show your waiting screen.
});

meeting.self.on("roomJoined", ({ reconnected }) => {
	// Show the meeting. `reconnected` is true after a dropped connection.
});

meeting.self.on("roomLeft", ({ state }) => {
	// `state` is the new roomState, for example "disconnected", "kicked",
	// "left", "ended", "rejected", or "failed".
});
```

For full examples, refer to [State management](https://developers.cloudflare.com/realtime/realtimekit/humans/ui-kit/state-management/) and [Waiting room](https://developers.cloudflare.com/realtime/realtimekit/humans/core/waiting-room/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/realtime/realtimekit/concepts/session-lifecycle/#page","headline":"Session Lifecycle","description":"Understand the lifecycle of a peer in a RealtimeKit session from setup to disconnect.","url":"https://developers.cloudflare.com/realtime/realtimekit/concepts/session-lifecycle/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/realtimekit/concepts/session-lifecycle/og.png?v=335a8e760e6c9d76","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
