---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use Command Code with Cloudflare projects, Cloudflare Skills, the Cloudflare MCP servers, and the Cloudflare CLI from your terminal.
title: Command Code + Cloudflare
image: https://developers.cloudflare.com/agent-setup/command-code/og.png?v=c491d96cb16733a4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/agent-setup/llms.txt
> Use this file to discover all available pages before exploring further.

[All agents](https://developers.cloudflare.com/agent-setup/)

![](https://developers.cloudflare.com/icons/agents/command-code/light.svg)![](https://developers.cloudflare.com/icons/agents/command-code/dark.svg)

Command Code

# Command Code + Cloudflare

Command Code is one of the most used coding agents for open models. It automatically learns your coding taste and self-improves as you work.

TerminalStandaloneCloudExtension

[Cloudflare Skills](https://github.com/cloudflare/skills)· [Cloudflare Code Mode API MCP](https://github.com/cloudflare/mcp)· [Cloudflare Domain Specific MCPs](https://github.com/cloudflare/mcp-server-cloudflare)· [CLI](https://commandcode.ai/docs/reference/cli)· [Command Code Docs](https://commandcode.ai/docs)

## Quick start

1. **Install Command Code**

   Install [Command Code ↗︎](https://commandcode.ai). For the full walkthrough, refer to the [Command Code quickstart ↗︎](https://commandcode.ai/docs/quickstart).

   ```sh
   npm i -g command-code@latest
   ```

   This installs the `command-code` CLI, with the alias `cmd`. On Windows, the alias is `cmdc`. For the full list of models you can run, refer to [Available Models ↗︎](https://commandcode.ai/docs/reference/cli/models).
2. **Open your Cloudflare project**

   Change into the directory that contains your Cloudflare project, where `cloudflare.config.ts` or `wrangler.jsonc` lives (if either exists):

   ```sh
   cd my-worker
   ```

3. **Install Cloudflare Skills**

   ```sh
   cmd skills add https://github.com/cloudflare/skills
   ```

   This installs the Cloudflare Skills into `.commandcode/skills/`, including `cf-cli`, `workers-best-practices`, `durable-objects`, and `agents-sdk`. Pass `--skill <name>` to install a single skill, or `--global` to install into `~/.commandcode/skills/` for every project. For more information, refer to [Command Code Skills ↗︎](https://commandcode.ai/docs/skills).
4. **Add the Cloudflare MCP server**

   ```sh
   cmd mcp add --transport http cloudflare https://mcp.cloudflare.com/mcp
   ```

   Complete the OAuth flow in your browser when Command Code prompts you, then choose the permissions to grant. For scopes, transports, and per-project configuration, refer to [Command Code MCP ↗︎](https://commandcode.ai/docs/mcp).
5. **Start a session and try a prompt**

   ```sh
   cmd
   ```

   Ask Command Code to investigate a task, make changes, and run the relevant tests. Review its diffs and command output before keeping changes.

   For example:

   ```txt
   Create a RAG pipeline using Vectorize and Workers AI to answer questions over my documentation.
   ```

## Cloudflare platform access

Expand any section to learn more.

<details>

<summary>Cloudflare Skills

</summary>

Persistent platform context that teaches the agent how Cloudflare works.

Skills are instructions the agent loads on demand. The <a href="https://github.com/cloudflare/skills">cloudflare/skills</a> bundle covers every layer of the platform — so the agent knows your conventions without you re-explaining them.

- agents-sdkBuild, debug, or review Cloudflare Agents SDK applications using the agents package.
- artifactsBuild, debug, or review code that uses Cloudflare Artifacts, Git-compatible versioned storage, from Workers, the REST API, or Git clients. Use for the env.ARTIFACTS binding, creating, forking, or importing repositories, repo-scoped tokens, and pushing commits from a Worker.
- basinBuild and troubleshoot Cloudflare Basin analytics workflows with Basin Pipelines, Basin Catalog, and Basin SQL. Use for streaming data into R2 Iceberg tables, managing catalogs, or querying those tables; also use for requests using the former Data Platform, Pipelines, R2 Data Catalog, or R2 SQL names.
- cf-cliCloudflare's official cf CLI (1.0, generally available) — the recommended default CLI for all new and existing Cloudflare projects. Use for finding and running Cloudflare commands from the terminal — sign-in and profiles, cf cli search, cf schema, cf docs search, cf init/dev/build/deploy, migrating Wrangler projects with cf migrate, resource commands for DNS, zones, D1, KV, and R2 — and for choosing between cf and Wrangler in a project.
- cloudflareDiscover and choose Cloudflare products for apps, APIs, AI agents, storage, networking, and security. Use for architecture and product selection, including when the user describes a need without naming a Cloudflare product; then find the relevant skill or documentation. Also use when a Cloudflare-proxied site shows a Cloudflare error page, a \`52x\` status, a 1xxx error code, or a Cloudflare \`403\`, to decide whether to fix Cloudflare configuration or the origin.
- cloudflare-app-bootstrapGet a Cloudflare Workers app to a working local request by connecting its bindings, secrets, and initial data, then verifying real application behavior. Use for app setup or onboarding after the project exists; use frameworks-on-cloudflare or cf-cli to create or configure the project, and wrangler or cf-cli for isolated commands.
- cloudflare-email-serviceImplement or troubleshoot Cloudflare Email Sending and Email Routing integrations and their delivery configuration.
- cloudflare-oneDesign, configure, troubleshoot, or review Cloudflare One Zero Trust and SASE deployments. Use cloudflare-one-migrations for migration planning from other vendors. Also use when an agent, script, crawler, or other non-browser client needs to reach a webpage or API protected by Cloudflare Access.
- cloudflare-one-migrationsAssess and plan migrations from existing VPN, SWG, or SASE platforms to Cloudflare One, including policy mapping, parity gaps, and rollout.
- durable-objectsBuild, debug, or review Cloudflare Durable Objects code for persistent state and coordination.
- flagshipBuild, debug, or review code that uses Cloudflare Flagship feature flags from Workers, OpenFeature SDKs, the evaluation API, or Wrangler. Use for the Flagship binding, targeting rules, percentage rollouts and A/B splits, kill switches, local flag stores, and flag-related API tokens.
- frameworks-on-cloudflareBuild, migrate, and deploy web-framework applications on Cloudflare Workers. Use when a framework project such as Astro, SvelteKit, React Router, TanStack Start, Nuxt, Hono, or a React or Vue SPA targets Cloudflare, or when a framework repository contains Workers deployment configuration.
- gateway-workersBuild, debug, or review Cloudflare Workers invoked by the Forward action in Gateway HTTP policies, including the GatewayMiddleware entrypoint, Gateway types, context, and continuation.
- k2Build and troubleshoot Cloudflare K2 or K2 Streams durable logs. Use for stream setup, producing from Workers or HTTP, configuring retention and inputs, and consuming through subscriptions.
- nextjs-on-cloudflareBuild, migrate, and deploy Next.js apps on Cloudflare Workers with vinext. Use when starting a Next.js project on Cloudflare, moving an existing app to Workers, choosing between vinext and OpenNext, or setting up vinext for Workers. For setup, migration, or deployment, install vinext's upstream skills with \`npx skills add cloudflare/vinext\` if missing, then read and follow the applicable skill and docs.
- programmable-flow-protectionWrite, verify, test, debug, review, or deploy Cloudflare Programmable Flow Protection (PFP) programs, C compiled to eBPF that passes or drops UDP packets for Magic Transit. Use for \`cf\_ebpf\_main\`, pfp-tools, pfp-verifier errors, PCAP debugging, PFP rules, state, challenges, and parameter maps, and for custom UDP protocols, such as gaming or VoIP, that must survive spoofed floods.
- sandbox-migrate-to-nextMigrate Cloudflare Sandbox apps from stable @cloudflare/sandbox to @cloudflare/sandbox@next (SDK 1.0 preview). Use sandbox-next for apps already on the preview.
- sandbox-nextBuild or maintain Cloudflare Sandbox apps on @cloudflare/sandbox@next (SDK 1.0 preview). Use sandbox-migrate-to-next when porting a stable app.
- sandbox-stableBuild or maintain Cloudflare Sandbox apps on the stable @cloudflare/sandbox package. Use sandbox-next for preview apps and sandbox-migrate-to-next for stable-to-preview migrations.
- turnstile-spinSet up, repair, or migrate to Cloudflare Turnstile bot verification in an existing frontend and backend, including server-side Siteverify.
- web-perfAudit, diagnose, or optimize website loading and interaction performance, Core Web Vitals, and Lighthouse performance scores.
- workers-best-practicesCloudflare Workers best practices for production applications. Use when writing, reviewing, or configuring Workers.
- workers-developmentRun, inspect, and debug Cloudflare Workers during local development with cf dev, wrangler dev, or the Cloudflare Vite plugin, using Local Explorer to read and seed binding data and query local traces and logs. Also routes production debugging to Workers observability. Use for debugging requests whether or not the project uses Wrangler.
- workers-profilingProfile or debug CPU usage and memory allocation in deployed Cloudflare Workers and Durable Objects. Then use this information to optimize your code.
- wranglerRun or troubleshoot Wrangler CLI commands in existing projects that still have a wrangler.jsonc, wrangler.json, or wrangler.toml file, including local development, Previews, deployment, and resource management. Cloudflare CLI (cf) 1.0 is the recommended default for all new applications, and existing Wrangler projects are advised to attempt migrating to cf with cf migrate.

</details>

<details>

<summary>MCP servers

</summary>

Live access to the Cloudflare API, docs, and observability.

MCP servers provide typed tools to call into Cloudflare at runtime. There are two options: <a href="https://blog.cloudflare.com/code-mode-mcp/">Code Mode</a> — a single server that covers the entire Cloudflare API (2,500+ endpoints in \~1,000 tokens) — or a set of focused, domain-specific servers hosted in the <a href="https://github.com/cloudflare/mcp-server-cloudflare">cloudflare/mcp-server-cloudflare</a> repo. The full catalog is also in the <a href="https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/">MCP servers for Cloudflare</a> docs.

- Cloudflare API MCP Servercode modeBest when you want broad access across Cloudflare's APIs through code executionhttps://mcp.cloudflare.com/mcp
- Browser Run serverFetch web pages, convert them to markdown and take screenshotshttps://browser.mcp.cloudflare.com/mcp
- Cloudflare Blog serverSearch and read posts from the Cloudflare Bloghttps://blog.mcp.cloudflare.com/mcp
- Cloudflare One CASB serverQuickly identify any security misconfigurations for SaaS applications to safeguard users &amp; datahttps://casb.mcp.cloudflare.com/mcp
- Container serverSpin up a sandbox development environmenthttps://containers.mcp.cloudflare.com/mcp
- Demo Day serverDemonstrate a minimal Cloudflare MCP serverhttps://demo-day.mcp.cloudflare.com/mcp
- Digital Experience Monitoring serverGet quick insight on critical applications for your organizationhttps://dex.mcp.cloudflare.com/mcp
- Documentation serverGet up-to-date reference information on Cloudflarehttps://docs.mcp.cloudflare.com/mcp

</details>

<details>

<summary>Cloudflare CLI

</summary>

Local development, deploys, and commands across the Cloudflare API.

Use the <a href="https://developers.cloudflare.com/cf/">Cloudflare CLI</a> (<code>cf</code>) for local development, deploys, and resource commands like <code>cf d1 migrations apply</code> or <code>cf observability tail</code>. It covers the public Cloudflare API and prints JSON output. Install it with <code>npm install -g cf</code>, then follow <a href="https://developers.cloudflare.com/cf/agents/">Use cf with coding agents</a>. The bundled <code>cf-cli</code> Skill teaches the agent when to reach for it.

Existing Wrangler projects

Projects with a <code>wrangler.jsonc</code> or <code>wrangler.toml</code> file can keep using <a href="https://developers.cloudflare.com/workers/wrangler/">Wrangler</a>, or move to <code>cf</code> with <a href="https://developers.cloudflare.com/cf/wrangler/migrate/">Migrate a Wrangler project</a>.

</details>

<details>

<summary>Agent-friendly docs

</summary>

Token-efficient references optimized for agents.

Append <code>/index.md</code> to any Cloudflare docs URL for a clean markdown version. Every top-level product section also has its own <code>llms.txt</code> — a page index sized for a single context window. A few useful ones:

- <a href="https://developers.cloudflare.com/llms.txt">developers.cloudflare.com/llms.txt</a> — directory of every Cloudflare product.
- <a href="https://developers.cloudflare.com/workers/llms.txt">developers.cloudflare.com/workers/llms.txt</a>
- <a href="https://developers.cloudflare.com/agents/llms.txt">developers.cloudflare.com/agents/llms.txt</a>
- <a href="https://developers.cloudflare.com/r2/llms.txt">developers.cloudflare.com/r2/llms.txt</a>
- <a href="https://developers.cloudflare.com/d1/llms.txt">developers.cloudflare.com/d1/llms.txt</a>

For a full overview of how these docs are structured for agents, refer to the <a href="https://developers.cloudflare.com/docs-for-agents/">Docs for Agents guide</a>.

</details>

## Example prompts

```txt
Deploy a globally distributed REST API on Workers with automatic scaling and zero cold starts.
```

```txt
Add bot protection and rate limiting to my login and checkout endpoints.
```

```txt
Check my Workers deployment logs for errors and suggest fixes.
```

```txt
Add a cron trigger to my Worker that processes a job queue every hour.
```

```txt
Set up WAF rules to block SQL injection and XSS attacks on my application.
```

## Tips

- Install Cloudflare Skills first. They give Command Code persistent Cloudflare knowledge without spending tokens on tool schemas, so reach for them before adding MCP servers.
- `cmd skills add` writes to `.commandcode/skills/` for the current project. Add `--global` to install into `~/.commandcode/skills/` and make the skills available everywhere.
- The MCP server is saved to your local config by default. Optionally, add `--scope project` to save it to `.mcp.json` instead and share it with your team.
- Use the Cloudflare API MCP server for account resources and domain-specific servers for focused workflows.
- Record project conventions in `AGENTS.md` so they carry across sessions. Refer to [Memory ↗︎](https://commandcode.ai/docs/memory) for where Command Code reads and writes them.

## FAQ

<details>

<summary>Should I use Skills, the MCP server, a CLI, or all of them?

</summary>

All three, and start with Skills. Skills give Command Code persistent Cloudflare expertise: when to reach for Durable Objects over KV, how to structure a Workers project, and when to call the CLI instead of the API. The Cloudflare API MCP server handles account operations, such as DNS, WAF, R2, and Zero Trust. The <a href="https://developers.cloudflare.com/cf/">Cloudflare CLI</a> (<code>cf</code>) handles local development, deployments, migrations, and commands across the Cloudflare API. Command Code runs local shell commands, so it can call <code>cf</code> directly.

</details>

<details>

<summary>How do I give Command Code access to my Cloudflare account?

</summary>

Run <code>cmd mcp add --transport http cloudflare https://mcp.cloudflare.com/mcp</code>. When Command Code prompts you, complete the OAuth flow in your browser and choose the permissions to grant.

</details>

<details>

<summary>Where does cmd skills add install the Cloudflare Skills?

</summary>

Into <code>.commandcode/skills/</code> for the current project, or <code>~/.commandcode/skills/</code> when you pass <code>--global</code>. Run <code>cmd skills list</code> to confirm what is installed.

</details>

<details>

<summary>What does Code Mode mean for MCP?

</summary>

Code Mode is how the Cloudflare API MCP server fits all 2,500+ API endpoints into about 1,000 tokens. Instead of exposing every endpoint as a separate tool, it exposes <code>search()</code> and <code>execute()</code>. Command Code writes JavaScript to call them. For more information, refer to <a href="https://blog.cloudflare.com/code-mode-mcp/">Code Mode ↗︎</a>.

</details>

<details>

<summary>Which models can I use with Command Code?

</summary>

Command Code works with models from Anthropic, OpenAI, Moonshot, DeepSeek, Z.ai, Alibaba, MiniMax, and others. Run <code>cmd --list-models</code> to see what is available to you, or <code>/model</code> to switch inside a session. For the current list, refer to <a href="https://commandcode.ai/docs/reference/cli/models">Available Models ↗︎</a>.

</details>

<details>

<summary>How does Command Code learn my coding style?

</summary>

Through Taste. Every accept, reject, and edit becomes a signal, and the learned preferences are stored in taste packages that you can share across projects and with your team. For more information, refer to <a href="https://commandcode.ai/docs/taste">Taste ↗︎</a>.

</details>

<details>

<summary>Can I run Command Code in CI against my Workers project?

</summary>

Yes. Headless mode runs Command Code non-interactively, so it can lint, test, or deploy a Worker from a pipeline. For more information, refer to <a href="https://commandcode.ai/docs/headless">Headless Mode ↗︎</a>.

</details>

<details>

<summary>Is Command Code open source?

</summary>

No. Command Code is a commercial product with a subscription plan. For details, refer to <a href="https://commandcode.ai/docs/resources/pricing-limits">Pricing and Limits ↗︎</a>.

</details>

## Troubleshooting

<details>

<summary>MCP server not connecting

</summary>

Run <code>cmd mcp list</code> to check the server status. Confirm that the server URL is <code>https://mcp.cloudflare.com/mcp</code> and that you passed <code>--transport http</code>. Remove the server with <code>cmd mcp remove cloudflare</code> and add it again.

</details>

<details>

<summary>Getting outdated information about Cloudflare products

</summary>

Point Command Code to <a href="https://developers.cloudflare.com/llms.txt">developers.cloudflare.com/llms.txt</a> for a directory of all products, or <code>developers.cloudflare.com/&lt;product&gt;/llms.txt</code> for a product-specific index.

</details>

<details>

<summary>MCP server authentication fails

</summary>

Remove and re-add the MCP server. When Command Code prompts you, complete the OAuth flow in your browser.

</details>

## Build agents on Cloudflare

Cloudflare is not just a deploy target for agents, it is a full stack for building your own.

[Agents SDK Stateful AI agents with state, scheduling, RPC, email, streaming chat — and the Code Mode SDK for token-efficient tool use.Learn more](https://developers.cloudflare.com/agents/) [Build an MCP server Ship a remote MCP server on Workers with OAuth, durable state, and streamable HTTP transport.Learn more](https://developers.cloudflare.com/agents/model-context-protocol/) [Workers AI Run open-source LLMs, embedding models, and image models at the edge. Use it as your agent's model provider.Learn more](https://developers.cloudflare.com/workers-ai/) [Worker Loader Load user-generated code into isolated Workers on demand. The secure sandbox behind Code Mode.Learn more](https://developers.cloudflare.com/workers/runtime-apis/bindings/worker-loader/)

## Other agents

[![](https://developers.cloudflare.com/icons/agents/claude/light.svg)![](https://developers.cloudflare.com/icons/agents/claude/dark.svg) Anthropic<h3>Claude Code</h3>Terminal-based coding agent that understands your codebase, runs commands, edits files, and manages git. Made by Anthropic.View guide](https://developers.cloudflare.com/agent-setup/claude-code/) [![](https://developers.cloudflare.com/icons/agents/codex/light.svg)![](https://developers.cloudflare.com/icons/agents/codex/dark.svg) OpenAI<h3>Codex</h3>OpenAI coding agent available as a terminal CLI and desktop app. It reads and writes files, runs commands, and browses the web in a sandbox.View guide](https://developers.cloudflare.com/agent-setup/codex/) [![](https://developers.cloudflare.com/icons/agents/cursor/light.svg)![](https://developers.cloudflare.com/icons/agents/cursor/dark.svg) Cursor<h3>Cursor</h3>AI-first IDE built on VS Code with multi-file Composer edits and background agents. Made by Cursor.View guide](https://developers.cloudflare.com/agent-setup/cursor/) [![](https://developers.cloudflare.com/icons/agents/copilot/light.svg)![](https://developers.cloudflare.com/icons/agents/copilot/dark.svg) GitHub<h3>GitHub Copilot</h3>Editor extension and CLI with agent mode, workspace context, and native PR integration. Made by GitHub.View guide](https://developers.cloudflare.com/agent-setup/github-copilot/) [![](https://developers.cloudflare.com/icons/agents/opencode/light.svg)![](https://developers.cloudflare.com/icons/agents/opencode/dark.svg) Anomaly<h3>OpenCode</h3>Open-source terminal agent with a rich TUI that works with 75+ LLMs. Made by Anomaly.View guide](https://developers.cloudflare.com/agent-setup/opencode/) [![](https://developers.cloudflare.com/icons/agents/pi/light.svg)![](https://developers.cloudflare.com/icons/agents/pi/dark.svg) Earendil<h3>Pi</h3>Minimal, extensible agent harness that you can make your own. Made by Earendil.View guide](https://developers.cloudflare.com/agent-setup/pi/) [![](https://developers.cloudflare.com/icons/agents/vibe/light.svg)![](https://developers.cloudflare.com/icons/agents/vibe/dark.svg) Mistral AI<h3>Vibe</h3>Coding agent for terminal, IDE, and cloud workflows that reads files, runs commands, writes code, and opens pull requests. Made by Mistral AI.View guide](https://developers.cloudflare.com/agent-setup/vibe/) [![](https://developers.cloudflare.com/icons/agents/devin/light.svg)![](https://developers.cloudflare.com/icons/agents/devin/dark.svg) Cognition<h3>Devin</h3>A full IDE with an agent manager built in — the command center for managing all your agents in one place. Made by Cognition.View guide](https://developers.cloudflare.com/agent-setup/devin/) [![](https://developers.cloudflare.com/icons/agents/visual-studio-code/light.svg)![](https://developers.cloudflare.com/icons/agents/visual-studio-code/dark.svg) Microsoft<h3>Visual Studio Code</h3>Free, open-source code editor with native Model Context Protocol (MCP) client support and Copilot Chat integration. Made by Microsoft.View guide](https://developers.cloudflare.com/agent-setup/visual-studio-code/) [![](https://developers.cloudflare.com/icons/agents/bionic/light.svg)![](https://developers.cloudflare.com/icons/agents/bionic/dark.svg) LM Studio<h3>Bionic</h3>Powerful agent for coding and work. Natively local, with open models in the cloud. By LM Studio.View guide](https://developers.cloudflare.com/agent-setup/bionic/) [![](https://developers.cloudflare.com/icons/agents/factory/light.svg)![](https://developers.cloudflare.com/icons/agents/factory/dark.svg) Factory<h3>Droid</h3>Model-agnostic coding agent that plans, edits files, runs commands, and automates CI, from the terminal, desktop app, or cloud. Made by Factory.View guide](https://developers.cloudflare.com/agent-setup/droid/) [![](https://developers.cloudflare.com/icons/agents/antigravity/light.svg)![](https://developers.cloudflare.com/icons/agents/antigravity/dark.svg) Google<h3>Antigravity CLI</h3>Terminal-based coding agent from Google for interactive and headless workflows, with built-in plugins, MCP support, and multi-agent orchestration.View guide](https://developers.cloudflare.com/agent-setup/antigravity-cli/)

Was this helpful?

YesNo

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/agent-setup/command-code/#page","headline":"Command Code + Cloudflare","description":"Use Command Code with Cloudflare projects, Cloudflare Skills, the Cloudflare MCP servers, and the Cloudflare CLI from your terminal.","url":"https://developers.cloudflare.com/agent-setup/command-code/","inLanguage":"en","image":"https://developers.cloudflare.com/agent-setup/command-code/og.png?v=c491d96cb16733a4","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
