---
date: "2022-04-14T00:00:00+00:00"
---

# Helm Chart Registry

## Publish a chart

```shell
curl --user {username}:{password} -X POST --upload-file ./{chart_file}.tgz https://gitea.example.com/api/packages/{owner}/helm/api/charts
```

Or use the [`helm cm-push`](https://github.com/chartmuseum/helm-push/) plugin.

```shell
helm repo add --username {username} --password {password} {repo} https://gitea.example.com/api/packages/{owner}/helm
helm cm-push ./{chart_file}.tgz {repo}
```

| Parameter    | Description |
| ------------ | ----------- |
| `username`   | Gitea username |
| `password`   | Password or [personal access token](development/api-usage.md#authentication) (required with 2FA or OAuth) |
| `repo`       | Repository name |
| `chart_file` | Filename without `.tgz` |
| `owner`      | User or organization |

## Install a chart

```shell
helm repo add --username {username} --password {password} {repo} https://gitea.example.com/api/packages/{owner}/helm
helm repo update
helm install {name} {repo}/{chart}
```

| Parameter  | Description |
| ---------- | ----------- |
| `username` | Gitea username |
| `password` | Password or personal access token |
| `repo`     | Repository name |
| `owner`    | Package owner |
| `name`     | Local release name |
| `chart`    | Chart name |
