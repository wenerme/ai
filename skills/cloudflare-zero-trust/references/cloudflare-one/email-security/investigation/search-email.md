---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Search email in Email Security.
title: Search email
image: https://developers.cloudflare.com/cloudflare-one/email-security/investigation/search-email/og.png?v=78636b2a6d399afb
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Search email

With Email security, you can use different screen criteria to search through your email, reclassify and move a certain volume of messages, find similar emails, and export messages.

## Screen criteria

Email security allows you to use popular, regular, and advanced screening criteria to search through your inbox. Advanced screening will give you the most in-depth investigation of your inbox.

To screen through your email traffic:

1. Log in to [Cloudflare One ↗︎](https://one.dash.cloudflare.com/).
2. Select **Email security**.
3. Select **Investigation**, then **Run new screen**.
4. Choose between **Popular**, **Regular**, and **Advanced** screen methods. Refer to the explanation below to learn what each method does.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Email Security: Read** permission.

To search messages, run [`cf email-security investigate list`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-investigate-list) with the criteria you want to match. For example, to find malicious messages from the last seven days:

```sh
cf email-security investigate list \
  --start 2026-01-01T00:00:00Z \
  --end 2026-01-08T00:00:00Z \
  --final-disposition MALICIOUS
```

Replace the timestamps with an ISO 8601 date range in UTC. If you omit `--start` and `--end`, the search covers the last 30 days. Common options include:

- `--query`: A keyword matched against the sender, recipient, subject, attachment names and hashes, and message ID, like a regular screen.
- `--final-disposition`: `MALICIOUS`, `SUSPICIOUS`, `SPOOF`, `SPAM`, `BULK`, or `NONE`.
- `--message-action`: `MOVED`, `QUARANTINE_RELEASED`, or `PREVIEW`. Use `MOVED` to find moved emails.
- `--sender`, `--recipient`, `--domain`, `--subject`, `--message-id`, `--alert-id`, and `--delivery-status`: Advanced screen criteria.
- `--detections-only`: Set to `true` to return only messages with a detection.

Results are paginated with a cursor. To get the next page, pass the `cursor` value from the `result_info:` line on standard error to `--cursor`. Each result includes the message `id`, which you need to view, move, or release the message.

The results will be displayed on a table. The table allows you to review and take action on the messages that match your chosen screening criteria.

### Popular screen

A popular screen allows you to view messages based on common pre-defined criteria.

To use a popular screen criteria:

1. Under **Method**, select **Popular screens**.
2. Select one of the following criteria:
   - **Moved emails**: View emails automatically or manually moved within the last seven days.
   - **Reclassified emails**: Emails that had their disposition reclassified within the last seven days.
   - **Malicious emails**: Emails assigned the malicious disposition within the last seven days.
   - **Spoof emails**: Emails assigned the spoof disposition within the last seven days.
   - **Suspicious emails**: Emails assigned the suspicious disposition within the last seven days.
   - **Spam emails**: Emails assigned to the spam disposition within the last seven days.
3. Select **Run screen**.

To modify your screening criteria, under **Active screen criteria**, select **Modify**.

### Regular screen

A regular screen allows you to investigate your inbox by inserting a term to screen across all criteria.

To use a regular screen criteria:

1. Under **Method**, select **Regular screen**.
2. Select a **Date range**.
3. Enter a keyword.
4. Select **Run screen**.

To include all emails as part of the search, enable **Include all mail**.

To modify your screening criteria, under **Active screen criteria**, select **Modify**.

To reset your screening criteria, select **Reset**.

### Advanced screen

The advanced screen criteria gives you the option to narrow message results based on specific criteria. The advanced screen has several options (such as keywords, subject keywords, sender domain, and more) to scan your inbox.

To use advanced screen criteria:

1. Under **Method**, select **Advanced screen**.
2. (Required) Select a date range.
3. (Optional) Fill in the other fields. All fields, except for Subject, must be filled with one value only.
4. Select **Run screen**.

To include all emails as part of the search, enable **Include all mail**.

To modify your screening criteria, under **Active screen criteria**, select **Modify**.

To reset your screening criteria, select **Reset**.

## Move messages

Moving messages allows you to move messages to a specific folder. You can move up to 1,000 messages at a time.

To move messages:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Email security**, and select **Investigation**.
2. On the Investigation page, select all the messages you want to move.
3. Select the **Action** dropdown, then select **Move**.
4. Select among one of the following folders:
   - **Inbox**: Move messages to the primary email folder.
   - **Junk email**: Move messages to the junk or spam folder.
   - **Trash**: Move messages to the trash or deleted items email folder.
   - **Soft delete (user recoverable)**: Move messages to the user's Deleted Items folder. This option is for Microsoft 365 only.
   - **Hard delete (admin recoverable)**: Delete messages from a user's inbox.
5. Select **Save**.

To move messages in bulk, select **Select all messages** > **Action** > **Move**.

These commands require an API token with **Cloud Email Security: Write** permission.

Caution

Moving messages changes users' mailboxes. Confirm the message IDs before you run the command.

1. [Search for the messages](#screen-criteria) with `cf email-security investigate list` and note the `id` of each message.
2. Move the messages with [`cf email-security investigate move`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-investigate-move):

   ```sh
   cf email-security investigate move \
     --ids <MESSAGE_ID_1> <MESSAGE_ID_2> \
     --destination JunkEmail
   ```

   `--destination` takes one of the following folders:
   - `Inbox`: **Inbox**
   - `JunkEmail`: **Junk email**
   - `DeletedItems`: **Trash**
   - `RecoverableItemsDeletions`: **Soft delete (user recoverable)**
   - `RecoverableItemsPurges`: **Hard delete (admin recoverable)**

To release quarantined messages, run `cf email-security investigate release --ids <MESSAGE_ID>`.

To move or release every message that matches a search, create a bulk action job with [`cf email-security bulk-actions create`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-bulk-actions-create). The job uses the same search criteria as `investigate list`, prefixed with `--search-params-`:

```sh
cf email-security bulk-actions create \
  --action MOVE \
  --destination JunkEmail \
  --search-params-start 2026-01-01T00:00:00Z \
  --search-params-end 2026-01-08T00:00:00Z \
  --search-params-sender attacker@example.com
```

Check the progress of the job with `cf email-security bulk-actions get <JOB_ID>`.

## Find similar emails

Each detection has an Email Detection Fingerprint (EDF) hash that Email security sends to the Search API to retrieve similar detections.

To find similar detection results:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Email security**, and select **Investigation**.
2. On the Investigation page, under **Your matching messages**, search for the **Similar emails** column.
3. Select the number of similar emails. Selecting the number will show you a list of similar emails.

## Export messages

With Email security, you can export messages to a CSV file.

To export messages:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Email security**, and select **Investigation**.
2. On the Investigation page, under **Your matching messages**, select **Export to CSV**.
3. Select **Export messages** on the pop-up message. You can export up to 500 messages from the dashboard. To export up to 1,000 matching messages, use the [API](https://developers.cloudflare.com/api/resources/email_security/subresources/investigate/methods/get/).

To export messages in bulk, select **Select all messages** > **Export to CSV**.

To export matching messages as JSON, run `cf email-security investigate list` with your search criteria and save the output to a file:

```sh
cf email-security investigate list \
  --start 2026-01-01T00:00:00Z \
  --end 2026-01-08T00:00:00Z \
  --per-page 1000 > messages.json
```

Each request returns up to 1,000 messages. `cf` does not export messages to CSV.

## Email status

Email security allows you to review the status and actions of each email.

To view status and actions for each email:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Email security**, and select **Investigation**.
2. On the Investigation page, select the three dots.
3. Selecting the three dots will show you the following options:

- If the email is quarantined:
  - **View details**: Refer to [Email details](#email-details) to learn more.
  - **View similar emails**: Find similar emails based on the `value_edf_hash` (Electronic Detection Fingerprint hash).
  - **Release**: Email security will no longer quarantine your chosen messages.
  - **Submit for review**: Choose the dispositions of your messages if they are incorrect. Refer to [Reclassify messages](#reclassify-messages) to learn more.
- If the email is not quarantined:
  - **View details**.
  - **View similar emails**.
  - **View submission detail**.
  - **[Move](https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/auto-moves/)** (only available if you authorized moves).
  - **[Submit for review](#reclassify-messages)**.

## Email details

Email security shows you the following email detail information:

- Details
- Action log
- Raw message
- Mail trace

### Details

Email security displays the following details:

1. **Threat type**: Threat type of the email, for example, [credential harvester](https://developers.cloudflare.com/cloudflare-one/email-security/reference/how-es-detects-phish/), and [IP-based spam](https://developers.cloudflare.com/cloudflare-one/email-security/reference/how-es-detects-phish/).
2. **Validation**: Email validation methods [SPF ↗︎](https://www.cloudflare.com/learning/dns/dns-records/dns-spf-record/), [DKIM ↗︎](https://www.cloudflare.com/learning/dns/dns-records/dns-dkim-record/), [DMARC ↗︎](https://www.cloudflare.com/learning/dns/dns-records/dns-dmarc-record/). The dashboard will display Pass if SPF, DKIM and DMARC checks have passed.
3. **Sender details**: Information include:
   - IP address
   - Registered domain
   - Autonomous sys number: This number identifies your [autonomous system (AS) ↗︎](https://www.cloudflare.com/en-gb/learning/network-layer/what-is-an-autonomous-system/).
   - Autonomous sys name: This name identifies your autonomous system (AS).
   - Country
4. **Links identified**: A list of malicious links identified by Email security. Refer to [Open links](#open-links) to open links in Security Center, Browser Isolation or an external tool of your choice.
5. **Attachments**: If an email has an attachment, the Cloudflare dashboard will display the filename, and the disposition assigned. You can open attachments in [Browser Isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/). Only PDF files are currently supported.
6. **Reasons for disposition**: Description of why the email was deemed as malicious, suspicious, or spam. The dashboard also displays [Cloudy summaries](https://developers.cloudflare.com/cloudflare-one/email-security/investigation/search-email/#cloudy-summaries).

#### Cloudy summaries

The Cloudflare dashboard uses [Cloudy](https://developers.cloudflare.com/fundamentals/reference/cloudy-ai-agent/) to explain why an email was classified as unwanted.

Cloudy analyzes the underlying detection code and generates a description of the specific detection logic that led to an email final disposition. Each summary provides a rating option that allows you to provide feedback to the Email security team. Cloudy summaries are only available for emails with a final [disposition](https://developers.cloudflare.com/cloudflare-one/email-security/reference/dispositions-and-attributes/#available-values).

**View all signatures** allows you to view all the detections that triggered on the email, including detections that did not determine the final disposition.

#### Open links

You can open links in Security Center or [Browser Isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/), or copy and paste the link so you can investigate content in external tools.

When you select a link in a suspicious email, you risk exposing your device and your company's network to malware, ransomware, and credential harvesting.

Browser Isolation eliminates any risk of your device being compromised by opening all web content from unverified or suspicious sources in a safe, disposable remote browser session hosted by Cloudflare.

To open links in Security Center:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com), go to **Email security** > **Investigation**.
2. Locate the message you want to open links for, select the three dots, then select **View details**.
3. Under **Details**, go to **Links identified**.
4. Locate the link you want to open, and select **Open in Security Center**.
5. You will be redirected to Investigate in the Cloudflare dashboard.
6. Select **Scan now**.
7. The dashboard will generate a report for your link.

To open links in Browser Isolation:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com), go to **Email security** > **Investigation**.
2. Locate the message you want to open links for, select the three dots, then select **View details**.
3. Under **Details**, go to **Links identified**.
4. Locate the link you want to open, and select **Open in Browser Isolation**.
5. The link will open in a separate window where you will be able to browse the content securely.

Alternatively, you can directly [open links in Browser Isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/setup/clientless-browser-isolation/#open-links-in-browser-isolation).

When you open a link from an email, Cloudflare will present you with a blue bar. This indicates that the page is isolated and that you are protected from any potential malicious content on that page.

Note

If you purchased Gateway and [Browser Isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/), you can perform more actions when opening links.

To open and investigate a link in an external tool:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com), go to **Email security** > **Investigation**.
2. Locate the message you want to open links for, select the three dots, then select **View details**.
3. Under **Details**, go to **Links identified**.
4. Locate the link you want to open, and select **Copy URL**.
5. Paste the link in your external tool.

Warning

You may encounter a `400 Bad Request` error after turning Clientless Web Isolation on.

To resolve this error, [generate a Cloudflare root certificate](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/user-side-certificates/#generate-a-cloudflare-root-certificate), then [activate and select it for inspection](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/user-side-certificates/#activate-a-root-certificate). The certificate must be **Available** and selected for inspection. With Regional Services configured, select the certificate for the active processing region.

### Action log

Action log allows you to review post-delivery actions performed on your selected message. The action log displays:

- **Date**: Date when the post-delivery action was performed.
- **Activity**: The activity taken on an email. For example, moving the email to the trash folder, releasing a quarantined email, and more.

### Raw message

Raw message allows you to view the raw details of the message. You can also choose to download the email message. To download the message, select **Download .EML**.

### Mail trace

Mail trace allows you to track the path your selected message took from the sender to the recipient. Mail trace displays:

- **Date**: The date and time when the mail was tracked.
- **Type**: An email can be inbound (email sent to you from another email), or outbound (emails sent from your email address).
- **Activity**: The activity taken on an email. For example, moving the email to the trash folder, releasing a quarantined email, and more.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/email-security/investigation/search-email/#page","headline":"Search email","description":"Search email in Email Security.","url":"https://developers.cloudflare.com/cloudflare-one/email-security/investigation/search-email/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/email-security/investigation/search-email/og.png?v=78636b2a6d399afb","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
