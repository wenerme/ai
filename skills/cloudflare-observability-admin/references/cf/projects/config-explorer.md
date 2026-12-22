---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: See how cloudflare.config.ts describes each part of an application, and what each typed field means.
title: Configuration explorer
image: https://developers.cloudflare.com/cf/projects/config-explorer/og.png?v=8877be631a13b653
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cf/llms.txt
> Use this file to discover all available pages before exploring further.

# Configuration explorer

`cloudflare.config.ts` is a TypeScript file, so every field has a type and a description. Use the configuration explorer to see how the file describes the main parts of an application: project settings, the Worker, bindings, triggers, and exports.

Select a category, then select a highlighted field to see its type, description, default value, and accepted options. Editors with TypeScript support show the same information in autocomplete and hover text as you write the file, and type checking flags values that do not match.

To learn how to structure a project's configuration, refer to [Programmatic configuration](https://developers.cloudflare.com/cf/projects/cloudflare-config/). To return different configuration for each environment, refer to [Modes](https://developers.cloudflare.com/cf/projects/#modes).

Select a highlighted line to show its type and description below it.

Generated from `@cloudflare/config`1.3.1

defineConfig6 optionsWorker21 optionsBindings41 optionsTriggers5 optionsExports7 options

Expand allCopy

### defineConfig

import { defineConfig } from "cf/config";

import \* as entrypoint from "./src/index" with { type: "cf-worker" };

<details>

<summary>export default defineConfig(({ isPreview, mode }) =&gt; ({ (isPreview, mode reference)</summary>



<code>isPreview</code>Context value<a href="#config-reference-config-configcontext-ispreview">Link to isPreview</a>

<code>isPreview: boolean</code>

Whether the config is evaluated for a <a href="https://developers.cloudflare.com/workers/previews/">Preview</a>.

<code>mode</code>Context value<a href="#config-reference-config-configcontext-ispreview">Link to mode</a>

<code>mode: string | undefined</code>

The <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#select-a-mode">mode</a> that the config is evaluated in, such as <code>"staging"</code>, set with the <code>--mode</code> flag. Without the flag, Vite defaults to <code>"development"</code> when developing and <code>"production"</code> when building, the Vitest integration defaults to <code>"test"</code>, and other tools leave it <code>undefined</code>.

</details>

<details>

<summary>accountId: "&lt;ACCOUNT_ID&gt;", (accountId reference)</summary>



<code>accountId</code>Optional<a href="#config-reference-config-settings-accountid">Link to accountId</a>

<code>accountId?: string</code>

The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.

</details>

<details>

<summary>complianceRegion: mode === "fedramp" ? "fedramp-high" : "public", (complianceRegion reference)</summary>



<code>complianceRegion</code>Optional<a href="#config-reference-config-settings-complianceregion">Link to complianceRegion</a>

<code>complianceRegion?: "public" | "fedramp-high"</code>

The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.

Default: <code>"public"</code>

</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-reference-config-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: isPreview ? "example-preview" : "example-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-reference-config-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-reference-config-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-reference-config-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

},

<details>

<summary>containers: [], (containers reference)</summary>



<code>containers</code>Optional<a href="#config-reference-config-cloudflareconfig-containers">Link to containers</a>

<code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code>

The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.

</details>

}));

### Worker

import { bindings, defineConfig, exports, triggers } from "cf/config";

import \* as entrypoint from "./src/index" with { type: "cf-worker" };

<details>

