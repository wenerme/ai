---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Release notes and changelog for the RealtimeKit Web Core SDK.
title: Web Core SDK
image: https://developers.cloudflare.com/realtime/realtimekit/release-notes/web-core/og.png?v=8a69ff8c89ea617d
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Web Core SDK

[Subscribe to RSS](https://developers.cloudflare.com/realtime/realtimekit/release-notes/web-core/index.xml)

## 2026-12-02

**RealtimeKit Web Core 2.2.0**

**Compatibility:** Works best with RealtimeKit Web UI Kit 2.2.0 or later.

**Features**

- Added `defaults.mediaProducerConfiguration` to SDK initialization. Use it to choose the codec for camera video, microphone audio, screen share video, and screen share audio. The video codecs are `VP8`, `VP9`, `H264`, `H265`, and `AV1`. The audio codecs are `OPUS`, `PCMA`, and `PCMU`. The default codecs are still VP8 and Opus. If the browser cannot send the codec that you choose, initialization fails with [error code `0001`](https://developers.cloudflare.com/realtime/realtimekit/humans/core/error-codes/#error-code-0001). Refer to [Codec support](https://developers.cloudflare.com/realtime/realtimekit/best-practices/codec-support/).
- Picture-in-Picture now shows screen shares. They are in a row above the participant videos. To add a screen share, call `registerScreenshareVideoElement()` on `meeting.self` or on a remote participant. You can also call `meeting.participants.pip.addScreenshareSource()`. Refer to [Picture-in-Picture](https://developers.cloudflare.com/realtime/realtimekit/humans/core/picture-in-picture/).
- Picture-in-Picture now shows the livestream for livestream viewers. To add or remove the livestream, call `meeting.participants.pip.addLivestreamPlaybackSource()` or `removeLivestreamPlaybackSource()`.
- Added the `maxParticipantsOnGrid` option to `meeting.participants.pip.init()`. This option is the maximum number of participant videos in the Picture-in-Picture window. The value must be a whole number from 1 to 24. The default is 16. If the meeting has more participants, one more tile shows the number of hidden participants.
- Added `defaults.pip` to SDK initialization. Set `autoInit` to `true` to initialize Picture-in-Picture with your `width`, `height`, and `maxParticipantsOnGrid` when you initialize the meeting. Set `autoEnable` to `true` to also open the Picture-in-Picture window.
- Added `meeting.participants.pip.initComplete`. It is `true` after Picture-in-Picture is initialized.
- The `broadcastedMessage` event on `meeting.participants` now includes `peerId`. This is the peer ID of the sender. The RealtimeKit backend sets this value, so the sender cannot change it.
- Added `peerIdBeforeReconnect` and `replacedByPeerId` to participants. Also added `meeting.self.peerIdBeforeReconnect`. Use these properties to find out whether a participant really joined or left, or only reconnected. Refer to [Skip participants who reconnect](https://developers.cloudflare.com/realtime/realtimekit/humans/core/notifications/#skip-participants-who-reconnect).
- Added the type exports `MediaProducerConfiguration`, `VideoCodecs`, `AudioCodecs`, `VideoCodecMimeType`, `AudioCodecMimeType`, and `CodecMimeType`.

**Enhancements**

- Sometimes the signaling WebSocket reconnects, but the media connection still works. In this case, the SDK now keeps the existing participant objects. The SDK does not emit `participantsCleared` and `participantJoined` again for participants who did not leave the meeting.
- Picture-in-Picture now continues to update when the meeting tab is in the background.
- When a participant moves to another breakout room, an open Picture-in-Picture window stays open. The window keeps its resolution and its participant limit.
- The SDK now gets the ICE servers and the participant details at the same time. This reduces the time to join a meeting.

**Behavior changes**

- `meeting.participants.pip.init()` now accepts only three resolutions: `1280` x `720`, `1920` x `1080`, and `3840` x `2160`. For any other `width` and `height`, `init()` throws an error. The default is still `1920` x `1080`.
- You can now register a video element for only one participant at a time. If the element is already registered in the meeting, `registerVideoElement()` ignores the call. To use the element again, deregister it first.
- `deregisterVideoElement()` now needs a registered video element. If you do not pass one, the method does nothing. In earlier versions, a call without an element removed the Picture-in-Picture source of the participant.
- When a participant leaves the meeting, the SDK now deregisters the video elements of that participant and removes the Picture-in-Picture sources. When the local user leaves the meeting, the SDK does this for all video elements.
- `meeting.ai.onTranscript()` is deprecated. It is not in the public API reference anymore. Listen for the `transcript` event on `meeting.ai` instead.

**Fixes**

- Fixed an issue with audio middlewares, such as noise cancellation. After a participant unmuted the microphone, other participants did not hear the participant.
- Fixed an issue after reconnection. If a remote participant turned off audio, video, or screen share while the local user was reconnecting, the SDK still showed this media as turned on.

## 2026-11-16

**RealtimeKit Web Core 2.1.0**

**Compatibility:** Works best with RealtimeKit Web UI Kit 2.1.0 or later.

**Features**

- Added the preset permission `permissions.can_edit_meeting_title`. When `meeting.self.permissions.canEditMeetingTitle` is enabled, participants can update the meeting title with `meeting.meta.setMeetingTitle(title)`.
- Added support for custom participant token validity windows using `not_before` and `expires_on`. Refer to [Token validity and refresh](https://developers.cloudflare.com/realtime/realtimekit/concepts/participant/#token-validity-and-refresh). Token validation failures now include a specific `error.reason` under [error code `0004`](https://developers.cloudflare.com/realtime/realtimekit/humans/core/error-codes/#error-code-0004), instead of a generic error. Listen for these errors with `window.addEventListener("ClientError", console.error)`.
- Added `defaults.viewMode` to SDK initialization. Accepted values are `ACTIVE_GRID`, `PAGINATED`, and `MANUAL`. The selected mode is retained across reconnects. Refer to [Core SDK initialization](https://developers.cloudflare.com/realtime/realtimekit/humans/core/#advanced-options).

**Enhancements**

- Removed the deprecated `location.realtime.cloudflare.com` endpoint as part of API consolidation. With Web Core 2.1.0, you no longer need to include this domain in your [network allowlist](https://developers.cloudflare.com/realtime/realtimekit/platform/network-allowlist/).
- Meeting and breakout room titles can now be updated after a breakout session starts, removing the restriction that titles could only be set before creation.
- Participants can switch the screen they share without stopping the current share first. Call `meeting.self.enableScreenShare()` again to open the screen picker. A successful selection replaces the current share; otherwise, the current share continues. To stop sharing, call `meeting.self.disableScreenShare()`.

## 2026-10-19

**RealtimeKit Web Core 2.0.4**

**Fixes**

- Fixed a device selection priority issue in mobile browsers that caused "Headset earpiece" to be selected instead of the speaker.
- Fixed a resource leak that kept the audio activity reporter running after a participant left a meeting.
- Fixed an issue where a waitlisted participant's request disappeared from the host's waitlist after the participant reconnected.

## 2026-10-12

**RealtimeKit Web Core 2.0.3**

**Enhancements**

- When the signaling WebSocket disconnects but the media connection remains healthy, audio, video, and screen sharing continue without restarting. This avoids media dropouts and reduces reconnection time from 20–30 seconds to a fraction of a second.
- The SDK now establishes the signaling connection and fetches participant details in parallel, reducing meeting initialization time.
- Web Core API, signaling, logging, and call-statistics traffic now use `api.realtime.cloudflare.com`. With Web Core 2.0.3, you no longer need to separately allowlist `api-silos.realtime.cloudflare.com`, `da-collector.realtime.cloudflare.com`, or `socket-edge.realtime.cloudflare.com`. Refer to the [Network allowlist](https://developers.cloudflare.com/realtime/realtimekit/platform/network-allowlist/) for all required domains.
- Participant order, pinned participants, selected views, pagination, and manual media subscriptions are now preserved during reconnection.

**Fixes**

- Fixed participants losing audio or video from others after reconnecting.
- Fixed transient signaling failures interrupting SDK initialization or meeting joins. The meeting object is now created even if the initial signaling attempt fails, and join requests are retried automatically.
- Fixed Picture-in-Picture closing during temporary disconnections. It now remains active during reconnection, and its pin and hand-raise icons use the configured design system colors.
- Fixed an issue where an error thrown by a customer's callback for an SDK event stopped other listeners from running. The SDK now calls each listener for an SDK event independently. If a customer's callback throws an error, the remaining listeners still run.
- Fixed participant grids flickering, temporarily appearing empty, or displaying duplicate or stale tiles during mass reconnections.

## 2026-08-24

**RealtimeKit Web Core 2.0.2**

**Enhancements**

- Generated API documentation now identifies class names correctly, providing more accurate type suggestions for TypeScript users.
- Starting a recording that is already in progress now returns error code `1005` instead of the generic error code `1000`. If your [`onError` callback](https://developers.cloudflare.com/realtime/realtimekit/humans/core/#advanced-options) handles error code `1000` for this case, update it to handle `1005`.

**Fixes**

- Fixed a Babel transpilation error that could occur when consuming ES2015 builds containing `RequestError`.
- Fixed session recovery after SFU timeouts. Participants can now continue hearing and seeing others after a transient SFU API timeout.
- Fixed bulk media consumer creation batching to support participant grids with up to 100 participants per page, increased from 24 per page.

## 2026-07-17

**RealtimeKit Web Core 2.0.1**

**Fixes**

- Fixed ES5 builds containing `VERSION_PLACEHOLDER` in the bundle instead of the actual SDK version.
- Fixed SDK initialization failure when the initial socket connection attempt failed, which also prevented plugin store creation. The SDK now retries store creation based on the socket connection state.

## 2026-06-18

**RealtimeKit Web Core 2.0.0**

**Compatibility:** Works best with RealtimeKit Web UI Kit 2.0.0 or later.

This is a major breaking release. Several deprecated APIs have been removed and the plugin APIs have been completely redesigned. Review the migration guide below carefully before upgrading.

**Plugin APIs — complete redesign**

Plugins are no longer fetched from the server automatically. You now provide plugin configurations at SDK init time via `defaults.plugins`.

Before (v1.x):

```ts
// plugins were loaded via API in SDK internally
const meeting = await RealtimeKitClient.init({
  authToken,
});

// Server-hosted plugins were auto-populated
const plugin = meeting.plugins.all.get(pluginId);

// Plugin rendered in an iframe managed by the SDK
plugin.addPluginView(iframeElement, 'plugin-main');

// Permissions checked via meeting.self.permissions.plugins.canStart / canClose
```

After (v2.0):

A plugin component is any `HTMLElement`. You can use a custom element, a framework component mounted to a container, or an iframe. The following example embeds a collaborative text editor as a plugin:

```ts
const editor = document.createElement('iframe');
editor.src = 'https://rustpad.io/#WKLJaD';
editor.style.width = '100%';
editor.style.height = '100%';
editor.style.border = 'none';

const meeting = await RealtimeKitClient.init({
  authToken,
  defaults: {
    plugins: [
      {
        id: 'collaborative-editor', // SDK prefixes this with {meetingId}: to create the namespaced plugin.id
        name: 'Collaborative Editor',
        icon: 'https://example.com/editor.png',
        permissions: {
          canActivate: true,
          canDeactivate: true,
        },
        component: editor,
      },
    ],
  },
});

// Plugin is registered and available
const plugin = meeting.plugins.all.get(pluginId);

// Activate — state is synced across all participants
await plugin.activate();
```

For a complete guide on building custom plugins, refer to [Build your own plugins](https://developers.cloudflare.com/realtime/realtimekit/custom-plugins/build-your-own-plugins/). If you need to record plugin content, you must build a [custom recording app](https://developers.cloudflare.com/realtime/realtimekit/recording-guide/create-record-app-using-sdks/).

Key changes:

- New type exports: `ClientPluginConfig`, `ClientPluginPermissions`.
- Plugin `id` is now namespaced: the SDK prefixes your provided `id` with `{meetingId}:` to create the internal `pluginId`.
- Plugin activation and deactivation state is now synced via a collaborative store ( `__rtk_plugins__`) instead of dedicated socket messages.
- Plugins now have a `component` property (any `HTMLElement`) instead of iframe-based rendering via `addPluginView`.
- Per-plugin permissions ( `plugin.permissions.canActivate` / `plugin.permissions.canDeactivate`) replace the old global `meeting.self.permissions.plugins.canStart` / `meeting.self.permissions.plugins.canClose`.

Removed plugin APIs:

- `plugin.addPluginView(iframe, viewId)` — pass an `HTMLElement` as `component` in `ClientPluginConfig` instead.
- `plugin.removePluginView(viewId)` — handled automatically by the UI Kit.
- `plugin.enable()` — use `plugin.activate()`.
- `plugin.disable()` — use `plugin.deactivate()`.
- `plugin.sendIframeEvent()` — removed. Communicate directly with your component.
- `plugin.baseURL` — removed. Plugins are no longer server-hosted.
- `plugin.picture` — use `plugin.icon`.
- `plugin.description`, `plugin.organizationId`, `plugin.tags`, `plugin.type`, `plugin.staggered`, `plugin.private`, `plugin.published`, `plugin.createdAt`, `plugin.updatedAt` — removed. No longer applicable.
- `plugin.config` (PluginConfig) — removed. No plugin manifest concept.
- `meeting.self.permissions.plugins.canStart` — use `plugin.permissions.canActivate`.
- `meeting.self.permissions.plugins.canClose` — use `plugin.permissions.canDeactivate`.
- `modules.devTools.plugins` (local dev plugin config) — use `defaults.plugins` with a `component` pointing to your local element.

**Removed deprecated APIs**

Client:

- `meeting.joinRoom()` — use `meeting.join()`.
- `meeting.leaveRoom()` — use `meeting.leave()`.

Chat:

- `meeting.chat.getMessagesByUser(userId)` — use `meeting.chat.fetchPublicMessages()` with appropriate filters.
- `meeting.chat.getMessagesByType(type)` — use `meeting.chat.fetchPublicMessages()` with appropriate filters.
- `meeting.chat.getMessages(timestamp, size, reversed)` — use `meeting.chat.fetchPublicMessages()` or `meeting.chat.fetchPrivateMessages()`.
- `meeting.chat.searchMessages(query, filters)` — use `meeting.chat.fetchPublicMessages()` or `meeting.chat.fetchPrivateMessages()`.
- `meeting.chat.pinned` (getter) — use `meeting.chat.fetchPinnedMessages()`.

Permissions (`meeting.self.permissions`):

- `permissions.produceVideo` — use `permissions.canProduceVideo`.
- `permissions.produceAudio` — use `permissions.canProduceAudio`.
- `permissions.produceScreenshare` — use `permissions.canProduceScreenshare`.
- `permissions.waitingRoomType` — use `permissions.waitingRoomBehaviour`.
- `permissions.canChangeParticipantRole` — use `permissions.canChangeParticipantPermissions`.
- `permissions.canChangeTheme` — removed (always returned `false`).
- `permissions.canPresent` — check individual `canProduceAudio`, `canProduceVideo`, `canProduceScreenshare`.
- `permissions.requestProduce` — check individual media permissions for `CAN_REQUEST` values.
- `permissions.acceptPresentRequests` — use `permissions.acceptStageRequests`.
- `permissions.maxScreenShareCount` — use `meeting.self.config.maxScreenShareCount`.
- `PermissionPreset.fromResponse()` — use `PermissionPreset.init()`.
- `PermissionPreset.default()` — use `PermissionPreset.init()`.

Participants:

- `meeting.participants.disableAudio(participantId)` — use `meeting.participants.joined.get(participantId).disableAudio()`.
- `meeting.participants.disableVideo(participantId)` — use `meeting.participants.joined.get(participantId).disableVideo()`.
- `meeting.participants.kick(participantId)` — call kick on the participant directly.
- `participant.clientSpecificId` — use `participant.customParticipantId`.

Connected Meetings:

- `meeting.connectedMeetings.supportsConnectedMeetings` — removed. Permission checks are now granular via `meeting.self.permissions.connectedMeetings`.

**Enhancements**

- Faster reconnection: Socket-only disconnects (where WebRTC transports remain healthy) now skip full transport re-setup. Producers are re-registered and existing consumers are remapped, significantly reducing reconnection time.
- Participants stay visible during reconnection: Participant tiles remain in the grid during a socket blip instead of disappearing and reappearing, providing a seamless experience.
- Double audio fix: Fixed an issue where other participants could hear double audio from a reconnected participant, caused by stale producers not being cleaned up.
- Socket reconnection resilience: Socket now supports up to 50 reconnection attempts with exponential backoff and jitter (up from 10), providing up to approximately four minutes of retry coverage when the internet is down.
- Store improvements: `StoreManager` now supports `refresh(name)` to re-fetch store data from the server, and reserved store names ( `__rtk_plugins__`) are protected from user creation.

**Fixes**

- Fixed socket failing to reconnect if left disconnected for 30 seconds.

## 2026-05-28

**RealtimeKit Web Core 1.5.1** Deprecated

**Compatibility:** Works best with RealtimeKit Web UI Kit 1.2.0 or later.

**Features**

- Added a dedicated error code `0014` for media (WebRTC) connection failures during room join, making it easier to distinguish media failures from socket and signaling failures.

**Enhancements**

- Init and join failures from `Client.init()` and `meeting.join()` now surface specific error codes and descriptive messages instead of generic or stacked errors.
- Telemetry logs are now compressed using gzip when the browser supports the `CompressionStream` API, achieving approximately a 10:1 compression ratio. Older browsers and React Native fall back to uncompressed JSON with smaller batch sizes.

**Fixes**

- Fixed a regex-based issue where the Safari video middleware flag was incorrectly removed, potentially breaking video processing on Safari.
- Fixed an issue where `ClientError` objects were wrapped inside each other when the SDK retried failed API requests. This caused nested error messages, duplicate `onError` callbacks, and redundant `window` error events.

**Removed APIs**

- Removed the third-party flag service. `meeting.__internals__.features` is now deprecated and will be removed in a future release.

## 2026-04-20

**RealtimeKit Web Core 1.4.0** Deprecated

**Compatibility:** Works best with RealtimeKit Android Core 2.0.0+ and RealtimeKit iOS Core 2.0.0+.

**Features**

- Added `meeting.__internals__.authToken` to expose authentication token, enabling better integration between Web Core and UI Kit for future features and enhancements.

**Fixes**

- Proactively fixed an issue where participants with simulcast turned on would not be able to turn on their camera or microphone due to SDP failures in Chrome version 148+.

**Enhancements**

- SDK now uses `*.realtime.cloudflare.com` base URI internally instead of the legacy `dyte.io` base URI.
- Refactored error handling to properly catch and display error codes for SDK initialization failures, room join failures, and other errors.

## 2026-03-31

**RealtimeKit Web Core 1.3.0** Deprecated

**Features**

- Simulcast support is now available to all RealtimeKit clients. Configure it per participant in Preset via the [RealtimeKit dashboard](https://dash.cloudflare.com/?to=/:account/realtime/kit), [Preset API](https://developers.cloudflare.com/api/resources/realtime_kit/subresources/presets/methods/create) using the `config.media.video.simulcast` field, or while [initializing the SDK](https://developers.cloudflare.com/realtime/realtimekit/humans/core/).
- Added 4K UHD video support in media production (configurable in Preset and API). Falls back to the maximum supported resolution if the camera does not support 4K.

## 2026-03-10

**RealtimeKit Web Core 1.2.5** Deprecated

**Compatibility:** Works best with RealtimeKit Web UI Kit 1.1.1 or later.

**Enhancements**

- Implemented retry limits for ICE connection failures to prevent indefinite connection attempts and improve reliability.
- Improved error handling for room join operations to provide more descriptive and actionable error messages.
- Room join errors are now thrown consistently when network connectivity is blocked by firewalls or when TURN servers are unreachable.

**Fixes**

- Fixed an issue in Connected Meetings where peer IDs were not regenerated when switching between rooms. Peer IDs are now correctly assigned per room session.

## 2026-01-30

**RealtimeKit Web Core 1.2.4** Deprecated

**Compatibility:** Works best with RealtimeKit Web UI Kit 1.1.0 or later.

**New APIs**

Added chat pagination support with the following methods:

- `meeting.chat.fetchPinnedMessages` - Fetch pinned messages from server.
- `meeting.chat.fetchPublicMessages` - Fetch public messages from server.
- `meeting.chat.fetchPrivateMessages` - Fetch private messages from server.

**Enhancements**

- Added JSDoc comments to all public-facing methods and classes for improved developer suggestions.
- Chat message operations (edit, delete, pin) are now available to all RealtimeKit clients without additional configuration.
- `pinMessage` and `unpinMessage` events on `meeting.chat` now emit reliably.
- Message pinning ( `meeting.chat.pin` and `meeting.chat.unpin`) is now available to all participants.

**Removed APIs**

Removed non-operational chat channel APIs to streamline the RealtimeKit SDK. Meeting chat (`meeting.chat`) remains fully operational.

- Removed `meeting.self.permissions.chatChannel`.
- Removed `meeting.self.permissions.chatMessage`. Use `meeting.self.permissions.chatPublic` and `meeting.self.permissions.chatPrivate` instead.
- Removed `meeting.chat.channels`.
- Removed `meeting.chat.sendMessageToChannel`.
- Removed `meeting.chat.markLastReadMessage`.
- Removed events: `channelMessageUpdate`, `channelCreate`, and `channelUpdate` from `meeting.chat`.

**API changes**

- The following methods no longer accept a third optional `channelId` parameter:
  - `meeting.chat.editTextMessage(messageId, message)`
  - `meeting.chat.editImageMessage(messageId, imageFile)`
  - `meeting.chat.editFileMessage(messageId, file)`
  - `meeting.chat.editMessage(messageId, messagePayload)`
  - `meeting.chat.deleteMessage(messageId)`

**Deprecations**

The following methods are deprecated due to scalability limitations (limited to 1,000 recent messages):

- `meeting.chat.messages` - Only fetches recent messages and new messages after joining.
- `meeting.chat.getMessagesByUser` - Use new fetch methods for scalable message retrieval.
- `meeting.chat.getMessagesByType` - Use new fetch methods for scalable message retrieval.
- `meeting.chat.getMessages` - Use `meeting.chat.fetchPublicMessages` or `meeting.chat.fetchPrivateMessages` instead.
- `meeting.chat.pinned` - Use `meeting.chat.fetchPinnedMessages` instead.
- `meeting.chat.searchMessages` - Use `meeting.chat.fetchPublicMessages` or `meeting.chat.fetchPrivateMessages` instead.

**Known limitations**

- Pinned messages are not supported for private chats.

## 2026-01-05

**RealtimeKit Web Core 1.2.3** Deprecated

**Fixes**

- Fixed an issue where users who joined a meeting with audio and video disabled and then initiated tab screen sharing would experience SDP corruption upon stopping the screen share, preventing subsequent actions such as enabling audio or video.

  Error thrown:

  ```text
  InvalidAccessError: Failed to execute 'setRemoteDescription' on 'RTCPeerConnection': Failed to set remote answer sdp: Failed to set remote audio description send parameters for m-section with mid='<N>'
  ```

- Fixed an issue where awaiting `RealtimeKitClient.initMedia` did not return media tracks

  Example usage:

  ```ts
  const media = await RealtimeKitClient.initMedia({
    video : true,
    audio: true,
  });

  const { videoTrack, audioTrack } = media;
  ```

- Fixed an issue where an undefined variable caused `TypeError: Cannot read properties of undefined (reading 'getValue')` in media retrieval due to a race condition.

## 2025-12-17

**RealtimeKit Web Core 1.2.2** Deprecated

**Fixes**

- Fixed an issue where camera switching between front and rear cameras was not working on Android devices
- Fixed device selection logic to prioritize media devices more effectively
- Added PIP support for [Reactions](https://developers.cloudflare.com/realtime/realtimekit/humans/ui-kit/addons/#reactions-1)

## 2025-11-18

**RealtimeKit Web Core 1.2.1** Deprecated

**Fixes**

- Resolved an issue preventing default media device selection.
- Fixed SDK bundle to include `browser.js` instead of incorrectly shipping `index.iife.js` in 1.2.0.

**Enhancements**

- External media devices are now prioritized over internal devices when no preferred device is set.

## 2025-10-30

**RealtimeKit Web Core 1.2.0** Deprecated

**Features**

- Added support for configuring simulcast via `initMeeting`:

  ```ts
  initMeeting({
    overrides: {
      simulcastConfig: {
        disable: false,
        encodings: [{ scaleResolutionDownBy: 2 }],
      },
    },
  });
  ```

**Fixes**

- Resolved an issue where remote participants' video feeds were not visible during grid pagination in certain edge cases.
- Fixed a bug preventing participants from switching microphones if the first listed microphone was non-functional.

**Breaking changes**

- Legacy media engine support has been removed. If your organization was created before March 1, 2025 and you are upgrading to this SDK version or later, you may experience recording issues. Contact support to migrate to the new Cloudflare SFU media engine to ensure continued recording functionality.

## 2025-08-26

**RealtimeKit Web Core 1.1.7** Deprecated

**Fixes**

- Prevented speaker change events from being emitted when the active speaker does not change.
- Addressed a behavioral change in microphone switching on recent versions of Google Chrome.
- Added `deviceInfo` logs to improve debugging capabilities for React Native.
- Fixed an issue that queued multiple media consumers for the same peer, optimizing resource usage.

## 2025-08-14

**RealtimeKit Web Core 1.1.6** Deprecated

**Enhancements**

- Internal changes to make debugging of media consumption issues easier and faster.

## 2025-08-04

**RealtimeKit Web Core 1.1.5** Deprecated

**Fixes**

- Improved React Native support for `AudioActivityReporter` with proper audio sampling.
- Resolved issue preventing users from creating polls.
- Fixed issue where leaving a meeting took more than 20 seconds.

## 2025-07-17

**RealtimeKit Web Core 1.1.4** Deprecated

**Fixes**

- Livestream feature is now available to all beta users.
- Fixed Livestream stage functionality where hosts were not consuming peer videos upon participants' stage join.
- Resolved issues with viewer joins and leaves in Livestream stage.

## 2025-07-08

**RealtimeKit Web Core 1.1.3** Deprecated

**Fixes**

- Fixed issue where users could not enable video mid-meeting if they joined without video initially.

## 2025-07-02

**RealtimeKit Web Core 1.1.2** Deprecated

**Fixes**

- Fixed edge case in large meetings where existing participants could not hear or see newly joined users.

## 2025-06-30

**RealtimeKit Web Core 1.1.0–1.1.1** Deprecated

**Features**

- Added methods to toggle self tile visibility.
- Introduced broadcast functionality across connected meetings (breakout rooms).

**New API**

- Broadcast messages across meetings:

  ```ts
  meeting.participants.broadcastMessage("<message_type>", { message: "Hi" }, {
    meetingIds: ["<connected_meeting_id>"],
  });
  ```

**Enhancements**

- Reduced time to display videos of newly joined participants when joining in bulk.
- Added support for multiple meetings on the same page in RealtimeKit Core SDK.

## 2025-06-17

**RealtimeKit Web Core 1.0.2** Deprecated

**Fixes**

- Enhanced error handling for media operations.
- Fixed issue where active participants with audio or video were not appearing in the active participant list.

## 2025-05-29

**RealtimeKit Web Core 1.0.1** Deprecated

**Fixes**

- Resolved initial setup issues with Cloudflare RealtimeKit integration.
- Fixed meeting join and media connectivity issues.
- Enhanced media track handling.

## 2025-05-29

**RealtimeKit Web Core 1.0.0** Deprecated

**Features**

- Initial release of Cloudflare RealtimeKit with support for group calls, webinars, livestreaming, polls, and chat.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"BlogPosting","@id":"https://developers.cloudflare.com/realtime/realtimekit/release-notes/web-core/#page","headline":"Web Core SDK","description":"Release notes and changelog for the RealtimeKit Web Core SDK.","url":"https://developers.cloudflare.com/realtime/realtimekit/release-notes/web-core/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/realtimekit/release-notes/web-core/og.png?v=8a69ff8c89ea617d","dateModified":"2026-08-25","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
