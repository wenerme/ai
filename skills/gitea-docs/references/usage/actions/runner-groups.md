---
date: "2026-12-09T00:00:00+00:00"
---

# Runner Groups

Runner groups limit which repositories a runner serves, and let jobs target a set of runners by name.

## Creating a group

Groups are managed under **Actions → Runner Groups** in the settings of an organization or user, or in the site administration for instance-wide runners. On a group's page, select its runners and the repositories they may serve.

A runner belongs to at most one group, and repository-level runners can't be grouped. Runners outside a group serve every repository of their level.

## Registering runners into a group

Each group has its own registration token in its **Create new Runner** menu. Runners registered with it join the group directly, which is useful for ephemeral runners.

## Targeting a group

```yaml
jobs:
  build:
    runs-on:
      group: gpu
      labels: linux
```

The job runs on a runner of the `gpu` group that has the `linux` label. `labels` is optional. Only runners of the group run such jobs.

When the repository owner and the instance both have a `gpu` group, the owner's is used. Use `ent/gpu` for the instance's group or `org/gpu` for the owner's.

## API

Organization owners and site admins can list groups and their runners, and get a group's registration token, under `/api/v1/orgs/{org}/actions/runner-groups` and `/api/v1/admin/actions/runner-groups`.