<summary>export default defineConfig(({ mode }) =&gt; ({ (mode reference)</summary>



<code>mode</code>Context value<a href="#config-reference-worker-configcontext-mode">Link to mode</a>

<code>mode: string | undefined</code>

The <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#select-a-mode">mode</a> that the config is evaluated in, such as <code>"staging"</code>, set with the <code>--mode</code> flag. Without the flag, Vite defaults to <code>"development"</code> when developing and <code>"production"</code> when building, the Vitest integration defaults to <code>"test"</code>, and other tools leave it <code>undefined</code>.

</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-reference-worker-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: mode === "staging" ? "images-staging" : "images", (name reference)</summary>



<code>name</code>Required<a href="#config-reference-worker-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-reference-worker-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>compatibilityFlags: ["nodejs_compat"], (compatibilityFlags reference)</summary>



<code>compatibilityFlags</code>Optional<a href="#config-reference-worker-workerconfig-compatibilityflags">Link to compatibilityFlags</a>

<code>compatibilityFlags?: string[]</code>

<a href="https://developers.cloudflare.com/workers/configuration/compatibility-flags/">Compatibility flags</a> that turn individual runtime behavior changes on or off, regardless of <code>compatibilityDate</code>.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-reference-worker-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>assets: { (assets reference)</summary>



<code>assets</code>Optional<a href="#config-reference-worker-workerconfig-assets">Link to assets</a>

<code>assets?: { /** * How requests for HTML files are handled. Refer to * [HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/). * * @default "auto-trailing-slash" */ htmlHandling?: "auto-trailing-slash" | "drop-trailing-slash" | "force-trailing-slash" | "none"; /** * How requests that do not match an asset are handled. Refer to * [Routing behavior](https://developers.cloudflare.com/workers/static-assets/#routing-behavior). * * @default "none" */ notFoundHandling?: "single-page-application" | "404-page" | "none"; /** * The URL path prefix that assets are served from, such as `"/docs"`. * Refer to * [Serving a subdirectory](https://developers.cloudflare.com/workers/static-assets/routing/advanced/serving-a-subdirectory/). * * @default "/" */ basePath?: string; /** * Whether requests * [invoke the Worker first](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/#run-your-worker-script-first), * before assets are matched. `true` applies to all requests, and path * patterns to matching requests. Patterns prefixed with `!` are excluded. * * @default false * * @example * ```ts * runWorkerFirst: ["/api/*", "!/api/docs/*"] * ``` */ runWorkerFirst?: string[] | boolean; }</code>

How requests are routed to the Worker's <a href="https://developers.cloudflare.com/workers/static-assets/">static assets</a>. The build tool determines which files are assets.

</details>

<details>

<summary>htmlHandling: "auto-trailing-slash", (htmlHandling reference)</summary>



<code>htmlHandling</code>Optional<a href="#config-reference-worker-workerconfig-assets-htmlhandling">Link to htmlHandling</a>

<code>htmlHandling?: "auto-trailing-slash" | "drop-trailing-slash" | "force-trailing-slash" | "none"</code>

How requests for HTML files are handled. Refer to <a href="https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/">HTML handling</a>.

Default: <code>"auto-trailing-slash"</code>

</details>

},

<details>

<summary>domains: ["images.example.com"], (domains reference)</summary>



<code>domains</code>Optional<a href="#config-reference-worker-workerconfig-domains">Link to domains</a>

<code>domains?: Array&lt;string | CustomDomain&gt;</code>

<a href="https://developers.cloudflare.com/workers/configuration/routing/custom-domains/">Custom domains</a> that serve the Worker. A string serves production traffic. Use a <code>CustomDomain</code> object to also, or only, serve Previews. Domain settings are applied when the Worker is deployed. Preview uploads use the existing domains without applying them.

</details>

<details>

<summary>triggers: [ (triggers reference)</summary>



<code>triggers</code>Optional<a href="#config-reference-worker-workerconfig-triggers">Link to triggers</a>

<code>triggers?: Trigger[]</code>

Event triggers that invoke the Worker: fetch routes, queue consumers, cron schedules, Email Routing addresses, and raw sockets. Create entries with <code>triggers.fetch()</code>, <code>triggers.queue()</code>, <code>triggers.scheduled()</code>, <code>triggers.email()</code>, or <code>triggers.connect()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-triggers">Declare triggers</a>.

</details>

<details>

<summary>triggers.scheduled({ (scheduled reference)</summary>



<code>scheduled</code>Builder<a href="#config-reference-worker-triggers-scheduled-default">Link to scheduled</a>

<code>scheduled(options: ScheduledTriggerOptions): ScheduledTrigger;</code>

A trigger that invokes the Worker's <code>scheduled()</code> handler on a <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/">cron schedule</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>schedule: string</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/#supported-cron-expressions">cron expression</a> that sets the schedule, such as <code>"0 * * * *"</code>.</dd>

</dl></details>



</details>

<details>

<summary>schedule: "0 * * * *", (schedule reference)</summary>



<code>schedule</code>Required<a href="#config-reference-worker-triggers-scheduled-default-schedule">Link to schedule</a>

<code>schedule: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/#supported-cron-expressions">cron expression</a> that sets the schedule, such as <code>"0 * * * *"</code>.

</details>

}),

],

<details>

<summary>tailConsumers: [ (tailConsumers reference)</summary>



<code>tailConsumers</code>Optional<a href="#config-reference-worker-workerconfig-tailconsumers">Link to tailConsumers</a>

<code>tailConsumers?: Array&lt;{ /** The name of the Tail Worker. */ worker: string; }&gt;</code>

<a href="https://developers.cloudflare.com/workers/observability/logs/tail-workers/">Tail Workers</a> that receive the Worker's tail events in their <code>tail()</code> handler.

</details>

{

<details>

<summary>worker: "log-sink", (worker reference)</summary>



<code>worker</code>Required<a href="#config-reference-worker-workerconfig-tailconsumers-worker">Link to worker</a>

<code>worker: string</code>

The name of the Tail Worker.

</details>

},

],

<details>

<summary>cache: { (cache reference)</summary>



<code>cache</code>Optional<a href="#config-reference-worker-workerconfig-cache">Link to cache</a>

<code>cache?: { /** Whether caching is enabled. */ enabled: boolean; /** * Whether cached responses are shared between Worker versions. * * @default false */ crossVersionCache?: boolean; }</code>

<a href="https://developers.cloudflare.com/workers/cache/configuration/">Workers Cache</a> settings for the Worker.

</details>

<details>

<summary>enabled: true, (enabled reference)</summary>



<code>enabled</code>Required<a href="#config-reference-worker-workerconfig-cache-enabled">Link to enabled</a>

<code>enabled: boolean</code>

Whether caching is enabled.

</details>

<details>

<summary>crossVersionCache: true, (crossVersionCache reference)</summary>



<code>crossVersionCache</code>Optional<a href="#config-reference-worker-workerconfig-cache-crossversioncache">Link to crossVersionCache</a>

<code>crossVersionCache?: boolean</code>

Whether cached responses are shared between Worker versions.

Default: <code>false</code>

</details>

},

<details>

<summary>placement: { (placement reference)</summary>



<code>placement</code>Optional<a href="#config-reference-worker-workerconfig-placement">Link to placement</a>

<code>placement?: { /** The placement mode. */ mode: "off" | "smart"; /** A location hint that Smart Placement uses to place the Worker. */ hint?: string; } | { /** The placement mode. */ mode?: "targeted"; /** * The cloud region to run the Worker near, such as `"aws:us-east-1"`. */ region: string; } | { /** The placement mode. */ mode?: "targeted"; /** * The host and port to run the Worker near, such as * `"db.example.com:5432"`. */ host: string; } | { /** The placement mode. */ mode?: "targeted"; /** The hostname to run the Worker near, such as `"api.example.com"`. */ hostname: string; }</code>

<a href="https://developers.cloudflare.com/workers/configuration/placement/">Placement</a> settings, which control where the Worker runs.

</details>

<details>

<summary>mode: "smart", (mode reference)</summary>



<code>mode</code>Required<a href="#config-reference-worker-workerconfig-placement-mode">Link to mode</a>

<code>mode: "off" | "smart"</code>

The placement mode.

</details>

},

<details>

<summary>limits: { (limits reference)</summary>



<code>limits</code>Optional<a href="#config-reference-worker-workerconfig-limits">Link to limits</a>

<code>limits?: { /** The maximum CPU time per invocation, in milliseconds. */ cpuMs?: number; /** The maximum number of subrequests per invocation. */ subrequests?: number; }</code>

<a href="https://developers.cloudflare.com/workers/platform/limits/">Limits</a> for each invocation of the Worker. They are enforced when deployed, not during local development.

</details>

<details>

<summary>cpuMs: 50, (cpuMs reference)</summary>



<code>cpuMs</code>Optional<a href="#config-reference-worker-workerconfig-limits-cpums">Link to cpuMs</a>

<code>cpuMs?: number</code>

The maximum CPU time per invocation, in milliseconds.

</details>

<details>

<summary>subrequests: 100, (subrequests reference)</summary>



<code>subrequests</code>Optional<a href="#config-reference-worker-workerconfig-limits-subrequests">Link to subrequests</a>

<code>subrequests?: number</code>

The maximum number of subrequests per invocation.

</details>

},

<details>

<summary>logpush: true, (logpush reference)</summary>



<code>logpush</code>Optional<a href="#config-reference-worker-workerconfig-logpush">Link to logpush</a>

<code>logpush?: boolean</code>

Whether the Worker's trace events are sent to <a href="https://developers.cloudflare.com/workers/observability/logs/logpush/">Workers Logpush</a>. This does not create a Logpush job.

Default: <code>false</code>

</details>

<details>

<summary>observability: { (observability reference)</summary>



<code>observability</code>Optional<a href="#config-reference-worker-workerconfig-observability">Link to observability</a>

<code>observability?: { /** Whether logs are enabled. Shorthand for `logs.enabled`. */ enabled?: boolean; /** * The fraction of requests that are logged, from `0` to `1`. * * @default 1 */ headSamplingRate?: number; /** * Whether query strings are removed from request URLs in logs and traces. * * @default false */ redactQueryString?: boolean; /** [Workers Issues](https://developers.cloudflare.com/workers/observability/issues/) settings. */ issues?: { /** Whether Issues are enabled. */ enabled?: boolean; }; /** * [Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) * settings. */ logs?: { /** Whether logs are enabled. */ enabled?: boolean; /** * The fraction of requests that are logged, from `0` to `1`. * * @default 1 */ headSamplingRate?: number; /** * Whether [invocation logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs) * are recorded. * * @default true */ invocationLogs?: boolean; /** * Whether logs are stored by Cloudflare, where they can be queried in the * dashboard. * * @default true */ persist?: boolean; /** * The names of the * [OpenTelemetry destinations](https://developers.cloudflare.com/workers/observability/opentelemetry-export/) * that logs are exported to. */ destinations?: string[]; }; /** * [Tracing](https://developers.cloudflare.com/workers/observability/traces/) * settings. */ traces?: { /** Whether traces are enabled. */ enabled?: boolean; /** * The fraction of requests that are traced, from `0` to `1`. * * @default 1 */ headSamplingRate?: number; /** * Whether traces are stored by Cloudflare, where they can be queried in * the dashboard. * * @default true */ persist?: boolean; /** * The names of the * [OpenTelemetry destinations](https://developers.cloudflare.com/workers/observability/opentelemetry-export/) * that traces are exported to. */ destinations?: string[]; }; }</code>

<a href="https://developers.cloudflare.com/workers/observability/">Observability</a> settings for the Worker's logs and traces.

</details>

<details>

<summary>enabled: true, (enabled reference)</summary>



<code>enabled</code>Optional<a href="#config-reference-worker-workerconfig-observability-enabled">Link to enabled</a>

<code>enabled?: boolean</code>

Whether logs are enabled. Shorthand for <code>logs.enabled</code>.

</details>

<details>

<summary>logs: { (logs reference)</summary>



<code>logs</code>Optional<a href="#config-reference-worker-workerconfig-observability-logs">Link to logs</a>

<code>logs?: { /** Whether logs are enabled. */ enabled?: boolean; /** * The fraction of requests that are logged, from `0` to `1`. * * @default 1 */ headSamplingRate?: number; /** * Whether [invocation logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs) * are recorded. * * @default true */ invocationLogs?: boolean; /** * Whether logs are stored by Cloudflare, where they can be queried in the * dashboard. * * @default true */ persist?: boolean; /** * The names of the * [OpenTelemetry destinations](https://developers.cloudflare.com/workers/observability/opentelemetry-export/) * that logs are exported to. */ destinations?: string[]; }</code>

<a href="https://developers.cloudflare.com/workers/observability/logs/workers-logs/">Workers Logs</a> settings.

</details>

<details>

<summary>persist: true, (persist reference)</summary>



<code>persist</code>Optional<a href="#config-reference-worker-workerconfig-observability-logs-persist">Link to persist</a>

<code>persist?: boolean</code>

Whether logs are stored by Cloudflare, where they can be queried in the dashboard.

Default: <code>true</code>

</details>

},

<details>

<summary>traces: { (traces reference)</summary>



<code>traces</code>Optional<a href="#config-reference-worker-workerconfig-observability-traces">Link to traces</a>

<code>traces?: { /** Whether traces are enabled. */ enabled?: boolean; /** * The fraction of requests that are traced, from `0` to `1`. * * @default 1 */ headSamplingRate?: number; /** * Whether traces are stored by Cloudflare, where they can be queried in * the dashboard. * * @default true */ persist?: boolean; /** * The names of the * [OpenTelemetry destinations](https://developers.cloudflare.com/workers/observability/opentelemetry-export/) * that traces are exported to. */ destinations?: string[]; }</code>

<a href="https://developers.cloudflare.com/workers/observability/traces/">Tracing</a> settings.

</details>

<details>

<summary>persist: true, (persist reference)</summary>



<code>persist</code>Optional<a href="#config-reference-worker-workerconfig-observability-traces-persist">Link to persist</a>

<code>persist?: boolean</code>

Whether traces are stored by Cloudflare, where they can be queried in the dashboard.

Default: <code>true</code>

</details>

},

},

<details>

<summary>access: { (access reference)</summary>



<code>access</code>Optional<a href="#config-reference-worker-workerconfig-access">Link to access</a>

<code>access?: { /** * Simulated Access authentication for * [local development](https://developers.cloudflare.com/workers/configuration/cloudflare-access/#test-ctxaccess-locally). */ dev?: { /** The Access application audience tag (`aud`). */ aud: string; /** The identity returned by `ctx.access.getIdentity()`. */ identity?: Record&lt;string, unknown&gt;; }; }</code>

<a href="https://developers.cloudflare.com/workers/configuration/cloudflare-access/">Cloudflare Access</a> settings for the Worker.

</details>

<details>

<summary>dev: { (dev reference)</summary>



<code>dev</code>Optional<a href="#config-reference-worker-workerconfig-access-dev">Link to dev</a>

<code>dev?: { /** The Access application audience tag (`aud`). */ aud: string; /** The identity returned by `ctx.access.getIdentity()`. */ identity?: Record&lt;string, unknown&gt;; }</code>

Simulated Access authentication for <a href="https://developers.cloudflare.com/workers/configuration/cloudflare-access/#test-ctxaccess-locally">local development</a>.

</details>

<details>

<summary>aud: "&lt;ACCESS_AUD&gt;", (aud reference)</summary>



<code>aud</code>Required<a href="#config-reference-worker-workerconfig-access-dev-aud">Link to aud</a>

<code>aud: string</code>

The Access application audience tag (<code>aud</code>).

</details>

},

},

<details>

<summary>images: { (images reference)</summary>



<code>images</code>Optional<a href="#config-reference-worker-workerconfig-images">Link to images</a>

<code>images?: { /** * Settings for * [transformation URLs](https://developers.cloudflare.com/images/optimization/transformations/url/#worker-configuration) * under `/cdn-cgi/image/`. */ urlTransformations?: { /** * Whether transformation URLs are enabled. Set it to `false` to disable * them, overriding any zone setting. */ enabled: boolean; /** * The origins that source images can be fetched from, without the * protocol, such as `"images.example.com"`, `"*.example.com"`, or * `"images.example.com/uploads/"`. When set, only these origins are * allowed, and the Worker's own zone is not implied. `["*"]` allows any * origin, which lets anyone use the Worker to transform images from any * site. Up to 10 entries. */ allowedOrigins?: string[]; }; }</code>

<a href="https://developers.cloudflare.com/images/">Cloudflare Images</a> settings for the Worker. To use Images from the Worker's code, add an Images binding to <code>env</code>.

</details>

<details>

<summary>urlTransformations: { (urlTransformations reference)</summary>



<code>urlTransformations</code>Optional<a href="#config-reference-worker-workerconfig-images-urltransformations">Link to urlTransformations</a>

<code>urlTransformations?: { /** * Whether transformation URLs are enabled. Set it to `false` to disable * them, overriding any zone setting. */ enabled: boolean; /** * The origins that source images can be fetched from, without the * protocol, such as `"images.example.com"`, `"*.example.com"`, or * `"images.example.com/uploads/"`. When set, only these origins are * allowed, and the Worker's own zone is not implied. `["*"]` allows any * origin, which lets anyone use the Worker to transform images from any * site. Up to 10 entries. */ allowedOrigins?: string[]; }</code>

Settings for <a href="https://developers.cloudflare.com/images/optimization/transformations/url/#worker-configuration">transformation URLs</a> under <code>/cdn-cgi/image/</code>.

</details>

<details>

<summary>enabled: true, (enabled reference)</summary>



<code>enabled</code>Required<a href="#config-reference-worker-workerconfig-images-urltransformations-enabled">Link to enabled</a>

<code>enabled: boolean</code>

Whether transformation URLs are enabled. Set it to <code>false</code> to disable them, overriding any zone setting.

</details>

<details>

<summary>allowedOrigins: ["images.example.com"], (allowedOrigins reference)</summary>



<code>allowedOrigins</code>Optional<a href="#config-reference-worker-workerconfig-images-urltransformations-allowedorigins">Link to allowedOrigins</a>

<code>allowedOrigins?: string[]</code>

The origins that source images can be fetched from, without the protocol, such as <code>"images.example.com"</code>, <code>"*.example.com"</code>, or <code>"images.example.com/uploads/"</code>. When set, only these origins are allowed, and the Worker's own zone is not implied. <code>["*"]</code> allows any origin, which lets anyone use the Worker to transform images from any site. Up to 10 entries.

</details>

},

},

<details>

<summary>workersDev: false, (workersDev reference)</summary>



<code>workersDev</code>Optional<a href="#config-reference-worker-workerconfig-workersdev">Link to workersDev</a>

<code>workersDev?: boolean</code>

Whether the Worker is served on its <a href="https://developers.cloudflare.com/workers/configuration/routing/workers-dev/"><code>workers.dev</code></a> URL, <code>&lt;name&gt;.&lt;subdomain&gt;.workers.dev</code>. Defaults to <code>true</code> when the Worker has no fetch triggers or <code>domains</code>, and <code>false</code> otherwise.

</details>

<details>

<summary>previewUrls: true, (previewUrls reference)</summary>



<code>previewUrls</code>Optional<a href="#config-reference-worker-workerconfig-previewurls">Link to previewUrls</a>

<code>previewUrls?: boolean</code>

Whether <a href="https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/">Version URLs</a>, such as <code>&lt;version-prefix&gt;-&lt;name&gt;.&lt;subdomain&gt;.workers.dev</code>, and <code>workers.dev</code> Preview URLs are enabled. Defaults to the value of <code>workersDev</code>.

</details>

<details>

<summary>experimental: { (experimental reference)</summary>



<code>experimental</code>Optional<a href="#config-reference-worker-workerconfig-experimental">Link to experimental</a>

<code>experimental?: { /** * [Tail Workers](https://developers.cloudflare.com/workers/observability/logs/tail-workers/) * that receive the Worker's tail events in their `tailStream()` handler. */ streamingTailConsumers?: Array&lt;{ /** The name of the Tail Worker. */ worker: string; }&gt;; /** * Whether the Worker is an internal-only first-party Worker. * * @internal */ firstPartyWorker?: boolean; }</code>

Experimental features. They may change or be removed without a major version bump.

</details>

<details>

<summary>streamingTailConsumers: [ (streamingTailConsumers reference)</summary>



<code>streamingTailConsumers</code>Optional<a href="#config-reference-worker-workerconfig-experimental-streamingtailconsumers">Link to streamingTailConsumers</a>

<code>streamingTailConsumers?: Array&lt;{ /** The name of the Tail Worker. */ worker: string; }&gt;</code>

<a href="https://developers.cloudflare.com/workers/observability/logs/tail-workers/">Tail Workers</a> that receive the Worker's tail events in their <code>tailStream()</code> handler.

</details>

{

<details>

<summary>worker: "streaming-log-sink", (worker reference)</summary>



<code>worker</code>Required<a href="#config-reference-worker-workerconfig-experimental-streamingtailconsumers-worker">Link to worker</a>

<code>worker: string</code>

The name of the Tail Worker.

</details>

},

],

},

<details>

<summary>unsafe: { (unsafe reference)</summary>



<code>unsafe</code>Optional<a href="#config-reference-worker-workerconfig-unsafe">Link to unsafe</a>

<code>unsafe?: { /** * Fields added to the Worker's upload metadata, which override fields set * by the rest of the config. */ metadata?: Record&lt;string, unknown&gt;; /** * Cap'n Proto schemas to upload with the Worker, as source schemas or a * compiled schema. */ capnp?: { /** The directory that `sourceSchemas` are resolved from. */ basePath: string; /** The paths of the `.capnp` source schemas. */ sourceSchemas: string[]; compiledSchema?: never; } | { basePath?: never; sourceSchemas?: never; /** The path of a compiled schema. */ compiledSchema: string; }; }</code>

Worker settings that this config does not model, passed through without validation.

</details>

<details>

<summary>metadata: { build: "docs-example" }, (metadata reference)</summary>



<code>metadata</code>Optional<a href="#config-reference-worker-workerconfig-unsafe-metadata">Link to metadata</a>

<code>metadata?: Record&lt;string, unknown&gt;</code>

Fields added to the Worker's upload metadata, which override fields set by the rest of the config.

</details>

},

<details>

<summary>env: { (env reference)</summary>



<code>env</code>Optional<a href="#config-reference-worker-workerconfig-env">Link to env</a>

<code>env?: Record&lt;string, Binding | false | null | undefined&gt;</code>

Bindings on the Worker's <code>env</code> object, keyed by name. Create entries with the <code>bindings</code> methods, such as <code>bindings.kv()</code>. Entries set to <code>false</code>, <code>null</code>, or <code>undefined</code> are omitted, so bindings can be included conditionally. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings">Declare bindings</a>.

</details>

<details>

<summary>API_ORIGIN: bindings.text("https://api.example.com"), (text reference)</summary>



<code>text</code>Builder<a href="#config-reference-worker-bindings-text-default">Link to text</a>

<code>text&lt;T extends string&gt;(value: T): TextBinding&lt;T&gt;;</code>

A text <a href="https://developers.cloudflare.com/workers/configuration/environment-variables/">environment variable</a>.

</details>

<details>

<summary>DATABASE: bindings.d1({ (d1 reference)</summary>



<code>d1</code>Builder<a href="#config-reference-worker-bindings-d1-default">Link to d1</a>

<code>d1(options?: D1BindingOptions): D1Binding;</code>

A binding to a <a href="https://developers.cloudflare.com/d1/worker-api/">D1 database</a>.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>id?: string</code></dt>
<dd>The ID of the database.</dd>

<dt><code>name?: string</code></dt>
<dd>The name of the database.</dd>

<dt><code>jurisdiction?: string</code></dt>
<dd>The jurisdiction that an automatically provisioned database is created in.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>name: "images-db", (name reference)</summary>



<code>name</code>Optional<a href="#config-reference-worker-bindings-d1-default-name">Link to name</a>

<code>name?: string</code>

The name of the database.

</details>

}),

<details>

<summary>IMAGES: bindings.r2({ (r2 reference)</summary>



<code>r2</code>Builder<a href="#config-reference-worker-bindings-r2-default">Link to r2</a>

<code>r2(options?: R2BindingOptions): R2Binding;</code>

A binding to an <a href="https://developers.cloudflare.com/r2/api/workers/workers-api-reference/">R2 bucket</a>.

<details>

<summary>Options (3)</summary>



<dl>

<dt><code>name?: string</code></dt>
<dd>The name of the bucket.</dd>

<dt><code>jurisdiction?: string</code></dt>
<dd>The jurisdiction that the bucket is in.</dd>

<dt><code>dev?: BindingDevOptions &amp; { /** * Credentials for the local S3-compatible endpoint. This option is * experimental. */ experimentalS3Credentials?: { /** The access key ID. */ accessKeyId: string; /** The secret access key. */ secretAccessKey: string; }; }</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>name: "source-images", (name reference)</summary>



<code>name</code>Optional<a href="#config-reference-worker-bindings-r2-default-name">Link to name</a>

<code>name?: string</code>

The name of the bucket.

</details>

}),

},

<details>

<summary>exports: { (exports reference)</summary>



<code>exports</code>Optional<a href="#config-reference-worker-workerconfig-exports">Link to exports</a>

<code>exports?: Record&lt;string, Export&gt;</code>

Settings for the Worker's exports, keyed by export name: <code>default</code> or the name of an exported class. Create entries with <code>exports.worker()</code>, <code>exports.durableObject()</code>, or <code>exports.workflow()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-exports">Declare exports</a>.

</details>

<details>

<summary>Admin: exports.worker({ (worker reference)</summary>



<code>worker</code>Builder<a href="#config-reference-worker-exports-worker-default">Link to worker</a>

<code>worker(options?: WorkerEntrypointExportOptions): WorkerEntrypointExport;</code>

An <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/#named-entrypoints">entrypoint</a> that the Worker exports, either the default export or a <code>WorkerEntrypoint</code> class.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>cache?: { /** Whether caching is enabled. */ enabled: boolean; }</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/cache/configuration/#per-entrypoint-caching">Workers Cache</a> settings for the entrypoint, which override the Worker's <code>cache</code> settings.</dd></dl></details>



</details>

<details>

<summary>cache: { (cache reference)</summary>



<code>cache</code>Optional<a href="#config-reference-worker-exports-worker-default-cache">Link to cache</a>

<code>cache?: { /** Whether caching is enabled. */ enabled: boolean; }</code>

<a href="https://developers.cloudflare.com/workers/cache/configuration/#per-entrypoint-caching">Workers Cache</a> settings for the entrypoint, which override the Worker's <code>cache</code> settings.

</details>

<details>

<summary>enabled: true, (enabled reference)</summary>



<code>enabled</code>Required<a href="#config-reference-worker-exports-worker-default-cache-enabled">Link to enabled</a>

<code>enabled: boolean</code>

Whether caching is enabled.

</details>

},

}),

<details>

<summary>Counter: exports.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-reference-worker-exports-durableobject-created">Link to durableObject</a>

<code>durableObject&lt;TContainer extends ContainerDefinition | undefined = undefined&gt;(options: DurableObjectCreatedExportOptions&lt;TContainer&gt;): DurableObjectCreatedExport&lt;TContainer&gt;;</code>

A <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#define-a-durable-object-class">Durable Object</a> class that the Worker exports.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>state?: "created"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>storage: "sqlite"</code></dt>
<dd>The SQLite storage backend, recommended for new classes.</dd>

<dt><code>container?: TContainer</code></dt>
<dd>The Container application to attach to the Durable Object, from <code>defineContainer()</code>.</dd>

<dt><code>storage: "legacy-kv"</code></dt>
<dd>The key-value storage backend, for namespaces that already use it.</dd></dl></details>



</details>

<details>

<summary>storage: "sqlite", (storage reference)</summary>



<code>storage</code>Required<a href="#config-reference-worker-exports-durableobject-created-storage">Link to storage</a>

<code>storage: "sqlite"</code>

The SQLite storage backend, recommended for new classes.

</details>

}),

},

},

}));

