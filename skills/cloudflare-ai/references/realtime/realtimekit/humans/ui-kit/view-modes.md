---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: How RealtimeKit UI Kit components show participants in each view mode, and how users move between the active grid and pages.
title: View modes
image: https://developers.cloudflare.com/realtime/realtimekit/humans/ui-kit/view-modes/og.png?v=03851c6f87067adc
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# View modes

A view mode decides which remote participants your app receives audio and video from. The UI Kit shows these selected participants on the grid.

The Core SDK controls the view mode. The UI Kit adds two things: it shows the selected participants, and it gives users a control to change pages.

RealtimeKit supports three view modes. The following table shows what the UI Kit does in each one:

| View mode | Who selects the participants | What the UI Kit does |
| --- | --- | --- |
| `ACTIVE_GRID` | The SDK, based on who speaks | Shows the selected participants. This is the default. |
| `PAGINATED` | The user, one page at a time | Shows the participants on the current page, and a control to change the page. |
| `MANUAL` | Your app, one participant at a time | Shows the participants that your app selects. The UI Kit does not select any participant. |

For more information about each view mode, refer to [Core SDK view modes](https://developers.cloudflare.com/realtime/realtimekit/humans/core/view-modes/).

Prerequisites

This page builds upon the [Render Default Meeting UI](https://developers.cloudflare.com/realtime/realtimekit/humans/ui-kit/) and [Build Your Own UI](https://developers.cloudflare.com/realtime/realtimekit/humans/ui-kit/build-your-own-ui/) guides. The code examples assume that you have already initialized the SDK.

This page is not available for the **Mobile**platform.

WebMobile

ReactWeb ComponentsAngular

## Components for view modes

Two UI Kit components work with view modes:

| Component | Description |
| --- | --- |
| `RtkGrid` | Shows the participants that the Core SDK selected. |
| `RtkGridPagination` | Lets users change pages. |

| Component | Description |
| --- | --- |
| `rtk-grid` | Shows the participants that the Core SDK selected. |
| `rtk-grid-pagination` | Lets users change pages. |

On this page, these components are called the grid component and the pagination control.

## How the grid follows the view mode

You do not need to pass the view mode to the grid component. The grid component shows the participants that the Core SDK selected.

The Core SDK emits events when the view mode, the page, or the selected participants change. The grid component listens for these events and updates the grid. This happens when a user changes the page. It also happens when your code changes the view mode.

## Move between the active grid and pages

The pagination control has a previous button, a next button, and a label between the two buttons. With this control, the user can change between `ACTIVE_GRID` and `PAGINATED`.

The following table shows what each action does:

| Current state | User action | Result |
| --- | --- | --- |
| `ACTIVE_GRID` | Selects next | Changes to `PAGINATED` and shows page 1. |
| `PAGINATED`, any page | Selects next | Shows the next page. On the last page, nothing changes. |
| `PAGINATED`, after page 1 | Selects previous | Shows the previous page. |
| `PAGINATED`, page 1 | Selects previous | Changes back to `ACTIVE_GRID`. |

In `ACTIVE_GRID`, the label shows an icon for automatic layout. In `PAGINATED`, the label shows the current page and the number of pages.

The control appears only when the meeting has more participants than one grid can show. The control is always hidden in audio-only meetings.

### Add the pagination control

The default meeting UI already includes the pagination control in its header. You do not need to add anything.

If you build your own UI, add the pagination control inside the UI provider. Place it where you want the control to appear. The control works with every grid component inside the same UI provider.

```html
<rtk-ui-provider id="rtk-ui-provider">
	<header>
		<rtk-grid-pagination></rtk-grid-pagination>
	</header>
	<rtk-stage>
		<rtk-grid></rtk-grid>
	</rtk-stage>
</rtk-ui-provider>
```

```tsx
import { useRealtimeKitMeeting } from "@cloudflare/realtimekit-react";
import {
	RtkGrid,
	RtkGridPagination,
	RtkStage,
	RtkUiProvider,
} from "@cloudflare/realtimekit-react-ui";

export default function MyCustomUI() {
	const { meeting } = useRealtimeKitMeeting();

	return (
		<RtkUiProvider meeting={meeting}>
			<header>
				<RtkGridPagination />
			</header>
			<RtkStage>
				<RtkGrid />
			</RtkStage>
		</RtkUiProvider>
	);
}
```

```html
<rtk-ui-provider [meeting]="meeting">
	<header>
		<rtk-grid-pagination></rtk-grid-pagination>
	</header>
	<rtk-stage>
		<rtk-grid></rtk-grid>
	</rtk-stage>
</rtk-ui-provider>
```

For an example of a complete header with this control, refer to [Add Custom Header](https://developers.cloudflare.com/realtime/realtimekit/humans/ui-kit/custom-header/).

### Change how the pagination control looks

The pagination control has three variants. Choose one with the `variant` property:

| Variant | Appearance |
| --- | --- |
| `rounded` | A small rounded bar. The page label is between the two buttons. This is the default. |
| `solid` | The same layout as `rounded`, but without the background. |
| `grid` | Large buttons on the left side and the right side, and one dot for each page at the bottom. Use this variant on top of the grid. |

```html
<rtk-grid-pagination variant="grid"></rtk-grid-pagination>
```

```tsx
<RtkGridPagination variant="grid" />;
```

## Start in a different view mode

The UI Kit has no setting for the first view mode. Set the first view mode in the Core SDK when you initialize the meeting. The UI Kit components use this view mode.

For example, you start the meeting in `PAGINATED`. When the user joins, the grid shows page 1, and the pagination control shows the page numbers.

To set the first view mode, refer to [Set the initial view mode](https://developers.cloudflare.com/realtime/realtimekit/humans/core/view-modes/#set-the-initial-view-mode).

## Change the view mode from your own controls

You can create your own buttons that change the view mode or the page. Your buttons call the Core SDK methods. The UI Kit components update automatically. You do not need to tell them about the change.

For the methods, refer to [Change the view mode during a meeting](https://developers.cloudflare.com/realtime/realtimekit/humans/core/view-modes/#change-the-view-mode-during-a-meeting) and [Move between pages](https://developers.cloudflare.com/realtime/realtimekit/humans/core/view-modes/#move-between-pages).

## Use manual mode with the UI Kit

In `MANUAL` mode, your app selects the participants with the Core SDK methods. The grid component shows the participants that your app selected. The grid updates when your app selects or removes a participant.

In this mode, no UI Kit component selects participants. Your app must call the Core SDK methods. Refer to [Select participants in manual mode](https://developers.cloudflare.com/realtime/realtimekit/humans/core/view-modes/#select-participants-in-manual-mode).

Caution

Do not show the pagination control in `MANUAL` mode. The control supports only `ACTIVE_GRID` and `PAGINATED`. If the user selects the next button, the control changes the meeting to `PAGINATED`. Then the SDK selects the participants again, not your app.

The default meeting UI has the pagination control in its header. For `MANUAL` mode, [build your own UI](https://developers.cloudflare.com/realtime/realtimekit/humans/ui-kit/build-your-own-ui/) and do not add this control.

For a complete app that uses manual mode with the UI Kit, refer to the [Web Components manual subscription example ↗︎](https://github.com/cloudflare/realtimekit-web-examples/tree/main/html-examples/examples/manual-subscription).

For a complete app that uses manual mode with the UI Kit, refer to the [React manual subscription example ↗︎](https://github.com/cloudflare/realtimekit-web-examples/tree/main/react-examples/examples/manual-subscription).

For a complete app that uses manual mode with the UI Kit, refer to the [Angular manual subscription example ↗︎](https://github.com/cloudflare/realtimekit-web-examples/tree/main/angular-examples/examples/manual-subscription).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/realtimekit/humans/ui-kit/view-modes/#page","headline":"View modes","description":"How RealtimeKit UI Kit components show participants in each view mode, and how users move between the active grid and pages.","url":"https://developers.cloudflare.com/realtime/realtimekit/humans/ui-kit/view-modes/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/realtimekit/humans/ui-kit/view-modes/og.png?v=03851c6f87067adc","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
