---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: A Programmable Flow Protection program that only passes a UDP flow after it starts with a handshake message.
title: Flow handshake
image: https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/flow-handshake/og.png?v=39137332a2761ac5
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ddos-protection/llms.txt
> Use this file to discover all available pages before exploring further.

# Flow handshake

This program only accepts traffic from a flow after the flow sends a `CONNECT` message. A flow is identified by its source IP, source port, destination IP, and destination port. Flows that are idle for more than 30 seconds must send `CONNECT` again.

The program requires the flow state feature. To enable it, contact your account team. If the feature is not enabled, the program passes all packets.

## How it works

The first byte of each message is its type. For each packet sent to the game server port, the program:

1. Stores the current time in the [flow state table](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/concepts/#state) with `set_flow_data` when the message is `CONNECT`, and passes the packet.
2. Otherwise, reads the time the flow was last seen with `get_flow_data`. If there is no entry, or the flow has been idle for too long, the program drops the packet.
3. Updates the time the flow was last seen, and passes the packet.

This program enforces that clients follow the protocol. It does not verify that a source IP is genuine, because an attacker can also send a `CONNECT` message from a spoofed source IP. To verify source IPs, refer to [Challenge-response](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/challenge-response/).

## Program

*flow\_handshake.cc*

```c
/*
 * Require each flow to start with a handshake message.
 *
 * Uses the flow state table, keyed by source IP, source port, destination IP,
 * and destination port, to accept a flow only after it sends a CONNECT
 * message. Flows that stay idle for longer than IDLE_TIMEOUT_SECONDS must send
 * CONNECT again.
 *
 * This enforces protocol conformance. It does not prove that a source IP is
 * genuine, because a spoofed packet can also carry CONNECT. To verify source
 * IPs, use a challenge (see challenge_response.c).
 */

#define CF_EBPF_HELPER_V0

#include <cf_ebpf_defs.h>
#include <cf_ebpf_helper.h>

#define GAME_PORT 27015
#define MSG_CONNECT 1
#define IDLE_TIMEOUT_SECONDS 30

/* First byte of every message. */
struct msg_hdr {
    uint8_t type;
};

uint64_t cf_ebpf_main(void *state)
{
    struct cf_ebpf_generic_ctx *ctx = state;
    struct cf_ebpf_parsed_headers headers;
    struct cf_ebpf_packet_data *p;

    if (parse_packet_data(ctx, &p, &headers) != 0) {
        return CF_EBPF_DROP;
    }

    struct udphdr *udp = headers.udp;
    if (ntohs(udp->dest) != GAME_PORT) {
        return CF_EBPF_PASS;
    }

    struct msg_hdr *msg = (struct msg_hdr *)(udp + 1);
    if ((uint8_t *)(msg + 1) > headers.data_end) {
        return CF_EBPF_DROP;
    }

    int64_t now = timestamp();
    if (now <= 0) {
        return CF_EBPF_PASS;
    }

    /* A CONNECT message opens (or refreshes) the flow. */
    if (msg->type == MSG_CONNECT) {
        set_flow_data((uint64_t)now);
        return CF_EBPF_PASS;
    }

    /* The flow data holds the time the flow was last seen. */
    uint64_t last_seen;
    int ret = get_flow_data(&last_seen);
    if (ret == -1) {
        /* No entry: the flow did not send CONNECT first. */
        return CF_EBPF_DROP;
    }
    if (ret != 0) {
        /* Any other error, for example state not enabled: fail open. */
        return CF_EBPF_PASS;
    }

    if ((uint64_t)now - last_seen > IDLE_TIMEOUT_SECONDS) {
        return CF_EBPF_DROP;
    }

    set_flow_data((uint64_t)now);
    return CF_EBPF_PASS;
}
```

## Adapt the program

- Replace `MSG_CONNECT` with the first message of your protocol, and check the rest of the message as in [Header validation](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/header-validation/).
- Flow state is reset when the rule program changes, and entries can be evicted when the table is full. Make sure your clients can send `CONNECT` again, for example after a timeout.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/flow-handshake/#page","headline":"Flow handshake","description":"A Programmable Flow Protection program that only passes a UDP flow after it starts with a handshake message.","url":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/flow-handshake/","inLanguage":"en","image":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/flow-handshake/og.png?v=39137332a2761ac5","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
