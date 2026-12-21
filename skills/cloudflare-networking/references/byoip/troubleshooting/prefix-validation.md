---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Resolve prefix validation errors during BYOIP onboarding.
title: Troubleshoot prefix validation
image: https://developers.cloudflare.com/byoip/troubleshooting/prefix-validation/og.png?v=7aa8c8eda5466ca4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/byoip/llms.txt
> Use this file to discover all available pages before exploring further.

# Troubleshoot prefix validation

Use this page if you cannot add your prefix during [BYOIP onboarding](https://developers.cloudflare.com/byoip/get-started/). Also use it if your prefix does not pass validation.

1. Use the [Prefix Details endpoint](https://developers.cloudflare.com/api/resources/addressing/subresources/prefixes/methods/get/) to check if any issues were found during validation.<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Magic Transit Read</code>
   - <code>Magic Transit Write</code>
   - <code>IP Prefixes: Write</code>
   - <code>IP Prefixes: Read</code>
   - <code>IP Prefixes: BGP On Demand Write</code>
   - <code>IP Prefixes: BGP On Demand Read</code></details>

   *Prefix Detailsbash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/addressing/prefixes/$PREFIX_ID" \
   	--request GET \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
   ```

   This customer-ASN response excerpt shows a failed ASN ownership check:

   *Customer ASN response excerptjson*



   ```json
   {
     "result": {
       "ownership_validation_token": "<OWNERSHIP_VALIDATION_TOKEN>",
       "irr_validation_state": "valid",
       "rpki_validation_state": "valid",
       "ownership_validation_state": "valid",
       "asn_ownership_validation_state": "invalid"
     }
   }
   ```

   The following fields can also help you find the cause:

   | Field | Meaning |
   | --- | --- |
   | `ownership_validation_token` | The token to publish. This field is not present if you added the prefix with a Letter of Agency (LOA). Refer to [No ownership validation token](#no-ownership-validation-token). |
   | `loa_document_id` | The LOA linked to the prefix. If you set `delegate_loa_creation` to `true`, this field is `null` until the prefix is approved. |
2. Consider the states returned in the API response (for example, `missing`, `invalid`, `mismatch_asn`) and review the corresponding records: your IRR `route` or `route6` object, ROA, prefix ownership validation records, ASN `aut-num` object, and any published ASPA.
   - Information in the IRR and ROA records should meet the [onboarding prerequisites](https://developers.cloudflare.com/byoip/get-started/#before-you-begin).
   - Token-based [prefix ownership validation](https://developers.cloudflare.com/byoip/get-started/#validate-prefix-ownership) requires a valid ROA. Publish the validation token either in the matching `route` or `route6` object, or in each required reverse DNS zone.
   - [ASN ownership validation](https://developers.cloudflare.com/byoip/get-started/#validate-asn-ownership) requires the same token in the `aut-num` object when `asn_ownership_validation_state` applies.
   - [Autonomous System Provider Authorization (ASPA)](https://developers.cloudflare.com/byoip/concepts/route-filtering-rpki/#aspa-authorization) validation checks whether ASPA data for your ASN authorizes AS13335 as a provider.
3. Use the section for each failed check to fix the issue. Then queue validation again.

   After applying the necessary changes, use the Validate Prefix endpoint to queue validation. Checks run asynchronously. Use the [Prefix Details endpoint](https://developers.cloudflare.com/api/resources/addressing/subresources/prefixes/methods/get/) to monitor the results. You do not need to submit repeated validation requests while checks are pending.

   This endpoint is a write request, not a status check. It resets `irr_validation_state` and `rpki_validation_state` to `pending` and restarts the checks. Until the checks finish, Prefix Details returns `pending`.<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Magic Transit Write</code>
   - <code>IP Prefixes: Write</code></details>

   *Validate Prefixbash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/addressing/prefixes/$PREFIX_ID/validate" \
   	--request POST \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
   ```

## Add Prefix errors

For IRR errors from the Add Prefix endpoint, refer to [IRR validation](#irr-validation). The Add Prefix endpoint can also return the following error:

| Error code | Cause | Solution |
| --- | --- | --- |
| `prefix_entitlement_limit_exceeded` | Your account has reached the maximum number of prefixes. Existing prefixes count toward this limit. | To add the same prefix again, delete the existing prefix first. To add more prefixes, contact your account team. |

## Pending states

`pending` means the check is queued. Calling the Validate Prefix endpoint again returns `irr_validation_state` and `rpki_validation_state` to `pending` and restarts the check, including a check that is still in progress. To read the current state, use the [Prefix Details endpoint](https://developers.cloudflare.com/api/resources/addressing/subresources/prefixes/methods/get/) and do not send another validation request.

## IRR validation

Use the following guidance for `irr_validation_state`:

| State | Meaning | Resolution |
| --- | --- | --- |
| `pending` | IRR validation has not completed. | Monitor the results using Prefix Details. You do not need to queue validation again while checks are pending. |
| `valid` | An IRR `route` or `route6` object exactly matches the prefix and selected ASN. | No action is required. |
| `missing` | Cloudflare could not find a matching IRR route object. | Publish a `route` or `route6` object for the prefix with the selected ASN as its `origin`. |
| `mismatch_asn` | The IRR route object has a different origin ASN. | Update the `origin` to match the ASN selected when you added the prefix. You cannot change the ASN of a prefix. If the prefix has the wrong ASN, delete the prefix, and then add it again with the correct ASN. |
| `mismatch_more_specific` | The IRR route object covers a smaller address range than the prefix you added. | Publish a route object that exactly matches the prefix you want to onboard. |
| `mismatch_less_specific` | The IRR route object covers a larger address range and has the selected origin ASN. | This passes IRR validation. Confirm that the other validation checks also pass. |
| `invalid` | The IRR records do not satisfy validation requirements. | Check the route object, prefix, and origin ASN against the onboarding prerequisites, then queue validation again. |

For more information, refer to [IRR entries](https://developers.cloudflare.com/byoip/concepts/irr-entries/) and [IRR best practices](https://developers.cloudflare.com/byoip/concepts/irr-entries/best-practices/).

The Add Prefix endpoint also checks your IRR object before it adds the prefix. If the check fails, the endpoint returns one of the following errors:

| Error code | Cause | Solution |
| --- | --- | --- |
| `irr_entry_not_found` | Cloudflare did not find a `route` or `route6` object for the prefix. | Create the object. |
| `irr_mismatch_asn` | The `origin` of the object does not match the ASN in the request. | Update the `origin`, or use the ASN from the object in the request. |
| `irr_cidr_too_specific` | The object is for a smaller prefix than the prefix in the request. | Create an object that matches the prefix exactly. |
| `prefix_validation_irr_invalid` | The object does not meet the IRR requirements. | Review the object against the [onboarding prerequisites](https://developers.cloudflare.com/byoip/get-started/#before-you-begin). |

After you fix the object, send the Add Prefix request again.

## RPKI validation

Use the following guidance for `rpki_validation_state`:

| State | Meaning | Resolution |
| --- | --- | --- |
| `pending` | RPKI validation has not completed. | Monitor the results using Prefix Details. You do not need to queue validation again while checks are pending. |
| `valid` | A ROA authorizes the selected ASN to originate the prefix at its prefix length. | No action is required. |
| `missing` | No ROA covers the prefix. | Publish a ROA authorizing the selected ASN and prefix length. Token-based prefix ownership validation also requires a valid ROA. |
| `invalid` | The ROAs do not authorize the selected ASN or prefix length. | Correct the authorized ASN or maximum prefix length in your ROA. Verify the result with the [RPKI Portal ↗︎](https://rpki.cloudflare.com/?view=validator), then queue validation again. |

## Prefix ownership validation

Use the following guidance for `ownership_validation_state`:

| State | Meaning | Resolution |
| --- | --- | --- |
| `pending` | Prefix ownership validation has not completed. | Monitor the results using Prefix Details. You do not need to queue validation again while checks are pending. |
| `valid` | Prefix ownership is verified. | No action is required. Remove the token only after any required ASN ownership check also returns `valid`. |
| `missing` | RPKI validation is `missing`, or neither the IRR nor reverse DNS method provides the required ownership records. | Check `rpki_validation_state`, publish a valid ROA, and confirm that the `route` or `route6` object in your RIR database, or each required reverse DNS zone, contains the token. For reverse DNS, also confirm that your RIR delegates each reverse zone to the nameservers that host it. |
| `invalid` | Prefix ownership proof did not pass validation. | Confirm that RPKI validation is `valid` and that the token matches `ownership_validation_token` in the IRR record or each required reverse DNS zone. In a reverse DNS TXT record, the value must be the token only, without a `cf-validation:` prefix. |

Add the token to the `route` or `route6` object in your RIR database (AFRINIC, APNIC, ARIN, LACNIC, or RIPE). Only the holder of the prefix can create objects there, so Cloudflare uses it to confirm ownership.

Note

Cloudflare also checks RADB, but only for IRR validation. IRR validation confirms that a `route` object for your prefix exists and lists your ASN as the origin. Many networks build their route filters from RADB, so this check makes sure that they accept your route. Cloudflare does not look for the token in RADB.

## No ownership validation token

If the response has a `loa_document_id` value but no `ownership_validation_token` field, you added the prefix with an LOA. Cloudflare does not create a token for these prefixes. Ownership validation remains `invalid` until your account team verifies the LOA, and `approved` stays `P`.

To continue, contact your account team to verify the LOA. To use the self-serve token flow instead, delete the prefix. Refer to [Delete a prefix](https://developers.cloudflare.com/byoip/delete-a-prefix/). Then add it again without `loa_document_id`. Refer to [Add your prefix](https://developers.cloudflare.com/byoip/get-started/#add-your-prefix).

If you added the prefix without `loa_document_id` and lost the token, refer to [Add your prefix](https://developers.cloudflare.com/byoip/get-started/#add-your-prefix).

## ASN ownership validation

Use the following guidance for `asn_ownership_validation_state`:

| State | Meaning | Resolution |
| --- | --- | --- |
| `pending` | ASN ownership validation has not completed. | Monitor the results using Prefix Details. You do not need to queue validation again while checks are pending. |
| `valid` | The account has verified ownership of the ASN. | No action is required. Future prefixes in the same account reuse this verification. |
| `missing` | Cloudflare could not find an `aut-num` object for the ASN at a supported RIR. | Verify the object exists at AFRINIC, APNIC, ARIN, or RIPE. For a LACNIC-registered ASN, contact your account team. |
| `invalid` | The `aut-num` object does not contain the expected token. | Add `cf-validation: <OWNERSHIP_VALIDATION_TOKEN>` to an editable field in the `aut-num` object. |

This field is omitted when ASN ownership validation does not apply, such as when you use AS13335. Omission does not confirm ownership of a customer ASN.

## ASPA validation

Use the following guidance for `aspa_validation_state`:

| State | Meaning | Resolution |
| --- | --- | --- |
| `pending` | ASPA validation has not completed. | Monitor the results using Prefix Details. You do not need to queue validation again while checks are pending. |
| `valid` | ASPA data for your ASN authorizes AS13335 as a provider. | No action is required. |
| `invalid` | ASPA data for your ASN does not authorize AS13335 as a provider. | Use your RIR's RPKI tooling to add AS13335 to the ASPA provider list. You can keep other authorized providers. |

If `aspa_validation_state` is omitted, no ASPA validation result is available. Omission does not indicate successful validation or confirm that no ASPA exists.

Publishing an ASPA is optional. An `invalid` result blocks approval until your ASPA authorizes AS13335.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/byoip/troubleshooting/prefix-validation/#page","headline":"Troubleshoot prefix validation","description":"Resolve prefix validation errors during BYOIP onboarding.","url":"https://developers.cloudflare.com/byoip/troubleshooting/prefix-validation/","inLanguage":"en","image":"https://developers.cloudflare.com/byoip/troubleshooting/prefix-validation/og.png?v=7aa8c8eda5466ca4","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
