---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Submissions in Email Security.
title: Submissions
image: https://developers.cloudflare.com/cloudflare-one/email-security/submissions/og.png?v=83f22a41ca6ff958
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Submissions

Submitting messages allows you to choose the disposition of your messages if the disposition is incorrect. This helps improve Email security's detection accuracy and ensures proper handling of email threats.

## Submit messages for review

To submit a message for review:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Email security** and select **Investigation**.
2. On the **Investigation** page, under **Your matching messages**, select the message you want to reclassify.
3. Select the three dots, then select **Submit for review**.
4. Under **New disposition**, select among the following:
   - **Malicious**: Traffic invoked multiple phishing verdict triggers, met thresholds for bad behavior, and is associated with active campaigns.
   - **Spoof**: Traffic associated with phishing campaigns that is either non-compliant with your email authentication policies (SPF, DKIM, DMARC) or has mismatching Envelope From and `Header From` values.
   - **Spam**: Traffic associated with non-malicious, commercial campaigns.
   - **Bulk**: Traffic associated with [Graymail ↗︎](https://en.wikipedia.org/wiki/Graymail_%28email%29), that falls in between the definitions of `SPAM` and `SUSPICIOUS`. For example, a marketing email that intentionally obscures its unsubscribe link.
   - **Clean**: Traffic not associated with any phishing campaigns.
5. Select **Save**.

To submit messages in bulk, select **Select all messages** > **Action** > **Request submissions**.

To release messages in bulk, select **Select all messages** > **Action** > **Release**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Email Security: Write** permission.

1. [Search for the message](https://developers.cloudflare.com/cloudflare-one/email-security/investigation/search-email/#screen-criteria) with `cf email-security investigate list` and note its `alert_id`.
2. Create a JSON file that lists the messages to reclassify and the new disposition for each:

   *submissions.jsonjson*



   ```json
   [
   	{
   		"alert_id": "<ALERT_ID>",
   		"expected_disposition": "SPAM"
   	}
   ]
   ```

   Set `expected_disposition` to the **New disposition**: `MALICIOUS`, `SUSPICIOUS`, `SPOOF`, `SPAM`, `BULK`, or `NONE` for **Clean**.
3. Submit the messages with [`cf email-security submissions create`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-submissions-create):

   ```sh
   cf email-security submissions create \
     --type reclassification \
     --messages "$(cat submissions.json)"
   ```

To release quarantined messages, run `cf email-security investigate release --ids <MESSAGE_ID_1> <MESSAGE_ID_2>`.

## Upload EML files

Email security classifies certain emails as "Clean". If you disagree with the disposition, you can upload an EML file and reclassify the email.

On the **Investigation** page:

1. Go to the email marked as **Clean**.
2. Select the three dots > **Submit for review**.
3. Upload the EML file.
4. Select a new disposition.
5. Select **Save**.

## View submissions

Once you have submitted your messages, you can access those on **Submissions**.

To view submissions:

1. Log in to [Cloudflare One ↗︎](https://one.dash.cloudflare.com/).
2. Select **Email security** > **Submissions**.
3. Choose from the following submission types:
   - [**Team submissions**](https://developers.cloudflare.com/cloudflare-one/email-security/submissions/team-submissions/): View emails your security team submitted for submissions.
   - [**User submissions**](https://developers.cloudflare.com/cloudflare-one/email-security/submissions/user-submissions/): View emails your users submitted for submissions.
   - [**Invalid submissions**](https://developers.cloudflare.com/cloudflare-one/email-security/submissions/invalid-submissions/): View submissions that could not be processed.

To list your submissions, run [`cf email-security submissions list`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-submissions-list):

```sh
cf email-security submissions list
```

To list only team or user submissions, add `--type TEAM` or `--type USER`. `cf` does not list invalid submissions. To view invalid submissions, use the dashboard.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/email-security/submissions/#page","headline":"Submissions","description":"Submissions in Email Security.","url":"https://developers.cloudflare.com/cloudflare-one/email-security/submissions/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/email-security/submissions/og.png?v=83f22a41ca6ff958","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
