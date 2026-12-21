---
date: "2020-03-19T19:27:00+02:00"
aliases:
  - /en-us/install-on-kubernetes
---

# Install on Kubernetes

Install the [Gitea Helm chart](https://gitea.com/gitea/helm-gitea/).

```sh
helm repo add gitea-charts https://dl.gitea.com/charts/
helm install gitea gitea-charts/gitea
```

## Health check endpoint

Point a [Kubernetes HTTP probe](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/#define-a-liveness-http-request) at `/api/healthz`.

```yaml
livenessProbe:
  httpGet:
    path: /api/healthz
    port: http
  initialDelaySeconds: 200
  timeoutSeconds: 5
  periodSeconds: 10
  successThreshold: 1
  failureThreshold: 10
```

A healthy server returns HTTP 200 with `"status": "pass"`.