### Bindings

import { bindings, defineConfig } from "cf/config";

import \* as entrypoint from "./src/index" with { type: "cf-worker" };

export default defineConfig({

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-reference-bindings-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "binding-showcase", (name reference)</summary>



<code>name</code>Required<a href="#config-reference-bindings-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-reference-bindings-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-reference-bindings-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>env: { (env reference)</summary>



<code>env</code>Optional<a href="#config-reference-bindings-workerconfig-env">Link to env</a>

<code>env?: Record&lt;string, Binding | false | null | undefined&gt;</code>

Bindings on the Worker's <code>env</code> object, keyed by name. Create entries with the <code>bindings</code> methods, such as <code>bindings.kv()</code>. Entries set to <code>false</code>, <code>null</code>, or <code>undefined</code> are omitted, so bindings can be included conditionally. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings">Declare bindings</a>.

</details>

<details>

<summary>MY_AGENT_MEMORY: bindings.agentMemory({ (agentMemory reference)</summary>



<code>agentMemory</code>Builder<a href="#config-reference-bindings-bindings-agentmemory-default">Link to agentMemory</a>

<code>agentMemory(options: AgentMemoryBindingOptions): AgentMemoryBinding;</code>

A binding to an <a href="https://developers.cloudflare.com/agent-memory/api/workers-api/">Agent Memory</a> namespace, which agents use to persist and recall memory.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>namespace: string</code></dt>
<dd>The name of the namespace, which must exist when the Worker is deployed.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>namespace: "my-namespace", (namespace reference)</summary>



<code>namespace</code>Required<a href="#config-reference-bindings-bindings-agentmemory-default-namespace">Link to namespace</a>

<code>namespace: string</code>

The name of the namespace, which must exist when the Worker is deployed.

</details>

}),

<details>

<summary>MY_AI: bindings.ai(), (ai reference)</summary>



<code>ai</code>Builder<a href="#config-reference-bindings-bindings-ai-default">Link to ai</a>

<code>ai&lt;TAiModelList extends AiModelListType = AiModels&gt;(options?: AiBindingOptions): TypedAiBinding&lt;TAiModelList&gt;;</code>

A binding to <a href="https://developers.cloudflare.com/workers-ai/configuration/bindings/">Workers AI</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_AI_SEARCH: bindings.aiSearch({ (aiSearch reference)</summary>



<code>aiSearch</code>Builder<a href="#config-reference-bindings-bindings-aisearch-default">Link to aiSearch</a>

<code>aiSearch(options: AiSearchBindingOptions): AiSearchBinding;</code>

A binding to an <a href="https://developers.cloudflare.com/ai-search/api/search/workers-binding/">AI Search</a> instance in the <code>"default"</code> namespace.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>name: string</code></dt>
<dd>The name of the instance, which must exist when the Worker is deployed.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>name: "my-resource", (name reference)</summary>



<code>name</code>Required<a href="#config-reference-bindings-bindings-aisearch-default-name">Link to name</a>

<code>name: string</code>

The name of the instance, which must exist when the Worker is deployed.

</details>

}),

<details>

<summary>MY_AI_SEARCH_NAMESPACE: bindings.aiSearchNamespace({ (aiSearchNamespace reference)</summary>



<code>aiSearchNamespace</code>Builder<a href="#config-reference-bindings-bindings-aisearchnamespace-default">Link to aiSearchNamespace</a>

<code>aiSearchNamespace(options: AiSearchNamespaceBindingOptions): AiSearchNamespaceBinding;</code>

A binding to an <a href="https://developers.cloudflare.com/ai-search/api/namespaces/workers-binding/">AI Search namespace</a>, which can create and manage the instances in it.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>namespace: string</code></dt>
<dd>The name of the namespace, which must exist when the Worker is deployed.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>namespace: "my-namespace", (namespace reference)</summary>



<code>namespace</code>Required<a href="#config-reference-bindings-bindings-aisearchnamespace-default-namespace">Link to namespace</a>

<code>namespace: string</code>

The name of the namespace, which must exist when the Worker is deployed.

</details>

}),

<details>

<summary>MY_ANALYTICS_ENGINE_DATASET: bindings.analyticsEngineDataset(), (analyticsEngineDataset reference)</summary>



<code>analyticsEngineDataset</code>Builder<a href="#config-reference-bindings-bindings-analyticsenginedataset-default">Link to analyticsEngineDataset</a>

<code>analyticsEngineDataset(options?: AnalyticsEngineDatasetBindingOptions): AnalyticsEngineDatasetBinding;</code>

A binding to an <a href="https://developers.cloudflare.com/analytics/analytics-engine/">Analytics Engine</a> dataset.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>name?: string</code></dt>
<dd>The name of the dataset to write to.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_ARTIFACTS: bindings.artifacts({ (artifacts reference)</summary>



<code>artifacts</code>Builder<a href="#config-reference-bindings-bindings-artifacts-default">Link to artifacts</a>

<code>artifacts(options: ArtifactsBindingOptions): ArtifactsBinding;</code>

A binding to an <a href="https://developers.cloudflare.com/artifacts/api/workers-binding/">Artifacts</a> namespace, which provides Git-compatible file storage.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>namespace: string</code></dt>
<dd>The name of the namespace.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>namespace: "my-namespace", (namespace reference)</summary>



<code>namespace</code>Required<a href="#config-reference-bindings-bindings-artifacts-default-namespace">Link to namespace</a>

<code>namespace: string</code>

The name of the namespace.

</details>

}),

<details>

<summary>MY_ASSETS: bindings.assets(), (assets reference)</summary>



<code>assets</code>Builder<a href="#config-reference-bindings-bindings-assets-default">Link to assets</a>

<code>assets(): AssetsBinding;</code>

A binding to the Worker's <a href="https://developers.cloudflare.com/workers/static-assets/binding/">static assets</a>.

</details>

<details>

<summary>MY_BROWSER: bindings.browser(), (browser reference)</summary>



<code>browser</code>Builder<a href="#config-reference-bindings-bindings-browser-default">Link to browser</a>

<code>browser(options?: BrowserBindingOptions): BrowserBinding;</code>

A binding to a headless browser in <a href="https://developers.cloudflare.com/browser-run/reference/browser-binding-api/">Browser Run</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_ANALYTICS_SQL: bindings.analyticsSql(), (analyticsSql reference)</summary>



<code>analyticsSql</code>Builder<a href="#config-reference-bindings-bindings-analyticssql-default">Link to analyticsSql</a>

<code>analyticsSql(options?: AnalyticsSqlBindingOptions): AnalyticsSqlBinding;</code>

A binding to <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/analytics-sql/">Analytics SQL</a> for querying analytics datasets.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_D1: bindings.d1(), (d1 reference)</summary>



<code>d1</code>Builder<a href="#config-reference-bindings-bindings-d1-default">Link to d1</a>

<code>d1(options?: D1BindingOptions): D1Binding;</code>

A binding to a <a href="https://developers.cloudflare.com/d1/worker-api/">D1 database</a>.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>id?: string</code></dt>
<dd>The ID of the database.</dd>

<dt><code>name?: string</code></dt>
<dd>The name of the database.</dd>

<dt><code>jurisdiction?: string</code></dt>
<dd>The jurisdiction that an automatically provisioned database is created in.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_DISPATCH_NAMESPACE: bindings.dispatchNamespace(), (dispatchNamespace reference)</summary>



<code>dispatchNamespace</code>Builder<a href="#config-reference-bindings-bindings-dispatchnamespace-default">Link to dispatchNamespace</a>

<code>dispatchNamespace(options?: DispatchNamespaceBindingOptions): DispatchNamespaceBinding;</code>

A binding to a <a href="https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/dynamic-dispatch/">Workers for Platforms</a> dispatch namespace.

<details>

<summary>Options (3)</summary>



<dl>

<dt><code>namespace?: string</code></dt>
<dd>The name of the dispatch namespace.</dd>

<dt><code>outbound?: { /** The name of the outbound Worker. */ worker: string; /** * The names of parameters that the dispatch Worker can send to the outbound * Worker. */ parameters?: string[]; }</code></dt>
<dd>The <a href="https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/outbound-workers/">outbound Worker</a> that handles outbound requests from Workers in the namespace.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_DURABLE_OBJECT: bindings.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-reference-bindings-bindings-durableobject-all">Link to durableObject</a>

<code>durableObject&lt;TWorker extends WorkerReference, TExportName extends DurableObjectExportName&lt;TWorker&gt;&gt;(options: DurableObjectBindingOptions&lt;TWorker, TExportName&gt;): DurableObjectBinding&lt;TWorker, NoInfer&lt;TExportName&gt;&gt;;</code>

A binding to a <a href="https://developers.cloudflare.com/durable-objects/api/">Durable Object</a> class.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>worker: TWorker</code></dt>
<dd>The name or definition of the Worker that exports the class. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.</dd>

<dt><code>exportName: TExportName</code></dt>
<dd>The exported class name of the Durable Object.</dd></dl></details>



</details>

<details>

<summary>worker: "my-worker", (worker reference)</summary>



<code>worker</code>Required<a href="#config-reference-bindings-bindings-durableobject-all-worker">Link to worker</a>

<code>worker: TWorker</code>

The name or definition of the Worker that exports the class. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.

</details>

<details>

<summary>exportName: "MyDurableObject", (exportName reference)</summary>



<code>exportName</code>Required<a href="#config-reference-bindings-bindings-durableobject-all-exportname">Link to exportName</a>

<code>exportName: TExportName</code>

The exported class name of the Durable Object.

</details>

}),

