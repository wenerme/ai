# GitLab Dedicated maintenance operations

Scheduled maintenance windows, emergency procedures, and contact management for GitLab Dedicated instances.

- Tier: Ultimate
- Offering: GitLab Dedicated, GitLab Dedicated for Government

GitLab Dedicated provides regular maintenance for your instance to ensure security,
reliability, and optimal performance during scheduled weekly windows.

## Maintenance windows

Maintenance is performed during scheduled weekly windows outside standard working hours.
You choose your maintenance window during onboarding, and you cannot change the window after
your instance is created.
The EU Option 2 and EU Option 3 windows are not available during onboarding.

### Maintenance window schedule

### GitLab Dedicated

The following maintenance windows are listed in chronological order:

| Window name   | Day           | Time (UTC)       |
| ------------- | ------------- | ---------------- |
| EU            | Tuesday       | 1:00 AM-5:00 AM  |
| AMER Option 1 | Tuesday       | 7:00 AM-11:00 AM |
| EU Option 2   | Wednesday     | 1:00 AM-5:00 AM  |
| APAC          | Wednesday     | 1:00 PM-5:00 PM  |
| EU Option 3   | Thursday      | 1:00 AM-5:00 AM  |
| AMER Option 2 | Sunday-Monday | 9:00 PM-1:00 AM  |

To view your assigned maintenance window, go to [Switchboard](tenant_overview.md).

### GitLab Dedicated for Government

Maintenance windows are fixed and scheduled Tuesday through Thursday.
Monday is reserved for internal validation.

| Window ID | Day       | Time (UTC)  |
| --------- | --------- | ----------- |
| US-Gov-02 | Wednesday | 1:00 AM-5:00 AM |
| US-Gov-03 | Thursday  | 12:00 AM-4:00 AM |
| US-Gov-04 | Thursday  | 11:00 PM-3:00 AM |

During scheduled maintenance windows, the following tasks might be performed:

- Application and operating system software patches and upgrades
- Operating system restarts
- Infrastructure upgrades
- Security and availability enhancements
- Feature enhancements

### Access during maintenance

Downtime is not expected for the entire duration of your maintenance window. A brief
service interruption (less than one minute) may occur when compute resources restart
after upgrades, typically during the first half of the maintenance window.

Long-running connections may be interrupted during this period. To minimize disruption,
you can implement strategies like automatic recovery and retry.

Longer service interruptions are rare. If extended downtime is expected, you receive advance notice.
Some maintenance, such as a [reference architecture change](#reference-architecture-changes),
makes your instance read-only for a period instead.

> [!note]
> Performance degradation or downtime during the scheduled maintenance window does not
> count against the system service level availability (SLA).

### GitLab Secrets Manager upgrades

If GitLab Secrets Manager is enabled, scheduled OpenBao upgrades and configuration
changes run during your weekly maintenance window.

OpenBao does not support zero-downtime upgrades. During the rollout, CI/CD jobs
and other workloads that read a secret fail until OpenBao is back.

The interruption can take a few minutes. It grows as more groups and projects use
GitLab Secrets Manager, so it can be longer than the brief service interruption
described in [access during maintenance](#access-during-maintenance).

If you plan to enable GitLab Secrets Manager for many groups and projects, contact
your account team before you enable it.

Work to reduce this downtime is proposed in
[issue 595721](https://gitlab.com/gitlab-org/gitlab/-/work_items/595721).

### Scheduling exceptions

A production change lock (PCL) is a complete pause on all production changes during periods of reduced team
availability, such as major holidays. A PCL ensures system stability when support resources are limited.

During a PCL, the following is paused:

- Configuration changes using Switchboard
- Code deployments or infrastructure changes
- Automated maintenance
- New customer onboarding

If a PCL is active during your scheduled upgrade, the upgrade is deferred
to the first maintenance window after the PCL ends.

When a PCL is active, you see a notification banner in Switchboard.

## Zero-downtime upgrades

GitLab Dedicated provides zero-downtime upgrades to ensure backward compatibility for your instance.
When no infrastructure changes or maintenance tasks require downtime,
you can continue using your instance safely during upgrades.

To ensure asset availability during version upgrades:

1. Each static asset has a unique name that changes when its content changes.
1. Browsers cache each static asset.
1. Each request from the same browser routes to the same server temporarily.

Upgrades are usually unnoticeable. In rare cases, you might experience temporary
interface inconsistencies during an upgrade. If this occurs, refresh the page
to resolve any visual inconsistencies.

> [!note]
> Implementing a caching proxy in your network further reduces the risk of
> interface inconsistencies during upgrades.

Upgrades to [hosted runners for GitLab Dedicated](hosted_runners.md#upgrades) are also zero-downtime
and can occur outside your scheduled maintenance window.

GitLab Secrets Manager (OpenBao) upgrades are an exception. For more information, see
[GitLab Secrets Manager upgrades](#gitlab-secrets-manager-upgrades).

## Reference architecture changes

A change to your [reference architecture](create_instance/storage_types.md#view-reference-architecture),
for example an upgrade to support more load, makes your instance read-only while GitLab
resizes your infrastructure.
GitLab schedules the change with you in advance through your account team.

During the resize, your instance is in [maintenance mode](../maintenance_mode/_index.md#behavior-of-gitlab-features-in-maintenance-mode):

- You can read projects, merge requests, and other content.
- Most write actions fail, including Git pushes, and new CI/CD jobs do not start.
- Some requests might fail for a few minutes at a time while the database, Redis,
  and Gitaly nodes restart.

GitLab turns off maintenance mode when the resize completes.

Plan for up to one hour in maintenance mode for each step.
Each step moves your instance up or down one reference architecture size.
A larger change runs as several steps, each with its own maintenance mode period.
For example, with the sizes shown in Switchboard, a change from M to XL runs as two steps:

1. M to L
1. L to XL

## Emergency maintenance

Emergency maintenance is initiated when your instance requires urgent actions.
This maintenance can happen outside your scheduled maintenance windows and cannot be postponed.

For example, when a critical (S1) security vulnerability requires urgent patching,
your instance receives emergency maintenance to upgrade it to a secure version.

During emergency maintenance, stability and security are prioritized while minimizing
impact to your service. All changes follow internal processes and undergo appropriate
internal review and approval before they are applied to your instance.

You receive advance notice when possible and complete details after the issue
is resolved. The GitLab team:

- Sends notifications to your operational contacts through Switchboard.
- Copies your Customer Success Manager (CSM) on all communications.

To ensure you receive these notifications,
[review your contact information](configure_instance/users_notifications.md#manage-email-addresses-for-operational-contacts)
in Switchboard.

To view a history of notifications sent to your instance, see [Notifications](tenant_overview.md#notifications).

## Related topics

- [GitLab Dedicated releases and versioning](releases.md)
- [Tenant overview](tenant_overview.md)
- [GitLab release and maintenance policy](../../policy/maintenance.md)
- [Zero-downtime upgrades](../../update/zero_downtime.md)
