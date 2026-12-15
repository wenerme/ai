---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Reference information for Isolation policies in Browser Isolation.
title: Isolation policies
image: https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/og.png?v=8cb3e21a22a5bb11
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Isolation policies

With Browser Isolation, you can define policies to dynamically isolate websites based on identity, security threats, or content.

Note

Isolation policies are Gateway HTTP policies. Gateway [account-level and resource-scoped roles](https://developers.cloudflare.com/cloudflare-one/traffic-controls/granular-permissions/) apply to isolation policies, so you can delegate management of specific isolation policies without granting access to all Gateway resources.

## Isolate

When an HTTP policy applies the Isolate action, the user's web browser is transparently served an HTML compatible remote browser client. Isolation policies can be applied to requests that include `Accept: text/html*` (requests for web pages). This allows Browser Isolation policies to co-exist with API traffic.

The following example enables isolation for all web traffic:

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Host | matches regex | `.*` | Isolate |

If instead you need to isolate specific pages, you can list the domains for which you would like to isolate traffic:

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Domain | In | `example.com`, `example.net` | Isolate |

Isolate identity providers for applications

Existing cookies and sessions from non-isolated browsing are not sent to the remote browser. Websites that implement single sign-on using third-party cookies will also need to be isolated.

For example, if `example.com` authenticates using Google Workspace, you will also need to isolate the top level [Google Workspace URLs ↗︎](https://support.google.com/a/answer/9012184).

## Do Not Isolate

You can choose to disable isolation for certain destinations or categories. The following configuration disables isolation for traffic directed to `example.com`:

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Host | In | `example.com` | Do Not Isolate |

## Policy settings

When you isolate a website, you can also restrict what users do on that site. The following optional settings appear in the Gateway HTTP policy builder when you select the *Isolate* action. Configure these settings to [prevent data loss ↗︎](https://blog.cloudflare.com/data-protection-browser/) when users interact with untrusted websites in the remote browser — for example, to stop a user from copying confidential data out of an isolated internal application.

To configure these settings with the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/), pass `--rule-settings-biso-admin-controls-version v2` and the following flags to [`cf zero-trust gateway rules create`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-rules-create) or `rules update`. If you omit a flag, the setting uses its default.

| Setting | Flag | Values |
| --- | --- | --- |
| [Copy](#copy-from-remote-to-client) | `--rule-settings-biso-admin-controls-copy` | `enabled` (*Allow*), `remote_only` (*Allow only within isolated browser*), `disabled` (*Do not allow*) |
| [Paste](#paste-from-client-to-remote) | `--rule-settings-biso-admin-controls-paste` | `enabled`, `remote_only`, `disabled` |
| [File downloads](#file-downloads) | `--rule-settings-biso-admin-controls-download` | `enabled`, `remote_only` (*View in remote browser*), `disabled` |
| [File uploads](#file-uploads) | `--rule-settings-biso-admin-controls-upload` | `enabled`, `disabled` |
| [Keyboard](#keyboard) | `--rule-settings-biso-admin-controls-keyboard` | `enabled`, `enable_read_only_actions` (*Allow read-only actions*), `disabled` |
| [Printing](#printing) | `--rule-settings-biso-admin-controls-printing` | `enabled`, `disabled` |

### Copy (from remote to client)

```
    flowchart LR
			subgraph remotebrowser[Remote browser]
        siteA["Isolated
				website"]--Data-->remoteclip["Remote
				clipboard"]
      end
			subgraph client[Client]
        localclip["Local
				clipboard"]
      end
			remoteclip-->localclip

```

- *Allow*: (Default) Users can copy content from an isolated website to their local clipboard.
- *Allow only within isolated browser*: Users can only copy content from an isolated website to the remote clipboard. Users cannot copy content out of the remote browser to the local clipboard. You can use this setting alongside [**Paste (from client to remote)**: *Allow only within isolated browser*](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#paste-from-client-to-remote) to only allow copy-pasting between isolated websites.
- *Do not allow*: Prohibits users from copying content from an isolated website.

### Paste (from client to remote)

```
    flowchart LR
			subgraph client[Client]
        localclip["Local
				clipboard"]
      end
			subgraph remotebrowser[Remote browser]
				remoteclip["Remote
				clipboard"]-->siteA["Isolated
				website"]
      end
			localclip--Data-->remoteclip

```

- *Allow*: (Default) Users can paste content from their local clipboard to an isolated website.
- *Allow only within isolated browser*: Users can only paste content from the remote clipboard to an isolated website. Users cannot paste content from their local clipboard to the remote browser. You can use this setting alongside [**Copy (from remote to client)**: *Allow only within isolated browser*](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#copy-from-remote-to-client) to only allow copy-pasting between isolated websites.
- *Do not allow*: Prohibits users from pasting content into an isolated website.

### File downloads

- *Allow*: (Default) User can download files from an isolated website to their local machine.
- *Do not allow*: Prohibits users from downloading files from an isolated website to their local machine.
- *View in remote browser*: Users can open and view files in an isolated environment.

Note

This option does not prevent files from being downloaded into the remote browser. To prevent files being downloaded into the remote browser, use HTTP Policies to block by [Download Mime Type](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#download-and-upload-mime-type).

### File uploads

- *Allow*: (Default) Users can upload files from their local machine into an isolated website.
- *Do not allow*: Prohibits users from uploading files from their local machine into an isolated website.

Note

This option does not prevent files being uploaded to websites from third-party cloud file managers or files downloaded into the remote browser download bar from other isolated websites. To prevent files being uploaded from the remote browser into an isolated website, use HTTP Policies to block by [Upload Mime Type](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#download-and-upload-mime-type).

### Keyboard

- *Allow*: (Default) Users can perform all keyboard inputs into an isolated website.
- *Allow read-only actions* Beta: Blocks data entry while allowing built-in browser actions such as find in page, select all, copy, print, and zoom. Other policy settings still apply. For example, if **Print remote web pages locally** is set to *Do not allow*, then the print shortcut will not work even in this mode.
- *Do not allow*: Prohibits users from performing any keyboard inputs into an isolated website.

Note

Mouse input remains available to allow users to browse a website by following hyperlinks and scrolling. This does not prevent user input into third-party virtual keyboards within an isolated website.

#### Keyboard and clipboard interaction

The keyboard setting and clipboard settings compose independently. The following table shows how they interact when the keyboard is set to *Allow read-only actions*:

| Keyboard setting | Copy setting | Printing setting | Result |
| --- | --- | --- | --- |
| *Allow read-only actions* | *Allow* | *Allow* | Users can find in page, select all, copy to local clipboard, print, and zoom. |
| *Allow read-only actions* | *Allow only within isolated browser* | *Allow* | Users can find in page, select all, copy between isolated tabs, print, and zoom. Copy to local clipboard is blocked. |
| *Allow read-only actions* | *Do not allow* | *Allow* | Users can find in page, select all, print, and zoom. Copy is blocked entirely. |
| *Allow read-only actions* | *Allow* | *Do not allow* | Users can find in page, select all, copy to local clipboard, and zoom. Printing is blocked. |
| *Allow read-only actions* | *Do not allow* | *Do not allow* | Users can find in page, select all, and zoom only. |

### Printing

- *Allow*: (Default) Users can print isolated web pages to their local machine.
- *Do not allow*: Prohibits users from printing isolated web pages to their local machine.

Note

If a policy applies a [watermark](#watermarks) and allows printing, users can print the page, but the printed copy does not include the watermark.

### Watermarks Beta

Use the **Watermarks** setting to overlay a visible [watermark](https://developers.cloudflare.com/cloudflare-one/reusable-components/watermarks/) on isolated pages. Watermarks deter screenshots of sensitive content and help trace them to a specific user. The watermark tiles across the full viewport and stays fixed on the browser window.

No watermark is applied unless you select one for a policy. You create and manage watermark configurations in [**Reusable components** > **Watermarks**](https://developers.cloudflare.com/cloudflare-one/reusable-components/watermarks/).

If a policy references a watermark that cannot be loaded, the page is blocked instead of served without a watermark.

Watermarks apply to what users see on screen. Printed pages, downloaded files, and copied text do not include the watermark.

## Custom block dialog Beta

With custom block dialogs, you can host a custom block page when users are blocked from taking specific actions, like [copying](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#copy-from-remote-to-client), [pasting](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#paste-from-client-to-remote), [downloading](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#file-downloads), [uploading](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#file-uploads), [performing keyboard inputs](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#keyboard), or [printing](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#printing), within an isolated browser session.

Administrators can configure custom block dialogs to explain the reason for the block, and guide the users on how to resolve their issue using the provided query parameters:

- `action`: copy, paste, download, upload, perform keyboard inputs, and print
- `cf_colo`: for example, `sea01`
- `client_url`: for example, `https://example.com`
- `policy_id`: 32-character id
- `rbi_debug_id`: 32-character id
- `user_id`: 32-character id

Custom block dialogs are still in beta. Contact your account team to start using custom block dialogs.

## Common policies

### Isolate all security threats

Isolate security threats such as malware and phishing.

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Security Categories | in | *All security risks* | Isolate |

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zero Trust Write** permission.

Create the policy with [`cf zero-trust gateway rules create`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-rules-create). `cf` creates policies turned off unless you pass `--enabled true`:

```sh
cf zero-trust gateway rules create \
  --name "Isolate all security threats" \
  --description "Isolate security threats such as malware and phishing" \
  --enabled true \
  --action isolate \
  --filters http \
  --traffic 'any(http.request.uri.security_category[*] in {68 178 80 83 176 175 117 131 134 151 153})'
```

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Create a Zero Trust Gateway rulebash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/gateway/rules" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "Isolate all security threats",
		"description": "Isolate security threats such as malware and phishing",
		"enabled": true,
		"action": "isolate",
		"filters": [
				"http"
		],
		"traffic": "any(http.request.uri.security_category[*] in {68 178 80 83 176 175 117 131 134 151 153})",
		"identity": "",
		"device_posture": ""
	}'
```

### Isolate high risk content

Isolate high risk content categories such as newly registered domains.

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Content Categories | in | *Security Risks* | Isolate |

```sh
cf zero-trust gateway rules create \
  --name "Isolate high risk content" \
  --description "Isolate high risk content categories such as newly registered domains" \
  --enabled true \
  --action isolate \
  --filters http \
  --traffic 'any(http.request.uri.content_category[*] in {32 169 177 128})'
```

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Create a Zero Trust Gateway rulebash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/gateway/rules" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "Isolate high risk content",
		"description": "Isolate high risk content categories such as newly registered domains",
		"enabled": true,
		"action": "isolate",
		"filters": [
				"http"
		],
		"traffic": "any(http.request.uri.content_category[*] in {32 169 177 128})",
		"identity": "",
		"device_posture": ""
	}'
```

### Isolate news and media

Isolate news and media sites, which are targets for malvertising attacks.

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Content Categories | in | *News and Media* | Isolate |

```sh
cf zero-trust gateway rules create \
  --name "Isolate news and media" \
  --description "Isolate news and media sites, which are targets for malvertising attacks" \
  --enabled true \
  --action isolate \
  --filters http \
  --traffic 'any(http.request.uri.content_category[*] in {122})'
```

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Create a Zero Trust Gateway rulebash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/gateway/rules" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "Isolate news and media",
		"description": "Isolate news and media sites, which are targets for malvertising attacks",
		"enabled": true,
		"action": "isolate",
		"filters": [
				"http"
		],
		"traffic": "any(http.request.uri.content_category[*] in {122})",
		"identity": "",
		"device_posture": ""
	}'
```

### Isolate uncategorized content

Isolate content that has not been categorized by [Cloudflare Radar](https://developers.cloudflare.com/radar/).

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Content Categories | not in | *All content categories* | Isolate |

```sh
cf zero-trust gateway rules create \
  --name "Isolate uncategorized content" \
  --description "Isolate content not categorized by Cloudflare Radar" \
  --enabled true \
  --action isolate \
  --filters http \
  --traffic 'not(any(http.request.uri.content_category[*] in {2 67 125 133 3 75 183 89 182 6 90 91 144 150 7 70 74 76 79 92 96 100 106 107 116 120 121 122 127 139 156 164 99 9 101 137 10 103 146 11 12 77 98 108 110 111 118 126 129 172 168 113 33 179 166 15 115 119 124 141 161 17 85 87 102 157 135 138 180 162 140 142 32 169 177 128 22 73 82 88 148 23 24 181 71 72 173 78 84 86 94 97 104 105 114 174 93 130 132 136 147 149 154 158 152 26 69 184 81 95 109 123 145 155 159 160 163 165 167}))'
```

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Create a Zero Trust Gateway rulebash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/gateway/rules" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "Isolate uncategorized content",
		"description": "Isolate content not categorized by Cloudflare Radar",
		"enabled": true,
		"action": "isolate",
		"filters": [
				"http"
		],
		"traffic": "not(any(http.request.uri.content_category[*] in {2 67 125 133 3 75 183 89 182 6 90 91 144 150 7 70 74 76 79 92 96 100 106 107 116 120 121 122 127 139 156 164 99 9 101 137 10 103 146 11 12 77 98 108 110 111 118 126 129 172 168 113 33 179 166 15 115 119 124 141 161 17 85 87 102 157 135 138 180 162 140 142 32 169 177 128 22 73 82 88 148 23 24 181 71 72 173 78 84 86 94 97 104 105 114 174 93 130 132 136 147 149 154 158 152 26 69 184 81 95 109 123 145 155 159 160 163 165 167}))",
		"identity": "",
		"device_posture": ""
	}'
```

### Isolate ChatGPT

Isolate the use of ChatGPT.

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Application | in | *ChatGPT* | Isolate |

In **Configure policy settings**, you can customize restrictions for ChatGPT. For example, to prevent your users from inputting sensitive information, you can select **Disable copy / paste** and **Disable file uploads**.

```sh
cf zero-trust gateway rules create \
  --name "Isolate ChatGPT" \
  --description "Isolate the use of ChatGPT" \
  --enabled true \
  --action isolate \
  --filters http \
  --traffic 'any(app.ids[*] in {1199})' \
  --rule-settings-biso-admin-controls-version v2 \
  --rule-settings-biso-admin-controls-copy disabled \
  --rule-settings-biso-admin-controls-paste disabled \
  --rule-settings-biso-admin-controls-upload disabled
```

The `--rule-settings-biso-admin-controls-*` flags set the [policy settings](#policy-settings). This example prevents users from copying, pasting, and uploading files.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Create a Zero Trust Gateway rulebash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/gateway/rules" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "Isolate ChatGPT",
		"description": "Isolate the use of ChatGPT",
		"enabled": true,
		"action": "isolate",
		"filters": [
				"http"
		],
		"traffic": "any(app.ids[*] in {1199})",
		"identity": "",
		"device_posture": ""
	}'
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#page","headline":"Isolation policies","description":"Reference information for Isolation policies in Browser Isolation.","url":"https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/og.png?v=8cb3e21a22a5bb11","dateModified":"2026-12-14","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["REST API"]}
```