<details>

<summary>MY_FEDERATED_CREDENTIAL: bindings.federatedCredential({ (federatedCredential reference)</summary>



<code>federatedCredential</code>Builder<a href="#config-reference-bindings-bindings-federatedcredential-default">Link to federatedCredential</a>

<code>federatedCredential&lt;TProvider extends FederatedCredentialProvider&gt;(options: FederatedCredentialBindingOptions&lt;TProvider&gt;): FederatedCredentialBinding&lt;TProvider&gt;;</code>

A binding that sends requests to a provider's API with credentials that the platform gets by exchanging the Worker's OIDC identity. <code>provider</code> picks the other options and the runtime type, such as <code>AwsCredentialBinding</code> for <code>"aws"</code>.

</details>

/\* settings \*/

}),

<details>

<summary>MY_FLAGSHIP: bindings.flagship(), (flagship reference)</summary>



<code>flagship</code>Builder<a href="#config-reference-bindings-bindings-flagship-default">Link to flagship</a>

<code>flagship(options?: FlagshipBindingOptions): FlagshipBinding;</code>

A binding to a <a href="https://developers.cloudflare.com/flagship/binding/">Flagship</a> app for evaluating feature flags.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>id?: string</code></dt>
<dd>The ID of the Flagship app.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_REALTIME_KIT: bindings.realtimeKit({ (realtimeKit reference)</summary>



<code>realtimeKit</code>Builder<a href="#config-reference-bindings-bindings-realtimekit-default">Link to realtimeKit</a>

<code>realtimeKit(options: RealtimeKitBindingOptions): RealtimeKitBinding$1;</code>

A binding to a <a href="https://developers.cloudflare.com/realtime/realtimekit/">RealtimeKit</a> app.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>id: string</code></dt>
<dd>The ID of the RealtimeKit app.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development. RealtimeKit has no local simulator, so set <code>remote</code> to <code>true</code> to use the remote app.</dd></dl></details>



</details>

<details>

<summary>id: "resource-id", (id reference)</summary>



<code>id</code>Required<a href="#config-reference-bindings-bindings-realtimekit-default-id">Link to id</a>

<code>id: string</code>

The ID of the RealtimeKit app.

</details>

}),

