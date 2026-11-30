---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Learn how to manage your GitLab integration for Workers Builds
title: GitLab integration
image: https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/gitlab-integration/og.png?v=6cd63439178b94e9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# GitLab integration

Cloudflare supports connecting your GitLab repository to your Cloudflare Worker, and will automatically deploy your code every time you push a change.

## Features

Beyond automatic builds and deployments, the Cloudflare GitLab integration lets you monitor builds directly in GitLab, keeping you informed without leaving your workflow.

### Merge request comment

If a commit is on a merge request, Cloudflare will automatically post a comment on the merge request with the status of the build.

![GitLab merge request comment](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1890,height=586,format=webp/_astro/gitlab-pull-request-comment.CQVsQ21r.png)

A [Preview URL](https://developers.cloudflare.com/workers/previews/) will be provided for builds which perform `wrangler preview`. This is useful when reviewing your merge request, as it lets you test the code changes in an isolated copy of your Worker.

Subsequent pushes to the same branch update the same Preview URL. Each deployment also gets an immutable Deployment URL for testing one exact deployment.

The comment lists URLs for every host enabled for Previews on your Worker. This can be a [custom domain, `workers.dev`, or both](https://developers.cloudflare.com/workers/previews/custom-domains/). A custom domain alone is enough.

If the comment shows **No Preview URL** for a successful build, refer to [Troubleshooting](https://developers.cloudflare.com/workers/ci-cd/builds/troubleshoot/#pull-request-comment-shows-no-preview-url).

Enabling GitLab Merge Request events for existing connections

New GitLab connections are automatically configured to receive merge request events, which enable commenting functionality. For existing connections, you will need to manually enable `Merge request events` in the Webhooks tab of your project's settings. You can follow GitLab's documentation for guidance on [managing webhooks ↗︎](https://docs.gitlab.com/user/project/integrations/webhooks/#manage-webhooks).

### Commit Status

If you have one or multiple Workers connected to a repository (for example, a [monorepo](https://developers.cloudflare.com/workers/ci-cd/builds/advanced-setups/#monorepos)), you can check on the status of each build within GitLab via [GitLab commit status ↗︎](https://docs.gitlab.com/api/commits/#set-commit-pipeline-status).

You can view the statuses by selecting the status icon next to a commit or by going to **Build** > **Pipelines** within your GitLab repository. In the following example, you can select the green check mark to view the results of the check run.

![GitLab Status](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=2510,height=152,format=webp/_astro/gl-status-checks.B9jgSbf7.png)

Check runs will appear like the following in your repository. You can select one of the statuses to view the build on the Cloudflare Dashboard.

![GitLab Commit Status](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=610,height=270,format=webp/_astro/gl-commit-status.BghMWpYX.png)

Note that when using [build watch paths](https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/), only projects that trigger a build will generate a commit status.

## Manage access

You can deploy projects to Cloudflare Workers from your company or side project on GitLab using the Cloudflare GitLab integration.

### Organizational access

When you authorize Cloudflare Workers to access your GitLab account, you automatically give Cloudflare Workers access to organizations, groups, and namespaces accessed by your GitLab account. Managing access to these organizations and groups is handled by GitLab.

### Remove access

You can remove Cloudflare Workers' access to your GitLab account by going to the [Authorized Applications page ↗︎](https://gitlab.com/-/profile/applications) on GitLab. Find the application called **Cloudflare Workers** (or **Cloudflare Pages**) and select **Revoke** to revoke access.

The GitLab application is shared between Workers and Pages projects. Removing access to GitLab disables new builds for both Workers and Pages, though your previous deployments will continue to be hosted by Cloudflare.

### Reinstall the Cloudflare GitLab App

1. Go to your application settings page on GitLab at [GitLab Authorized Applications ↗︎](https://gitlab.com/-/profile/applications).
2. Select **Revoke** on your **Cloudflare Workers** (or **Cloudflare Pages**) installation if it exists.
3. In the Cloudflare dashboard, go to the **Workers & Pages** page. [Go to **Workers & Pages** ↗](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
4. Select **Create application** > **GitLab**.
5. Select **+ Add account**, choose the GitLab account you want to add, and select **Install & Authorize**.
6. You will be redirected to the create project page with your GitLab account or organization in the account list.
7. Trigger a new deployment for the affected project.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/gitlab-integration/#page","headline":"GitLab integration","description":"Learn how to manage your GitLab integration for Workers Builds","url":"https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/gitlab-integration/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/gitlab-integration/og.png?v=6cd63439178b94e9","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
