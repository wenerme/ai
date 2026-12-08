---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Impersonation registry in Email Security.
title: Impersonation registry
image: https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/impersonation-registry/og.png?v=cf4e8e1d2a3984a9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Impersonation registry

The impersonation registry contains combinations of emails of users who are likely to be impersonated. If there is an email that is on the impersonation registry not listed as an alternative email address, that email will be reported as potential [business email compromise (BEC) ↗︎](https://www.cloudflare.com/en-gb/learning/email-security/business-email-compromise-bec/).

Note

The impersonation registry should contain a list of users who are likely to be impersonated. Email security applies enhanced security to variations of registered email addresses for additional [Business Email Compromise (BEC) ↗︎](https://www.cloudflare.com/en-gb/learning/email-security/business-email-compromise-bec/) protection.

For easier tracking, the Email security team recommends syncing and structuring VIPs in groups, and avoid doing manual inputs of users.

To add a user to the impersonation registry:

1. Log in to [Cloudflare One ↗︎](https://one.dash.cloudflare.com/).
2. Select **Email security**.
3. Select **Settings** > **Impersonation registry** > **View**.
4. Select **Add a user**.
5. Select **Input method**: Choose between **Manual input**, **Upload manual list**, and **Select from existing directories**:
   - **Manual input**: Enter the following information:
     - **User info**: enter a valid **Display name**.
     - **User email**: Enter one of the following:
       - **Email address**: Enter all known email addresses, separated by a comma.
       - **Regular expressions**: Must be valid Java expressions.
   - **Upload manual list**: You can upload a file no larger than 150 KB containing all variables of potential emails. The file must contain `Display_Name` and `Email`, and the first row must be the header row. Refer to [CSV uploads](https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/impersonation-registry/#csv-uploads) for an example file.
   - **Select from existing directories**:
     - **Select directory**: Select your directory.
     - **Add users or groups**: Choose the users or groups you want to register.
6. Select **Save**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Email Security: Write** permission.

1. Add the user with [`cf email-security impersonation-registry create`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-impersonation-registry-create):

   ```sh
   cf email-security impersonation-registry create \
     --name "Jane Doe" \
     --email "jane.doe@example.com" \
     --is-email-regex false \
     --comments "CFO"
   ```

   - `--name`: The user's **Display name**.
   - `--email`: The user's email address, or a regular expression if `--is-email-regex` is `true`.
   - `--is-email-regex`: Set to `true` if `--email` is a Java regular expression. Required.
   - `--comments`: (Optional) A note about the entry.
2. Note the `id` in the output. You need it to edit or remove the user.

`cf` adds users manually, like **Manual input** in the dashboard. To register users or groups from an integrated directory, use the dashboard.

### CSV uploads

You can upload a file no larger than 150 KB containing all variables of potential emails. The file must contain `Display_Name` and `Email`, and the first row must be the header row.

An example file would look like this:

```txt
Display Name, Email
Star Phish, star@nophish.com
Phish Ee, phishee@nophish.com
```

## Edit users

Note

Administrators can edit the names and emails of users who belong to the Email security directory. Administrators from other integrated directories cannot edit the name and the primary emails of users.

To edit users from the Email security directory:

1. Select the user you want to edit.
2. Select the three dots > **Edit**.
3. Enter the **Display name**, **Email** and **Secondary email**.
4. Select **Save**.

To edit users from other integrations:

1. Select the user you want to edit.
2. Select the three dots > **Edit**.
3. Enter the **Secondary email**.
4. Select **Save**.

1) Find the ID of the user:

   ```sh
   cf email-security impersonation-registry list --search "<NAME_OR_EMAIL>"
   ```

2) Update the user with [`cf email-security impersonation-registry edit`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-impersonation-registry-edit). Pass only the options you want to change:

   ```sh
   cf email-security impersonation-registry edit <ENTRY_ID> \
     --name "Jane Q. Doe" \
     --email "jane.q.doe@example.com"
   ```

You can only edit users that belong to the Email security directory. `cf` does not support secondary email addresses. To add a secondary email, use the dashboard.

## Remove users

Note

Administrators can remove users who belong to the Email security directory from the **Impersonation registry**. Users who come from an integrated directory cannot be removed from the **Impersonation registry** directly.

To remove a user from an integrated directory:

1. Select **Directories** on the sidebar.
2. Select the directory where your user is allocated.
3. Select the **Users** tab.
4. Search for the user you want to remove.
5. Select the three dots > **Remove from registry**.

To remove a user from the impersonation registry:

1. Select the user you want to remove.
2. Select the three dots > **Remove from registry**.
3. Read the pop-up message, then select **Remove user**.

To remove multiple users at once from the impersonation registry:

1. Select all the users you want to remove.
2. Select **Action** > **Remove from registry**.
3. Read the pop-up message, then select **Remove users**.

To remove a user, run [`cf email-security impersonation-registry delete`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-impersonation-registry-delete):

```sh
cf email-security impersonation-registry delete <ENTRY_ID>
```

You can only remove users that belong to the Email security directory. To find an entry ID, run `cf email-security impersonation-registry list --search "<NAME_OR_EMAIL>"`.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/impersonation-registry/#page","headline":"Impersonation registry","description":"Impersonation registry in Email Security.","url":"https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/impersonation-registry/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/impersonation-registry/og.png?v=cf4e8e1d2a3984a9","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