<details>

<summary>MY_HYPERDRIVE: bindings.hyperdrive({ (hyperdrive reference)</summary>



<code>hyperdrive</code>Builder<a href="#config-reference-bindings-bindings-hyperdrive-default">Link to hyperdrive</a>

<code>hyperdrive(options: HyperdriveBindingOptions): HyperdriveBinding;</code>

A binding to a <a href="https://developers.cloudflare.com/hyperdrive/">Hyperdrive</a> configuration.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>id: string</code></dt>
<dd>The ID of the Hyperdrive configuration.</dd>

<dt><code>dev?: BindingDevOptions &amp; { /** The database connection string used during local development. */ connectionString?: string; }</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>id: "resource-id", (id reference)</summary>



<code>id</code>Required<a href="#config-reference-bindings-bindings-hyperdrive-default-id">Link to id</a>

<code>id: string</code>

The ID of the Hyperdrive configuration.

</details>

}),

<details>

<summary>MY_IMAGES: bindings.images(), (images reference)</summary>



<code>images</code>Builder<a href="#config-reference-bindings-bindings-images-default">Link to images</a>

<code>images(options?: ImagesBindingOptions): ImagesBinding$1;</code>

A binding to <a href="https://developers.cloudflare.com/images/optimization/binding/">Cloudflare Images</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_JSON: bindings.json({ feature: true }), (json reference)</summary>



<code>json</code>Builder<a href="#config-reference-bindings-bindings-json-default">Link to json</a>

<code>json&lt;T extends Json&gt;(value: T): JsonBinding&lt;T&gt;;</code>

A JSON <a href="https://developers.cloudflare.com/workers/configuration/environment-variables/">environment variable</a>.

</details>

<details>

<summary>MY_KV: bindings.kv(), (kv reference)</summary>



<code>kv</code>Builder<a href="#config-reference-bindings-bindings-kv-default">Link to kv</a>

<code>kv&lt;TKey extends string = string&gt;(options?: KvBindingOptions): TypedKvBinding&lt;TKey&gt;;</code>

A binding to a <a href="https://developers.cloudflare.com/kv/api/">Workers KV</a> namespace.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>id?: string</code></dt>
<dd>The ID of the KV namespace.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_LOGFWDR: bindings.logfwdr({ (logfwdr reference)</summary>



<code>logfwdr</code>Builder<a href="#config-reference-bindings-bindings-logfwdr-default">Link to logfwdr</a>

<code>logfwdr(options: LogfwdrBindingOptions): LogfwdrBinding;</code>

A binding that forwards logs to logfwdr.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>destination: string</code></dt>
<dd>The destination to forward logs to.</dd></dl></details>



</details>

<details>

<summary>destination: "my-destination", (destination reference)</summary>



<code>destination</code>Required<a href="#config-reference-bindings-bindings-logfwdr-default-destination">Link to destination</a>

<code>destination: string</code>

The destination to forward logs to.

</details>

}),

<details>

<summary>MY_MEDIA: bindings.media(), (media reference)</summary>



<code>media</code>Builder<a href="#config-reference-bindings-bindings-media-default">Link to media</a>

<code>media(options?: MediaBindingOptions): MediaBinding$1;</code>

A binding to <a href="https://developers.cloudflare.com/stream/transform-videos/bindings/">Media Transformations</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_OTLP: bindings.otlp(), (otlp reference)</summary>



<code>otlp</code>Builder<a href="#config-reference-bindings-bindings-otlp-default">Link to otlp</a>

<code>otlp(options?: OtlpBindingOptions): OtlpBinding;</code>

Binding that sends OpenTelemetry (OTLP) traces from the Worker to Observability.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>OTLP has no local simulator. Set remote to true to send traces to Observability during development.</dd></dl></details>



</details>

<details>

<summary>MY_MTLS_CERTIFICATE: bindings.mtlsCertificate({ (mtlsCertificate reference)</summary>



<code>mtlsCertificate</code>Builder<a href="#config-reference-bindings-bindings-mtlscertificate-default">Link to mtlsCertificate</a>

<code>mtlsCertificate(options: MtlsCertificateBindingOptions): MtlsCertificateBinding;</code>

A binding to an uploaded <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/mtls/">mTLS certificate</a>.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>id: string</code></dt>
<dd>The ID of the uploaded certificate.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>id: "resource-id", (id reference)</summary>



<code>id</code>Required<a href="#config-reference-bindings-bindings-mtlscertificate-default-id">Link to id</a>

<code>id: string</code>

The ID of the uploaded certificate.

</details>

}),

<details>

<summary>MY_PIPELINE: bindings.pipeline({ (pipeline reference)</summary>



<code>pipeline</code>Builder<a href="#config-reference-bindings-bindings-pipeline-default">Link to pipeline</a>

<code>pipeline&lt;TRecord extends PipelineRecord = PipelineRecord&gt;(options: PipelineBindingOptions): TypedPipelineBinding&lt;TRecord&gt;;</code>

A binding that writes to a <a href="https://developers.cloudflare.com/basin-pipelines/streams/writing-to-streams/">Pipelines stream</a>.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>streamId: string</code></dt>
<dd>The ID of the stream to write to.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>streamId: "value", (streamId reference)</summary>



<code>streamId</code>Required<a href="#config-reference-bindings-bindings-pipeline-default-streamid">Link to streamId</a>

<code>streamId: string</code>

The ID of the stream to write to.

</details>

}),

<details>

<summary>MY_K2: bindings.k2({ (k2 reference)</summary>



<code>k2</code>Builder<a href="#config-reference-bindings-bindings-k2-default">Link to k2</a>

<code>k2(options: K2BindingOptions): K2Binding;</code>

A producer binding to a <a href="https://developers.cloudflare.com/k2/features/produce/#produce-from-a-worker">K2</a> stream.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>id: string</code></dt>
<dd>The ID of the stream to write to.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development. The binding always uses the remote stream, so set <code>remote</code> to <code>true</code> to suppress the warning. <code>false</code> is not supported.</dd></dl></details>



</details>

<details>

<summary>id: "resource-id", (id reference)</summary>



<code>id</code>Required<a href="#config-reference-bindings-bindings-k2-default-id">Link to id</a>

<code>id: string</code>

The ID of the stream to write to.

</details>

}),

<details>

<summary>MY_OIDC_TOKEN: bindings.oidcToken({ (oidcToken reference)</summary>



<code>oidcToken</code>Builder<a href="#config-reference-bindings-bindings-oidctoken-default">Link to oidcToken</a>

<code>oidcToken(options: OidcTokenBindingOptions): OidcTokenBinding$1;</code>

A binding that issues short-lived OpenID Connect tokens for the Worker's identity.

<details>

<summary>Options (3)</summary>



<dl>

<dt><code>audience: string</code></dt>
<dd>The audience (<code>aud</code> claim) of the tokens that the binding issues. It must be 1 to 2048 printable ASCII characters, with no whitespace.</dd>

<dt><code>alg?: "ES256" | "RS256"</code></dt>
<dd>The JWS algorithm that signs the tokens. Use <code>"RS256"</code> for verifiers that only accept RS256.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development. There's no local signer: with <code>remote: true</code>, the binding signs real tokens through a remote dev session of the deployed Worker, with the subject <code>worker:&lt;script tag&gt;:dev</code>.</dd>

</dl></details>



</details>

<details>

<summary>audience: "value", (audience reference)</summary>



<code>audience</code>Required<a href="#config-reference-bindings-bindings-oidctoken-default-audience">Link to audience</a>

<code>audience: string</code>

The audience (<code>aud</code> claim) of the tokens that the binding issues. It must be 1 to 2048 printable ASCII characters, with no whitespace.

</details>

}),

<details>

<summary>MY_QUEUE: bindings.queue(), (queue reference)</summary>



<code>queue</code>Builder<a href="#config-reference-bindings-bindings-queue-default">Link to queue</a>

<code>queue&lt;TBody = unknown&gt;(options?: QueueBindingOptions): TypedQueueBinding&lt;TBody&gt;;</code>

A producer binding to a <a href="https://developers.cloudflare.com/queues/configuration/javascript-apis/">queue</a>.

<details>

<summary>Options (3)</summary>



<dl>

<dt><code>name?: string</code></dt>
<dd>The name of the queue.</dd>

<dt><code>deliveryDelay?: number</code></dt>
<dd>The number of seconds to wait before delivering a message.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_R2: bindings.r2(), (r2 reference)</summary>



<code>r2</code>Builder<a href="#config-reference-bindings-bindings-r2-default">Link to r2</a>

<code>r2(options?: R2BindingOptions): R2Binding;</code>

A binding to an <a href="https://developers.cloudflare.com/r2/api/workers/workers-api-reference/">R2 bucket</a>.

<details>

<summary>Options (3)</summary>



<dl>

<dt><code>name?: string</code></dt>
<dd>The name of the bucket.</dd>

<dt><code>jurisdiction?: string</code></dt>
<dd>The jurisdiction that the bucket is in.</dd>

