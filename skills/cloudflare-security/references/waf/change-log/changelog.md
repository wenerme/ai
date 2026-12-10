---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: "This release introduces new Microsoft HTTP.sys and Microsoft ASP.NET security advisory mapped rules in the Cloudflare Managed Ruleset and the Cloudflare Free Ruleset. It also renames an existing rule in each ruleset to identify CVE-2026-142748, with no change to its detection or action. Supplementary information around the security advisories covered is available through Zero Wire iis2bleed: HTTP.sys over-read leaks IIS web.config and, on some sites, leads to code execution and .NET Framework flaw lets unauthenticated attackers run code through ASP.NET applications."
title: Changelog
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

# Changelog

[Subscribe to RSS](https://developers.cloudflare.com/changelog/rss/waf.xml)

## 2026-12-09


**WAF Emergency Release - 2026-12-09**

This release introduces new Microsoft HTTP.sys and Microsoft ASP.NET security advisory mapped rules in the Cloudflare Managed Ruleset and the Cloudflare Free Ruleset. It also renames an existing rule in each ruleset to identify [CVE-2026-142748 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-142748), with no change to its detection or action. Supplementary information around the security advisories covered is available through Zero Wire [iis2bleed: HTTP.sys over-read leaks IIS web.config and, on some sites, leads to code execution ↗︎](https://radar.cloudflare.com/zero-wire/iis2bleed-http-sys-over-read) and [.NET Framework flaw lets unauthenticated attackers run code through ASP.NET applications ↗︎](https://radar.cloudflare.com/zero-wire/dotnet-framework-aspnet-iis-rce).

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Free Ruleset | ...9b19a3c6 | N/A | Code Injection - Anomalous URL Path | Block | N/A | Rule description and metadata updated to Microsoft ASP.NET - Code Injection - CVE: [CVE-2026-142748 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-142748) |
| Cloudflare Free Ruleset | ...667b7886 | N/A | Microsoft ASP.NET - Code Injection - CVE: [CVE-2026-142748 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-142748) - 2 | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...0b5dd1c7 | N/A | Microsoft HTTP.sys - Information Disclosure - CVE: [CVE-2026-145705 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-145705) | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...1cff6050 | N/A | Microsoft HTTP.sys - Information Disclosure - CVE: [CVE-2026-145705 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-145705) - 2 | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...e82384ae | N/A | Code Injection - Anomalous URL Path | Block | N/A | Rule description and metadata updated to Microsoft ASP.NET - Code Injection - CVE: [CVE-2026-142748 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-142748) |
| Cloudflare Managed Ruleset | ...2fb9f299 | N/A | Microsoft ASP.NET - Code Injection - CVE: [CVE-2026-142748 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-142748) - 2 | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...19b07483 | N/A | Microsoft HTTP.sys - Information Disclosure - CVE: [CVE-2026-145705 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-145705) | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...45fe2401 | N/A | Microsoft HTTP.sys - Information Disclosure - CVE: [CVE-2026-145705 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-145705) - 2 | N/A | Block | This is a new detection. |

## 2026-12-09


**WAF Release - 2026-12-09**

This release moves a new detection from Log to Block and merges a beta rule into its original rule.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Managed Ruleset | ...c85ea8a1 | N/A | Microsoft ASP.NET - Deserialization - CVE: [CVE-2026-131914 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-131914) | Log | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...6f1885f2 | N/A | Atlassian - Arbitrary File Access - CVE: [CVE-2026-21589 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-21589) - Beta | Log | Block | This rule is merged into the original rule "Atlassian - Arbitrary File Access - CVE: [CVE-2026-21589 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-21589)" (ID: ...e919cd31). |

## 2026-12-08


**Updated prompt injection detection for AI Security for Apps**

We have deployed an updated prompt injection detection model for AI Security for Apps, with improved detection of prompt injection attempts.

As a result of this improvement, some changes in observed values of [`cf.llm.prompt.injection_score`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.llm.prompt.injection_score/) are expected.

For more information, refer to [Prompt injection detection](https://developers.cloudflare.com/waf/detections/ai-security-for-apps/prompt-injection/).

## 2026-12-08


**WAF Emergency Release - 2026-12-08**

This release includes emergency updates to the Cloudflare Managed Ruleset and the Cloudflare Free Ruleset to address newly discovered vulnerabilities.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Free Ruleset | ...9b19a3c6 | N/A | Code Injection - Anomalous URL Path | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...e82384ae | N/A | Code Injection - Anomalous URL Path | Block | N/A | This is a new detection. |

## 2026-12-01


**WAF Release - 2026-12-01**

This release introduces new detections and updates to existing production rules (both beta and older production rules).

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Managed Ruleset | ...1e7aed1e | N/A | Drupal - Anomaly:Header:X-Forwarded-For - CVE: [CVE-2018-14774 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2018-14774) | Block | Disabled | This rule is being deprecated. |
| Cloudflare Managed Ruleset | ...fd1bf420 | N/A | Generic Rules - Remote Code Execution | Block | Block | This rule description is being updated to "Next.js - Remote Code Execution in Image Optimization" |
| Cloudflare Managed Ruleset | ...5ea9966d | N/A | Broken Access Control - Directory Traversal (Beta) | Log | Disabled | This rule is merged into the original rule "Broken Access Control - Directory Traversal" (ID: ...cb14ded8). |
| Cloudflare Managed Ruleset | ...7178209b | N/A | Next.js - Dangerous File Upload - CVE: [CVE-2026-119347 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-119347) | Log | Disabled | This is a new detection. |
| Cloudflare Managed Ruleset | ...8c710a44 | N/A | Magento - Template Injection - CVE: [CVE-2026-103849 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-103849) | Log | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...ba332ed3 | N/A | PHP - Code Injection #3 | Log | Disabled | This is a new detection. |

## 2026-11-24


**Updated prompt logging for AI Security for Apps**

To log prompt content for AI Security for Apps, configure [payload logging](https://developers.cloudflare.com/waf/payload-logging/configuration/) and use a WAF custom rule that references a field with the `cf.llm.prompt` prefix.

When a custom rule matches, payload logging stores the extracted prompt. If no prompt is extracted and analysis falls back to the full request body, payload logging stores the full request body.

This workflow replaces the previous AI Security Log Mode Ruleset procedure. For more information, refer to [Log prompts for matching rules](https://developers.cloudflare.com/waf/detections/ai-security-for-apps/get-started/#7-optional-log-prompts-for-matching-rules).

## 2026-11-24


**WAF Emergency Release - 2026-11-24**

This release introduces two new detections in the Cloudflare Free Ruleset.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Free Ruleset | ...63c3ebd4 | N/A | Anomaly - Embedded Application Request | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...8a1681fb | N/A | Generic Rules - Authentication Bypass | N/A | Block | This is a new detection. |

## 2026-11-20


**WAF Emergency Release - 2026-11-20**

This release introduces new Ruby and WordPress security advisory mapped rules. Supplementary information around the security advisories covered are available through Zero Wire [ruby2shell: heap overflow in Ruby string case conversion ↗︎](https://radar.cloudflare.com/zero-wire/ruby2shell) and [WordPress 7.1.5: Template Part flaw can turn an administrator's click into code execution ↗︎](https://radar.cloudflare.com/zero-wire/wordpress-7-1-5-template-part-privilege-escalation).

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Free Ruleset | ...b01ffb6b | N/A | Ruby - Regexp Character Class Intersection - GHSA-7x2q-68qv-6p8x | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...d5ec80f7 | N/A | Ruby - Regexp Compiled Program Size - GHSA-3p8q-wmhx-vm2w | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...aa981883 | N/A | Ruby - Regexp Character Class Intersection - GHSA-7x2q-68qv-6p8x | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...1bd84008 | N/A | Ruby - Regexp Compiled Program Size - GHSA-3p8q-wmhx-vm2w | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...e12fd7b1 | N/A | WordPress - DoS - GHSA-56j2-5mp6-wr3x | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...a8ad193f | N/A | WordPress - Broken Access Control - GHSA-pmp8-6cv8-q323 | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...4755597d | N/A | WordPress - Stored XSS - GHSA-cr2m-2j4r-3v3x | N/A | Block | This is a new detection. |

## 2026-11-19


**WAF Emergency Release - 2026-11-19**

This release introduces updates to an existing PHP Remote Code Execution rule to improve detection accuracy, as well as a few new generic, PHP and Ruby CVE specific rules. The new PHP rules are being deployed in log mode by default (in lieu of False Positive risk) and can be overridden after evaluating requests matching the rules. Supplementary information around the CVEs are available through Zero Wire [phpAfterShell and six other PHP critical flaws ↗︎](https://radar.cloudflare.com/zero-wire/php-november-2026-security-release-phpaftershell) and [ruby2shell: heap overflow in Ruby string case conversion ↗︎](https://radar.cloudflare.com/zero-wire/ruby2shell).

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Free Ruleset | ...7975ce1b | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619), [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560), [CVE-2026-126714 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-126714)) #6 | N/A | Block | Rule detection and description updated. |
| Cloudflare Free Ruleset | ...b19210f1 | N/A | Ruby - Heap Overflow - CVE: [CVE-2026-132825 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-132825) | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...e9855f05 | N/A | Ruby - Integer Overflow - GHSA-87fm-7w84-j2px | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...9d9c073d | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619), [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560), [CVE-2026-126714 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-126714)) #6 | N/A | Block | Rule detection and description updated. |
| Cloudflare Managed Ruleset | ...34402c88 | N/A | Ruby - Heap Overflow - CVE: [CVE-2026-132825 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-132825) | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...daf25922 | N/A | Ruby - Integer Overflow - GHSA-87fm-7w84-j2px | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...6c6f42b2 | N/A | PHP-FPM - CVE: [CVE-2026-129289 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-129289) | N/A | Log | This is a new detection. |
| Cloudflare Managed Ruleset | ...a54028d4 | N/A | PHP SOAP - CVE: [CVE-2026-15353 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-15353) | N/A | Log | This is a new detection. |
| Cloudflare Managed Ruleset | ...4521b819 | N/A | PHP SOAP - CVE: [CVE-2026-129506 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-129506) | N/A | Log | This is a new detection. |
| Cloudflare Managed Ruleset | ...3f53db3c | N/A | Generic Rules - Authentication Bypass | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...36ba9f71 | N/A | Anomaly - Embedded Application Request | N/A | Block | This is a new detection. |

## 2026-11-18


**WAF Emergency Release - 2026-11-18**

This release introduces 6 new malformed base64 Cloudflare Managed Ruleset detections for Java4Shell [CVE-2026-114938 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-114938). The rules are being deployed in log mode by default (in lieu of False Positive risk) and can be overridden if needed with supplementary information around the same available through blog post [How Cloudflare WAF helps protect against Java4Shell (CVE-2026-114938) ↗︎](https://blog.cloudflare.com/java4shell-waf-protection/).

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Managed Ruleset | ...4d718bf4 | N/A | Java4Shell - Malformed Base64 Header - [CVE-2026-114938 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-114938) | N/A | Log | This is a new detection. |
| Cloudflare Managed Ruleset | ...2337b51d | N/A | Java4Shell - Malformed Base64 Query Value - [CVE-2026-114938 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-114938) | N/A | Log | This is a new detection. |
| Cloudflare Managed Ruleset | ...e5e5836c | N/A | Java4Shell - Malformed Base64 Body Value - [CVE-2026-114938 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-114938) | N/A | Log | This is a new detection. |
| Cloudflare Managed Ruleset | ...6fd6f152 | N/A | Java4Shell - Malformed Base64 Path Segment - [CVE-2026-114938 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-114938) | N/A | Log | This is a new detection. |
| Cloudflare Managed Ruleset | ...5a25d991 | N/A | Java4Shell - Malformed Base64url JWT Component - [CVE-2026-114938 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-114938) | N/A | Log | This is a new detection. |
| Cloudflare Managed Ruleset | ...67d74ebb | N/A | Java4Shell - Malformed Base64 WebAuthn Value - [CVE-2026-114938 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-114938) | N/A | Log | This is a new detection. |

## 2026-11-12


**Manage AI Security for Apps with Terraform**

You can now manage [AI Security for Apps](https://developers.cloudflare.com/waf/detections/ai-security-for-apps/) with Terraform. Version 5.29.0 of the Terraform Cloudflare provider adds two resources:

- [`cloudflare_ai_security` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/ai_security): Turns AI Security for Apps on or off for a zone.
- [`cloudflare_ai_security_custom_topics` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/ai_security_custom_topics): Defines the [custom topics](https://developers.cloudflare.com/waf/detections/ai-security-for-apps/unsafe-topics/#custom-topics) that AI Security for Apps scores each prompt against.

For example:

```tf
resource "cloudflare_ai_security" "zone_ai_security" {
  zone_id = var.cloudflare_zone_id
  enabled = true
}

resource "cloudflare_ai_security_custom_topics" "zone_custom_topics" {
  zone_id = var.cloudflare_zone_id

  topics = [
    {
      label = "competitors"
      topic = "seeking info on competitors"
    }
  ]
}
```

You can then use AI Security for Apps fields in custom rules managed with the `cloudflare_ruleset` resource, keeping your detection settings, topics, and mitigation rules in the same configuration.

For more examples, refer to [Terraform configuration examples](https://developers.cloudflare.com/waf/detections/ai-security-for-apps/terraform-examples/).

## 2026-11-12


**Payload logging for WAF custom rules**

[Payload logging](https://developers.cloudflare.com/waf/payload-logging/) now supports WAF custom rules. Enterprise customers can configure an account-level public key, or a zone-level public key that takes precedence, to encrypt matched payloads for supported managed rules and custom rules.

This release does not add payload logging support for rate limiting rules.

Refer to [Configure payload logging](https://developers.cloudflare.com/waf/payload-logging/configuration/) for configuration details.

## 2026-11-03


**WAF Release - 2026-11-03**

This release introduces updates to the underlying rule expressions for PHP out-of-memory (OOM) vulnerabilities [CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619) and [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560). The improvements are iterative changes based on reports from Security Researchers as part of [PHP Capture the Flag (CTF) challenge ↗︎](https://blog.cloudflare.com/php-ctf).

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Free Ruleset | ...bcd95984 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #2 | Block | Block | Rule detection updated. |
| Cloudflare Free Ruleset | ...82dab691 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #3 | Block | Block | Rule detection updated. |
| Cloudflare Managed Ruleset | ...0a0c2f64 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #2 | Block | Block | Rule detection updated. |
| Cloudflare Managed Ruleset | ...545d163c | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #3 | Block | Block | Rule detection updated. |
| Cloudflare Managed Ruleset | ...13f91633 | N/A | phpMyAdmin - Authentication Bypass | N/A | Disabled | This is a new detection. |

## 2026-10-30


**WAF Release - 2026-10-30 - Emergency**

This emergency release adds a new rule to the Cloudflare Managed Ruleset, disabled by default, for a vulnerability in Nuxt Image and IPX. The rule offers partial coverage. Please follow the advisory and patch to the latest version.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Managed Ruleset | ...5b82bffe | N/A | Nuxt Image / IPX - Explicit GIF or Animation Modifier Exposure | N/A | Disabled | This is a new detection. |

## 2026-10-30


**WAF Release - 2026-10-30**

This release introduces updates to the underlying rule expressions for PHP out-of-memory (OOM) vulnerabilities [CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619) and [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560). The improvements are iterative changes based on reports from Security Researchers as part of [PHP Capture the Flag (CTF) challenge ↗︎](https://blog.cloudflare.com/php-ctf).

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Free Ruleset | ...82dab691 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #3 | Block | Block | Rule detection updated. |
| Cloudflare Free Ruleset | ...24b1a4c6 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #4 | Block | Block | Rule detection updated. |
| Cloudflare Managed Ruleset | ...545d163c | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #3 | Block | Block | Rule detection updated. |
| Cloudflare Managed Ruleset | ...212afcc9 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #4 | Block | Block | Rule detection updated. |
| Cloudflare Response Ruleset | ...48d2242a | N/A | Default block for High confidence Signatures | Block | Block | Rule detection updated. |

## 2026-10-28


**Malicious uploads detection flags non-multipart Content-Type headers with a boundary**

The [malicious uploads detection](https://developers.cloudflare.com/waf/detections/malicious-uploads/) now sets `cf.waf.content_scan.has_failed` to `true` for requests whose `Content-Type` header has a `boundary` parameter but type is not `multipart/*`, for example `application/json; boundary=example`. The body of these requests is not scanned.

For more information, refer to [Multipart requests](https://developers.cloudflare.com/waf/detections/malicious-uploads/#multipart-requests).

## 2026-10-28


**WAF Release - 2026-10-28**

This release introduces updates to the underlying rule expressions for PHP out-of-memory (OOM) vulnerabilities [CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619) and [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560). The improvements are iterative changes based on reports from Security Researchers as part of [PHP Capture the Flag (CTF) challenge ↗︎](https://blog.cloudflare.com/php-ctf).

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Managed Ruleset | ...9d9c073d | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619), [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560)) #6 | Block | Block | Rule detection updated. |
| Cloudflare Free Ruleset | ...7975ce1b | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619), [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560)) #6 | Block | Block | Rule detection updated. |

## 2026-10-25


**WAF Release - 2026-10-25 - Emergency - Cloudflare Managed Ruleset**

This emergency release will add two rules related to the Brotli vulnerability **[CVE-2026-111497 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-111497)** to the Cloudflare Managed Ruleset. Both rules will be **enabled by default** with their action set to **Log**, providing visibility into matching requests so customers can evaluate the impact before choosing to block them.

**Rule behavior**

- **Brotli rule:** Matches incoming requests that declare Brotli request-body encoding ( `Content-Encoding: br`), including legitimate clients submitting Brotli-encoded request bodies. It does not match `Accept-Encoding: br` or affect Cloudflare's Brotli response-compression settings. The rule's default action is **Log**.
- **Next.js rule:** Matches requests to the Next.js image optimization endpoint ( `/_next/image`), including legitimate image optimization traffic. The default action is **Log** and does not block requests. Changing the action to **Block** may prevent optimized images from loading and disrupt image delivery for applications using this endpoint.

**Default behavior**

- Both rules will log matching requests without blocking them when the ruleset defaults are used.
- Customers will be able to review matches in analytics and configure a blocking action for either rule if desired.
- Enabling these rules in **Log** mode provides visibility only; it does not block requests matching these rules.

**Important: Check existing action overrides**

If you have configured a ruleset-level action override that applies **Block** to these rules, matching requests may be blocked as soon as the rules are deployed, despite their default **Log** action. This may result in false positives and block legitimate traffic.

Review your existing ruleset overrides before deployment. If you want to evaluate these rules without blocking traffic, configure rule-specific overrides to use **Log** and review matching requests before switching to **Block**.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Managed Ruleset | ...ca706f3c | N/A | Brotli - Request Content-Encoding - CVE: [CVE-2026-111497 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-111497) | N/A | Log | This is a new detection. |
| Cloudflare Managed Ruleset | ...402fe5bb | N/A | Next.js - Image Optimizer Path - CVE: [CVE-2026-111497 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-111497) | N/A | Log | This is a new detection. |

## 2026-10-23


**WAF Release - 2026-10-23 - Emergency - Cloudflare Managed Ruleset**

The existing PHP remote code execution rule in the Cloudflare Managed Ruleset covers [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560). This emergency release adds the CVE identifier to existing rule. Detection logic and rule actions remain unchanged.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Managed Ruleset | ...9d9c073d | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619), [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560)) #6 | Block | N/A | Rule metadata description refined. Detection unchanged. |

For more information, refer to [WAF Managed Rules](https://developers.cloudflare.com/waf/managed-rules/).

## 2026-10-23


**WAF Release - 2026-10-23 - Emergency - Cloudflare Free Ruleset**

The existing PHP remote code execution rule in the Cloudflare Free Ruleset covers [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560). This emergency release adds the CVE identifier to existing rule. Detection logic and rule actions remain unchanged.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Free Ruleset | ...7975ce1b | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619), [CVE-2026-115560 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-115560)) #6 | Block | N/A | Rule metadata description refined. Detection unchanged. |

For more information, refer to [WAF Managed Rules](https://developers.cloudflare.com/waf/managed-rules/).

## 2026-10-22


**WAF Release - 2026-10-22 - Emergency - Cloudflare Managed Ruleset**

This emergency release updates the names and metadata of seven existing rules in the Cloudflare Managed Ruleset to identify [CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618) and [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619). Detection logic and rule actions remain unchanged.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Managed Ruleset | ...c438d5dd | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Managed Ruleset | ...0a0c2f64 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #2 | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Managed Ruleset | ...545d163c | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #3 | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Managed Ruleset | ...212afcc9 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #4 | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Managed Ruleset | ...1867b12e | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #5 | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Managed Ruleset | ...9d9c073d | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #6 | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Managed Ruleset | ...48143645 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #7 | Block | N/A | Rule metadata description refined. Detection unchanged. |

For more information, refer to [WAF Managed Rules](https://developers.cloudflare.com/waf/managed-rules/).

## 2026-10-22


**WAF Release - 2026-10-22 - Emergency - Cloudflare Free Ruleset**

This emergency release updates the names and metadata of seven existing rules in the Cloudflare Free Ruleset to identify [CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618) and [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619). Detection logic and rule actions remain unchanged.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Free Ruleset | ...b5ccf32f | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Free Ruleset | ...bcd95984 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #2 | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Free Ruleset | ...82dab691 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #3 | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Free Ruleset | ...24b1a4c6 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #4 | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Free Ruleset | ...302ede46 | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #5 | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Free Ruleset | ...7975ce1b | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #6 | Block | N/A | Rule metadata description refined. Detection unchanged. |
| Cloudflare Free Ruleset | ...e8d613fa | N/A | PHP Remote Code Execution Attack ([CVE-2026-109618 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109618), [CVE-2026-109619 ↗︎](https://radar.cloudflare.com/zero-wire/cves/CVE-2026-109619)) #7 | Block | N/A | Rule metadata description refined. Detection unchanged. |

For more information, refer to [WAF Managed Rules](https://developers.cloudflare.com/waf/managed-rules/).

## 2026-10-21


**WAF Release - 2026-10-21 - Emergency - Cloudflare Managed Ruleset**

This emergency release adds seven rules to the Cloudflare Managed Ruleset to detect anomalous request patterns.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Managed Ruleset | ...c438d5dd | N/A | Generic Rules - Anomalous Execution - 1 | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...0a0c2f64 | N/A | Generic Rules - Anomalous Execution - 2 | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...545d163c | N/A | Generic Rules - Anomalous Execution - 3 | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...212afcc9 | N/A | Generic Rules - Anomalous Execution - 4 | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...1867b12e | N/A | Generic Rules - Anomalous Execution - 5 | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...9d9c073d | N/A | Generic Rules - Anomalous Execution - 6 | N/A | Block | This is a new detection. |
| Cloudflare Managed Ruleset | ...48143645 | N/A | Generic Rules - Anomalous Execution - 7 | N/A | Block | This is a new detection. |

For more information, refer to [WAF Managed Rules](https://developers.cloudflare.com/waf/managed-rules/).

## 2026-10-21


**WAF Release - 2026-10-21 - Emergency - Cloudflare Free Ruleset**

This emergency release adds seven rules to the Cloudflare Free Ruleset to block anomalous request patterns.

| Ruleset | Rule ID | Legacy Rule ID | Description | Previous Action | New Action | Comments |
| --- | --- | --- | --- | --- | --- | --- |
| Cloudflare Free Ruleset | ...b5ccf32f | N/A | Generic Rules - Anomalous Execution - 1 | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...bcd95984 | N/A | Generic Rules - Anomalous Execution - 2 | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...82dab691 | N/A | Generic Rules - Anomalous Execution - 3 | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...24b1a4c6 | N/A | Generic Rules - Anomalous Execution - 4 | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...302ede46 | N/A | Generic Rules - Anomalous Execution - 5 | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...7975ce1b | N/A | Generic Rules - Anomalous Execution - 6 | N/A | Block | This is a new detection. |
| Cloudflare Free Ruleset | ...e8d613fa | N/A | Generic Rules - Anomalous Execution - 7 | N/A | Block | This is a new detection. |

For more information, refer to [WAF Managed Rules](https://developers.cloudflare.com/waf/managed-rules/).

## 2026-10-21


**Response custom rules**

The response firewall can block responses before they reach visitors. Cloudflare turns on default protections for everyone, on every plan.

Every plan includes three response custom rules per zone. These rules run in the `http_response_firewall_custom` phase.

Rules support the `block`, `log`, and `execute` actions. You can include at most one `execute` rule within the three-rule allowance.

Response custom rules can combine request fields with response fields. For requests to `/api/` paths, this expression matches responses with status code `500`:

```txt
starts_with(http.request.uri.path, "/api/") and http.response.code eq 500
```

For background, refer to the [full transaction detection announcement ↗︎](https://blog.cloudflare.com/full-transaction-waf/).

For supported actions, fields, and limits, refer to [Response firewall](https://developers.cloudflare.com/waf/response-firewall/).

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/waf/change-log/changelog/#page","headline":"Changelog","description":"This release introduces new Microsoft HTTP.sys and Microsoft ASP.NET security advisory mapped rules in the Cloudflare Managed Ruleset and the Cloudflare Free Ruleset. It also renames an existing rule in each ruleset to identify CVE-2026-142748, with no change to its detection or action. Supplementary information around the security advisories covered is available through Zero Wire iis2bleed: HTTP.sys over-read leaks IIS web.config and, on some sites, leads to code execution and .NET Framework flaw lets unauthenticated attackers run code through ASP.NET applications.","url":"https://developers.cloudflare.com/waf/change-log/changelog/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
