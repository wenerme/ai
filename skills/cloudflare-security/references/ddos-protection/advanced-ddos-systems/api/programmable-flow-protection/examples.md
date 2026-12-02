---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Example API requests for managing Programmable Flow Protection programs, rules, and parameter maps.
title: Common API calls
image: https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/examples/og.png?v=ed25b9329656ba65
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ddos-protection/llms.txt
> Use this file to discover all available pages before exploring further.

# Common API calls

The following sections contain example requests for common API calls. The examples read your [account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/) and [API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) from the `ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` environment variables, and the IDs of programs and rules from the `PROGRAM_ID` and `RULE_ID` environment variables. For a list of available API endpoints, refer to [Endpoints](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/#endpoints).

## List all programs

This example fetches all Programmable Flow Protection programs in the account. The `active` and `rules_count` fields are only accurate in list responses.

*Requestbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/programs" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

*Responsejson*

```json
{
  "result": [
    {
      "id": "<PROGRAM_ID>",
      "name": "rate-limiter",
      "state": "success",
      "version": 1,
      "active": true,
      "rules_count": 1,
      "created_on": "<TIMESTAMP>",
      "modified_on": "<TIMESTAMP>"
    }
  ],
  "success": true,
  "errors": [],
  "messages": [],
  "result_info": {
    "page": 1,
    "per_page": 25,
    "count": 1,
    "total_count": 1,
    "total_pages": 1
  }
}
```

## Upload a program

This example uploads a new program written in C. The request body is the program source code. Cloudflare compiles and verifies the program before it responds.

Include the optional `X-Program-Name` header to specify a program name of up to 64 bytes. The name must be unique in the account. If omitted, the API uses the program ID as the program name.

*Requestbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/programs" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: text/plain" \
--header "X-Program-Name: my-rate-limiter" \
--data-binary "@/path/to/program.c"
```

*Responsejson*

```json
{
  "result": {
    "id": "<PROGRAM_ID>",
    "name": "my-rate-limiter",
    "state": "success",
    "version": 1,
    "created_on": "<TIMESTAMP>",
    "modified_on": "<TIMESTAMP>"
  },
  "success": true,
  "errors": [],
  "messages": []
}
```

If the program does not compile or verify, the request still succeeds. The `state` field is `failed_compiler` or `failed_verifier`, and the `err_msg` field contains the compiler or verifier output:

*Response for a program that fails verificationjson*

```json
{
  "result": {
    "id": "<PROGRAM_ID>",
    "name": "my-rate-limiter",
    "state": "failed_verifier",
    "err_msg": "eBPF verification failed with error: exit status 1\nstdout: \nstderr: error: program failed verification: 41: Upper bound must be at most packet_size (valid_access(r1.offset-1, width=1) for read)\n",
    "version": 1,
    "created_on": "<TIMESTAMP>",
    "modified_on": "<TIMESTAMP>"
  },
  "success": true,
  "errors": [],
  "messages": []
}
```

For help with these errors, refer to [Troubleshooting](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/troubleshooting/).

## Update a program

This example updates an existing program with new source code. Each update creates a new version under the same program ID. To also rename the program, include the `X-Program-Name` header. To only rename the program, send the header with an empty request body.

Caution

If the new version passes verification, every rule that uses the program switches to the new version immediately. For details, refer to [Program versions](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/#program-versions).

If the new version does not compile or verify and a rule uses the program, the request fails with error `1012` and the program does not change.

*Requestbash*

```bash
curl --request PATCH \
"https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/programs/$PROGRAM_ID" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: text/plain" \
--data-binary "@/path/to/updated-program.c"
```

*Responsejson*

```json
{
  "result": {
    "id": "<PROGRAM_ID>",
    "name": "my-rate-limiter",
    "state": "success",
    "version": 2,
    "created_on": "<TIMESTAMP>",
    "modified_on": "<TIMESTAMP>"
  },
  "success": true,
  "errors": [],
  "messages": []
}
```

## Delete a program

This example deletes a program. You cannot delete a program that a rule uses, in any mode. Delete the rules or change their program first.

*Requestbash*

```bash
curl --request DELETE \
"https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/programs/$PROGRAM_ID" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

*Responsejson*

```json
{
  "result": null,
  "success": true,
  "errors": [],
  "messages": []
}
```

## List all rules

This example fetches all Programmable Flow Protection rules in the account.

*Requestbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/rules" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

*Responsejson*

```json
{
  "result": [
    {
      "id": "<RULE_ID>",
      "program_id": "<PROGRAM_ID>",
      "program_version": 1,
      "scope": "global",
      "name": "global",
      "mode": "enabled",
      "expression": "true",
      "created_on": "<TIMESTAMP>",
      "modified_on": "<TIMESTAMP>"
    }
  ],
  "success": true,
  "errors": [],
  "messages": [],
  "result_info": {
    "page": 1,
    "per_page": 25,
    "count": 1,
    "total_count": 1,
    "total_pages": 1
  }
}
```

## Create a rule

This example creates a Programmable Flow Protection rule with a global scope in monitoring mode. The expression `true` runs the program on all UDP packets. The `expression` field is required.

*Requestbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/rules" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/json" \
--data '{
  "program_id": "<PROGRAM_ID>",
  "scope": "global",
  "name": "global",
  "mode": "monitoring",
  "expression": "true"
}'
```

*Responsejson*

```json
{
  "result": {
    "id": "<RULE_ID>",
    "program_id": "<PROGRAM_ID>",
    "program_version": 1,
    "scope": "global",
    "name": "global",
    "mode": "monitoring",
    "expression": "true",
    "created_on": "<TIMESTAMP>",
    "modified_on": "<TIMESTAMP>"
  },
  "success": true,
  "errors": [],
  "messages": []
}
```

Refer to [JSON objects](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/json-objects/) for more information on the fields in the JSON body.

## Create a rule with regional scope

This example creates a rule scoped to the Western Europe region, with an expression that only matches traffic to one prefix.

*Requestbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/rules" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/json" \
--data '{
  "program_id": "<PROGRAM_ID>",
  "scope": "region",
  "name": "WEUR",
  "mode": "enabled",
  "expression": "ip.dst in { 192.0.2.0/24 }"
}'
```

