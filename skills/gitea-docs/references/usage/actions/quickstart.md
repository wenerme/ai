---
date: "2023-04-27T15:00:00+08:00"
---

# Quick Start

## Set up Gitea

1. [Install Gitea](../../installation/from-package.md).
2. Leave [`[actions].ENABLED`](../../administration/config-cheat-sheet.md#actions-actions) at `true`. Remove `repo.actions` from `[repository].DISABLED_REPO_UNITS` if listed.

## Set up the runner

1. Install the [Gitea Runner binary](https://dl.gitea.com/gitea-runner) or follow the [Docker instructions](/runner/installation/docker/).
2. Install and start Docker unless you run [host jobs](/runner/labels/).
3. [Get a registration token](runner.mdx#obtain-a-registration-token).

   [Register a runner]

4. Register with a Gitea URL the runner and job containers can reach, such as `https://gitea.com`. Avoid `localhost` and `127.0.0.1`.

   ```bash
   gitea-runner register --no-interactive --instance <instance> --token <token>
   ```

5. Leave `.runner` unchanged. Start the runner in the same directory and check the runners page.

   ```bash
   gitea-runner daemon
   ```

   [Registered runner]

## Run a workflow

1. In **Settings → Actions → General**, select **Enable Repository Actions** if needed.
2. Save this [workflow](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions) as `.gitea/workflows/demo.yaml`. For MySQL, [use `utf8mb4`](../../installation/database-preparation.md#mysqlmariadb) or remove the emojis.

   ```yaml
   name: Gitea Actions Demo
   run-name: ${{ gitea.actor }} is testing out Gitea Actions 🚀
   on: [push]

   jobs:
     Explore-Gitea-Actions:
       runs-on: ubuntu-latest
       steps:
         - run: echo "🎉 The job was automatically triggered by a ${{ gitea.event_name }} event."
         - run: echo "🐧 This job is now running on a ${{ runner.os }} server hosted by Gitea!"
         - run: echo "🔎 The name of your branch is ${{ gitea.ref }} and your repository is ${{ gitea.repository }}."
         - name: Check out repository code
           uses: actions/checkout@v4
         - run: echo "💡 The ${{ gitea.repository }} repository has been cloned to the runner."
         - run: echo "🖥️ The workflow is now ready to test your code on the runner."
         - name: List files in the repository
           run: |
             ls ${{ gitea.workspace }}
         - run: echo "🍏 This job's status is ${{ job.status }}."
   ```

3. Push or upload the file. `on: [push]` runs the workflow on every push.
4. Open **Actions** to view the job.

   [Workflow job]

> **warning**: [actions/checkout](https://github.com/actions/checkout/issues/1843) can fail in SHA-256 repositories or when Gitea runs on a subpath.
