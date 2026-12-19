---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Prepare Gateway certificates for processing regions provisioned to your account and switch the active Cloudflare One processing region.
title: Configure regional Gateway TLS inspection
image: https://developers.cloudflare.com/data-localization/how-to/gateway-regional-services/og.png?v=c0038b9a32f0b70f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/data-localization/llms.txt
> Use this file to discover all available pages before exploring further.

# Configure regional Gateway TLS inspection

[Regional Services](https://developers.cloudflare.com/data-localization/regional-services/), part of the [Cloudflare Data Localization Suite (DLS)](https://developers.cloudflare.com/data-localization/), can restrict where Cloudflare Gateway decrypts and inspects HTTPS traffic. You can prepare a separate Gateway certificate for each region where you enable TLS inspection and switch between available regions from the Cloudflare dashboard or API.

The private key for a regional Gateway certificate is cryptographically restricted to its assigned region. Gateway can only use the regional private key and decrypt inspected HTTPS traffic inside that region. The public certificate can still be distributed to devices in any location.

Cloudflare uses Geo Key Manager to enforce this geographic restriction on private-key use. Configure regional Gateway certificates in Cloudflare One using the procedure on this page. No separate Geo Key Manager setup is required.

This setting does not control where a Cloudflare One Client, Cloudflare Tunnel, or another on-ramp connects to Cloudflare. Refer to [Data residency for Cloudflare One](https://developers.cloudflare.com/data-localization/how-to/zero-trust/) for the supported on-ramps and the distinction between connection termination and Gateway inspection.

## When to switch regions

For accounts that use Gateway TLS inspection, switching changes the geographic area in which Gateway decrypts and inspects supported HTTPS traffic. Organizations may switch regions to establish a new TLS inspection configuration when regulatory, contractual, or operational requirements change, or as part of a disaster recovery procedure. Switching may interrupt connections and cause packet loss.

## Prerequisites

- Your account must have DLS with Regional Services configured for Cloudflare One. Contact your account team to confirm or change the processing regions available to your account.
- Processing region applies to Gateway HTTP traffic from [supported on-ramps](https://developers.cloudflare.com/data-localization/how-to/zero-trust/#supported-on-ramps). The Cloudflare One Client must use [Traffic and DNS mode](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/#traffic-and-dns-mode-default). The device tunnel protocol does not change this behavior.
- For dashboard operations, you need permission to update the account's processing region and Gateway settings. Refer to [Roles and permissions](https://developers.cloudflare.com/cloudflare-one/roles-permissions/#account-scoped-zero-trust-roles) for account-scoped role options. API operations require an API token with **Zero Trust Write** permission. Uploading a customer-managed certificate also requires **SSL and Certificates Write** permission.
- If TLS inspection will be enabled in the destination region, prepare and distribute a separate certificate for that region before switching to it.

Only regions available to your account appear in the processing region selector. **Earth (default)** is always available and does not restrict processing to a specific region.

One certificate per region

Each processing region where you enable TLS inspection requires its own Gateway certificate. A certificate assigned to one region cannot be selected for another region. A region where TLS inspection remains disabled does not require a certificate. If Earth's default TLS inspection setting is enabled and you may return to **Earth (default)**, retain a certificate configured for Earth as well. Devices can trust certificates for multiple prepared regions at the same time.

Existing regionalized accounts can continue using their current global Gateway certificate while they migrate. To restrict private-key use to a region, prepare and select a regional certificate as described in [Existing regionalized accounts](#existing-regionalized-accounts).

## Prepare a processing region

Prepare every region that you may need, including fallback regions, before switching production traffic. If you will use TLS inspection in the region, follow this procedure to prepare its certificate and TLS inspection settings. If TLS inspection will remain disabled for the region, you do not need to create or select a certificate.

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Traffic controls** > **Traffic settings**.
2. In **Inspect HTTPS requests with TLS decryption**, select **Manage certificates**.
3. Create a certificate for the region.
   1. Select **Generate certificate**.
   2. In **Processing region**, select the region that you are preparing.
   3. Choose the certificate expiration.
   4. Select **Generate certificate**.
   1) Select **Upload certificate**.
   2) In **Processing region**, select the region that you are preparing.
   3) Enter the **Private key** and **SSL certificate**. Alternatively, select **Paste private key from file** and **Paste certificate from file** to upload them.
   4) Select **Upload custom certificate**.

   For certificate requirements, refer to [Deploy a custom certificate](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/user-side-certificates/custom-certificate/).

   The certificate's processing region cannot be changed after creation. To use a certificate in another region, generate or upload a new certificate for that region.
4. Open the certificate and select **Activate**.
5. Wait for the certificate status to change to **Available**.
6. Install the certificate on end-user devices and in any application-specific trust stores. Devices can trust certificates for multiple prepared regions. Refer to [User-side certificates](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/user-side-certificates/).
7. On representative devices, verify that the certificate appears in the system and application trust stores before switching production traffic.
8. In **TLS inspection by region**, open the actions menu for the region and select **Select certificate**.
9. Select the available certificate that you prepared for the region, then select **Save**.
10. Turn on TLS inspection for the region and select **Enable**.

Gateway only lets you select an available, unexpired certificate assigned to that region. A selected certificate cannot be deactivated or deleted until you select a different certificate for the region.

Repeat this procedure for every region where you will use TLS inspection. Preparing a fallback region in advance reduces the work required during an incident, but Cloudflare does not automatically switch regions for you.

## Switch the processing region

Caution

