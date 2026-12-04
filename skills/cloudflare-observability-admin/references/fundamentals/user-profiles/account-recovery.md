---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Recover access to your Cloudflare user profile using device-cookie or billing verification after losing your 2FA device and backup codes.
title: Account recovery
image: https://developers.cloudflare.com/fundamentals/user-profiles/account-recovery/og.png?v=d7de906e0ed3f0f1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/fundamentals/llms.txt
> Use this file to discover all available pages before exploring further.

# Account recovery

If you lose access to your two-factor authentication (2FA) device, first try another configured method or a [backup code](https://developers.cloudflare.com/fundamentals/user-profiles/2fa/#use-a-backup-code). If neither is available, recover your user profile through [device-cookie verification](#recover-with-device-cookie-verification) or [email and billing verification](#recover-with-email-and-billing-verification).

Both methods require access to your sign-in email. If you cannot receive email there, use [login help ↗︎](https://dash.cloudflare.com/login-help).

## Recover with device-cookie verification

Use a device and browser that you previously used to sign in to Cloudflare. Cloudflare uses browser cookies to recognize the device.

1. On the **Cloudflare login** page, enter your sign-in email and password. [Go to **Cloudflare login** ↗](https://dash.cloudflare.com/login)
2. On the **Two-Factor Authentication** page, select **Try recovery** under **Lost all 2FA devices and backup codes?**.
3. Select **Begin recovery**.
4. Enter the temporary access code sent to your sign-in email and select **Verify email**.
5. Select **Verify device**.

Review time

If you see **Device verified**, Cloudflare emails instructions to regain access within three to five days. This review cannot be expedited.

If you see **Device verification failed**, try another previously used device or browser. A different IP address or cleared cookies can prevent recognition. Browsers, operating system updates, and anti-malware software may clear cookies automatically.

If Cloudflare still cannot verify your device, select **Request manual verification** on the **Device verification failed** page.

## Recover with email and billing verification

This method requires a sign-in email already verified in Cloudflare and a successful card or PayPal payment on your personal account. You do not need a recognized device.

Billing eligibility

You cannot use billing details from another account you joined, even with administrative or billing permissions. A paid plan is not required, but a saved payment method without a successful payment is insufficient.

If Cloudflare directs you to your account team, contact that team to continue recovery.

1. In the **Recovery center**, select **I have lost access to my 2FA device**. [Go to **Recovery center** ↗](https://dash.cloudflare.com/account-recovery)
2. Enter your sign-in email, complete the security check, and select **Continue**.
3. Check your inbox for the recovery email. Open its link or enter the verification code, then select **Verify code**.
4. If billing verification is available, enter the details of your most recent successful payment and select **Confirm details**.

Enter these details for your most recent successful payment:

| Field | What to enter |
| --- | --- |
| Most recent charge amount | The exact amount, in your billing currency. |
| Most recent charge date | The charge date in UTC, which may differ from the invoice issue date or your bank's posting date. |
| Card details | The last four digits and expiration date of the card used for that payment. |
| PayPal details | The PayPal payer email used for that payment. |

Use the payment method used for that charge, even if you have since replaced it. Cloudflare does not make a new verification charge.

### Wait for recovery to complete

After verification, Cloudflare schedules removal of your old 2FA methods. The default wait is 24 hours; your confirmation email includes the schedule. The old methods remain active until removal completes.

Wait for the completion email before signing in. Delivery or processing delays can extend the wait.

Unexpected recovery request

If you did not request recovery, use the cancellation link in the email. You do not need to sign in to cancel a pending request.

### Troubleshoot verification

- **No email:** Check your spam folder and sign-in address. For an existing request, use the original recovery email.
- **Expired code:** Request a new code from the verification screen. Resending replaces the previous code.
- **Billing mismatch:** Check the payment details before retrying. The form shows remaining attempts; too many failures temporarily block new recovery requests.

If recovery is unavailable or needs review, follow the instructions shown or use [login help ↗︎](https://dash.cloudflare.com/login-help).

## After recovery

Review your [2FA settings](https://developers.cloudflare.com/fundamentals/user-profiles/2fa/) and [generate and save backup codes](https://developers.cloudflare.com/fundamentals/user-profiles/2fa/#regenerate-backup-codes).

Billing recovery preserves existing email authentication and may enroll eligible profiles in email authentication. It does not reset your password or change your sign-in email.

For a forgotten password or sign-in email, use the [Recovery center ↗︎](https://dash.cloudflare.com/account-recovery).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/fundamentals/user-profiles/account-recovery/#page","headline":"Account recovery","description":"Recover access to your Cloudflare user profile using device-cookie or billing verification after losing your 2FA device and backup codes.","url":"https://developers.cloudflare.com/fundamentals/user-profiles/account-recovery/","inLanguage":"en","image":"https://developers.cloudflare.com/fundamentals/user-profiles/account-recovery/og.png?v=d7de906e0ed3f0f1","dateModified":"2026-12-04","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
