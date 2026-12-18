# Upgrading the Geo sites

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed

> [!warning]
> Read these sections carefully before updating your Geo sites. Not following
> version-specific upgrade steps may result in unexpected downtime. If you have
> any specific questions, [contact Support](https://support.gitlab.com/hc/en-us/articles/11626483177756-GitLab-Support#contact-support).
> A database major version upgrade requires [re-initializing the PostgreSQL replication](https://docs.gitlab.com/omnibus/settings/database/#upgrading-a-geo-instance)
> to Geo secondaries. This applies to both Linux-packaged and externally-managed databases.
> This may result in a larger than expected downtime.

Upgrading Geo sites involves performing:

1. Version-specific upgrade steps, depending on the version being upgraded to or from:
   - [GitLab 19 upgrade notes](../../../update/versions/gitlab_19_changes.md)
   - [GitLab 18 upgrade notes](../../../update/versions/gitlab_18_changes.md)
   - [GitLab 17 upgrade notes](../../../update/versions/gitlab_17_changes.md)
   - [GitLab 16 upgrade notes](../../../update/versions/gitlab_16_changes.md)
   - [GitLab 15 upgrade notes](../../../update/versions/gitlab_15_changes.md)
1. [General upgrade steps](#general-upgrade-steps), for all upgrades.

> [!warning]
> You cannot upgrade the operating system of a secondary site and then promote
> it as a way to migrate between operating systems. The secondary site might
> miss replication of some Git repositories or files. For more information, see
> [Streaming replication](../../postgresql/upgrading_os.md#streaming-replication).

## General upgrade steps

> [!note]
> These general upgrade steps require downtime in a multi-node setup.
> If you want to avoid downtime, consider using
> [zero-downtime upgrades](../../../update/zero_downtime.md#upgrade-multi-node-geo-instances).

To upgrade the Geo sites when a new GitLab version is released, upgrade primary
and all secondary sites:

1. Optional. [Pause replication on each secondary site](pause_resume_replication.md)
   to protect the disaster recovery (DR) capability of the secondary sites.
   Pause replication when your priority is preserving a clean DR checkpoint during a higher-risk upgrade window.
   Do not pause replication if your priority is keeping the secondary current and serving read traffic normally during the upgrade, especially in a zero-downtime approach.
1. If users usually access secondary sites that run a version earlier than GitLab 19.8,
   [route their traffic to the primary site](#route-traffic-to-the-primary-site-during-upgrades)
   before you upgrade the primary site.
1. SSH into each node of the primary site.
1. [Upgrade GitLab on the primary site](../../../update/package/_index.md).
1. Perform testing on the primary site, particularly if you paused replication in step 1 to protect DR.
   For more information about post-upgrade testing, see
   [run upgrade health checks](../../../update/plan_your_upgrade.md#run-upgrade-health-checks).
1. Ensure that the secrets in the `/etc/gitlab/gitlab-secrets.json` file of both the primary site and the secondary site are the same. The file must be the same on all of a site's nodes.
1. SSH into each node of secondary sites.
1. [Upgrade GitLab on each secondary site](../../../update/package/_index.md).
1. If you paused replication in step 1, [resume replication on each secondary](../_index.md#pausing-and-resuming-replication).
   Then, restart Puma and Sidekiq on each secondary site. This is to ensure they
   are initialized against the newer database schema that is now replicated from
   the previously upgraded primary site.

   ```shell
   sudo gitlab-ctl restart sidekiq
   sudo gitlab-ctl restart puma
   ```

1. [Test](#check-status-after-upgrading) primary and secondary sites, and check version in each.
1. If you changed routing before the upgrade, revert the DNS or load balancer changes
   after the GitLab version and revision match and the post-upgrade checks pass.

### Route traffic to the primary site during upgrades

After you upgrade the primary site, secondary sites that run a version earlier than GitLab 19.8
can [return 404 errors for assets](troubleshooting/client_http.md#asset-requests-return-404-errors-on-a-secondary-site).
In GitLab 19.8 and later, a secondary site fetches an asset it doesn't have from the primary site,
so you don't need to change routing for asset errors.

To avoid these errors on a secondary site that runs an earlier version,
use one of the following methods before you upgrade the primary site:

- If the sites use separate URLs, point the secondary site's domain to the primary site in DNS.
  Verify that the primary site can serve requests for that domain before you change DNS.
- If the sites use a unified URL, remove the secondary site from the DNS or load balancer pool
  for the unified URL.
  Keep the primary site in the pool.

The primary site handles all user traffic while the secondary sites are out of rotation.
Users lose accelerated reads from the secondary sites during this time.

### Check status after upgrading

Now that the upgrade process is complete, you may want to check whether
everything is working correctly:

1. Run the Geo Rake task on an application node for the primary and secondary sites. Everything should be green:

   ```shell
   sudo gitlab-rake gitlab:geo:check
   ```

1. Check the primary site's Geo dashboard for any errors.
1. Test the data replication by pushing code to the primary site and see if it
   is received by secondary sites.

If you encounter any issues, see the [Geo troubleshooting guide](troubleshooting/_index.md).

## Operating system upgrades

Upgrading the operating system of a Geo site is a separate procedure from
upgrading GitLab, and carries a different risk. A change to `glibc` locale data
can invalidate PostgreSQL indexes, and a secondary site can report full
replication while some data is not safely replicated. Pausing and resuming
replication during an OS upgrade does not mitigate this risk.

Before you upgrade the operating system on any Geo site:

1. [Check whether locale data changes at all](../../postgresql/upgrading_os.md#checking-glibc-versions) on your current and target operating systems.
   If PostgreSQL on both systems runs on `glibc` 2.28 or higher, your indexes should continue to work.
   To check this before you upgrade, [verify the collation versions](../../postgresql/upgrading_os.md#verifying-glibc-collation-versions).
   If the versions don't match, follow one of the upgrade procedures instead.
1. If your database is externally managed, see [Geo sites with externally managed databases](../../postgresql/upgrading_os.md#geo-sites-with-externally-managed-databases).
   Otherwise follow the Geo procedure for your chosen approach in
   [Upgrading operating systems for PostgreSQL](../../postgresql/upgrading_os.md).
