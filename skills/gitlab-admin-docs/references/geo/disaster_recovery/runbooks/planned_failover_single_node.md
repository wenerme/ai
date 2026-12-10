# Disaster Recovery (Geo) promotion runbooks

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed
- Status: Experiment

Disaster Recovery (Geo) promotion runbooks.

> [!warning]
> This runbook is an [experiment](../../../../policy/development_stages_support.md#experiment). For complete, production-ready documentation, see the
> [disaster recovery documentation](../_index.md).

## Geo planned failover for a single-node configuration

| Component   | Configuration                |
|:------------|:-----------------------------|
| PostgreSQL  | Managed by the Linux package |
| Geo site    | Single-node                  |
| Secondaries | One                          |

This runbook guides you through a planned failover of a single-node Geo site
with one secondary. The following general architecture is assumed:

Primary Site:

- GitLab node

Secondary Site:

- GitLab node

This guide results in the following:

1. An offline primary.
1. A promoted secondary that is now the new primary.

What is not covered:

1. Re-adding the old primary as a secondary.
1. Adding a new secondary.

### Preparation

> [!note]
> Before following any of those steps, make sure you have `root` access to the
> secondary to promote it because there isn't an automated way to
> promote a Geo replica and perform a failover.

On the secondary site, go to the **Admin area** > **Geo** dashboard to
review its status. Replicated objects (shown in green) should be close to 100%,
and there should be no failures (shown in red). If a large proportion of
objects aren't yet replicated (shown in gray), consider giving the site more
time to complete.

[Geo admin dashboard showing the synchronization status of a secondary site.]

If any objects are failing to replicate, this should be investigated before
scheduling the maintenance window. After a planned failover, anything that
failed to replicate is lost.

A common cause of replication failures is the data being missing on the
primary site - you can resolve these failures by restoring the data from backup,
or removing references to the missing data.

The maintenance window does not end until Geo replication and verification is
completely finished. To keep the window as short as possible, you should
ensure these processes are close to 100% as possible during active use.

If the secondary site is still replicating data from the primary site,
follow these steps to avoid unnecessary data loss:

1. Until a [read-only mode](https://gitlab.com/gitlab-org/gitlab/-/issues/14609)
   is implemented, updates must be prevented from happening manually to the
   primary. Your secondary site still needs read-only
   access to the primary site during the maintenance window:

   1. At the scheduled time, using your cloud provider or your site's firewall, block
      all HTTP, HTTPS, and SSH traffic to/from the primary site, except for your IP and
      the secondary site's IP.

      For example, run the following commands on the primary site.
      Each command inserts its rule at the given position in the `INPUT` chain.
      The rules then apply before any existing firewall rules on the site, such as `ufw` rules:

      ```shell
      sudo iptables -I INPUT 1 -p tcp -s <secondary_site_ip> --dport 22 -j ACCEPT
      sudo iptables -I INPUT 2 -p tcp -s <your_ip> --dport 22 -j ACCEPT
      sudo iptables -I INPUT 3 -p tcp --dport 22 -j REJECT

      sudo iptables -I INPUT 4 -p tcp -s <secondary_site_ip> --dport 80 -j ACCEPT
      sudo iptables -I INPUT 5 -p tcp -s <your_ip> --dport 80 -j ACCEPT
      sudo iptables -I INPUT 6 -p tcp --dport 80 -j REJECT

      sudo iptables -I INPUT 7 -p tcp -s <secondary_site_ip> --dport 443 -j ACCEPT
      sudo iptables -I INPUT 8 -p tcp -s <your_ip> --dport 443 -j ACCEPT
      sudo iptables -I INPUT 9 -p tcp --dport 443 -j REJECT
      ```

      From this point, users are unable to view their data or make changes on the
      primary site. They are also unable to sign in to the secondary site.
      However, existing sessions need to work for the remainder of the maintenance period, and
      so public data is accessible throughout.

   1. Verify the primary site is blocked to HTTP traffic by visiting it in browser via
      another IP. The server should refuse connection.

   1. Verify the primary site is blocked to Git over SSH traffic by attempting to pull an
      existing Git repository with an SSH remote URL. The server should refuse
      connection.

   1. On the primary site:
      1. In the upper-right corner, select **Admin**.
      1. In the left sidebar, select **Monitoring** > **Background jobs**.
      1. On the Sidekiq dashboard, select **Cron**.
      1. Select `Disable All` to disable any non-Geo periodic background jobs.
      1. Select `Enable` for the `geo_sidekiq_cron_config_worker` cron job.
         This job re-enables several other cron jobs that are essential for planned
         failover to complete successfully.

1. Finish replicating and verifying all data:

   > [!warning]
   > Not all data is automatically replicated. Read more about
   > [what is excluded](../planned_failover.md#not-all-data-is-automatically-replicated).

   1. If you are manually replicating any
      [data not managed by Geo](../../replication/datatypes.md#data-types-not-replicated),
      trigger the final replication process now.
   1. On the primary site:
      1. In the upper-right corner, select **Admin**.
      1. In the left sidebar, select **Monitoring** > **Background jobs**.
      1. On the Sidekiq dashboard, select **Queues**, and wait for all queues except
         those with `geo` in the name to drop to 0.
         These queues contain work that has been submitted by your users; failing over
         before it is completed, causes the work to be lost.
      1. In the left sidebar, select **Geo** > **Sites** and wait for the
         following conditions to be true of the secondary site you are failing over to:

         - All replication meters reach 100% replicated, 0% failures.
         - All verification meters reach 100% verified, 0% failures.
         - Database replication lag is 0 ms.
         - The Geo log cursor is up to date (0 events behind).
   1. On the secondary site:
      1. In the upper-right corner, select **Admin**.
      1. In the left sidebar, select **Monitoring** > **Background jobs**.
      1. On the Sidekiq dashboard, select **Queues**, and wait for all the `geo`
         queues to drop to 0 queued and 0 running jobs.
      1. [Run an integrity check](../../../raketasks/check.md) to verify the integrity
         of CI artifacts, LFS objects, and uploads in file storage.

   At this point, your secondary site contains an up-to-date copy of everything the
   primary site has, meaning nothing is lost when you fail over.

1. In this final step, you need to permanently disable the primary site.

   > [!warning]
   > When the primary site goes offline, there may be data saved on the primary site
   > that has not been replicated to the secondary site. This data should be treated
   > as lost if you proceed.

   If you plan to [update the primary domain DNS record](../_index.md#optional-updating-the-primary-domain-dns-record),
   you may wish to lower the TTL now to speed up propagation.

   When performing a failover, we want to avoid a split-brain situation where
   writes can occur in two different GitLab instances. So to prepare for the
   failover, you must disable the primary site:

   - If you have SSH access to the primary site, stop and disable GitLab:

     ```shell
     sudo gitlab-ctl stop
     ```

     Prevent GitLab from starting up again if the server unexpectedly reboots:

     ```shell
     sudo systemctl disable gitlab-runsvdir
     ```

   - If you do not have SSH access to the primary site, take the machine offline and
     prevent it from rebooting. Because there are many ways you may prefer to accomplish
     this, we avoid a single recommendation. You may need to:

     - Reconfigure the load balancers.
     - Change DNS records (for example, point the primary DNS record to the
       secondary site to stop using the primary site).
     - Stop the virtual servers.
     - Block traffic through a firewall.
     - Revoke object storage permissions from the primary site.
     - Physically disconnect a machine.

### Promoting the secondary site

Note the following when promoting a secondary:

- A new secondary should not be added at this time. If you want to add a new
  secondary, do this after you have completed the entire process of promoting
  the secondary to the primary.
- If you encounter an `ActiveRecord::RecordInvalid: Validation failed: Name has already been taken`
  error during this process, read
  [the troubleshooting advice](../failover_troubleshooting.md#fixing-errors-during-a-failover-or-when-promoting-a-secondary-to-a-primary-site).

To promote the secondary site:

1. SSH in to your secondary site and run one of the following commands:

   - To promote the secondary site to primary:

     ```shell
     sudo gitlab-ctl geo promote
     ```

   - To promote the secondary site to primary without any further confirmation:

     ```shell
     sudo gitlab-ctl geo promote --force
     ```

1. Verify you can connect to the newly promoted primary site using the URL used
   previously for the secondary site.

   If successful, the secondary site is now promoted to the primary site.

1. On the promoted site, remove the tracking database configuration:

   1. In `/etc/gitlab/gitlab.rb`, comment out or remove `roles(['geo_secondary_role'])`
      and any `geo_secondary[]` settings.
   1. Reconfigure GitLab:

      ```shell
      sudo gitlab-ctl reconfigure
      ```

   1. If the reconfigure output says that PostgreSQL has settings that require a restart,
      restart PostgreSQL:

      ```shell
      sudo gitlab-ctl restart postgresql
      ```

   1. Check the Geo configuration:

      ```shell
      sudo gitlab-rake gitlab:geo:check
      ```

      The output should include `GitLab Geo tracking database is not configured after promotion ... yes`.

   For more information, see [removing the former secondary's tracking database](../_index.md#step-3-removing-the-former-secondarys-tracking-database).

### Next steps

To regain geographic redundancy as quickly as possible, you should
[add a new secondary site](../../setup/_index.md). To
do that, you can re-add the old primary as a new secondary and bring it back
online.
