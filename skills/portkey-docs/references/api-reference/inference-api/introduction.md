---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.portkey.ai/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Introduction

> This documentation provides detailed information about the various ways you can access and interact with Portkey - **a robust AI gateway** designed to simplify and enhance your experience with Large Language Models (LLMs) like OpenAI's GPT models. 

Whether you're integrating directly with OpenAI, using a framework like Langchain or LlamaIndex, or building standalone applications, Portkey offers a flexible, secure, and efficient way to manage and deploy AI-powered features.

## 3 Ways to Integrate Portkey

Portkey can be accessed through three primary methods, each catering to different use cases and integration requirements:

### 1. Portkey SDKs (Python and JavaScript)

**Ideal for:** standalone applications or when you're not already using the OpenAI integration. The SDKs are also highly recommended for seamless integration with frameworks like Langchain and LlamaIndex.

The Portkey SDKs are available in Python and JavaScript, designed to provide a streamlined, code-first approach to integrating LLMs into your applications.

#### Installing the SDK

Choose the SDK that matches your development environment:

> [tab] NodeJS
>
> ```sh theme={"system"}
> npm install portkey-ai
> ```

> [tab] Python
>
> ```sh theme={"system"}
> pip install portkey_ai
> ```

#### Usage

Once installed, you can use the SDK to make calls to LLMs, manage prompts, handle keys, and more, all through a simple and intuitive API.

### 2. OpenAI SDK through the Portkey Gateway

**Ideal for:** if you're currently utilizing OpenAI's Python or Node.js SDKs. By changing the base URL and adding Portkey-specific headers, you can quickly integrate Portkey's features into your existing setup.

Learn more [here](https://docs.portkey.ai/docs/integrations/llms/openai.md).

### 3. REST API

**Ideal for:** applications that prefer RESTful services. The base URL for all REST API requests is `https://api.portkey.ai/v1`, with an [authentication](authentication.md) header.

Learn more [here](chat.md).

***

> [card] [Portkey is now PRISMA AIRS AI Gateway. See it in action.](https://www.paloaltonetworks.in/ai-security/ai-gateway?utm_source=portkey\&utm_medium=referral\&utm_campaign=prisma_airs\&utm_content=docs_nav#contact)
>
> Contact Us


## Related topics

- [Introduction](https://docs.portkey.ai/docs/api-reference/admin-api/introduction.md)
- [1. Introduction](https://docs.portkey.ai/docs/guides/whitepapers/optimizing-llm-costs/introduction.md)
- [Introduction to GPT-4o](https://docs.portkey.ai/docs/guides/integrations/introduction-to-gpt-4o.md)
- [Building an LLM-as-a-Judge System for AI (Customer Support) Agent](https://docs.portkey.ai/docs/guides/prompts/llm-as-a-judge.md)
- [Agno AI](https://docs.portkey.ai/docs/integrations/agents/agno-ai.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
