---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: A Programmable Flow Protection program that applies per-source-IP policies stored in parameter maps that you manage through the API.
title: Parameter map policy
image: https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/parameter-map-policy/og.png?v=7dc70697a6b8d8a5
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ddos-protection/llms.txt
> Use this file to discover all available pages before exploring further.

# Parameter map policy

This program drops packets from source IPs that you mark as blocked in [parameter maps](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/concepts/#parameter-maps). You manage the maps through the API, and running programs use the new values without being uploaded again.

The program requires the parameter maps feature. To enable it, contact your account team. If the feature is not enabled, the program passes all packets.

## How it works

The program reads a policy for the source IP from one of two maps, with `u8` values:

| Map ID | Key type | Contents |
| --- | --- | --- |
| `0` | `ipv4` | Policies for IPv4 source addresses. |
| `1` | `ipv6` | Policies for IPv6 source addresses. |

A policy of `2` drops the packet. Source IPs that are not in the maps pass.

The program copies the source address into a single zero-initialized 16-byte buffer for both IPv4 and IPv6. The compiler can merge the two `param_lookup` calls into one, and the verifier must then prove that the key buffer is valid for both lengths.

The program passes the packet when `param_lookup` returns an error, so that a configuration mistake does not drop legitimate traffic.

## Program

*parameter\_map\_policy.cc*

```c
/*
 * Apply per-source-IP policies from parameter maps.
 *
 * Reads a policy for the packet's source IP from one of two parameter maps
 * that you manage through the API: map 0 holds IPv4 addresses and map 1 holds
 * IPv6 addresses, both with u8 values. Addresses that are not in a map pass.
 *
 * Example parameters document:
 *
 * {
 *   "params": {
 *     "source_policy_v4": {
 *       "id": 0, "type": "map", "key": "ipv4", "value": "u8",
 *       "entries": { "192.0.2.1": 2 }
 *     },
 *     "source_policy_v6": {
 *       "id": 1, "type": "map", "key": "ipv6", "value": "u8",
 *       "entries": { "2001:db8::1": 2 }
 *     }
 *   }
 * }
 */

#define CF_EBPF_HELPER_V0

#include <cf_ebpf_defs.h>
#include <cf_ebpf_helper.h>

/* Map IDs, as configured in the parameters document. */
#define PARAM_SOURCE_POLICY_V4 0 /* ipv4 keys, u8 values */
#define PARAM_SOURCE_POLICY_V6 1 /* ipv6 keys, u8 values */

/* Policy values stored in the maps. */
#define POLICY_DEFAULT 0
#define POLICY_ALLOW 1
#define POLICY_BLOCK 2

uint64_t cf_ebpf_main(void *state)
{
    struct cf_ebpf_generic_ctx *ctx = state;
    struct cf_ebpf_parsed_headers headers;
    struct cf_ebpf_packet_data *p;

    if (parse_packet_data(ctx, &p, &headers) != 0) {
        return CF_EBPF_DROP;
    }

    /*
     * Copy the source address into one zero-initialized stack buffer that is
     * large enough for either family. The compiler can merge the two lookups
     * into one call, and the verifier must then prove that up to 16 bytes of
     * `key` are readable and initialized on both paths. Keys are in network
     * byte order, exactly as in the IP header.
     */
    uint8_t key[16] = {0};
    uint32_t param_id;
    size_t key_len;

    if (headers.ipv4 != NULL) {
        __builtin_memcpy(key, &headers.ipv4->saddr, 4);
        param_id = PARAM_SOURCE_POLICY_V4;
        key_len = 4;
    } else {
        __builtin_memcpy(key, headers.ipv6->saddr, 16);
        param_id = PARAM_SOURCE_POLICY_V6;
        key_len = 16;
    }

    uint8_t policy = POLICY_DEFAULT;
    int ret = param_lookup(param_id, key, key_len, &policy, sizeof(policy));

    /*
     * On success, param_lookup returns the number of bytes copied. Any
     * negative value means no policy applies: the address is not in the map
     * (-1), or the maps are missing or do not match the types this program
     * expects (-3, -4, -5, -7). Fail open so that a configuration mistake
     * does not drop legitimate traffic.
     */
    if (ret != sizeof(policy)) {
        return CF_EBPF_PASS;
    }

    /* Values are in host byte order. No conversion is needed. */
    if (policy == POLICY_BLOCK) {
        return CF_EBPF_DROP;
    }

    /* POLICY_ALLOW and POLICY_DEFAULT: apply the rest of your logic here. */
    return CF_EBPF_PASS;
}
```

## Configure the maps

Upload the maps with a [Replace parameters](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/examples/#replace-parameters) request:

```sh
curl --request PUT \
  "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/parameters" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "params": {
      "source_policy_v4": {
        "id": 0,
        "type": "map",
        "key": "ipv4",
        "value": "u8",
        "entries": { "192.0.2.1": 2 }
      },
      "source_policy_v6": {
        "id": 1,
        "type": "map",
        "key": "ipv6",
        "value": "u8",
        "entries": { "2001:db8::1": 2 }
      }
    }
  }'
```

Each request replaces all maps. Keep the map IDs the same when you update the maps.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/parameter-map-policy/#page","headline":"Parameter map policy","description":"A Programmable Flow Protection program that applies per-source-IP policies stored in parameter maps that you manage through the API.","url":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/parameter-map-policy/","inLanguage":"en","image":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/parameter-map-policy/og.png?v=7dc70697a6b8d8a5","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
