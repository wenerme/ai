---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Release notes and changelog for the RealtimeKit React Native Core SDK.
title: React Native Core SDK
image: https://developers.cloudflare.com/realtime/realtimekit/release-notes/react-native-core/og.png?v=75db0aa4d16b1d5a
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# React Native Core SDK

[Subscribe to RSS](https://developers.cloudflare.com/realtime/realtimekit/release-notes/react-native-core/index.xml)

## 2026-12-02

**RealtimeKit React Native Core 2.1.0**

**Compatibility:** Works best with RealtimeKit React Native UI Kit 2.0.1 and `@cloudflare/react-native-webrtc` 137.0.2 or later.

**Features**

- Added meeting title updates with `meeting.meta.setMeetingTitle(title)` when `meeting.self.permissions.canEditMeetingTitle` is enabled.
- Added custom participant token validity windows using `not_before` and `expires_on`.
- Added `defaults.viewMode` to initialize meetings in `ACTIVE_GRID`, `PAGINATED`, or `MANUAL` mode.

**Enhancements**

- Token validation failures now include a specific `error.reason` under error code `0004`.
- Meeting and breakout room titles can now be updated after a breakout session starts.
- Audio, video, and screen sharing continue during signaling reconnections when the media connection remains healthy.
- Signaling connection setup and participant-detail requests now run in parallel to reduce initialization time.
- Participant order, pins, view modes, pagination, and manual media subscriptions persist across reconnections.
- Consolidated API, signaling, logging, and call-statistics traffic on `api.realtime.cloudflare.com`.
- Removed `api-silos.realtime.cloudflare.com`, `da-collector.realtime.cloudflare.com`, `socket-edge.realtime.cloudflare.com`, and `location.realtime.cloudflare.com` from the required [network allowlist](https://developers.cloudflare.com/realtime/realtimekit/platform/network-allowlist/).
- Starting a recording already in progress now returns error code `1005` instead of `1000`.

**Fixes**

- Fixed `useRealtimeKitSelector` retaining stale participant state and subscriptions after reconnection or selector changes.
- Fixed waitlisted participants disappearing from the host's waitlist after reconnecting.
- Fixed remote audio and video becoming unavailable after reconnection.
- Fixed transient signaling failures interrupting SDK initialization and meeting joins.
- Fixed errors in an SDK event callback preventing other listeners from running.
- Fixed participant grids flickering, appearing empty, or showing duplicate or stale tiles during mass reconnections.
- Fixed session recovery after transient media server API timeouts.
- Fixed media subscription batching to support grids of up to 100 participants per page.
- Fixed plugin store initialization failing after an unsuccessful initial socket connection.

## 2026-07-08

**RealtimeKit React Native Core 2.0.0**

**Compatibility:** Works best with RealtimeKit React Native UI Kit 2.0.0 or later.

This is a major breaking release. Review all breaking changes below before upgrading.

**Breaking changes**

- Upgraded to `@cloudflare/realtimekit` v2.0.0.
   All [breaking changes from Web Core v2.0.0](https://developers.cloudflare.com/realtime/realtimekit/release-notes/#2026-06-18-realtimekit-web-core-200) apply, including the complete redesign of the plugin API and removal of all deprecated APIs.
- Requires React Native 0.84 or above and React 19 or above.
- Requires Expo 56 or above (for Expo users).
- Requires iOS 15.1 or above.
- Requires @cloudflare/react-native-webrtc v137.0.1 or above.
- Removed `RealtimeKitCore` import in iOS Screenshare setup and added a Podfile installer script to automatically add references to the Screenshare related files. Refer documentation for [iOS screen sharing](https://developers.cloudflare.com/realtime/realtimekit/humans/core/ios-screen-sharing/).
- `initClient` return type changed from `Promise<RealtimeKitClient>` to `Promise<RealtimeKitClient | undefined>`. Code that assumes `initClient` always returns a defined value must add a null check.

**Features**

- `Connected Meetings` support: the `useRealtimeKitClient` hook now automatically listens to `connectedMeetings.meetingChanged` and hot-swaps the active client when switching between connected or breakout meetings.
- `Background support` for Android (enabled by default):
  - New exported type `KeepAliveServiceConfig` to configure the Android meeting foreground service notification (title, body text, enable/disable).
  - New `useRealtimeKitClient({ keepAliveService })` option to customize or disable the Android foreground notification.
  - New `useRealtimeKitClient({ resetOnLeave })` option to reset client state on room leave.

**Fixes**

- Fixed an issue where the microphone did not work after being toggled if audio permission had not been granted before joining the meeting.
- Fixed an issue where the in-call notification on Android persisted after the meeting ended.
- Fixed an issue where screen sharing failed on the first attempt on Android 14 and above.
- Fixed an issue where stopping screen sharing did not properly clean up event listeners, which could cause screen sharing to malfunction in subsequent sessions.

## 2026-06-18

**RealtimeKit React Native Core 1.1.0**

**Features**

- Added a dedicated error code `0014` for media (WebRTC) connection failures during room join, making it easier to distinguish media failures from socket and signaling failures.

**Enhancements**

- Init and join failures from `initMeeting()` and `meeting.join()` now surface specific error codes and descriptive messages instead of generic errors.

**Fixes**

- Fixed an issue where `ClientError` objects were wrapped inside each other when the SDK retried failed API requests, causing nested error messages and duplicate `onError` callbacks.

## 2026-05-05

**RealtimeKit React Native Core 1.0.0**

**Breaking changes**

- Removed Hive SFU support. Only the Cloudflare SFU is supported going forward.
- The default base URI is now `realtime.cloudflare.com`. Calling `initMeeting()` with baseURI parameter set to a `dyte.io` base domain now throws an Error.
- `RealtimeKitClientOptions` is renamed to `RTKClientOptions`.

**Fixes**

- Fixed an issue where sometimes after rejoining a meeting & upon stopping iOS screenshare, the app freezes.

## 2026-03-30

**RealtimeKit React Native Core 0.3.2**

**Fixes**

- Fixed the issue when leaving & rejoining a meeting causes the local media to stop working
- Fixed iOS screenshare stops broadcasting on Web when calling `meeting.self.disableScreenShare()` but not clicking on 'Stop' on iOS Picker View.

## 2025-11-20

**RealtimeKit React Native Core 0.3.1**

**Fixes**

- Fixed bluetooth not showing in list/dropdown after rejoining meeting
- Fixed mobile active speaker not working after rejoining meeting

## 2025-11-02

**RealtimeKit React Native Core 0.3.0**

**Breaking changes**

- Starting from version v0.3.0, SDK now supports only React Native 0.77 and above.

**Fixes**

- Fixed 16KB page support in Android >=15
- Fixed foreground service failed to stop errors in Android
- Fixed bluetooth issues in iOS Devices
- Fixed android build issues due to deprecated jCenter in React Native 0.80 or higher

## 2025-10-06

**RealtimeKit React Native Core 0.2.1**

**Fixes**

- Fixed can't install multiple apps with expo sdk
- Fixed screenshare for Android in Expo with New Architecture enabled
- Fixed remote audio/video not working in group calls

## 2025-09-14

**RealtimeKit React Native Core 0.2.0**

**Breaking changes**

- Adding a `blob_provider_authority` string resource is now mandatory. Refer to the installation instructions for more details.

**Fixes**

- Fixed audio switch to earpiece when leaving stage in Webinar
- Fixed types for useRealtimeKitClient options
- Fixed screenshare for Android in Expo

## 2025-08-05

**RealtimeKit React Native Core 0.1.3**

**Fixes**

- Fixed active speaker not working

## 2025-07-08

**RealtimeKit React Native Core 0.1.2**

**Fixes**

- Fixed screenshare not working for Android 13 and later
- Fixed audio device switching not working
- Minor performance improvements

## 2025-06-05

**RealtimeKit React Native Core 0.1.1**

**Fixes**

- Documentation improvements

## 2025-05-29

**RealtimeKit React Native Core 0.1.0**

**Features**

- Initial release

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"BlogPosting","@id":"https://developers.cloudflare.com/realtime/realtimekit/release-notes/react-native-core/#page","headline":"React Native Core SDK","description":"Release notes and changelog for the RealtimeKit React Native Core SDK.","url":"https://developers.cloudflare.com/realtime/realtimekit/release-notes/react-native-core/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/realtimekit/release-notes/react-native-core/og.png?v=75db0aa4d16b1d5a","dateModified":"2026-10-19","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
