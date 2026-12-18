# Praefect Rake tasks

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed

Rake tasks are available for projects that have been created on Praefect storage. See the
[Praefect documentation](../gitaly/praefect/_index.md) for information on configuring Praefect.

## Replica checksums

`gitlab:praefect:replicas` prints out checksums of the repository on:

- The primary Gitaly node.
- Secondary internal Gitaly nodes.

You can check replicas for a specific project or for all projects.

The output has one row for each project. The columns are:

- The project ID.
- The project path.
- One checksum column for each Gitaly node, with the primary node first.

For example:

```plaintext
Project ID | Project path     | gitaly-2 (primary)                       | gitaly-1                                 | gitaly-3
-----------------------------------------------------------------------------------------------------------------------------------------
42         | my-group/my-repo | 23c4422629234d62b62adacafd0a33a8364e8619 | 23c4422629234d62b62adacafd0a33a8364e8619 | 23c4422629234d62b62adacafd0a33a8364e8619
```

Run this Rake task on the node on which GitLab is installed and not on the node on which Praefect is installed.

### Check replicas for a specific project

- Linux package installations:

  ```shell
  sudo gitlab-rake "gitlab:praefect:replicas[project_id]"
  ```

- Self-compiled installations:

  ```shell
  sudo -u git -H bundle exec rake "gitlab:praefect:replicas[project_id]" RAILS_ENV=production
  ```

### Check replicas for all projects

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/219120) in GitLab 18.10.

Checking replicas for all projects can be resource-intensive on large GitLab instances with thousands of projects because each project requires external calls to Gitaly services.
Consider running this task during off-peak hours or on a schedule that doesn't impact production performance.

- Linux package installations:

  ```shell
  sudo gitlab-rake gitlab:praefect:replicas
  ```

- Self-compiled installations:

  ```shell
  sudo -u git -H bundle exec rake gitlab:praefect:replicas RAILS_ENV=production
  ```
