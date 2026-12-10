---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Run, build, and deploy Workers projects with the Cloudflare CLI, including modes, prebuilt deploys, and previews.
title: Develop, build, and deploy
image: https://developers.cloudflare.com/cf/projects/og.png?v=08ae0671b2972952
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cf/llms.txt
> Use this file to discover all available pages before exploring further.

# Develop, build, and deploy

`cf` develops, builds, and deploys Workers projects with the same CLI that manages the rest of your Cloudflare account. To create a project, follow [Deploy your first Worker](https://developers.cloudflare.com/cf/get-started/first-worker/).

Configure the project with [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/). Builds write Build Output to `.cloudflare/output/v1/`.

## How `cf` runs your project

`cf` does not run a dev server or bundler itself. For `cf dev`, `cf build`, and every other command that builds first, `cf` hands the work to one of these tools:

1. **The framework's own command.** When `cf` detects a supported framework, it runs that framework's dev or build command with the executable installed in your project, including a dependency hoisted to the workspace root. In a Vite or Vite+ project, including a project created with `cf init`, that is `vite` or `vp`.
2. **An installed Cloudflare build tool.** Otherwise, `cf` uses the Cloudflare build tool listed in the project's `package.json` dependencies: the Cloudflare Vite plugin, or Wrangler when the Vite plugin is not listed.

`cf` supports the latest release of the Cloudflare Vite plugin 2.0 and the latest release of Wrangler. The Vite plugin 2.0 does not depend on Wrangler.

Wrangler builds projects such as those that `cf migrate` converts with the Wrangler bundler, and static sites that [automatic configuration](#automatic-configuration) sets up. These projects keep build settings, such as the static assets directory, in a generated `wrangler.config.ts` file. That file is experimental and can change.

`cf build` and `cf deploy` run the framework's own build command, such as `vite build` or `astro build`, not the `build` script in `package.json`. If your `build` script runs extra steps, such as `tsc -b && vite build`, chain those steps with `cf build` in your own script instead:

*package.jsonjson*

```json
{
	"scripts": {
		"build": "tsc -b && cf build"
	}
}
```

`cf dev` forwards extra arguments to the selected development server. This applies to framework commands and installed Cloudflare build tools. To set the port and host in a Vite project, run:

```sh
cf dev --port 8788 --host 127.0.0.1
```

Use `--` to separate server arguments from `cf` options:

```sh
cf dev -- --port 8788 --host 127.0.0.1
```

Supported arguments depend on the selected development server. The server rejects arguments it does not support, even after `--`.

`cf build` accepts only `--mode`. For framework support for `--mode`, refer to [Modes](#modes).

## Automatic configuration

When a project has no `cloudflare.config.ts`, `cf` tries to detect its framework and set the project up for Cloudflare before it continues. This automatic configuration runs from these commands:

- `cf dev` and `cf build`
- `cf deploy`, including `cf deploy --dry-run`
- `cf previews deploy`
- `cf workers versions create`, `cf workers triggers deploy`, and `cf workers check`
- `cf init`

A project counts as configured only when `cloudflare.config.ts` exists in the directory where you run the command. Passing `--prebuilt` skips automatic configuration.

In a terminal, `cf` shows the planned changes and asks before it applies them. Without a terminal, or in CI, it applies the changes and installs packages without asking. Run `cf init .` locally before you set up CI. It configures an existing project without building it. Review the changes and commit them. For the list of changes, refer to [Start from an existing project](https://developers.cloudflare.com/cf/get-started/first-worker/#start-from-an-existing-project).

Wrangler projects

In a project that has `wrangler.jsonc`, `wrangler.json`, or `wrangler.toml` without `cloudflare.config.ts`, `cf init .`, `cf dev`, `cf build`, `cf deploy`, and the other build commands do not fall back to framework setup. In a terminal with a single Wrangler configuration file, `cf` asks whether to run `cf migrate` first. If you decline, if multiple Wrangler configuration files exist, or in CI and other non-interactive runs, `cf` stops without modifying any files. Refer to [Migrate a Wrangler project](https://developers.cloudflare.com/cf/wrangler/migrate/).

## Start development

Start the project's development server:

```sh
cf dev
```

The dev server prints its local URL. Append `/cdn-cgi/local/explorer` to that URL to open [Local Explorer](https://developers.cloudflare.com/workers/local-development/local-explorer/). Use it to inspect local binding data, view logs and traces, and [test Cron Triggers](https://developers.cloudflare.com/workers/local-development/local-explorer/#test-cron-triggers) with a chosen cron expression and scheduled time.

### Local variables and secrets

During `cf dev`, the development server reads values for your Worker's variables and secrets from files in the project directory. When you pass `--mode`, it also reads the files for that mode.

The Cloudflare Vite plugin reads both of these groups:

- `.env`, `.env.local`, `.env.<MODE>`, and `.env.<MODE>.local`, in that order. A value in a later file overrides the same variable in an earlier one.
- `.dev.vars.<MODE>` if it exists, otherwise `.dev.vars`.

Wrangler reads `.dev.vars.<MODE>` if it exists, otherwise `.dev.vars`. It reads the `.env` files only when the project has no `.dev.vars` file.

`cf` also reads its own credentials, such as `CLOUDFLARE_API_TOKEN`, from the same `.env` files. For details, refer to [Load credentials from a .env file](https://developers.cloudflare.com/cf/get-started/#load-credentials-from-a-env-file).

## Build

Build the project:

```sh
cf build
```

After the build finishes, `cf` reads and validates `.cloudflare/output/v1/`. `cf build` does not upload anything and does not need credentials.

## Deploy

`cf deploy` builds the project, validates Build Output, resolves your credentials and account, uploads a new Worker Version, and deploys it:

```sh
cf deploy
```

Sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN`, before you deploy. For details, refer to [Sign in](https://developers.cloudflare.com/cf/get-started/#sign-in).

`cf deploy` can provision missing resources for bindings that omit resource identifiers. It does not write provisioned identifiers back to `cloudflare.config.ts`. To make those bindings fail instead, pass `--no-provision`.

`cf deploy` accepts these options:

| Option | Purpose |
| --- | --- |
| `--dry-run` | Builds and validates the Worker without uploading it |
| `--message <TEXT>` | Records a message on the Worker Version |
| `--tag <TAG>` | Records a tag on the Worker Version |
| `--secrets-file <PATH>` | Uploads secrets from a JSON or `.env` format file with the version |
| `--dispatch-namespace <NAMESPACE>` | Deploys a Workers for Platforms user Worker to that dispatch namespace |
| `--containers-rollout <STRATEGY>` | Sets the Container rollout strategy: `immediate`, `gradual`, or `none` |
| `--worker <NAME>` | Selects a Worker from Build Output instead of the default Worker |
| `--prebuilt` | Deploys existing Build Output without building |
| `--no-provision` | Fails on bindings without resource identifiers instead of creating resources |
| `--force` | Replaces an active Worker traffic split without prompting and allows upload in CI despite conflicting remote Worker changes |

When the Worker has an active traffic split, `cf deploy` asks for confirmation before replacing the split with a 100% rollout. Pass `--force` to skip the prompt; declining keeps the existing split and exits with a non-zero status.

`--dry-run` sends no API requests and needs no credentials, so you can validate a project before you sign in. In a project without `cloudflare.config.ts`, it still runs automatic configuration first, which can install packages and change files.

```sh
cf deploy --dry-run
cf deploy --message "Fix header parsing" --tag v1.2.0
```

### Deploy a static assets directory

To deploy a directory of files that another tool already built, such as a static site, pass the directory:

```sh
cf deploy ./dist
```

`cf` skips the build and deploys the files as an assets-only Worker. When the project has a `cloudflare.config.ts`, `cf` uses its Worker settings, such as the name. Otherwise, it names the Worker after the `name` in `package.json`, or after the project directory. `cf previews deploy` and `cf workers versions create` accept a directory in the same way.

When the directory has no `.assetsignore` file, `cf` applies default ignore rules to skip project files such as `/functions`, `/_worker.js`, `/_routes.json`, `/package.json`, and `/tsconfig.json`, and prints the rules and count of skipped paths. Add your own `.assetsignore` (even an empty file) to replace the defaults, or set `DEBUG=1` to see individual skipped paths.

Use this form only for projects without server-side code. When `cloudflare.config.ts` configures a Worker entrypoint or Containers, the command fails. Run it without the directory so that `cf` builds the project. You cannot combine a directory with `--prebuilt` or `--worker`.

## Modes

A mode selects which configuration a function-form `cloudflare.config.ts` returns. Pass it with `--mode` or `-m`:

```sh
cf dev --mode staging
cf build -m staging
cf deploy --mode staging
```

When you omit `--mode`, the Cloudflare Vite plugin uses `development` for `cf dev` and `production` for builds. Builds through Wrangler and API commands leave the mode `undefined`. For the full list, refer to [Select a mode](https://developers.cloudflare.com/cf/projects/cloudflare-config/#select-a-mode).

When `cf` runs a framework's own command, only Vite and Astro accept `--mode`. Other framework commands fail with an error. Refer to [A framework rejects `--mode`](#a-framework-rejects---mode).

This configuration deploys a separate staging Worker with its own API origin:

Select a highlighted line to show its type and description below it.

cloudflare.config.ts

Expand allCopy

import { bindings, defineConfig } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export default defineConfig(({ mode }) =&gt; { (defineConfig, mode reference)</summary>



<code>defineConfig</code>Function<a href="#modes-config-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



<code>mode</code>Context value<a href="#modes-config-defineconfig">Link to mode</a>

<code>mode: string | undefined</code>

The <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#select-a-mode">mode</a> that the config is evaluated in, such as <code>"staging"</code>, set with the <code>--mode</code> flag. Without the flag, Vite defaults to <code>"development"</code> when developing and <code>"production"</code> when building, the Vitest integration defaults to <code>"test"</code>, and other tools leave it <code>undefined</code>.

</details>

const isStaging = mode === "staging";

return {

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#modes-config-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: isStaging ? "example-worker-staging" : "example-worker", (name reference)</summary>



<code>name</code>Required<a href="#modes-config-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#modes-config-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#modes-config-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>env: { (env reference)</summary>



<code>env</code>Optional<a href="#modes-config-workerconfig-env">Link to env</a>

<code>env?: Record&lt;string, Binding | false | null | undefined&gt;</code>

Bindings on the Worker's <code>env</code> object, keyed by name. Create entries with the <code>bindings</code> methods, such as <code>bindings.kv()</code>. Entries set to <code>false</code>, <code>null</code>, or <code>undefined</code> are omitted, so bindings can be included conditionally. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings">Declare bindings</a>.

</details>

<details>

<summary>API_ORIGIN: bindings.text( (text reference)</summary>



<code>text</code>Builder<a href="#modes-config-bindings-text-default">Link to text</a>

<code>text&lt;T extends string&gt;(value: T): TextBinding&lt;T&gt;;</code>

A text <a href="https://developers.cloudflare.com/workers/configuration/environment-variables/">environment variable</a>.

</details>

isStaging

? "https://staging-api.example.com"

: "https://api.example.com",

),

},

},

};

});

Return one complete configuration for each mode. Programmatic configuration does not merge environment blocks the way Wrangler environments do. A mode deploys a separate Worker only when it returns a different `name`.

Build Output records the mode it was built with. Deploying with `--prebuilt` reuses the recorded mode automatically. If you pass `--mode`, it must match the recorded mode.

## Deploy a prebuilt build

Pass `--prebuilt` to deploy an existing `.cloudflare/output/v1/` directory without building. One CI job can build, and another can deploy the restored directory. `--prebuilt` also skips automatic configuration.

Without `--mode`, the deploy uses the mode that Build Output records. If you pass `--mode`, it must match that mode:

- When Build Output records a mode, `--mode` must name that mode.
- When Build Output records no mode, do not pass `--mode`.

Vite builds always record a mode. `cf build` without `--mode` records `production`, so you can deploy that build without `--mode`, or with `--mode production`:

```sh
cf build
cf deploy --prebuilt
```

Deploy a staging build with the staging mode:

```sh
cf build --mode staging
cf deploy --prebuilt --mode staging
```

Builds through Wrangler record a mode only when you pass `--mode` to `cf build`. To check the recorded mode, read `buildContext.mode` in `.cloudflare/output/v1/config.json`.

The same rule applies to `--prebuilt` with `cf previews deploy`, `cf workers versions create`, `cf workers triggers deploy`, and `cf workers check`. When the modes do not match, the command stops before it uploads anything and prints the `--mode` value to use.

For a complete pipeline, refer to [Use cf in CI](https://developers.cloudflare.com/cf/ci/).

## Upload a version

Upload a Worker Version without deploying it:

```sh
cf workers versions create
```

This command builds and validates the project the same way as `cf deploy`. It accepts `--prebuilt`, `--mode`, `--message`, `--tag`, `--secrets-file`, `--dry-run`, and `--worker`. Use `--preview-alias <ALIAS>` to give the version a [preview URL](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/) alias.

To send traffic to an uploaded version, create a deployment:

```sh
cf workers deployments create --worker example-worker --strategy percentage --versions '[{"version_id":"<VERSION_ID>","percentage":100}]'
```

## Deploy triggers

Apply trigger configuration from Build Output without uploading a new version:

```sh
cf workers triggers deploy
```

This command applies routes, custom domains, the `workers.dev` setting, cron schedules, Queue consumers, and Workflows. It builds the project unless you pass `--prebuilt`. It also accepts `--mode`, `--worker`, and `--dry-run`. A dry run sends no API requests.

## Deploy a preview

Deploy the project as a Worker Preview:

```sh
cf previews deploy
```

The command builds the project with `isPreview` set to `true`, so a function-form `cloudflare.config.ts` can return preview-specific settings. It then uploads the preview and prints the result as JSON.

The preview name defaults to the current branch. `cf` reads the branch from Workers Builds, GitHub Actions, or GitLab CI/CD, and then from Git. To override the branch name, pass `--preview-name`. This flag is required on a detached `HEAD` with no CI branch:

```sh
cf previews deploy --preview-name my-feature
```

The command accepts `--mode`, `--worker`, and `--prebuilt`. With `--prebuilt`, Build Output must come from a preview build, and the [mode rule](#deploy-a-prebuilt-build) applies. `--dry-run` checks the arguments and shows what the command would run, without building or uploading.

The JSON result contains `type`, `version`, `preview_id`, `preview_name`, `preview_slug`, `preview_urls`, `deployment_id`, and `deployment_urls`.

Previews do not support Durable Object-managed Containers. `cf deploy`, `cf workers versions create`, and `cf workers triggers deploy` refuse preview Build Output and print the `cf previews deploy` command to use instead.

## Profile Worker startup

Profile the Worker's startup performance locally:

```sh
cf workers check
```

The command builds the project unless you pass `--prebuilt`. It prints the bundle size and startup timings as JSON, and writes a CPU profile to `worker-startup.cpuprofile`. Use `--outfile <PATH>` to choose a different file. The command also accepts `--mode` and `--worker`.

The measurement runs on your machine. Use it to find where startup time goes, not to predict startup time on Cloudflare.

## Generate types

Generate TypeScript types from `cloudflare.config.ts`:

```sh
cf workers types
```

The command writes `.cloudflare/types/index.d.ts`, which contains the `Env` binding types and the Workers runtime types. Pass `--no-include-runtime` to leave out the runtime types, or `--mode` to evaluate the configuration for a named mode.

The Cloudflare Vite plugin writes the same file during development and builds. Run `cf workers types` in projects that build through Wrangler, or before a type check. Projects created with `cf init` include a `typecheck` script that runs `cf workers types` and then the Vite+ type check.

## Local resource data

Add `--local` to a supported command to run it against a local simulation instead of the Cloudflare API:

```sh
cf d1 raw <DATABASE_ID> --sql "SELECT 1" --local
cf r2 objects list --bucket-name <BUCKET_NAME> --local
```

`--local` works only for a few resources that local development provides. `cf` starts a short-lived local runtime for each command, so no dev server needs to be running. Local support covers these commands:

- `cf kv keys get`, `cf kv keys list`, `cf kv keys put`, and `cf kv keys delete`
- `cf kv keys bulk-get`, `cf kv keys bulk-put`, and `cf kv keys bulk-delete`
- `cf d1 raw`
- `cf d1 migrations list` and `cf d1 migrations apply`
- `cf r2 objects get`, `cf r2 objects put`, `cf r2 objects list`, `cf r2 objects delete`, and `cf r2 objects bulk-delete`
- `cf flagship apps flags list`, `get`, `create`, `update`, `patch`, `delete`, and `evaluate`
- `cf flagship apps evaluate get`
- `cf d1 list`, `cf kv namespaces list`, `cf flagship apps list`, and `cf r2 buckets list`

`cf d1 query` has no local equivalent. Use `cf d1 raw` instead. A command without a local equivalent fails with `This command has no local equivalent.` instead of calling the Cloudflare API.

By default, `--local` keeps its data in `.cloudflare/state/v3` next to the nearest `cloudflare.config.ts`. The Cloudflare Vite plugin 2.0 uses the same directory, so a command such as `cf kv keys list --local` reads the data your development server created. Pass `--persist-to <DIRECTORY>` to use `<DIRECTORY>/v3` instead. Outside a project, `--local` needs `--persist-to`. `--persist-to` works only with `--local`.

## Which configuration each command reads

Project commands, such as `cf dev`, `cf build`, and `cf deploy`, run a build tool that loads the whole `cloudflare.config.ts`, including the Worker and Containers.

Ordinary API commands, such as `cf d1 list`, read only `accountId` and `complianceRegion` from the nearest `cloudflare.config.ts` in the current directory or a parent directory. A syntax error, import error, or top-level runtime error in that file still stops them. For details, refer to [Set account defaults](https://developers.cloudflare.com/cf/projects/cloudflare-config/#set-account-defaults).

API credentials, such as `CLOUDFLARE_API_TOKEN`, can also come from a `.env` file in the current directory. Commands that build first, such as `cf deploy`, load those values after the build finishes. For details, refer to [Load credentials from a .env file](https://developers.cloudflare.com/cf/get-started/#load-credentials-from-a-env-file).

## Troubleshooting

### No dev server is installed

```txt
No Cloudflare dev server is installed in <PATH>.
```

`cf` found no framework that it recognizes and no Cloudflare build tool declared in `package.json`, for example in an empty directory. To create a project, run `cf init`.

### Dependencies are not installed

In a configured project whose dependencies are not installed, Vite reports that it cannot resolve `@cloudflare/vite-plugin`, or `cf` reports that a build tool is declared but not installed. Install dependencies with your package manager, then run the command again.

### Arguments are rejected

Check which development server `cf dev` selects and which arguments it supports. If a server argument conflicts with a `cf` option, pass it after `--`. The selected server still rejects unsupported arguments and invalid values.

### A framework rejects `--mode`

```txt
The detected command `<COMMAND>` does not currently support `--mode`.
```

Only Vite and Astro accept `--mode` when `cf` runs a framework command. Run the command without `--mode`.

### A prebuilt deploy rejects the mode

```txt
The Build Output was created with mode "production", but this command requested mode "staging". To use the existing Build Output, rerun with "--mode production". To deploy in staging mode, rebuild with "--mode staging" before deploying.
```

```txt
The Build Output does not record which mode it was created with, but this command requested mode "staging". Rebuild with "--mode staging" before deploying.
```

Pass the mode that Build Output records, or omit `--mode`. Refer to [Deploy a prebuilt build](#deploy-a-prebuilt-build).

### Build Output is missing

```txt
Build Output Specification: no root config found at <PATH>/.cloudflare/output/v1/config.json.
```

A `--prebuilt` command found no build. Run `cf build` first, or restore the complete `.cloudflare/output/v1/` directory from your build job. If the build job ran a beta release of `cf`, rebuild with the current release.

### Preview output reaches a production deploy

```txt
This build output is for a Preview. Run cf previews deploy --prebuilt --mode production instead.
```

The existing Build Output came from `cf previews deploy`. Run the suggested command to deploy the preview, or run `cf build` to create production output.

### The preview name cannot be determined

```txt
We couldn't determine a Preview name from CI or Git.
```

`cf previews deploy` found no branch name, for example on a detached `HEAD`. Pass a name with `--preview-name`:

```sh
cf previews deploy --preview-name <PREVIEW_NAME>
```

### A local command has no local equivalent

```txt
This command has no local equivalent. Re-run without --local to use the Cloudflare API.
```

The command does not support `--local`. For D1 queries, use `cf d1 raw` instead of `cf d1 query`. Otherwise, run the command without `--local`.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cf/projects/#page","headline":"Develop, build, and deploy","description":"Run, build, and deploy Workers projects with the Cloudflare CLI, including modes, prebuilt deploys, and previews.","url":"https://developers.cloudflare.com/cf/projects/","inLanguage":"en","image":"https://developers.cloudflare.com/cf/projects/og.png?v=08ae0671b2972952","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
