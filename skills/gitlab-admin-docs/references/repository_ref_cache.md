# Repository ref cache

Cache branch and tag names in Redis to reduce Gitaly load.

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/221497) in GitLab 18.9 [with a feature flag](feature_flags/_index.md) named `ref_cache_with_rebuild_queue`. Disabled by default.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-com/gl-infra/feature-flag-log/-/work_items/62152) in GitLab 19.3.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

Use the repository ref cache to reduce Gitaly load on instances with many branch and tag reads.
When you enable the cache, each push updates the branch and tag names cached in Redis instead of
discarding them.
Pages and API calls that list or check branches and tags then call Gitaly less often.

The cache is stored in the repository cache Redis instance.
It uses about as much memory as the branch and tag names it stores, plus Redis overhead for each name.
The cache uses different Redis keys than the cache it replaces.
After you enable or disable it, Redis can hold both copies for up to two weeks,
until the unused keys expire.

A cached list is trusted for at most 6.5 hours.
The next read after that rebuilds the list from Gitaly, which corrects an out-of-date list.

## Troubleshooting

> [!warning]
> Commands that change data can cause damage if not run correctly or under the right conditions.
> Always run commands in a test environment first and have a backup instance ready to restore.

### Branches or tags are missing or out of date

A project might show a branch or tag that was deleted, or not show one that was pushed.
If so, the cached names might be out of date.

To rebuild the cache for that project, in the
[Rails console](operations/rails_console.md):

```ruby
repository = Project.find_by_full_path('group/project').repository
repository.expire_branches_cache
repository.expire_tags_cache
repository.branch_names
repository.tag_names
```

The `expire_*` calls discard the cached names, and the `branch_names` and `tag_names` calls read
them from Gitaly and rebuild the cache.

If the problem returns, [disable the cache](#disable-the-cache) and
[open an issue](https://gitlab.com/gitlab-org/gitlab/-/issues/new) with the project's
`application_json.log` entries that have `"class":"Gitlab::Repositories::RebuildableSetCache"`.
Before you attach the entries, remove identifying data such as project paths and branch or tag names.

### Check whether the cache is in use

To check whether the cache is in use for a project, in the Rails console:

```ruby
project = Project.find_by_full_path('group/project')
Feature.enabled?(:ref_cache_with_rebuild_queue, project)

cache = Gitlab::Repositories::RebuildableSetCache.new(project.repository)
cache.trusted?('branch_names')
```

`trusted?` returns `false` until GitLab reads the full branch list again,
for example when you run `project.repository.branch_names`.

To see how often the cache is used, monitor the `gitlab_ref_cache_operations_total`
[Prometheus metric](monitoring/prometheus/gitlab_metrics.md). Reads served from the cache have
`status="hit"`.

### Log cache activity

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/235769) in GitLab 19.0 with a feature flag named `ref_cache_verbose_logging`. Disabled by default.

By default, the cache logs only errors to `application_json.log`.
The `ref_cache_verbose_logging` feature flag also logs cache misses, rebuilds, ref updates,
and hits on full branch or tag list reads.
To enable it for one project:

```ruby
Feature.enable(:ref_cache_verbose_logging, Project.find_by_full_path('group/project'))
```

Disable the flag when you are done, because it logs many entries.

Pattern searches and branch or tag checks served from the cache are not logged.
To count every hit, use the `gitlab_ref_cache_operations_total` metric instead.

### Disable the cache

- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280409) in GitLab 19.8 to expire both caches whenever GitLab expires cached branch or tag names.

To stop using the cache, disable the feature flag:

```ruby
Feature.disable(:ref_cache_with_rebuild_queue)
```

GitLab then uses the cache it used before you enabled the flag, which discards the cached names
on every push.
In GitLab 19.8 and later, GitLab also clears the cache that is not in use
whenever it expires cached branch and tag names.
The names then stay current when you disable or enable the flag.

If you enabled the flag before GitLab 19.8, GitLab did not update the cache that is not in use
while the flag was enabled.
Redis deletes that cache at most two weeks after you enable the flag.
If you disable the flag less than two weeks after you enabled it, a project might show the
branches and tags it had when you enabled the flag.
The branch list stays out of date until the first branch push after you disable the flag or
upgrade to GitLab 19.8, whichever is earlier.
The tag list stays out of date until the first tag push after that point.
This affects every repository that used the cache, including project wiki, project snippet, and
design repositories.

To prevent this, after you disable the flag, [clear the Redis cache](raketasks/maintenance.md#clear-redis-cache).
The `cache:clear` Rake task clears all cached data, not only branch and tag names.
Gitaly and database load are higher while the caches refill.

To expire the cache for the main repository of one project instead, in the Rails console:

```ruby
repository = Project.find_by_full_path('group/project').repository
repository.expire_branches_cache
repository.expire_tags_cache
```

These commands do not expire the cache for the wiki, snippet, or design repositories of the project.
To expire the cache for those repositories too, use the `cache:clear` Rake task.

If you disabled the flag before GitLab 19.8 and enable it again less than 7 hours later,
the cache might return names from before you disabled it.
To prevent this, wait 7 hours before you enable it again.