<dt><code>dev?: BindingDevOptions &amp; { /** * Credentials for the local S3-compatible endpoint. This option is * experimental. */ experimentalS3Credentials?: { /** The access key ID. */ accessKeyId: string; /** The secret access key. */ secretAccessKey: string; }; }</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_RATE_LIMIT: bindings.rateLimit({ (rateLimit reference)</summary>



<code>rateLimit</code>Builder<a href="#config-reference-bindings-bindings-ratelimit-default">Link to rateLimit</a>

<code>rateLimit(options: RateLimitBindingOptions): RateLimitBinding;</code>

A binding to a <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/">rate limiter</a>.

<details>

<summary>Options (3)</summary>



<dl>

<dt><code>namespace: string</code></dt>
<dd>The ID of the rate limiting namespace.</dd>

<dt><code>simple: { /** The maximum number of requests allowed in the time period. */ limit: number; /** The length of the period, in seconds. */ period: 10 | 60; }</code></dt>
<dd>The rate limit to apply.</dd>

<dt><code>scope?: "global"</code></dt>
<dd><code>"global"</code> counts requests across all Cloudflare locations. When omitted, requests are counted per location.</dd></dl></details>



</details>

<details>

<summary>namespace: "my-namespace", (namespace reference)</summary>



<code>namespace</code>Required<a href="#config-reference-bindings-bindings-ratelimit-default-namespace">Link to namespace</a>

<code>namespace: string</code>

The ID of the rate limiting namespace.

</details>

<details>

<summary>simple: { (simple reference)</summary>



<code>simple</code>Required<a href="#config-reference-bindings-bindings-ratelimit-default-simple">Link to simple</a>

<code>simple: { /** The maximum number of requests allowed in the time period. */ limit: number; /** The length of the period, in seconds. */ period: 10 | 60; }</code>

The rate limit to apply.

</details>

<details>

<summary>limit: 1, (limit reference)</summary>



<code>limit</code>Required<a href="#config-reference-bindings-bindings-ratelimit-default-simple-limit">Link to limit</a>

<code>limit: number</code>

The maximum number of requests allowed in the time period.

</details>

<details>

<summary>period: 10, (period reference)</summary>



<code>period</code>Required<a href="#config-reference-bindings-bindings-ratelimit-default-simple-period">Link to period</a>

<code>period: 10 | 60</code>

The length of the period, in seconds.

</details>

},

}),

<details>

<summary>MY_SECRET: bindings.secret(), (secret reference)</summary>



<code>secret</code>Builder<a href="#config-reference-bindings-bindings-secret-default">Link to secret</a>

<code>secret(): SecretBinding;</code>

A <a href="https://developers.cloudflare.com/workers/configuration/secrets/">secret</a> that the Worker requires. Secret values are set outside the config.

</details>

<details>

<summary>MY_SECRETS_STORE_SECRET: bindings.secretsStoreSecret({ (secretsStoreSecret reference)</summary>



<code>secretsStoreSecret</code>Builder<a href="#config-reference-bindings-bindings-secretsstoresecret-default">Link to secretsStoreSecret</a>

<code>secretsStoreSecret(options: SecretsStoreSecretBindingOptions): SecretsStoreSecretBinding;</code>

A binding to a <a href="https://developers.cloudflare.com/secrets-store/integrations/workers/">Secrets Store</a> secret.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>storeId: string</code></dt>
<dd>The ID of the Secrets Store.</dd>

<dt><code>secretName: string</code></dt>
<dd>The name of the secret.</dd></dl></details>



</details>

<details>

<summary>storeId: "store-id", (storeId reference)</summary>



<code>storeId</code>Required<a href="#config-reference-bindings-bindings-secretsstoresecret-default-storeid">Link to storeId</a>

<code>storeId: string</code>

The ID of the Secrets Store.

</details>

<details>

<summary>secretName: "my-secret", (secretName reference)</summary>



<code>secretName</code>Required<a href="#config-reference-bindings-bindings-secretsstoresecret-default-secretname">Link to secretName</a>

<code>secretName: string</code>

The name of the secret.

</details>

}),

<details>

<summary>MY_SEND_EMAIL: bindings.sendEmail({ (sendEmail reference)</summary>



<code>sendEmail</code>Builder<a href="#config-reference-bindings-bindings-sendemail-default">Link to sendEmail</a>

<code>sendEmail(options?: SendEmailBindingOptions): SendEmailBinding;</code>

A binding for <a href="https://developers.cloudflare.com/email-service/configuration/send-bindings/">sending email</a> from the Worker.

<details>

<summary>Options (6)</summary>



<dl>

<dt><code>destinationAddress: string</code></dt>
<dd>The only verified address that the binding can send email to.</dd>

<dt><code>allowedDestinationAddresses?: never</code></dt>
<dd></dd>

<dt><code>destinationAddress?: never</code></dt>
<dd></dd>

<dt><code>allowedDestinationAddresses: string[]</code></dt>
<dd>The only verified addresses that the binding can send email to.</dd>

<dt><code>allowedSenderAddresses?: string[]</code></dt>
<dd>The only addresses that the binding can send email from.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>destinationAddress: "value", (destinationAddress reference)</summary>



<code>destinationAddress</code>Required<a href="#config-reference-bindings-bindings-sendemail-default-destinationaddress">Link to destinationAddress</a>

<code>destinationAddress: string</code>

The only verified address that the binding can send email to.

</details>

}),

<details>

<summary>MY_STREAM: bindings.stream(), (stream reference)</summary>



<code>stream</code>Builder<a href="#config-reference-bindings-bindings-stream-default">Link to stream</a>

<code>stream(options?: StreamBindingOptions): StreamBinding$1;</code>

A binding to <a href="https://developers.cloudflare.com/stream/manage-video-library/bindings/">Cloudflare Stream</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>MY_TEXT: bindings.text("production"), (text reference)</summary>



<code>text</code>Builder<a href="#config-reference-bindings-bindings-text-default">Link to text</a>

<code>text&lt;T extends string&gt;(value: T): TextBinding&lt;T&gt;;</code>

A text <a href="https://developers.cloudflare.com/workers/configuration/environment-variables/">environment variable</a>.

</details>

<details>

<summary>MY_VECTORIZE: bindings.vectorize({ (vectorize reference)</summary>



<code>vectorize</code>Builder<a href="#config-reference-bindings-bindings-vectorize-default">Link to vectorize</a>

<code>vectorize(options: VectorizeBindingOptions): VectorizeBinding;</code>

A binding to a <a href="https://developers.cloudflare.com/vectorize/reference/client-api/">Vectorize</a> index.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>name: string</code></dt>
<dd>The name of the index.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>name: "my-resource", (name reference)</summary>



<code>name</code>Required<a href="#config-reference-bindings-bindings-vectorize-default-name">Link to name</a>

<code>name: string</code>

The name of the index.

</details>

}),

<details>

<summary>MY_VERSION_METADATA: bindings.versionMetadata(), (versionMetadata reference)</summary>



<code>versionMetadata</code>Builder<a href="#config-reference-bindings-bindings-versionmetadata-default">Link to versionMetadata</a>

<code>versionMetadata(): VersionMetadataBinding;</code>

A binding to the Worker version's <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/version-metadata/">metadata</a>.

</details>

<details>

<summary>MY_VPC_NETWORK: bindings.vpcNetwork({ (vpcNetwork reference)</summary>



<code>vpcNetwork</code>Builder<a href="#config-reference-bindings-bindings-vpcnetwork-default">Link to vpcNetwork</a>

<code>vpcNetwork(options: VpcNetworkBindingOptions): VpcNetworkBinding;</code>

A binding to a <a href="https://developers.cloudflare.com/workers-vpc/configuration/vpc-networks/">VPC network</a>.

<details>

<summary>Options (5)</summary>



<dl>

<dt><code>tunnelId: string</code></dt>
<dd>The ID of the Cloudflare Tunnel to route traffic through. Mutually exclusive with <code>networkId</code>.</dd>

<dt><code>networkId?: never</code></dt>
<dd></dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd>

<dt><code>tunnelId?: never</code></dt>
<dd></dd>

<dt><code>networkId: string</code></dt>
<dd>The ID of the network to route traffic through. Mutually exclusive with <code>tunnelId</code>.</dd>

</dl></details>



</details>

<details>

<summary>tunnelId: "tunnel-id", (tunnelId reference)</summary>



<code>tunnelId</code>Required<a href="#config-reference-bindings-bindings-vpcnetwork-default-tunnelid">Link to tunnelId</a>

<code>tunnelId: string</code>

The ID of the Cloudflare Tunnel to route traffic through. Mutually exclusive with <code>networkId</code>.

</details>

}),

<details>

<summary>MY_VPC_SERVICE: bindings.vpcService({ (vpcService reference)</summary>



<code>vpcService</code>Builder<a href="#config-reference-bindings-bindings-vpcservice-default">Link to vpcService</a>

<code>vpcService(options: VpcServiceBindingOptions): VpcServiceBinding;</code>

A binding to a <a href="https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/">VPC service</a>.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>id: string</code></dt>
<dd>The ID of the VPC service.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>id: "resource-id", (id reference)</summary>



<code>id</code>Required<a href="#config-reference-bindings-bindings-vpcservice-default-id">Link to id</a>

<code>id: string</code>

The ID of the VPC service.

</details>

}),

<details>

<summary>MY_WORKER: bindings.worker({ (worker reference)</summary>



<code>worker</code>Builder<a href="#config-reference-bindings-bindings-worker-default">Link to worker</a>

<code>worker&lt;TWorker extends WorkerReference, TExportName extends WorkerEntrypointExportName&lt;TWorker&gt; | undefined = undefined&gt;(options: WorkerBindingOptions&lt;TWorker, TExportName&gt;): WorkerBinding&lt;TWorker, NoInfer&lt;TExportName&gt;&gt;;</code>

A binding to a <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/">Worker</a>.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>worker: TWorker</code></dt>
<dd>The name or definition of the Worker to bind to. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.</dd>

<dt><code>exportName?: TExportName</code></dt>
<dd>The name of the export to bind to. Defaults to the default export.</dd>

<dt><code>props?: Record&lt;string, unknown&gt;</code></dt>
<dd>Properties made available to the bound Worker as <code>ctx.props</code>.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>worker: "my-worker", (worker reference)</summary>



<code>worker</code>Required<a href="#config-reference-bindings-bindings-worker-default-worker">Link to worker</a>

<code>worker: TWorker</code>

The name or definition of the Worker to bind to. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.

</details>

}),

<details>

<summary>MY_WORKER_LOADER: bindings.workerLoader(), (workerLoader reference)</summary>



<code>workerLoader</code>Builder<a href="#config-reference-bindings-bindings-workerloader-default">Link to workerLoader</a>

<code>workerLoader(): WorkerLoaderBinding;</code>

A binding to a <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/worker-loader/">Worker Loader</a>.

</details>

<details>

