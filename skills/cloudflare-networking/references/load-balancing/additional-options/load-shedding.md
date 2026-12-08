---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Shed traffic from an at-risk pool automatically based on endpoint-reported load, or manually by a fixed percentage, before endpoints fail.
title: Load shedding
image: https://developers.cloudflare.com/load-balancing/additional-options/load-shedding/og.png?v=ba45c4888762e7d3
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/load-balancing/llms.txt
> Use this file to discover all available pages before exploring further.

# Load shedding

Use load shedding to prevent an at-risk endpoint from [becoming unhealthy](https://developers.cloudflare.com/load-balancing/understand-basics/health-details/) and starting the failover process. Once you configure load shedding on a pool, Cloudflare diverts a share of traffic to other pools according to your load shedding settings and the load balancer's [steering policy](https://developers.cloudflare.com/load-balancing/understand-basics/traffic-steering/steering-policies/).

Cloudflare Load Balancing supports two load shedding modes. A pool uses one mode at a time:

| Mode | How the shed percentage is set | Sheds existing sessions | Supported shedding policies | Configuration |
| --- | --- | --- | --- | --- |
| [Dynamic](#dynamic-load-shedding) (beta) | Automatically adjusted from endpoint-reported load | No | Random | API |
| [Static](#static-load-shedding) | Fixed percentage set manually | Optional (`session_percent`) | Random, IP hash | Dashboard, API |

## Dynamic load shedding Beta

Note

Dynamic load shedding is in beta.

Dynamic load shedding lets your endpoints tell Cloudflare when they are under load. Each endpoint reports its current load in the `CF-Origin-Load-Factor` header of its health monitor responses. When a pool's load passes a target you set, Cloudflare sheds a share of that pool's traffic to the next pool and adjusts the shed percentage as reported load rises and falls.

### How dynamic load shedding works

When a pool uses dynamic load shedding, Cloudflare does the following:

1. Health monitors read the `CF-Origin-Load-Factor` header from each endpoint's response.
2. For each region, Cloudflare averages the values reported by the pool's endpoints. Endpoints with a higher [weight](https://developers.cloudflare.com/load-balancing/understand-basics/traffic-steering/origin-level-steering/#weights) count more toward the average.
3. Cloudflare smooths each regional average over time. A short spike in reported load does not cause a sudden traffic shift.
4. When the smoothed load passes your target load, Cloudflare sheds a share of new requests from the pool. Shed requests go to the next pool, according to your load balancer's [steering policy](https://developers.cloudflare.com/load-balancing/understand-basics/traffic-steering/steering-policies/). For example, with [Dynamic steering](https://developers.cloudflare.com/load-balancing/understand-basics/traffic-steering/steering-policies/dynamic-steering/), shed requests go to the next fastest pool by round-trip time (RTT).
5. As reported load falls, the shed percentage falls with it. Shedding stops when the load returns to the target or below it.

#### Shed percentage

Cloudflare calculates the shed percentage with this formula:

```txt
shed percentage = scaling_factor × (current load − target_load)
```

For example, with a `target_load` of `80` and a `scaling_factor` of `2`, a current load of `90` sheds 20% of requests. A current load of `80` or lower sheds nothing.

Cloudflare caps the shed percentage at 95%. A pool always keeps at least 5% of the requests that would otherwise reach it.

#### Regional and global load

Cloudflare calculates a separate load value for each region that monitors the pool. A request uses the load for the region of the data center that handles it. A high reading in one region does not shed traffic in other regions.

If no regional value exists for that region, Cloudflare uses a global value instead. The global value is the most recently updated regional value. For example, this happens when a request arrives in a region outside the pool's [health monitor regions](https://developers.cloudflare.com/load-balancing/monitors/#health-monitor-regions).

Pools that use **All Regions** or **All Data Centers** get a load value for every region.

#### Reported load values

Cloudflare reads the header only from responses to HTTP and HTTPS health monitors. Monitors in a [Monitor Group](https://developers.cloudflare.com/load-balancing/monitors/monitor-groups/) set to monitoring only do not contribute load. Cloudflare handles header values as follows:

| Header value | Behavior |
| --- | --- |
| Zero or a positive number, such as `0`, `90`, or `75.5` | Included in the load average |
| Negative number | Ignored |
| Not a number | Ignored |
| Missing or empty | Ignored. The endpoint is treated as not reporting load. |

Cloudflare includes load from every endpoint that returns a valid header, even if its health check fails. Endpoints that do not report load are left out of the average.

### Before you begin

Make sure your pool meets these requirements:

- The pool has an HTTP or HTTPS [monitor](https://developers.cloudflare.com/load-balancing/monitors/) or [Monitor Group](https://developers.cloudflare.com/load-balancing/monitors/monitor-groups/) attached.
- If the pool uses a Monitor Group, at least one HTTP or HTTPS monitor in the group is enabled and not set to monitoring only.
- Your endpoints return the `CF-Origin-Load-Factor` header on health monitor responses.

### Prepare your endpoints

Configure each endpoint to return the `CF-Origin-Load-Factor` header on responses to health monitor requests. Set the value to a number that represents the endpoint's current load. Use the same scale as your target load. For example, use a percentage of capacity on a `0` to `100` scale.

<details>

<summary>

Example health monitor response

</summary>

```txt
HTTP/1.1 200 OK
Content-Type: application/json
CF-Origin-Load-Factor: 90
```

</details>

Return the header only on health monitor responses. Cloudflare reads load only from those responses.

### Configure dynamic load shedding

To turn on dynamic load shedding, set the pool's `load_shedding` object with an [Edit Pool](https://developers.cloudflare.com/api/resources/load_balancers/subresources/pools/methods/edit/) request:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Load Balancing: Monitors and Pools Write</code>

</details>

*Patch Poolbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/load_balancers/pools/$POOL_ID" \
	--request PATCH \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"load_shedding": {
				"mode": "dynamic",
				"target_load": 80,
				"scaling_factor": 2
		}
	}'
```

The `load_shedding` object accepts these fields in dynamic mode:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | `string` | Yes | Set to `dynamic`. |
| `target_load` | `number` | Yes | The load at which shedding begins. Must be `0` or greater. |
| `scaling_factor` | `number` | Yes | How much traffic to shed for each unit of load over the target. Must be greater than `0`. |
| `default_policy` | `string` | No | Only `random` is supported. Defaults to `random`. |

In dynamic mode, you cannot set `default_percent`, `session_percent`, or `session_policy`.

#### Choose a target load and scaling factor

- **Target load**: set this a little below the load at which your endpoints start to degrade. Shedding begins as soon as the smoothed load passes it.
- **Scaling factor**: a higher value sheds more traffic for the same excess load. Start low and increase it if shedding is too slow to protect your endpoints.

### Dynamic mode behavior

- **Session affinity**: dynamic load shedding does not shed requests that belong to an existing [session affinity](https://developers.cloudflare.com/load-balancing/understand-basics/session-affinity/) session. To shed existing sessions, use [static load shedding](#static-load-shedding).
- **Shedding policy**: dynamic load shedding sheds requests at random, according to the calculated shed percentage. It does not support the IP hash policy.
- **Missing load data**: if Cloudflare has no load data for a pool — for example, when no endpoint returns the header — the pool does not shed traffic and receives its normal share of traffic.

## Static load shedding

With static load shedding, you set a fixed shed percentage and adjust it manually. Use static load shedding when you want direct control over the shed percentage, need the IP hash shedding policy, or need to shed existing [session affinity](https://developers.cloudflare.com/load-balancing/understand-basics/session-affinity/) sessions.

### Configure static load shedding

Use your internal metrics to identify endpoints at risk of reaching their failure threshold. Start by shedding a small share of **Default** traffic, which is not affiliated with existing session affinity sessions.

1. In the Cloudflare dashboard, go to the **Load Balancing** page. [Go to **Load Balancing** ↗](https://dash.cloudflare.com/?to=/:account/load-balancing)
2. Select the **Pools** tab.
3. On a pool, select **Edit**.
4. Open the **Configure Load Shedding** dropdown.
5. For **Default traffic**, select a **Policy** and a **Shed %**.
6. Select **Save**.

<details>

<summary>

Policy options

</summary>

When shedding **Default traffic**, you have two **Policy** options:

- **Random**: randomly sheds the percentage of requests specified in the *Shed %*. Distributes traffic more accurately, but may cause requests from the same IP to hit different endpoints.
- **IP hash**: sheds the percentage of IP address hash space specified in the *Shed %*. Ensures requests from the same IP hit the same endpoint, but may shed a significantly higher or lower percentage of requests.

For more guidance on choosing a policy, refer to <a href="#shedding-policies">Shedding policies</a>.

</details>

<details>

<summary>

Shed %

</summary>

When choosing a **Shed %**, start with a small percentage and increase gradually. If you choose the <a href="#shedding-policies">IP hash shedding policy</a>, you might shed more traffic than expected.

</details>

To turn on static load shedding, set the pool's `load_shedding` object with an [Edit Pool](https://developers.cloudflare.com/api/resources/load_balancers/subresources/pools/methods/edit/) request. Omit `mode` when configuring static load shedding:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Load Balancing: Monitors and Pools Write</code>

</details>

*Patch Poolbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/load_balancers/pools/$POOL_ID" \
	--request PATCH \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"load_shedding": {
				"default_percent": 20,
				"default_policy": "random",
				"session_percent": 0,
				"session_policy": "hash"
		}
	}'
```

The `load_shedding` object accepts these fields in static mode:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `default_percent` | `number` | No | Percentage of default traffic to shed, from `0` to `100`. |
| `default_policy` | `string` | No | Policy for default traffic: `random` or `hash`. Defaults to `random` when `default_percent` is greater than `0`. |
| `session_percent` | `number` | No | Percentage of existing session affinity traffic to shed, from `0` to `100`. |
| `session_policy` | `string` | No | Policy for session affinity traffic. Only `hash` is supported. Defaults to `hash` when `session_percent` is greater than `0`. |

For more guidance on choosing a policy, refer to [Shedding policies](#shedding-policies).

### Monitor and adjust traffic

After you turn on static load shedding, evaluate the effects by reviewing the [**Overview** metrics](https://developers.cloudflare.com/load-balancing/reference/load-balancing-analytics/) in Load Balancing analytics alongside your internal metrics.

Pools shed a fixed percentage of total traffic, so an increase in total traffic still increases the traffic reaching your pool. If your pool remains under pressure:

- Increase **Shed %** for **Default traffic** ( `default_percent` in the API).
- If your pool is in imminent danger of becoming unhealthy or carries a high share of existing sessions, increase **Shed %** for **Session affinity traffic** ( `session_percent` in the API). Shedding session affinity traffic disrupts [existing sessions](https://developers.cloudflare.com/load-balancing/understand-basics/session-affinity/) and may degrade the user experience.

### Shedding policies

For **Default traffic** in static mode, you can choose between two shedding policies. Dynamic load shedding supports only **Random**.

A *Random* policy:

- Randomly sheds the percentage of requests specified in the *Shed %*.
- Distributes traffic more accurately because it sheds at the request level.
- May cause requests from the same IP to hit different endpoints, which can lead to cache misses, inconsistent latency, or session disruption for [DNS-only load balancers](https://developers.cloudflare.com/load-balancing/understand-basics/proxy-modes/#dns-only-load-balancing).

An *IP hash* policy:

- Sheds the percentage of IP address hash space specified in the *Shed %*.
- Ensures requests from the same IP hit the same endpoint, which increases cache hits, provides consistent latency, and preserves sessions.
- Can over- or under-shed requests, because hashing does not guarantee an even IP distribution and individual IPs may send different shares of your requests.

Choose a *Random* policy when you want a more accurate distribution of raw requests, and an *IP hash* policy when you want to prevent a single IP from flapping between different endpoints.

For **Session affinity traffic**, you can only use an *IP hash* policy because these requests belong to existing sessions. Increase the *Shed %* only if you are willing to disrupt [existing sessions](https://developers.cloudflare.com/load-balancing/understand-basics/session-affinity/).

## Turn off or switch load shedding modes

- **Turn off via API** (dynamic or static): send an [Edit Pool](https://developers.cloudflare.com/api/resources/load_balancers/subresources/pools/methods/edit/) request with `load_shedding` set to `null`.
- **Turn off via dashboard** (static): follow the dashboard steps in [Configure static load shedding](#configure-static-load-shedding) and set **Shed %** to `0` for both **Default traffic** and **Session affinity traffic**.
- **Switch between dynamic and static modes**: first set `load_shedding` to `null`, then send the new configuration.

## Additional behavior

### Fallback pools

Cloudflare does not shed traffic from the [fallback pool](https://developers.cloudflare.com/load-balancing/understand-basics/health-details/#fallback-pools). If every other pool sheds a request, the request goes to the fallback pool. To keep traffic off the fallback pool, make sure at least one other pool does not shed.

### Pools in multiple load balancers

Load shedding is configured per pool. A pool sheds the same share of traffic in every load balancer that uses it. If you need an endpoint to shed different shares of traffic for different load balancers, place that endpoint in separate pools.

## Related resources

- [Monitors](https://developers.cloudflare.com/load-balancing/monitors/)
- [Monitor Groups](https://developers.cloudflare.com/load-balancing/monitors/monitor-groups/)
- [How endpoints and pools become unhealthy](https://developers.cloudflare.com/load-balancing/understand-basics/health-details/)
- [Traffic steering](https://developers.cloudflare.com/load-balancing/understand-basics/traffic-steering/)
- [Load Balancing analytics](https://developers.cloudflare.com/load-balancing/reference/load-balancing-analytics/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/load-balancing/additional-options/load-shedding/#page","headline":"Load shedding","description":"Shed traffic from an at-risk pool automatically based on endpoint-reported load, or manually by a fixed percentage, before endpoints fail.","url":"https://developers.cloudflare.com/load-balancing/additional-options/load-shedding/","inLanguage":"en","image":"https://developers.cloudflare.com/load-balancing/additional-options/load-shedding/og.png?v=ba45c4888762e7d3","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