*Responsejson*

```json
{
  "result": {
    "id": "<RULE_ID>",
    "program_id": "<PROGRAM_ID>",
    "program_version": 1,
    "scope": "region",
    "name": "WEUR",
    "mode": "enabled",
    "expression": "ip.dst in { 192.0.2.0/24 }",
    "created_on": "<TIMESTAMP>",
    "modified_on": "<TIMESTAMP>"
  },
  "success": true,
  "errors": [],
  "messages": []
}
```

Refer to [JSON objects](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/json-objects/) for more information on the fields in the JSON body.

## Update a rule

You can update the `program_id`, `program_version`, `mode`, and `expression` fields of a rule. You cannot change the `scope` and `name` fields. To change them, create a new rule and delete the old one.

This example switches an existing rule to enabled mode and sets it to version `2` of its program. If you omit `program_version`, the rule keeps its current version, unless you change `program_id`.

*Requestbash*

```bash
curl --request PATCH \
"https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/rules/$RULE_ID" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/json" \
--data '{
  "mode": "enabled",
  "program_version": 2
}'
```

*Responsejson*

```json
{
  "result": {
    "id": "<RULE_ID>",
    "program_id": "<PROGRAM_ID>",
    "program_version": 2,
    "scope": "global",
    "name": "global",
    "mode": "enabled",
    "expression": "true",
    "created_on": "<TIMESTAMP>",
    "modified_on": "<TIMESTAMP>"
  },
  "success": true,
  "errors": [],
  "messages": []
}
```

