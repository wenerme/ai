---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
title: RTKPip
image: https://developers.cloudflare.com/realtime/realtimekit/humans/core/api-reference/rtkpip/og.png?v=f93a8df6a8dab696
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# RTKPip

## Modules

<dl><dt><a href="#module_RTKPip">RTKPip</a></dt>
<dd></dd>
</dl>

## Functions

<dl><dt><a href="#getInitials">getInitials()</a></dt>
<dd>

Code from ui-kit. Same method used in the avatar component

</dd></dl>

- [RTKPip](#module_RTKPip)
  - [.initComplete](#module_RTKPip+initComplete)
  - [.isActive](#module_RTKPip+isActive)
  - [.disable](#module_RTKPip+disable)
  - [.isSupported()](#module_RTKPip+isSupported) ⇒ `boolean`
  - [.init(\[options\])](#module_RTKPip+init)
  - [.disableSource(source)](#module_RTKPip+disableSource)
  - [.addSource(id, element, enabled, \[displayText\])](#module_RTKPip+addSource)
  - [.updateSource(id, source)](#module_RTKPip+updateSource)
  - [.removeSource(id)](#module_RTKPip+removeSource)
  - [.removePinnedSource(id)](#module_RTKPip+removePinnedSource)
  - [.addScreenshareSource(id, element, enabled)](#module_RTKPip+addScreenshareSource)
  - [.enableScreenshareSource(source)](#module_RTKPip+enableScreenshareSource)
  - [.disableScreenshareSource(source)](#module_RTKPip+disableScreenshareSource)
  - [.removeScreenshareSource(id)](#module_RTKPip+removeScreenshareSource)
  - [.addLivestreamPlaybackSource(element)](#module_RTKPip+addLivestreamPlaybackSource)
  - [.removeLivestreamPlaybackSource()](#module_RTKPip+removeLivestreamPlaybackSource)
  - [.removeAllSources()](#module_RTKPip+removeAllSources)
  - [.enable()](#module_RTKPip+enable)

### meeting.participants.pip.initComplete

Whether Picture-in-Picture is initialised, by `init()`, by `defaults.pip.autoInit` or by `defaults.pip.autoEnable`. While it is true, calling `init()` again changes nothing.

**Kind**: instance property of [`RTKPip`](#module_RTKPip)

### meeting.participants.pip.isActive

Whether the Picture-in-Picture window is open and showing this meeting. It is false while another video on the page is in Picture-in-Picture.

**Kind**: instance property of [`RTKPip`](#module_RTKPip)

### meeting.participants.pip.disable

Disable PiP

**Kind**: instance property of [`RTKPip`](#module_RTKPip)

### meeting.participants.pip.isSupported() ⇒ `boolean`

Checks whether Picture-in-Picture is available in this browser.

**Kind**: instance method of [`RTKPip`](#module_RTKPip)
**Returns**: `boolean` - `true` when Picture-in-Picture is available.

### meeting.participants.pip.init(\[options])

Initialize PiP and prepare sources. The canvas is 1920x1080 unless both dimensions are passed. The only other sizes accepted are 1280x720 and 3840x2160.

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| \[options] | `Object` |  | |
| \[options.height] | `number` |  | |
| \[options.width] | `number` |  | |
| \[options.maxParticipantsOnGrid] | `number` | `16` | Most participant videos shown at once, from 1 to 24. Pinned participants come first. When more are registered, one extra tile shows how many are left out, such as +19. |

### meeting.participants.pip.disableSource(source)

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Type |
| --- | --- |
| source | `string` |

### meeting.participants.pip.addSource(id, element, enabled, \[displayText])

Add a video source from the participant grid

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Type | Description |
| --- | --- | --- |
| id | `string` | id for the source (ex. participant id) |
| element | `HTMLVideoElement` | HTMLVideoElement for the video source |
| enabled | `boolean` | if source is enabled |
| \[displayText] | `string` | two character display text |

### meeting.participants.pip.updateSource(id, source)

Update a video source

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Type |
| --- | --- |
| id | `string` |
| source | `any` |

### meeting.participants.pip.removeSource(id)

Remove the video source for the participant

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Description |
| --- | --- |
| id | id for the source (ex. participant id) |

### meeting.participants.pip.removePinnedSource(id)

Remove the pinned source

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Description |
| --- | --- |
| id | id for the source (ex. participant id) |

### meeting.participants.pip.addScreenshareSource(id, element, enabled)

Add a screenshare source. Enabled screenshare sources are shown in a row above the participant videos

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Type | Description |
| --- | --- | --- |
| id | `string` | id for the source (ex. participant id) |
| element | `HTMLVideoElement` | HTMLVideoElement playing the screenshare |
| enabled | `boolean` | if source is enabled |

### meeting.participants.pip.enableScreenshareSource(source)

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Type |
| --- | --- |
| source | `string` |

### meeting.participants.pip.disableScreenshareSource(source)

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Type |
| --- | --- |
| source | `string` |

### meeting.participants.pip.removeScreenshareSource(id)

Remove the screenshare source for the participant

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Type | Description |
| --- | --- | --- |
| id | `string` | id for the source (ex. participant id) |

### meeting.participants.pip.addLivestreamPlaybackSource(element)

Shows the livestream that a viewer is watching in Picture-in-Picture. Pass the video element that plays the livestream in your application. Calling this again replaces the earlier video element. For cross-origin livestreams, set `crossOrigin` on the video element.

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

| Param | Type | Description |
| --- | --- | --- |
| element | `HTMLVideoElement` | HTMLVideoElement playing the livestream |

### meeting.participants.pip.removeLivestreamPlaybackSource()

Removes the livestream from Picture-in-Picture. Call this when the viewer stops watching the livestream, or before the video element is removed from the page.

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

### meeting.participants.pip.removeAllSources()

Remove all sources

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

### meeting.participants.pip.enable()

Enable PiP

**Kind**: instance method of [`RTKPip`](#module_RTKPip)

Code from ui-kit. Same method used in the avatar component

**Kind**: global function

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/realtimekit/humans/core/api-reference/rtkpip/#page","headline":"RTKPip","url":"https://developers.cloudflare.com/realtime/realtimekit/humans/core/api-reference/rtkpip/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/realtimekit/humans/core/api-reference/rtkpip/og.png?v=f93a8df6a8dab696","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