Switching processing regions may interrupt connections and cause packet loss for several minutes or longer. If TLS inspection is enabled in the destination region, devices must trust that region's inspection certificate before you switch.

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Settings**.
2. In **Processing region**, select **Edit**.
3. From **Active region**, select an available region or **Earth (default)**.
4. Select **Save**.
5. Review the interruption warning and confirm that you understand the impact.
6. Select **Switch region**.

Switching to **Earth (default)** allows processing outside the previously selected region. Earth uses the account's default TLS inspection settings. Returning to Earth does not remove the regions provisioned for the account or their prepared TLS inspection configurations.

## Verify the configuration

After the switch:

1. In **Settings** > **Processing region**, verify that **Active region** shows the destination region.
2. Go to **Traffic controls** > **Traffic settings**.
3. Under **TLS inspection by region**, verify that the active region shows the intended TLS inspection setting.
4. If TLS inspection is enabled, open **Inspection certificates** and verify that the certificate for the active region shows **In-use**.

A certificate that is selected but not currently used for inspection shows **Selected** rather than **In-use**. For example, the region may be inactive or TLS inspection may be disabled. Gateway uses a selected certificate when its region is active and TLS inspection is enabled for that region.

Rotate certificates before they expire

The dashboard does not allow you to newly select an expired certificate. However, if a selected certificate expires, Gateway continues to use it for TLS inspection and the dashboard displays an expiration warning. Client applications may reject TLS handshakes that use the expired certificate. Rotate the certificate before its expiration date to avoid connectivity failures.

If devices report certificate trust errors after the switch, verify certificate distribution and the affected system and application trust stores. Depending on the impact, follow your change or disaster recovery procedure to decide whether to switch back to the previous region. Keep the previous region's certificate and TLS inspection configuration in place until you have verified the new region.

## Rotate a regional certificate

To minimize interruption while rotating a certificate:

1. Generate or upload a replacement certificate for the same processing region.
2. Activate the replacement and distribute it to end-user devices and application-specific trust stores.
3. Verify that representative devices trust the replacement.
4. Select the replacement under **TLS inspection by region**.
5. Verify inspected traffic in the region.
6. Deactivate the old certificate only after you verify that inspected traffic uses the replacement.
7. Retire the old certificate from end-user devices:
   - If the Cloudflare One Client installed the certificate using **Install CA to system certificate store**, the client automatically removes it from supported system trust stores after the certificate is deactivated and no longer provided to the client.
   - Remove copies that your organization installed manually from device system stores and application-specific trust stores.

## Configure with the API

You can use the API to list the regions available to your account, generate and activate certificates, assign certificates, configure TLS inspection, switch the active region, or return to **Earth (default)**.

| Task | API |
| --- | --- |
| List regions available to the account | [List Zero Trust regions](https://developers.cloudflare.com/api/resources/zero_trust/subresources/regions/methods/list/) |
| Get the active processing region | [Get the Zero Trust region](https://developers.cloudflare.com/api/resources/zero_trust/subresources/regions/methods/get/) |
| Select an active processing region | [Update the Zero Trust region](https://developers.cloudflare.com/api/resources/zero_trust/subresources/regions/methods/update/) |
| Return to Earth | [Delete the Zero Trust region](https://developers.cloudflare.com/api/resources/zero_trust/subresources/regions/methods/delete/) |
| Generate a Cloudflare-managed certificate | [Create a Zero Trust certificate](https://developers.cloudflare.com/api/resources/zero_trust/subresources/gateway/subresources/certificates/methods/create/) |
| Activate a certificate | [Activate a Zero Trust certificate](https://developers.cloudflare.com/api/resources/zero_trust/subresources/gateway/subresources/certificates/methods/activate/) |

To generate a regional Cloudflare-managed certificate, include an available region's key in the request:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Create Zero Trust certificatebash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/gateway/certificates" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"validity_period_days": 1826,
		"region": "<REGION_KEY>"
	}'
```

Replace `<REGION_KEY>` with a `region_key` returned by the [List Zero Trust regions endpoint](https://developers.cloudflare.com/api/resources/zero_trust/subresources/regions/methods/list/). Region keys are account-specific and may not match display names or country codes.

To select an available certificate and turn on TLS inspection for a region, update the Gateway configuration:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Patch Zero Trust account configurationbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/gateway/configuration" \
	--request PATCH \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"settings": {
				"regions": {
						"<REGION_KEY>": {
								"tls_enabled": true,
								"certificate": "<CERTIFICATE_ID>"
						}
				}
		}
	}'
```

To switch to an available region, send its region key:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Select regionbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/zerotrust/region" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"region_key": "<REGION_KEY>"
	}'
```

Use the delete operation for the same resource to return the account to **Earth (default)**.

## Existing regionalized accounts

Existing regionalized accounts continue to work with their current global Gateway certificate. To restrict private-key use to the active region, prepare a new certificate specifically for that region, distribute it to devices, and select it under **TLS inspection by region**. Repeat this process for every region where you enable TLS inspection. The certificate for one region cannot be reused for another. Retain the global certificate for Earth if Earth's default TLS inspection setting is enabled and you may return to **Earth (default)**. When you replace a certificate within the same region, follow the rotation procedure above before deactivating the old certificate.

The account's existing active region appears among its available regions. Contact your account team to request changes, including a fallback region.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/data-localization/how-to/gateway-regional-services/#page","headline":"Configure regional Gateway TLS inspection","description":"Prepare Gateway certificates for processing regions provisioned to your account and switch the active Cloudflare One processing region.","url":"https://developers.cloudflare.com/data-localization/how-to/gateway-regional-services/","inLanguage":"en","image":"https://developers.cloudflare.com/data-localization/how-to/gateway-regional-services/og.png?v=c0038b9a32f0b70f","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["TLS"]}
```
