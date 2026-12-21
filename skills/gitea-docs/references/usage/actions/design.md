---
date: "2023-04-27T15:00:00+08:00"
---

# Design of Gitea Actions

## Gitea Runner

[Register a runner](runner.mdx) with the labels your jobs require. For `runs-on: ubuntu-latest`, add `ubuntu-latest`.
[Labels](/runner/labels/) use `label[:schema[:args]]` and default to `host`.

| Label | Job environment |
| --- | --- |
| `my_custom_label:docker://centos:7` | Docker container with `centos:7` |
| `my_custom_label:docker://node:18` | Docker container with `node:18` |
| `my_custom_label:kubernetes://node:18` | Kubernetes pod with `node:18` |
| `my_custom_label:host`, `my_custom_label` or `linux_arm:host` | Runner host |

## Network architecture

The runner needs no inbound internet access.

[Runner and job container connections]

1. The runner fetches jobs and reports results over Gitea's HTTP port.
2. Job containers must reach the registration URL for steps like `actions/checkout@v4`. Avoid `localhost`.
3. By default, the runner downloads actions from [GitHub](https://github.com/) and images from Docker Hub.
4. Actions like `actions/setup-go@v5` may download dependencies.

For offline jobs, mirror actions on Gitea. Set `DEFAULT_ACTIONS_URL` to `self` or use `uses: self:owner/repo@ref`.
Include dependencies in your job images. Host the images in the [Gitea Container Registry](../packages/container.md).
