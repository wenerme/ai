---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Reference information for Rules in Zero Trust analytics.
title: Rules
image: https://developers.cloudflare.com/cloudflare-one/insights/dex/rules/og.png?v=f177e975223ef593
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Rules

DEX rules allow you to create and manage testing policies for targeted user groups within your [fleet](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/) (all devices with the Cloudflare One Client installed and connected to your Zero Trust organization). After creating a rule, you can use it to define the scope of a [test](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/) to specific groups such as departments (like finance or sales), devices, and/or users. You can apply and reuse rules on your desired tests.

Use DEX rules to scope a test to a specific group within your fleet for more precise problem detection and resolution.

## Create a rule

To create a rule:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Insights** > **Digital experience**.
2. Select the **Rules** tab.
3. Select **Add a rule**.
4. Give your rule a name and build your desired expressions.
5. Select **Create rule** to finalize your rule.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloudflare DEX Write** permission.

To create a rule, run [`cf zero-trust dex rules create`](https://developers.cloudflare.com/cloudflare-one/insights/dex/cli-commands/#cf-zero-trust-dex-rules-create) and pass the rule expression with `--match`:

```sh
cf zero-trust dex rules create \
  --name "Finance team" \
  --description "Devices used by the finance department" \
  --match 'any(identity.groups.name[*] in {"finance"})'
```

`--match` takes the same expression that the dashboard builds from [selectors](#selectors). For example:

| Rule scope | `--match` expression |
| --- | --- |
| Specific users | `identity.email in {"user1@example.com" "user2@example.com"}` |
| Members of an identity group | `any(identity.groups.name[*] in {"finance"})` |
| macOS and Windows devices | `os.name in {"macos" "windows"}` |

To get the expression for a rule that was built in the dashboard, run `cf zero-trust dex rules get <RULE_ID>` and copy the `match` field. Note the `id` in the output to [add the rule to a test](#add-a-rule-to-a-test).

### Selectors

Selectors are required categories in a DEX rule expression that define a group within a fleet. The selector(s) you have defined in a rule will determine which group a test will impact.

Review the available selectors and their scope in the following list.

| Selector | Description |
| --- | --- |
| **User email** | For specifying [user emails](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/#user-email). |
| **User group emails** | For specifying [group emails](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/#user-group-email). |
| **User group IDs** | For specifying [group IDs](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/#user-group-ids). |
| **User group names** | For specifying a [group name](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/#user-group-names). |
| **Operating systems** | For specifying operating systems. |
| **Operating system version** | For specifying an operating system version (use Operator `in`) or versions (use Operator `is`). |
| **Managed network** | For specifying users accessing the network from the office (managed network) compared to those accessing remotely. |
| **SAML attributes** | For specifying a value from the [SAML Attribute Assertion](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/#saml-attributes). |
| **Colos** | For specifying a Cloudflare data center (colocation) that users are connected to. |

## Add a rule to a test

After you have created a rule, you can add it to a test. If you do not add a rule to a test, the test will run on your entire device fleet.

To add a rule to a test:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Insights** > **Digital experience**.
2. Select the **Tests** tab.
3. Choose an existing test and select **Edit**, or select **Add a test** to make a new test.
4. Under **Select DEX rules**, select the rule you would like to apply.
5. Select **Save test** for an existing rule or **Add rule** for the new test.

[`cf zero-trust dex tests update`](https://developers.cloudflare.com/cloudflare-one/insights/dex/cli-commands/#cf-zero-trust-dex-tests-update) replaces the whole test, so you must pass the test's current settings along with the rules you want to apply.

1. Get the current settings of the test:

   ```sh
   cf zero-trust dex tests get <TEST_ID>
   ```

2. Update the test with the same `name`, `data`, `interval`, and `enabled` values, and list the rules to apply in `--target-policies`:

   ```sh
   cf zero-trust dex tests update <TEST_ID> \
     --name "Internal Jira" \
     --data-kind http \
     --data-method GET \
     --data-host https://jira.example.com \
     --interval 0h30m0s \
     --enabled true \
     --target-policies '[{"id":"<RULE_ID>"}]'
   ```

   `--target-policies` replaces the rules on the test. To keep existing rules, include their IDs in the array. To remove all rules so the test runs on your entire fleet, pass `--target-policies '[]'`. If you omit `--target-policies`, the existing rules are kept.

To create a new test with a rule, pass `--target-policies` to `cf zero-trust dex tests create`. For an example, refer to [Create an HTTP test](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/http/#create-a-test).

Note

It may take up to 10 minutes for newly updated settings to propagate to devices.

To view which tests a rule is being applied to:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Insights** > **Digital experience**.
2. Select the **Rules** tab.
3. Choose a rule and select **Edit**.
4. Select the **DEX tests** tab and review the list of tests that include your selected rule.

Get the rule and review the `targeted_tests` array in the output:

```sh
cf zero-trust dex rules get <RULE_ID>
```

To find a rule ID by name, run `cf zero-trust dex rules list --page 1 --per-page 50 --name "<RULE_NAME>"`.

## Create a test using a rule

You can create a new test from the [DEX test dashboard as described above](https://developers.cloudflare.com/cloudflare-one/insights/dex/rules/#add-a-rule-to-a-test) or directly from the DEX rules dashboard.

To create a new test using a rule from DEX rules:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Insights** > **Digital experience**.
2. Select the **Rules** tab.
3. Select a rule and select **Edit**.
4. Select the **DEX tests** tab.
5. You will be able to review all the tests that currently include this rule. To create a new test, select **Create a test using this rule**.
6. Enter all required information, making sure that the box next to your rule name is checked.
7. Select **Add test**.

## Related resources

- [DEX HTTP test](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/http/) - Assess the accessibility of a web application.
- [DEX Traceroute test](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/traceroute/) - Measure the network path of an IP packet from an end-user device to a server.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/insights/dex/rules/#page","headline":"Rules","description":"Reference information for Rules in Zero Trust analytics.","url":"https://developers.cloudflare.com/cloudflare-one/insights/dex/rules/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/insights/dex/rules/og.png?v=f177e975223ef593","dateModified":"2026-12-04","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["SAML"]}
```
