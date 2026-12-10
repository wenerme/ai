---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create named groups of Gateway policy conditions and reuse them across policies. Update shared conditions in one place.
title: Traffic profiles
image: https://developers.cloudflare.com/cloudflare-one/traffic-controls/traffic-profiles/og.png?v=5963490d4a003dc7
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Traffic profiles

Traffic profiles are named, reusable groups of Gateway policy conditions. Define a group once, then reference it from multiple policies. Updating the profile updates the conditions in every policy that references it.

For example, create an **Office networks** profile containing your office IP ranges. Reference it from policies that apply different actions to office traffic. When an office changes IP addresses, update the profile once.

## Profile contents

Each profile contains conditions from one policy section:

| Section | Example conditions |
| --- | --- |
| Traffic | Source IP addresses, destination ports, domains, or content categories |
| Identity | User email addresses, group membership, or identity provider attributes |
| Device posture | Passed or failed device posture checks |

A profile can contain one condition or several conditions joined with AND or OR. To reuse conditions from different sections, create a separate profile for each section. A policy can reference multiple profiles.

Configure the action, action settings, and schedule on each policy. Profiles contain selector conditions only.

Gateway evaluates the resulting expression as written. Conditions that contradict each other can prevent a policy from matching.

[Lists](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) store values, such as domain names or IP addresses. Profiles store conditions, including selectors, operators, and values. A profile can use a list in one of its conditions.

## Policy compatibility

A profile works with the policy types supported by all of its conditions. For example, a condition on an HTTP request method restricts a profile to HTTP policies.

The profile editor shows the policy types supported by each traffic condition. **Rules summary** shows compatibility for the complete expression, including conditions that prevent use with a particular policy type. The API returns this information in `compatible_filters`.

When adding a profile to a policy, select one that matches both the policy type and the condition section. A profile from the Identity section belongs in the policy's identity conditions. Existing plan requirements for policy types and selectors still apply.

## Create a profile