<summary>MY_WORKFLOW: bindings.workflow({ (workflow reference)</summary>



<code>workflow</code>Builder<a href="#config-reference-bindings-bindings-workflow-default">Link to workflow</a>

<code>workflow&lt;TWorker extends WorkerReference, TExportName extends WorkflowExportName&lt;TWorker&gt;&gt;(options: WorkflowBindingOptions&lt;TWorker, TExportName&gt;): WorkflowBinding&lt;TWorker, NoInfer&lt;TExportName&gt;&gt;;</code>

A binding to a <a href="https://developers.cloudflare.com/workflows/build/workers-api/">Workflow</a>.

<details>

<summary>Options (3)</summary>



<dl>

<dt><code>name: string</code></dt>
<dd>The name of the Workflow.</dd>

<dt><code>worker: TWorker</code></dt>
<dd>The name or definition of the Worker that exports the Workflow. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.</dd>

<dt><code>exportName: TExportName</code></dt>
<dd>The exported class name of the Workflow.</dd></dl></details>



</details>

<details>

<summary>name: "my-resource", (name reference)</summary>



<code>name</code>Required<a href="#config-reference-bindings-bindings-workflow-default-name">Link to name</a>

<code>name: string</code>

The name of the Workflow.

</details>

<details>

<summary>worker: "my-worker", (worker reference)</summary>



<code>worker</code>Required<a href="#config-reference-bindings-bindings-workflow-default-worker">Link to worker</a>

<code>worker: TWorker</code>

The name or definition of the Worker that exports the Workflow. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.

</details>

<details>

<summary>exportName: "MyWorkflow", (exportName reference)</summary>



<code>exportName</code>Required<a href="#config-reference-bindings-bindings-workflow-default-exportname">Link to exportName</a>

<code>exportName: TExportName</code>

The exported class name of the Workflow.

</details>

}),

},

},

});

### Triggers

import { defineConfig, triggers } from "cf/config";

import \* as entrypoint from "./src/index" with { type: "cf-worker" };

