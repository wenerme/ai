---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Write a Programmable Flow Protection program, verify it locally, upload it, and deploy it safely with a rule in monitoring mode.
title: Get started
image: https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/get-started/og.png?v=70e070a85b8741f8
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ddos-protection/llms.txt
> Use this file to discover all available pages before exploring further.

# Get started

This guide takes you from an empty file to a program running on Cloudflare's network. In this guide, you write a program that drops UDP packets sent to a game server port unless they start with a fixed magic value, verify it on your computer, upload it, and deploy it with a rule in monitoring mode before you turn on mitigation.

## Before you begin

- Make sure your account meets the [requirements](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/#requirements).
- This guide creates a global rule. An account can have only one global rule. If your account already has one, use a [data center scope](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/concepts/#scope) for the rule instead.
- Install `clang` 18 with the BPF target, `git`, and a [Rust toolchain ↗︎](https://www.rust-lang.org/tools/install). Cloudflare compiles programs with `clang` 18. On macOS, Apple clang does not include the BPF target. Install LLVM instead, for example with `brew install llvm@18`.
- To use the API, [create an API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with the **DDoS Protection Write** permission, and [find your account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/). The API examples on this page read them from environment variables:

  ```sh
  export ACCOUNT_ID="<ACCOUNT_ID>"
  export CLOUDFLARE_API_TOKEN="<API_TOKEN>"
  ```

  The examples also use [`jq` ↗︎](https://jqlang.org/) to read IDs from API responses.

## Set up the tools

1. Clone the [`pfp-tools` ↗︎](https://github.com/cloudflare/pfp-tools) repository, which contains the headers that every program includes:

   ```sh
   git clone https://github.com/cloudflare/pfp-tools.git
   ```

2. Install `pfp-verifier`, the verifier that Cloudflare runs on every uploaded program:

   ```sh
   cargo install --locked pfp-verifier
   ```

## Write the program

Create a file named `first_program.c` with the following content:

*first\_program.cc*

```c
#define CF_EBPF_HELPER_V0

#include <cf_ebpf_defs.h>
#include <cf_ebpf_helper.h>

#define GAME_PORT 27015
#define GAME_MAGIC 0x47414D45 /* "GAME" */

uint64_t cf_ebpf_main(void *state)
{
    struct cf_ebpf_generic_ctx *ctx = state;
    struct cf_ebpf_parsed_headers headers;
    struct cf_ebpf_packet_data *p;

    /* Parse the IP and UDP headers. Drop the packet if parsing fails. */
    if (parse_packet_data(ctx, &p, &headers) != 0) {
        return CF_EBPF_DROP;
    }

    /* Only inspect traffic for the game server port. */
    if (ntohs(headers.udp->dest) != GAME_PORT) {
        return CF_EBPF_PASS;
    }

    /* The UDP payload must hold at least the 4-byte magic value. */
    uint32_t *magic = (uint32_t *)(headers.udp + 1);
    if ((uint8_t *)(magic + 1) > headers.data_end) {
        return CF_EBPF_DROP;
    }

    /* Drop packets that do not start with the magic value. */
    if (ntohl(*magic) != GAME_MAGIC) {
        return CF_EBPF_DROP;
    }

    return CF_EBPF_PASS;
}
```

Every program follows the same structure:

- `#define CF_EBPF_HELPER_V0` before the includes selects version 0 of the [helper functions](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/reference/helper-functions/).
- `cf_ebpf_main` is the entry point. Cloudflare calls it once per packet.
- `parse_packet_data` locates the IP and UDP headers.
- The return value is the verdict: `CF_EBPF_PASS` or `CF_EBPF_DROP`.
- Before reading packet data, the program checks that the data ends before `headers.data_end`.
- Header fields are in network byte order, so the program converts them with `ntohs` and `ntohl`.

For the full set of rules, refer to [Write programs](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/write-programs/).

## Compile and verify the program

1. Compile the program with the same flags that Cloudflare uses when you upload a program:

   ```sh
   clang -O2 -target bpf -mllvm -bpf-stack-size=8192 \
     -Wall -Werror -fno-gnu-inline-asm -Wformat=2 -Wconversion \
     -Wimplicit-fallthrough -Werror=format-security -nostdlibinc \
     -D__x86_64__ -D__LP64__ \
     -I pfp-tools/pfp-headers/include \
     -c first_program.c -o first_program.o
   ```

   On macOS, replace `clang` with `"$(brew --prefix llvm@18)/bin/clang"`. Apple clang fails with the error `Unknown command line argument '-bpf-stack-size=8192'`.
2. Run the verifier on the compiled object:

   ```sh
   pfp-verifier first_program.o
   ```

   If the program is valid, the verifier prints the number of instructions in the program, for example `46`. The exact number depends on the version of `clang`. Otherwise, the verifier prints an error. Cloudflare also rejects programs that exceed the [instruction and size limits](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/reference/limits/#programs). For help with errors, refer to [Troubleshooting](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/troubleshooting/).

## Upload the program

1. In the Cloudflare dashboard, go to the **L3/4 DDoS protection** page. [Go to **DDoS Managed Rules** ↗](https://dash.cloudflare.com/?to=/:account/network-security/ddos)
2. Go to **Advanced Protection** > **Programmable Flow Protection**.
3. Under **Programs**, select **Upload new program**, and select `first_program.c`.

Send the C source code as the request body. The `X-Program-Name` header sets the program name. The command saves the response, and stores the program ID in the `PROGRAM_ID` variable:

```sh
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/programs" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: text/plain" \
  --header "X-Program-Name: first-program" \
  --data-binary "@first_program.c" \
  --output upload.json

PROGRAM_ID=$(jq -r '.result.id' upload.json)
jq '.result | {state, err_msg}' upload.json
```

Cloudflare compiles and verifies the program. If the program `state` is `success`, the program is ready to use in a rule. If you used the dashboard, note the program ID. If the state is `failed_compiler` or `failed_verifier`, the `err_msg` field contains the error. Fix the program and [update it](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/deploy-programs/#update-a-program). An upload with the same name fails, because program names must be unique.

## Test the program with a packet capture

Before you deploy the program, run it against a packet capture of your own traffic. For example, capture traffic to the game server port on your server with `tcpdump`:

```sh
sudo tcpdump -i any -w capture.pcap udp port 27015
```

Then send the capture to Cloudflare. Cloudflare returns the capture with the program verdict as a comment on each packet:

```sh
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/programs/$PROGRAM_ID/pcap" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/vnd.tcpdump.pcap" \
  --data-binary "@capture.pcap" \
  --output annotated.pcapng
```

Open `annotated.pcapng` in a tool such as Wireshark and check the packet comments. For details, refer to [Test programs](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/test-programs/#debug-with-a-packet-capture).

## Deploy the program in monitoring mode

Create a rule that runs the program in monitoring mode. In monitoring mode, the program runs on live traffic but Cloudflare does not drop any packets.

1. In the **Programmable Flow Protection** tab, under **Rules**, select **Create rule**.
2. Select the program you uploaded.
3. For the mode, select **Monitoring**.
4. Keep the global scope, and filter the rule to the traffic for the game server port, `udp.dstport` equal to `27015`.
5. Select **Deploy**.

```sh
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/rules" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "program_id": "'"$PROGRAM_ID"'",
    "scope": "global",
    "name": "global",
    "mode": "monitoring",
    "expression": "udp.dstport eq 27015"
  }' \
  --output rule.json

RULE_ID=$(jq -r '.result.id' rule.json)
```

## Review the results

In [Network Analytics](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/monitor/), filter by the program name or the rule ID, and check which packets the program would drop. If the program would drop legitimate traffic, fix it, [update it](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/deploy-programs/#update-a-program), and repeat the tests. The rule switches to the new version automatically.

## Turn on mitigation

When you are confident in the results, change the rule mode to **Enabled**:

1. Under **Rules**, select the menu next to your rule, and select **Edit**.
2. For the mode, select **Enabled**, and save the rule.

```sh
curl --request PATCH \
  "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/rules/$RULE_ID" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{ "mode": "enabled" }'
```

The program now drops packets for the game server port that do not start with the magic value.

## Next steps

- Learn how programs, rules, and state work in [Concepts](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/concepts/).
- Use the [example programs](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/) as a starting point for rate limiting, challenges, and more.
- Plan production rollouts with [Deploy programs](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/deploy-programs/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/get-started/#page","headline":"Get started","description":"Write a Programmable Flow Protection program, verify it locally, upload it, and deploy it safely with a rule in monitoring mode.","url":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/get-started/","inLanguage":"en","image":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/get-started/og.png?v=70e070a85b8741f8","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
