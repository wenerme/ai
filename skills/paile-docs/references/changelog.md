---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.ppio.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Changelog

> Release notes for PPIO Model API, PPIO Sandbox and the platform: one dated entry per release, with tag filters, an RSS feed and links to the full updates.

Each changelog entry summarizes one release, with a link to the full update. Filter the entries by tag, or subscribe to them through the RSS feed. A later change to something an entry announced, such as a new retirement date, is published as a new entry. Models scheduled for retirement are listed on [Model lifecycle](https://docs.ppio.ai/model-api/lifecycle.md), each with its replacement.

**2026.11.0**

November 30, 2026

* PPIO Sandbox is available, with Python and Node.js SDKs and a CLI.
* A paused sandbox keeps its files and memory, including running processes.
* Templates and snapshots let a new sandbox start with the setup work already done. Snapshots are available only in some regions.

[Read the full update →](https://docs.ppio.ai/changelog/2026-11-0.md)


## Related topics

- [2026.11.0](https://docs.ppio.ai/changelog/2026-11-0.md)
- [Overview](https://docs.ppio.ai/index.md)
- [Model lifecycle](https://docs.ppio.ai/model-api/lifecycle.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
