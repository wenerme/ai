---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Set up Cloudflare OHTTP Gateway for your application.
title: Get Started
image: https://developers.cloudflare.com/ohttp/gateway/get-started/og.png?v=fe4973bae2b9f865
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ohttp/llms.txt
> Use this file to discover all available pages before exploring further.

# Get Started

A Cloudflare OHTTP Gateway implementation consists of four main parts:

1. A client, configured to send and receive OHTTP
2. An OHTTP relay, operated by a non-Cloudflare entity
3. The Cloudflare OHTTP Gateway
4. Your app backend

## Ensure your zone is on a Pro, Business, or Enterprise plan

OHTTP Gateway is a [zone-level product](https://developers.cloudflare.com/fundamentals/concepts/accounts-and-zones/). Today, OHTTP Gateway is available only on paid zones. If you do not yet have a Pro, Business, or Enterprise Contract CDN plan for the zone on which you would like to use OHTTP Gateway, upgrade your zone subscription in the [Cloudflare Dashboard ↗︎](https://dash.cloudflare.com/).

## Turn on an OHTTP Gateway on your zone

Option 1: In the Cloudflare dashboard, go to the zone on which you would like to use OHTTP Gateway. Find the OHTTP Gateway page, and select **Enable OHTTP Gateway**.

Option 2: Enable OHTTP Gateway with an [API call](https://developers.cloudflare.com/api/ohttp-gateway/enablement/methods/create/?lang=cf).

```sh
cf ohttp-gateway enablement create
```

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zone Settings Write</code>

</details>

*Enable OHTTP Gatewaybash*

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/settings/ohttp-gateway" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```js
import Cloudflare from "cloudflare";

const client = new Cloudflare({
	apiToken: process.env["CLOUDFLARE_API_TOKEN"], // This is the default and can be omitted
});

const ohttpGateway = await client.zones.ohttpGateway.create({
	zone_id: "023e105f4ecef8ad9ca31a8372d0c353",
});

console.log(ohttpGateway);
```

```ts
import Cloudflare from "cloudflare";

const client = new Cloudflare({
	apiToken: process.env["CLOUDFLARE_API_TOKEN"], // This is the default and can be omitted
});

const ohttpGateway = await client.zones.ohttpGateway.create({
	zone_id: "023e105f4ecef8ad9ca31a8372d0c353",
});

console.log(ohttpGateway);
```

```py
import os
from cloudflare import Cloudflare

client = Cloudflare(
    api_token=os.environ.get("CLOUDFLARE_API_TOKEN"),  # This is the default and can be omitted
)
ohttp_gateway = client.zones.ohttp_gateway.create(
    zone_id="023e105f4ecef8ad9ca31a8372d0c353",
)
print(ohttp_gateway)
```

```go
package main

import (
	"context"
	"fmt"
	"os"

	"github.com/cloudflare/cloudflare-go/v7"
	"github.com/cloudflare/cloudflare-go/v7/option"
	"github.com/cloudflare/cloudflare-go/v7/zones"
)

func main() {
	client := cloudflare.NewClient(
		option.WithAPIToken(os.Getenv("CLOUDFLARE_API_TOKEN")),
	)
	ohttpGateway, err := client.Zones.OhttpGateway.New(context.TODO(), zones.OhttpGatewayNewParams{
		ZoneID: cloudflare.F("023e105f4ecef8ad9ca31a8372d0c353"),
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", ohttpGateway)
}
```

<details>

<summary>

Response example

</summary>

```json
{
	"errors": [],
	"messages": [],
	"result": "on",
	"success": true
}
```

</details>

You can also confirm that the OHTTP Gateway is enabled on your zone via the [API](https://developers.cloudflare.com/api/ohttp-gateway/enablement/methods/get/?lang=cf):

```sh
cf ohttp-gateway enablement get
```

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zone Settings Read</code>

</details>

*Get OHTTP Gateway enablementbash*

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/settings/ohttp-gateway" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```js
import Cloudflare from "cloudflare";

const client = new Cloudflare({
	apiToken: process.env["CLOUDFLARE_API_TOKEN"], // This is the default and can be omitted
});

const ohttpGateway = await client.zones.ohttpGateway.get({
	zone_id: "023e105f4ecef8ad9ca31a8372d0c353",
});

console.log(ohttpGateway);
```

```ts
import Cloudflare from "cloudflare";

const client = new Cloudflare({
	apiToken: process.env["CLOUDFLARE_API_TOKEN"], // This is the default and can be omitted
});

const ohttpGateway = await client.zones.ohttpGateway.get({
	zone_id: "023e105f4ecef8ad9ca31a8372d0c353",
});

console.log(ohttpGateway);
```

```py
import os
from cloudflare import Cloudflare

client = Cloudflare(
    api_token=os.environ.get("CLOUDFLARE_API_TOKEN"),  # This is the default and can be omitted
)
ohttp_gateway = client.zones.ohttp_gateway.get(
    zone_id="023e105f4ecef8ad9ca31a8372d0c353",
)
print(ohttp_gateway)
```

```go
package main

import (
	"context"
	"fmt"
	"os"

	"github.com/cloudflare/cloudflare-go/v7"
	"github.com/cloudflare/cloudflare-go/v7/option"
	"github.com/cloudflare/cloudflare-go/v7/zones"
)

func main() {
	client := cloudflare.NewClient(
		option.WithAPIToken(os.Getenv("CLOUDFLARE_API_TOKEN")),
	)
	ohttpGateway, err := client.Zones.OhttpGateway.Get(context.TODO(), zones.OhttpGatewayGetParams{
		ZoneID: cloudflare.F("023e105f4ecef8ad9ca31a8372d0c353"),
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", ohttpGateway)
}
```

<details>

<summary>

Response example

</summary>

```json
{
	"errors": [],
	"messages": [],
	"result": "on",
	"success": true
}
```

</details>

## Configure your relay

Configure your OHTTP relay to forward requests from clients onto your gateway. Your gateway URL will be `https://example.com/.well-known/ohttp-gateway`.

Cloudflare OHTTP Gateway will only accept requests forwarded from a non-Cloudflare relay, and will reject requests from a Cloudflare-run relay, like our managed [OHTTP Relay](https://developers.cloudflare.com/ohttp/relay/) or a relay run on Workers. This helps protect your OHTTP implementation’s separation of trust.

## Configure your client

As a Cloudflare OHTTP Gateway customer, you need to set up client-side support for OHTTP. Clients are responsible for:

1. Obtaining key configuration by sending a GET request to your domain's `https://example.com/.well-known/ohttp-gateway`, conforming to [RFC 9458 ↗︎](https://datatracker.ietf.org/doc/rfc9458/)
2. Sending encrypted requests to the OHTTP relay you configured as a POST request to your domain's `https://example.com/.well-known/ohttp-gateway`, conforming to [RFC 9458 ↗︎](https://datatracker.ietf.org/doc/rfc9458/)
3. Decrypting corresponding responses

### Resources

Check out [https://ohttp.info/ ↗︎](https://ohttp.info/) and [github.com/thibmeu/ohttp-ts ↗︎](http://github.com/thibmeu/ohttp-ts) for help with client configuration.

## Review your application

After you have configured your client, relay, and OHTTP Gateway, review your application to make sure you are only sending intended data to Cloudflare and the application backend. In particular, application data should not contain anything unique to an end-user, as this would invalidate the privacy benefits that OHTTP provides.

- Applications should scrub identifying user data from requests sent with OHTTP. This includes, for example, names, email addresses, phone numbers, and so on.
- Applications should encourage users to disable crash reporting when using OHTTP. Crash reports can contain sensitive user information and data, including email addresses.
- Where possible, application data should be encrypted on the client device with a key known only to the client. For example, iOS generally has good support for [client-side encryption (and key synchronization via the KeyChain) ↗︎ ↗︎](https://developer.apple.com/documentation/security/certificate_key_and_trust_services/keys). Android likely has similar features available.

Check out [https://github.com/cloudflareresearch/pvcli ↗︎](https://github.com/cloudflareresearch/pvcli) for our open-source, [curl-like debugger ↗︎](https://blog.cloudflare.com/open-sourcing-our-privacy-proxy-cli/) for privacy proxies.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ohttp/gateway/get-started/#page","headline":"Get Started","description":"Set up Cloudflare OHTTP Gateway for your application.","url":"https://developers.cloudflare.com/ohttp/gateway/get-started/","inLanguage":"en","image":"https://developers.cloudflare.com/ohttp/gateway/get-started/og.png?v=fe4973bae2b9f865","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
