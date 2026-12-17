---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.ppio.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Retrieve model

> Get details for one LLM by model ID: title, description, creation time, context size, and price per million input and output tokens.

Retrieves a model instance, providing basic information about the model. This endpoint is compatible with the OpenAI API.

## Request Headers

**Content-Type** `string` *required*

Enum: `application/json`

**Authorization** `string` *required*

Bearer authentication format, for example: Bearer \{\{API Key}}.

## Path Parameters

**model** `string` *required*

The ID of the model to use for this request.

## Response

```json theme={null}
{
  "created": 1789024319,
  "id": "deepseek/deepseek-v4.1-flash",
  "object": "model",
  "input_token_price_per_m": 3000,
  "output_token_price_per_m": 12000,
  "title": "deepseek/deepseek-v4.1-flash",
  "description": "",
  "context_size": 1048576
}
```

**id** `string` *required*

The model identifier, which can be referenced in the API endpoints.

**created** `integer` *required*

The Unix timestamp (in seconds) when the model was created.

**object** `string` *required*

The object type, which is always "model".

**input\_token\_price\_per\_m** `integer` *required*

The price per million input tokens.

**output\_token\_price\_per\_m** `integer` *required*

The price per million output tokens.

**title** `string` *required*

The title of the model.

**description** `string` *required*

The description of the model.

**context\_size** `integer` *required*

The maximum context size of the model.


## Related topics

- [API Reference Overview](https://docs.ppio.ai/api-reference/introduction.md)
- [Introduction](https://docs.ppio.ai/api-reference/model-apis-introduction.md)
- [Get API Key Model Access Policy](https://docs.ppio.ai/api-reference/key-get-model-access-policy.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