1. In Cloudflare One, go to **Traffic controls** > **Traffic profiles**. [Go to **Traffic profiles** ↗](https://one.dash.cloudflare.com/?to=/:account/traffic-controls/traffic-profiles)
2. Select **Create a profile**.
3. Under **Conditions**, choose a **Section**: *Traffic*, *Identity*, or *Device posture*.
4. In **Visual Builder**, add selectors, operators, and values. Combine conditions with AND or OR. To enter an expression directly, select **Wirefilter**.
5. Under **Profile details**, enter a **Profile name** and an optional description. Choose a name that explains the conditions, such as `Office networks` or `Managed devices`.
6. Review **Rules summary** to check policy compatibility, then save the profile.

Changing **Section** clears the conditions you have entered.

## Add a profile to a policy

1. In Cloudflare One, go to **Traffic controls** > **Policies**. Create or edit a DNS, network, or HTTP policy. [Go to **Policies** ↗](https://one.dash.cloudflare.com/?to=/:account/traffic-controls/policies)
2. In the section that matches the profile, select **Add a profile** or **Add profile**. Select the profile from **Profile is...**.
3. To inspect the profile conditions, select **View**. To edit the shared profile, select **Manage profile** in the dialog.
4. Add any policy-specific conditions and configure the policy action.
5. Save the policy.

Profile conditions remain linked to the profile. Edit the shared profile to change them for all referencing policies, or [detach the profile](#detach-a-profile) to edit them for one policy.

## Edit a profile

1. In **Traffic controls** > **Traffic profiles**, open the profile.
2. In **Rules summary**, review the policies using the profile. Open a policy name to inspect that policy. Your permissions determine which policies you can view.
3. Update the conditions, name, or description.
4. Review policy compatibility, then select **Save**.

Saving a condition change updates every policy that references the profile. Gateway validates the proposed expression against referencing policies and rejects incompatible changes. You cannot move a profile to another section while policies reference it.

Shared changes

Permission to edit a profile allows a member to change the conditions used by its referencing policies, including policies the member cannot edit directly. Account for this relationship when assigning [granular permissions](https://developers.cloudflare.com/cloudflare-one/traffic-controls/granular-permissions/).

## Detach a profile

Detach a profile when one policy needs different conditions. Detaching replaces the reference with the profile's current conditions. Future changes to the profile no longer affect those conditions in that policy.

1. Open the policy in **Visual Builder**.
2. On the profile reference, select **Detach**.
3. Review the resulting conditions and make any policy-specific changes.
4. Save the policy.

**Detach** is unavailable when the visual builder cannot represent the resulting expression. This includes a profile with multiple OR groups combined with other conditions in the same AND group. In **Wirefilter**, replace the profile reference with its expression in parentheses to preserve the grouping, then review and save the policy.

Removing a profile reference removes its conditions from the policy. To retain the current conditions, detach the profile instead.

## Delete a profile

Gateway prevents deletion while any policy references the profile. Detach or remove each reference and save the affected policies first.

To delete an unused profile, open it in **Traffic controls** > **Traffic profiles**, select **Delete**, and confirm deletion.

## Replace repeated conditions in existing policies

1. Identify the conditions that you want to reuse. Keep conditions from different sections in separate profiles.
2. Create a profile containing the same selectors, operators, values, and logical grouping.
3. Open one existing policy and add the profile in the matching section.
4. Remove the original conditions that the profile replaces. Preserve any policy-specific conditions and the surrounding AND or OR logic.
5. Review the complete expression and save the policy. Verify that expected traffic still matches.
6. Repeat for each policy that should use the shared conditions.

Existing policies continue to work without profiles. Creating a profile does not convert matching conditions in existing policies.

## Use profiles through the API

Profiles are account-scoped resources. Use credentials with permission to manage profiles and edit the target policies. Use these endpoints to manage profiles:

| Method | Endpoint | Operation |
| --- | --- | --- |
| `GET` | `/accounts/{account_id}/gateway/profiles` | List profiles |
| `POST` | `/accounts/{account_id}/gateway/profiles` | Create a profile |
| `GET` | `/accounts/{account_id}/gateway/profiles/{profile_id}` | Read a profile |
| `PUT` | `/accounts/{account_id}/gateway/profiles/{profile_id}` | Update a profile |
| `DELETE` | `/accounts/{account_id}/gateway/profiles/{profile_id}` | Delete an unused profile |
| `GET` | `/accounts/{account_id}/gateway/profiles/{profile_id}/references` | List referencing policies |

To create an **Office networks** profile, send this JSON body to the create endpoint:

```json
{
	"name": "Office networks",
	"description": "Public IP ranges used by company offices",
	"expression": "ip.src in {192.0.2.0/24 198.51.100.0/24}"
}
```

Gateway derives `section` and `compatible_filters` from `expression`. Use the returned profile `id` to reference the profile in the corresponding policy expression:

```txt
expand("<PROFILE_ID>")
```

For example, set a policy's `traffic` expression to the following value to combine a traffic profile with a destination port condition:

```txt
expand("<PROFILE_ID>") and net.dst.port == 443
```

Use the `identity` or `device_posture` expression for profiles belonging to those sections. An expression can reference multiple profiles. Keep parentheses when combining a profile with other AND or OR conditions.

The `compatible_filters` values identify compatible policy types: `dns`, `http`, `l4` (network), `egress`, and `dns_resolver` (resolver). Use only the policy types returned for that profile.

The references endpoint returns `referencing_rules` and `total_referencing_count`. Returned policy details depend on the caller's permissions. A total count can include policies the caller cannot view.

## Limits and restrictions

| Property | Requirement |
| --- | --- |
| Name | Required and unique within the account, ignoring case |
| Expression | Required, valid, and no more than 4,096 bytes |
| Sections per profile | One: `traffic`, `identity`, or `device_posture` |
| Policy compatibility | All conditions must support at least one common policy type |
| Nested profiles | A profile cannot reference another profile |
| Cross-account use | A profile belongs to one account. Policies that reference profiles cannot be shared across accounts. |
| Deletion | A profile must have no policy references |

Profiles remain subject to the availability and restrictions of their selectors. A compatible policy type does not make every action compatible with the expression. Gateway validates the complete policy when you save it.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/traffic-profiles/#page","headline":"Traffic profiles","description":"Create named groups of Gateway policy conditions and reuse them across policies. Update shared conditions in one place.","url":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/traffic-profiles/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/traffic-profiles/og.png?v=5963490d4a003dc7","dateModified":"2026-12-09","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
