---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Deploy a Sphinx documentation site to Cloudflare Pages.
title: Sphinx
image: https://developers.cloudflare.com/pages/framework-guides/deploy-a-sphinx-site/og.png?v=feae017b0572b20b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/pages/llms.txt
> Use this file to discover all available pages before exploring further.

# Sphinx

Note

Starting a new static documentation site? You can also deploy static sites to [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) with Git-connected [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/).

[Sphinx ↗︎](https://www.sphinx-doc.org/) is a documentation generator written in Python. In this guide, you will create a new Sphinx project and deploy it using Cloudflare Pages.

## Prerequisites

- [Python 3 ↗︎](https://www.python.org/downloads/) (Cloudflare Pages Build Image v3 includes Python 3.13 by default; refer to [Build image](https://developers.cloudflare.com/pages/configuration/build-image/) for supported versions).
- [`pip` ↗︎](https://pypi.org/project/pip/) for installing Python packages.

## Create a Sphinx project

1. Create a new project directory, set up a Python virtual environment, and install Sphinx:

```sh
mkdir my-sphinx-project
cd my-sphinx-project
python3 -m venv .venv
source .venv/bin/activate
pip install sphinx
```

2. Record your dependencies in a `requirements.txt` file so Cloudflare Pages automatically installs Sphinx during builds:

```sh
echo "sphinx" > requirements.txt
```

3. Run `sphinx-quickstart` to scaffold your documentation site:

```sh
sphinx-quickstart
```

When prompted, answer the setup questions:

```txt
Separate source and build directories (y/n) [n]: y
Project name: <Your project name>
Author name(s): <Your author name>
Project release []: <Leave blank or provide a version>
Project language [en]: <Leave blank for en or provide a language code>
```

4. Add a `.gitignore` file so your local virtual environment and build output are not committed to Git:

*.gitignoretxt*

```txt
.venv/
build/
```

This creates a project structure with `requirements.txt`, `Makefile`, and a `source/` directory containing `conf.py` and `index.rst`. For more details on authoring documentation with Sphinx, refer to the [Sphinx documentation ↗︎](https://www.sphinx-doc.org/en/master/usage/quickstart.html).

## Before you continue

This guide assumes you already have a fundamental understanding of [Git ↗︎](https://git-scm.com/). If you are new to Git, refer to the [GitHub guide to Git ↗︎](https://docs.github.com/en/get-started/using-git/about-git) on how to set up Git on your local machine.

If you clone with SSH, you must [generate SSH keys ↗︎](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent) on each computer you use to push or pull from GitHub.

Refer to the [GitHub documentation ↗︎](https://docs.github.com/en/get-started/using-git/about-git) and [Git documentation ↗︎](https://git-scm.com/book/en/v2) for more information.

## Create a GitHub repository

Create a new GitHub repository by visiting [repo.new ↗︎](https://repo.new). After creating a new repository, go to your newly created project directory to prepare and push your local application to GitHub by running the following commands in your terminal:

```sh
git init
git remote add origin https://github.com/<your-gh-username>/<repository-name>
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
```

## Deploy with Cloudflare Pages

To deploy your site to Pages:

1. In the Cloudflare dashboard, go to the **Workers & Pages** page. [Go to **Workers & Pages** ↗](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. Select **Create application** (if prompted).
3. At the bottom of the page, select the link to continue to Cloudflare Pages (**Get started** or **Continue to Pages**).
4. Select **Import an existing Git repository**.
5. Select the new GitHub repository that you created and then select **Begin setup**.
6. In the **Set up builds and deployments** section, provide the following information:

| Configuration option | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `make html` |
| Build directory | `build/html` |

Cloudflare Pages detects `requirements.txt` and installs your Python dependencies before running `make html`. If you need a specific Python version rather than the build image default, set the `PYTHON_VERSION` environment variable as described in [Override default versions](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions).

Note

For the complete guide to deploying your first site to Cloudflare Pages, refer to the [Get started guide](https://developers.cloudflare.com/pages/get-started/).

After deploying your site, you will receive a unique subdomain for your project on `*.pages.dev`. Every time you commit new code to your Sphinx site, Cloudflare Pages automatically rebuilds your project and deploys it.

You will also get access to [preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/) on new pull requests, so you can preview how changes look to your site before deploying them to production.

## Learn more

By completing this guide, you have deployed your Sphinx site to Cloudflare Pages. For new projects, refer to [Cloudflare Workers framework guides](https://developers.cloudflare.com/workers/framework-guides/), or refer to the [Pages framework guides](https://developers.cloudflare.com/pages/framework-guides/) for other Pages setups.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/pages/framework-guides/deploy-a-sphinx-site/#page","headline":"Sphinx","description":"Deploy a Sphinx documentation site to Cloudflare Pages.","url":"https://developers.cloudflare.com/pages/framework-guides/deploy-a-sphinx-site/","inLanguage":"en","image":"https://developers.cloudflare.com/pages/framework-guides/deploy-a-sphinx-site/og.png?v=feae017b0572b20b","dateModified":"2026-11-28","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