export default defineConfig({

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-reference-triggers-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "trigger-showcase", (name reference)</summary>



<code>name</code>Required<a href="#config-reference-triggers-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-reference-triggers-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-reference-triggers-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>triggers: [ (triggers reference)</summary>



<code>triggers</code>Optional<a href="#config-reference-triggers-workerconfig-triggers">Link to triggers</a>

<code>triggers?: Trigger[]</code>

Event triggers that invoke the Worker: fetch routes, queue consumers, cron schedules, Email Routing addresses, and raw sockets. Create entries with <code>triggers.fetch()</code>, <code>triggers.queue()</code>, <code>triggers.scheduled()</code>, <code>triggers.email()</code>, or <code>triggers.connect()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-triggers">Declare triggers</a>.

</details>

<details>

<summary>triggers.fetch({ (fetch reference)</summary>



<code>fetch</code>Builder<a href="#config-reference-triggers-triggers-fetch-default">Link to fetch</a>

<code>fetch(options: FetchTriggerOptions): FetchTrigger;</code>

A trigger that invokes the Worker's <code>fetch()</code> handler for requests that match a <a href="https://developers.cloudflare.com/workers/configuration/routing/routes/">route</a>.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>pattern: string</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workers/configuration/routing/routes/">route</a> pattern, such as <code>"example.com/*"</code>.</dd>

<dt><code>zone?: string</code></dt>
<dd>The name or ID of the zone that the pattern belongs to. Required when the pattern is ambiguous.</dd></dl></details>



</details>

<details>

<summary>pattern: "example.com/*", (pattern reference)</summary>



<code>pattern</code>Required<a href="#config-reference-triggers-triggers-fetch-default-pattern">Link to pattern</a>

<code>pattern: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/routing/routes/">route</a> pattern, such as <code>"example.com/*"</code>.

</details>

<details>

<summary>zone: "example.com", (zone reference)</summary>



<code>zone</code>Optional<a href="#config-reference-triggers-triggers-fetch-default-zone">Link to zone</a>

<code>zone?: string</code>

The name or ID of the zone that the pattern belongs to. Required when the pattern is ambiguous.

</details>

}),

<details>

<summary>triggers.queue({ (queue reference)</summary>



<code>queue</code>Builder<a href="#config-reference-triggers-triggers-queue-default">Link to queue</a>

<code>queue(options: QueueConsumerTriggerOptions): QueueConsumerTrigger;</code>

A trigger that invokes the Worker's <code>queue()</code> handler when messages arrive on a <a href="https://developers.cloudflare.com/queues/">queue</a>.

<details>

<summary>Options (8)</summary>



<dl>

<dt><code>name: string</code></dt>
<dd>The name of the queue to consume.</dd>

<dt><code>deadLetterQueue?: string</code></dt>
<dd>The name of the <a href="https://developers.cloudflare.com/queues/configuration/dead-letter-queues/">dead letter queue</a> for messages that fail to be consumed.</dd>

<dt><code>maxBatchSize?: number</code></dt>
<dd>The maximum number of messages per batch.</dd>

<dt><code>maxBatchTimeout?: number</code></dt>
<dd>The maximum number of seconds to wait to fill a batch with messages.</dd>

<dt><code>maxConcurrency?: number</code></dt>
<dd>The maximum number of concurrent consumer invocations. If unset, the consumer scales to keep up with the message backlog. Refer to <a href="https://developers.cloudflare.com/queues/configuration/consumer-concurrency/">Consumer concurrency</a>.</dd>

<dt><code>maxRetries?: number</code></dt>
<dd>The maximum number of retries for each message.</dd>

<dt><code>retryDelay?: number</code></dt>
<dd>The number of seconds to wait before retrying a message.</dd>

<dt><code>visibilityTimeoutMs?: number</code></dt>
<dd>The number of milliseconds before pulled messages become visible again.</dd></dl></details>



</details>

<details>

<summary>name: "jobs", (name reference)</summary>



<code>name</code>Required<a href="#config-reference-triggers-triggers-queue-default-name">Link to name</a>

<code>name: string</code>

The name of the queue to consume.

</details>

<details>

<summary>maxBatchSize: 20, (maxBatchSize reference)</summary>



<code>maxBatchSize</code>Optional<a href="#config-reference-triggers-triggers-queue-default-maxbatchsize">Link to maxBatchSize</a>

<code>maxBatchSize?: number</code>

The maximum number of messages per batch.

</details>

}),

<details>

<summary>triggers.scheduled({ (scheduled reference)</summary>



<code>scheduled</code>Builder<a href="#config-reference-triggers-triggers-scheduled-default">Link to scheduled</a>

<code>scheduled(options: ScheduledTriggerOptions): ScheduledTrigger;</code>

A trigger that invokes the Worker's <code>scheduled()</code> handler on a <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/">cron schedule</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>schedule: string</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/#supported-cron-expressions">cron expression</a> that sets the schedule, such as <code>"0 * * * *"</code>.</dd>

</dl></details>



</details>

<details>

<summary>schedule: "0 * * * *", (schedule reference)</summary>



<code>schedule</code>Required<a href="#config-reference-triggers-triggers-scheduled-default-schedule">Link to schedule</a>

<code>schedule: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/#supported-cron-expressions">cron expression</a> that sets the schedule, such as <code>"0 * * * *"</code>.

</details>

}),

<details>

<summary>triggers.email({ (email reference)</summary>



<code>email</code>Builder<a href="#config-reference-triggers-triggers-email-default">Link to email</a>

<code>email(options: EmailTriggerOptions): EmailTrigger;</code>

A trigger that invokes the Worker's <code>email()</code> handler for email that <a href="https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/">Email Routing</a> receives at the given addresses.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>addresses: string[]</code></dt>
<dd>The <a href="https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/">Email Routing</a> addresses that the Worker handles. Each entry is a recipient address, such as <code>"support@example.com"</code>, or a catch-all, such as <code>"*@example.com"</code>.</dd>

</dl></details>



</details>

<details>

<summary>addresses: ["support@example.com"], (addresses reference)</summary>



<code>addresses</code>Required<a href="#config-reference-triggers-triggers-email-default-addresses">Link to addresses</a>

<code>addresses: string[]</code>

The <a href="https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/">Email Routing</a> addresses that the Worker handles. Each entry is a recipient address, such as <code>"support@example.com"</code>, or a catch-all, such as <code>"*@example.com"</code>.

</details>

}),

<details>

<summary>triggers.connect({ (connect reference)</summary>



<code>connect</code>Builder<a href="#config-reference-triggers-triggers-connect-default">Link to connect</a>

<code>connect(options: ConnectTriggerOptions): ConnectTrigger;</code>

A trigger that invokes the Worker's <a href="https://developers.cloudflare.com/workers/runtime-apis/handlers/connect/"><code>connect()</code> handler</a> for TCP or UDP connections on a port.

<details>

<summary>Options (6)</summary>



<dl>

<dt><code>port: number</code></dt>
<dd>The port to listen on.</dd>

<dt><code>address?: string</code></dt>
<dd>The address to bind to.</dd>

<dt><code>protocol: "tcp"</code></dt>
<dd>The transport protocol.</dd>

<dt><code>protocol: "udp"</code></dt>
<dd>The transport protocol.</dd>

<dt><code>idleTimeoutMs?: number</code></dt>
<dd>The idle timeout in milliseconds after which a peer flow is closed.</dd>

<dt><code>maxPendingBytes?: number</code></dt>
<dd>The maximum number of pending datagram bytes per peer flow.</dd></dl></details>



</details>

<details>

<summary>protocol: "tcp", (protocol reference)</summary>



<code>protocol</code>Required<a href="#config-reference-triggers-triggers-connect-default-protocol">Link to protocol</a>

<code>protocol: "tcp"</code>

The transport protocol.

</details>

<details>

<summary>port: 5432, (port reference)</summary>



<code>port</code>Required<a href="#config-reference-triggers-triggers-connect-default-port">Link to port</a>

<code>port: number</code>

The port to listen on.

</details>

}),

],

},

});

### Exports

import { defineConfig, exports } from "cf/config";

import \* as entrypoint from "./src/index" with { type: "cf-worker" };

export default defineConfig({

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-reference-exports-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "export-showcase", (name reference)</summary>



<code>name</code>Required<a href="#config-reference-exports-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-reference-exports-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-reference-exports-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>exports: { (exports reference)</summary>



<code>exports</code>Optional<a href="#config-reference-exports-workerconfig-exports">Link to exports</a>

<code>exports?: Record&lt;string, Export&gt;</code>

Settings for the Worker's exports, keyed by export name: <code>default</code> or the name of an exported class. Create entries with <code>exports.worker()</code>, <code>exports.durableObject()</code>, or <code>exports.workflow()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-exports">Declare exports</a>.

</details>

<details>

<summary>LiveClass: exports.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-reference-exports-exports-durableobject-created">Link to durableObject</a>

<code>durableObject&lt;TContainer extends ContainerDefinition | undefined = undefined&gt;(options: DurableObjectCreatedExportOptions&lt;TContainer&gt;): DurableObjectCreatedExport&lt;TContainer&gt;;</code>

A <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#define-a-durable-object-class">Durable Object</a> class that the Worker exports.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>state?: "created"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>storage: "sqlite"</code></dt>
<dd>The SQLite storage backend, recommended for new classes.</dd>

<dt><code>container?: TContainer</code></dt>
<dd>The Container application to attach to the Durable Object, from <code>defineContainer()</code>.</dd>

<dt><code>storage: "legacy-kv"</code></dt>
<dd>The key-value storage backend, for namespaces that already use it.</dd></dl></details>



</details>

<details>

<summary>storage: "sqlite", (storage reference)</summary>



<code>storage</code>Required<a href="#config-reference-exports-exports-durableobject-created-storage">Link to storage</a>

<code>storage: "sqlite"</code>

The SQLite storage backend, recommended for new classes.

</details>

}),

<details>

<summary>RemovedClass: exports.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-reference-exports-exports-durableobject-deleted">Link to durableObject</a>

<code>durableObject(options: DurableObjectDeletedExportOptions): DurableObjectDeletedExport;</code>

A deleted Durable Object class, whose namespace and data are <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#delete-a-durable-object-class">permanently deleted</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>state: "deleted"</code></dt>
<dd>The lifecycle state of the class.</dd></dl></details>



</details>

<details>

<summary>state: "deleted", (state reference)</summary>



<code>state</code>Required<a href="#config-reference-exports-exports-durableobject-deleted-state">Link to state</a>

<code>state: "deleted"</code>

The lifecycle state of the class.

</details>

}),

<details>

<summary>OldClass: exports.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-reference-exports-exports-durableobject-renamed">Link to durableObject</a>

<code>durableObject(options: DurableObjectRenamedExportOptions): DurableObjectRenamedExport;</code>

A Durable Object class <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#rename-a-durable-object-class">renamed</a> to the live class named by <code>renamedTo</code>.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>state: "renamed"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>renamedTo: string</code></dt>
<dd>The new name of the class, which must have a live entry in <code>exports</code>.</dd>

</dl></details>



</details>

<details>

<summary>state: "renamed", (state reference)</summary>



<code>state</code>Required<a href="#config-reference-exports-exports-durableobject-renamed-state">Link to state</a>

<code>state: "renamed"</code>

The lifecycle state of the class.

</details>

<details>

<summary>renamedTo: "NewClass", (renamedTo reference)</summary>



<code>renamedTo</code>Required<a href="#config-reference-exports-exports-durableobject-renamed-renamedto">Link to renamedTo</a>

<code>renamedTo: string</code>

The new name of the class, which must have a live entry in <code>exports</code>.

</details>

}),

<details>

<summary>OutgoingClass: exports.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-reference-exports-exports-durableobject-transferred">Link to durableObject</a>

<code>durableObject(options: DurableObjectTransferredExportOptions): DurableObjectTransferredExport;</code>

A Durable Object class whose namespace is <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#transfer-a-durable-object-class-between-workers">transferred</a> to another Worker in the same account. The other Worker must first deploy an <code>"expecting-transfer"</code> entry.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>state: "transferred"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>transferredTo: string</code></dt>
<dd>The name of the Worker to transfer the namespace to.</dd></dl></details>



</details>

<details>

<summary>state: "transferred", (state reference)</summary>



<code>state</code>Required<a href="#config-reference-exports-exports-durableobject-transferred-state">Link to state</a>

<code>state: "transferred"</code>

The lifecycle state of the class.

</details>

<details>

<summary>transferredTo: "target-worker", (transferredTo reference)</summary>



<code>transferredTo</code>Required<a href="#config-reference-exports-exports-durableobject-transferred-transferredto">Link to transferredTo</a>

<code>transferredTo: string</code>

The name of the Worker to transfer the namespace to.

</details>

}),

<details>

<summary>IncomingClass: exports.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-reference-exports-exports-durableobject-expecting-transfer">Link to durableObject</a>

<code>durableObject&lt;TContainer extends ContainerDefinition | undefined = undefined&gt;(options: DurableObjectExpectingTransferExportOptions&lt;TContainer&gt;): DurableObjectExpectingTransferExport&lt;TContainer&gt;;</code>

A Durable Object class that <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#transfer-a-durable-object-class-between-workers">receives</a> a namespace from another Worker. It becomes a live class when the other Worker deploys its <code>"transferred"</code> entry.

<details>

<summary>Options (5)</summary>



<dl>

<dt><code>state: "expecting-transfer"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>transferFrom: string</code></dt>
<dd>The name of the Worker to transfer the namespace from.</dd>

<dt><code>storage: "sqlite"</code></dt>
<dd>The SQLite storage backend, recommended for new classes.</dd>

<dt><code>container?: TContainer</code></dt>
<dd>The Container application to attach to the Durable Object, from <code>defineContainer()</code>.</dd>

<dt><code>storage: "legacy-kv"</code></dt>
<dd>The key-value storage backend, for namespaces that already use it.</dd></dl></details>



</details>

<details>

<summary>state: "expecting-transfer", (state reference)</summary>



<code>state</code>Required<a href="#config-reference-exports-exports-durableobject-expecting-transfer-state">Link to state</a>

<code>state: "expecting-transfer"</code>

The lifecycle state of the class.

</details>

<details>

<summary>storage: "sqlite", (storage reference)</summary>



<code>storage</code>Required<a href="#config-reference-exports-exports-durableobject-expecting-transfer-storage">Link to storage</a>

<code>storage: "sqlite"</code>

The SQLite storage backend, recommended for new classes.

</details>

<details>

<summary>transferFrom: "source-worker", (transferFrom reference)</summary>



<code>transferFrom</code>Required<a href="#config-reference-exports-exports-durableobject-expecting-transfer-transferfrom">Link to transferFrom</a>

<code>transferFrom: string</code>

The name of the Worker to transfer the namespace from.

</details>

}),

<details>

<summary>ApiEntrypoint: exports.worker({ (worker reference)</summary>



<code>worker</code>Builder<a href="#config-reference-exports-exports-worker-default">Link to worker</a>

<code>worker(options?: WorkerEntrypointExportOptions): WorkerEntrypointExport;</code>

An <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/#named-entrypoints">entrypoint</a> that the Worker exports, either the default export or a <code>WorkerEntrypoint</code> class.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>cache?: { /** Whether caching is enabled. */ enabled: boolean; }</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/cache/configuration/#per-entrypoint-caching">Workers Cache</a> settings for the entrypoint, which override the Worker's <code>cache</code> settings.</dd></dl></details>



</details>

<details>

<summary>cache: { (cache reference)</summary>



<code>cache</code>Optional<a href="#config-reference-exports-exports-worker-default-cache">Link to cache</a>

<code>cache?: { /** Whether caching is enabled. */ enabled: boolean; }</code>

<a href="https://developers.cloudflare.com/workers/cache/configuration/#per-entrypoint-caching">Workers Cache</a> settings for the entrypoint, which override the Worker's <code>cache</code> settings.

</details>

<details>

<summary>enabled: true, (enabled reference)</summary>



<code>enabled</code>Required<a href="#config-reference-exports-exports-worker-default-cache-enabled">Link to enabled</a>

<code>enabled: boolean</code>

Whether caching is enabled.

</details>

},

}),

<details>

<summary>CheckoutWorkflow: exports.workflow({ (workflow reference)</summary>



<code>workflow</code>Builder<a href="#config-reference-exports-exports-workflow-default">Link to workflow</a>

<code>workflow(options: WorkflowExportOptions): WorkflowExport;</code>

A <a href="https://developers.cloudflare.com/workflows/build/workers-api/#declare-workflows-in-exports">Workflow</a> that the Worker exports. The export must be a class that extends <code>WorkflowEntrypoint</code>.

<details>

<summary>Options (7)</summary>



<dl>

<dt><code>events?: ArtifactsEventSubscription[]</code></dt>
<dd>The <a href="https://developers.cloudflare.com/artifacts/guides/event-subscriptions/">Artifacts events</a> that start instances of the Workflow.</dd>

<dt><code>name: string</code></dt>
<dd>The name of the Workflow.</dd>

<dt><code>limits?: { /** * The maximum number of * [steps](https://developers.cloudflare.com/workflows/build/workers-api/#workflow-step-limits) * that an instance can run. */ steps?: number; }</code></dt>
<dd>Limits for instances of the Workflow.</dd>

<dt><code>concurrency?: { /** * The maximum number of instances that can * [run at the same time](https://developers.cloudflare.com/workflows/build/concurrency-limits/#per-workflow-concurrency-limits). */ limit?: number; }</code></dt>
<dd>Concurrency settings for the Workflow.</dd>

<dt><code>schedules?: string | string[]</code></dt>
<dd><a href="https://developers.cloudflare.com/workflows/build/trigger-workflows/#schedule-a-workflow-directly">Cron schedules</a> that start instances of the Workflow.</dd>

<dt><code>defaultRetention?: { /** * The retention period for instances that completed successfully or were * terminated. */ successRetention?: number | string; /** The retention period for instances that errored. */ errorRetention?: number | string; }</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workflows/build/workers-api/#default-instance-retention">default retention</a> for instances of the Workflow, used when an instance does not set its own. Values are milliseconds or a duration string, such as <code>"3 days"</code>.</dd>

<dt><code>jurisdiction?: (typeof WORKFLOW_JURISDICTIONS)[number]</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workflows/reference/data-location/">jurisdiction</a> that the Workflow's instances run and store data in. It cannot be changed after the Workflow is created.</dd></dl></details>



</details>

<details>

<summary>name: "checkout-workflow", (name reference)</summary>



<code>name</code>Required<a href="#config-reference-exports-exports-workflow-default-name">Link to name</a>

<code>name: string</code>

The name of the Workflow.

</details>

<details>

<summary>limits: { (limits reference)</summary>



<code>limits</code>Optional<a href="#config-reference-exports-exports-workflow-default-limits">Link to limits</a>

<code>limits?: { /** * The maximum number of * [steps](https://developers.cloudflare.com/workflows/build/workers-api/#workflow-step-limits) * that an instance can run. */ steps?: number; }</code>

Limits for instances of the Workflow.

</details>

<details>

<summary>steps: 100, (steps reference)</summary>



<code>steps</code>Optional<a href="#config-reference-exports-exports-workflow-default-limits-steps">Link to steps</a>

<code>steps?: number</code>

The maximum number of <a href="https://developers.cloudflare.com/workflows/build/workers-api/#workflow-step-limits">steps</a> that an instance can run.

</details>

},

}),

},

},

});

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cf/projects/config-explorer/#page","headline":"Configuration explorer","description":"See how cloudflare.config.ts describes each part of an application, and what each typed field means.","url":"https://developers.cloudflare.com/cf/projects/config-explorer/","inLanguage":"en","image":"https://developers.cloudflare.com/cf/projects/config-explorer/og.png?v=8877be631a13b653","dateModified":"2026-09-29","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
