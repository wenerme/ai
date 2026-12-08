---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Target devices in Gateway policies by operating system, hostname, serial number, device ID, hardware, client version, or tags without posture checks.
title: Device attributes
image: https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/og.png?v=d283d1545f35986a
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Device attributes

Device attribute selectors let you target devices directly in Gateway policies. For example, apply a rule to Windows devices, a hostname, a list of serial numbers, or a group of tagged devices without creating a device posture check.

## Policy support

The policy builder supports the following selectors by policy type:

| Selector | [DNS](https://developers.cloudflare.com/cloudflare-one/traffic-controls/dns-policies/) | [Network](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) | [HTTP](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/) | [Resolver](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-policies/) | [Egress](https://developers.cloudflare.com/cloudflare-one/traffic-controls/egress-policies/) |
| --- | --- | --- | --- | --- | --- |
| Device OS, including version conditions | Yes | Yes | Yes | Yes | Yes |
| Device Name | Yes | Yes | Yes | Yes | Yes |
| Device Serial Number, including reusable lists | Yes | Yes | Yes | Yes | Yes |
| Device ID | Yes | Yes | Yes | Yes | Yes |
| Device Manufacturer | Yes | Yes | Yes | Yes | Yes |
| Device Model | Yes | Yes | Yes | Yes | Yes |
| Device Client Version | Yes | Yes | Yes | Yes | Yes |
| Device Tag | Yes | Yes | Yes | Yes | Yes |
| Passed Device Posture Checks | No | Yes | Yes | No | Yes |

Egress policies require an Enterprise plan. For DNS policies, Gateway must associate the query with the enrolled device. Configuring a shared DNS location alone does not identify individual devices.

## Requirements

Enroll devices in your Cloudflare One organization and send their traffic through the [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/). Gateway uses the device associated with the request, its reported attributes, and its assigned tags. Available attributes vary by operating system and device.

## Selectors

Use device attributes to target devices directly, without creating a posture check. These selectors match information about enrolled Cloudflare One Clients, including administrator-assigned tags.

The **Device attributes** group includes the following selectors:

| UI name | API example |
| --- | --- |
| Device OS | `device.os.type == "windows"` |
| Device Name | `device.name == "kiosk-01"` |
| Device Serial Number | `device.serial_number in {"ABC123" "DEF456"}` |
| Device ID | `device.id == "6d48997c-a1ec-4b16-b42e-d43ab4d071d1"` |
| Device Manufacturer | `device.manufacturer == "Acme"` |
| Device Model | `device.model == "Model One"` |
| Device Client Version | `device.client_version >= "2026.1.0"` |
| Device Tag | `device.tags["device-type"] == "kiosk"` |

You can [tag devices](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/#tag-devices) with key-value pairs and use **Device Tag** to apply policies to those groups.

To match an OS version, select one **Device OS** and select **Add version**. For supported operators, OS-specific version fields, and matching behavior, refer to [Device attributes](https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/).

When using the API or Terraform, put device attribute expressions in `identity`.

Device Name matches the device hostname. Device ID matches the physical-device UUID assigned by Cloudflare. It is different from the MDM-configured [`unique_client_id`](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/#unique_client_id) used by the [Device UUID posture check](https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/client-checks/device-uuid/).

For Device ID and Device Name, search for an enrolled device or enter a value manually. Suggestions show the device name and UUID. Device ID stores the UUID; Device Name stores the hostname. A Device Name rule matches any device reporting that hostname.

### Supported operators

The dashboard provides the following operators:

| Selector | Operators |
| --- | --- |
| Device OS, Device ID, Device Manufacturer, Device Model | is, is not, in, not in |
| Device Name | is, is not, in, not in, matches regex, does not match regex |
| Device Serial Number | is, is not, in, not in, in list, not in list |
| Device OS nested version, Device Client Version | is, is not, `<`, `<=`, `>`, `>=`, matches regex, does not match regex |
| Device Tag | is, is not, in, not in, matches regex, does not match regex, key exists, key does not exist |

Use **in** or **not in** for an inline set of values. Device Serial Number also supports reusable [lists](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) with **in list** and **not in list**. The other selectors in this table do not support reusable lists. Serial number matching preserves case, leading zeroes, and whitespace.

For API expressions, use `==` and `!=` for **is** and **is not**. Use `not(...)` to negate set membership or a regular expression. For example, `not(device.serial_number in $<LIST_UUID>)` matches serial numbers outside a list.

### Device tags

Assign key-value tags to devices to define groups such as `device-type=kiosk` or `location=warehouse`. For instructions, refer to [Tag devices](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/#tag-devices).

In the policy builder, select **Device Tag**, choose a tag key, and specify an operator and value. For example, this expression matches devices tagged `device-type=kiosk`:

```txt
device.tags["device-type"] == "kiosk"
```

Use **key exists** or **key does not exist** to check for a tag key regardless of its value. In API expressions, use `has_key(device.tags, "device-type")` or `not(has_key(device.tags, "device-type"))`.

### Operating systems and versions

Device OS supports the following values and version fields:

| Operating system | `device.os.type` value | Version field |
| --- | --- | --- |
| Android | `android` | `device.os.android.version` |
| ChromeOS | `chromeos` | `device.os.chromeos.version` |
| iOS | `ios` | `device.os.ios.version` |
| Linux | `linux` | `device.os.linux.version` |
| macOS | `mac` | `device.os.mac.version` |
| Windows | `windows` | `device.os.windows.version` |

In the visual builder, select one operating system, then select **Add version**. Add multiple version conditions to specify a range. Gateway combines these conditions with **And**. Changing the operating system or selecting multiple operating systems removes its nested version conditions.

For example, this expression matches macOS versions from 14 up to, but excluding, 15:

```txt
device.os.type == "mac" and device.os.mac.version >= "14" and device.os.mac.version < "15"
```

Each version field applies to its named operating system. In API expressions, you can use an OS-specific version field without a separate OS condition. Include the OS condition to represent the expression with nested versions in the visual builder. Expressions the visual builder cannot represent remain in Wirefilter mode.

### Version comparisons

OS versions and client versions use numeric comparison for `==`, `!=`, `<`, `<=`, `>`, and `>=`:

- Compare up to four numeric components separated by dots or hyphens.
- Treat missing components as zero and ignore leading zeroes. For example, `14.1` equals `14.1.0`, and `9` is less than `10`.
- After a numeric component, ignore the first nonnumeric component and remaining text. For example, `6.8.0-52-generic` equals `6.8.0.52`.
- Values with an empty component, more than four numeric components, or a nonnumeric first component cannot be compared. For example, `1..2`, `1.2.3.4.5`, and `v1.2` cannot be compared.

Direct comparison values have a maximum length of 256 bytes. All six numeric comparison operators, including `!=`, return false if either version cannot be compared. Regular expressions match the original reported text.

### Missing attributes and negation

Gateway evaluates missing scalar attributes as empty strings. The API rejects direct comparisons to an empty string.

For non-version attributes, a negative condition such as `device.name != "kiosk-01"` can match a missing value. Negated expressions and regular expressions can also match missing values. An OS-specific version field is empty on devices with a different operating system. To restrict a rule to one OS, include a positive `device.os.type` condition, especially when negating a version condition.

## Create a device-based policy

1. Create or edit a Gateway [DNS](https://developers.cloudflare.com/cloudflare-one/traffic-controls/get-started/dns/), [network](https://developers.cloudflare.com/cloudflare-one/traffic-controls/get-started/network/), or [HTTP](https://developers.cloudflare.com/cloudflare-one/traffic-controls/get-started/http/) policy.
2. In the selector menu, choose a selector from **Device attributes**.
3. Choose an operator and enter or select the device values. For an OS version, select one **Device OS**, then select **Add version**.
4. Combine the device condition with traffic selectors or user identity conditions as needed.
5. Choose an action and save the policy.

For example, to bypass inspection for Android traffic to Google Drive:

| Selector | Operator | Value | Logic | Action |
| --- | --- | --- | --- | --- |
| Application | in | *Google Drive* | And | Do Not Inspect |
| Device OS | is | *Android* |  | |

With the API or Terraform, put device selectors in `identity`. Put destination and application selectors in `traffic`. Gateway requires both expressions to match:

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
		"name": "Bypass inspection for Google Drive on Android",
		"action": "off",
		"enabled": true,
		"precedence": 10,
		"filters": [
				"http"
		],
		"traffic": "any(app.ids[*] in {554})",
		"identity": "device.os.type == \"android\""
	}'
```

## Choose attributes or posture checks

Use device attributes for OS, hostname, serial number, physical-device ID, manufacturer, model, client version, and assigned tags. Use [device posture checks](https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/) for health signals such as disk encryption, firewall status, running processes, and endpoint security provider results. You can combine both in a Gateway policy.

Existing posture-based policies continue to use their configured checks. To replace a check used only to identify a device or OS, add the equivalent device attribute condition and verify matching before removing the posture condition. An OS version posture check can also contain OS-specific requirements, such as Linux distribution or Windows Update Build Revision. Review those requirements before replacing it.

Device attributes on this page are Gateway selectors. Access policies continue to use their supported [Access selectors](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/#selectors) and posture checks.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/#page","headline":"Device attributes","description":"Target devices in Gateway policies by operating system, hostname, serial number, device ID, hardware, client version, or tags without posture checks.","url":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/og.png?v=d283d1545f35986a","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
