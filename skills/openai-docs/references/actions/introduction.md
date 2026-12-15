# GPT Actions

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

GPT Actions let custom GPTs call external APIs. The standard retirement date for custom GPTs was December 11, 2026. Check the [retirement FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq) for the date that applies to your account or workspace.

## Replace a GPT Action

Custom actions don't transfer when you migrate a GPT to a plugin. Check whether an existing app can perform the same task. If none can and your account or workspace supports custom integrations, [define a tool on an MCP server](https://developers.openai.com/plugins/build/mcp-server#define-tools-from-user-goals) and [test it in ChatGPT](https://developers.openai.com/plugins/deploy/connect-chatgpt#test-an-mcp-server-optional) before you switch.

## How GPT Actions work

A custom GPT uses [function calling](https://developers.openai.com/api/docs/guides/function-calling.md) to choose an operation and supply its arguments. The action calls your API to [retrieve data](https://developers.openai.com/api/docs/actions/data-retrieval.md) or make a change, such as creating a support ticket.

## Simplified example

In the [weather example](https://developers.openai.com/api/docs/actions/getting-started.md#weathergov-example), a user asks what to pack for a trip to Washington, DC. The GPT makes two requests to `api.weather.gov`.

First, it sends the latitude and longitude to `/points/{latitude},{longitude}`.

```json
{
  "latitude": 38.9072,
  "longitude": -77.0369
}
```

If the `properties.forecast` URL in the response ends in `/gridpoints/LWX/97,71/forecast`, the GPT calls `getGridpointForecast` with these arguments.

```json
{
  "office": "LWX",
  "gridX": 97,
  "gridY": 71
}
```

## Get started on building

If you can still edit an existing GPT that you haven't migrated, [test the weather example](https://developers.openai.com/api/docs/actions/getting-started.md) or check the [Actions library](https://developers.openai.com/api/docs/actions/actions-library.md). To use the same API in a plugin, [replace the action](#replace-a-gpt-action).

## Additional information

- Familiarize yourself with our [GPT policies](https://openai.com/policies/usage-policies#:~:text=or%20educational%20purposes.-,Building%20with%20ChatGPT,-Shared%20GPTs%20allow)
- Check out the [GPT data privacy FAQs](https://help.openai.com/en/articles/8554402-gpts-data-privacy-faqs)
- Find answers to [common GPT questions](https://help.openai.com/en/articles/8554407-gpts-faq)