To change the program of a rule, send the new `program_id`. The rule runs the current version of the new program, unless you also send `program_version`. Changing the program or program version of a rule resets the [state](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/concepts/#state) of the rule.

*Requestbash*

```bash
curl --request PATCH \
"https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/rules/$RULE_ID" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/json" \
--data '{
  "program_id": "<NEW_PROGRAM_ID>"
}'
```

Refer to [JSON objects](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/json-objects/) for more information on the fields in the JSON body.

## Delete a rule

This example deletes an existing rule.

*Requestbash*

```bash
curl --request DELETE \
"https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/rules/$RULE_ID" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

*Responsejson*

```json
{
  "result": null,
  "success": true,
  "errors": [],
  "messages": []
}
```

## Debug a program with PCAP

This example runs the current version of a program against a packet capture. The response is a capture file in pcapng format, with the program verdict for each packet in a packet comment.

The `Content-Type` header must be `application/vnd.tcpdump.pcap`. The API detects the offset of the IP header for Ethernet, Linux cooked capture (SLL and SLL2), and raw IP captures. For other link types, set the `ip_offset` query parameter to the number of bytes before the IP header, from `0` to `255`.

*Requestbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/programs/$PROGRAM_ID/pcap" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/vnd.tcpdump.pcap" \
--data-binary "@/path/to/input.pcap" \
--output output.pcapng
```

For the packet comments in the response, and the differences between the debug environment and Cloudflare's network, refer to [Debug with a packet capture](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/test-programs/#debug-with-a-packet-capture).

## Get parameters

This example fetches the account's parameter maps. Parameter maps must be enabled for your account.

*Requestbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/parameters" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

*Responsejson*

```json
{
  "result": {
    "params": {
      "source_policy": {
        "id": 0,
        "type": "map",
        "key": "ipv4",
        "value": "u8",
        "entries": {
          "192.0.2.1": 1,
          "198.51.100.7": 2
        }
      }
    }
  },
  "success": true,
  "errors": [],
  "messages": []
}
```

## Replace parameters

This example replaces all of the account's parameter maps with a single IPv4 map. The response contains the saved maps.

*Requestbash*

```bash
curl --request PUT \
"https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/parameters" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/json" \
--data '{
  "params": {
    "source_policy": {
      "id": 0,
      "type": "map",
      "key": "ipv4",
      "value": "u8",
      "entries": {
        "192.0.2.1": 1,
        "198.51.100.7": 2
      }
    }
  }
}'
```

## Replace parameters with an IPv6 map

This example uses an IPv6 map with `u16` values.

*Requestbash*

```bash
curl --request PUT \
"https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/parameters" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/json" \
--data '{
  "params": {
    "ipv6_policy": {
      "id": 0,
      "type": "map",
      "key": "ipv6",
      "value": "u16",
      "entries": {
        "2001:db8::1": 1,
        "2001:db8:1::5": 443
      }
    }
  }
}'
```

## Replace parameters with large u64 values

This example writes `u64` values above `9007199254740991` as strings so that JSON libraries do not round them.

*Requestbash*

```bash
curl --request PUT \
"https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/parameters" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/json" \
--data '{
  "params": {
    "client_tokens": {
      "id": 0,
      "type": "map",
      "key": "ipv4",
      "value": "u64",
      "entries": {
        "192.0.2.1": 42,
        "192.0.2.2": "18446744073709551615"
      }
    }
  }
}'
```

## Clear parameters

This example removes all of the account's parameter maps.

*Requestbash*

```bash
curl --request PUT \
"https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/magic/programmable_flow_protection/configs/parameters" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/json" \
--data '{
  "params": {}
}'
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/examples/#page","headline":"Common API calls","description":"Example API requests for managing Programmable Flow Protection programs, rules, and parameter maps.","url":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/examples/","inLanguage":"en","image":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/examples/og.png?v=ed25b9329656ba65","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["REST API"]}
```
