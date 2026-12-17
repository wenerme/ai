# Audit events administration

View, export, and manage audit events for the GitLab instance, including CSV encoding and user impersonation.

In addition to [audit events](../../user/compliance/audit_events.md), as an administrator, you can access additional
features.

## Instance audit events

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed

You can view audit events from user actions across an entire GitLab instance.
To view instance audit events:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Monitoring** > **Audit events**.
1. Filter by the following:
   - User the action was performed on
   - Group the action was performed on
   - Project the action was performed on
   - Date range

Instance audit events can also be accessed using the [instance audit events API](../../api/audit_events.md#instance-audit-events).

## Exporting audit events

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed

You can export the current view (including filters) of your instance audit events as a
CSV (comma-separated values) file. To export the instance audit events to CSV:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Monitoring** > **Audit events**.
1. Select the available search filters.
1. Select **Export as CSV**.

A download confirmation dialog then appears for you to download the CSV file. The exported CSV is limited
to a maximum of 100000 events. The remaining records are truncated when this limit is reached.

### Audit event CSV encoding

The exported CSV file is encoded as follows:

- `,` is used as the column delimiter
- `"` is used to quote fields if necessary.
- `\n` is used to separate rows.

The first row contains the headers, which are listed in the following table along
with a description of the values:

| Column                | Description                                                                        |
| --------------------- | ---------------------------------------------------------------------------------- |
| **ID**                | Audit event `id`.                                                                  |
| **Author ID**         | ID of the author.                                                                  |
| **Author Name**       | Full name of the author.                                                           |
| **Author Email**      | Email address of the author.                                                       |
| **Entity ID**         | ID of the scope.                                                                   |
| **Entity Type**       | Type of the scope (`Project`, `Group`, `User`, or `Gitlab::Audit::InstanceScope`). |
| **Entity Path**       | Path of the scope.                                                                 |
| **Target ID**         | ID of the target.                                                                  |
| **Target Type**       | Type of the target.                                                                |
| **Target Details**    | Details of the target.                                                             |
| **Action**            | Description of the action.                                                         |
| **IP Address**        | IP address of the author who performed the action.                                 |
| **Created At (UTC)**  | Formatted as ISO 8601, for example `2026-12-16T10:00:00Z`.                         |

All items are sorted by `created_at` in descending order, newest first.

## User impersonation

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed

When an administrator [impersonates a user through the UI](../admin_area.md#user-impersonation),
GitLab records:

- Audit events for the start and end of the impersonation session. These events are recorded
  on the administrator's user, and copied to up to 20 groups the impersonated user is a direct member of.
- The impersonating administrator's name in the action message of audit events for actions
  performed through the web UI.

Audit events for the following actions do not include information about the impersonating
administrator, and are attributed only to the impersonated user:

- Actions performed through the REST API. Some web UI actions call the REST API and do not
  include the administrator's name. For example, the  button
  on a merge request calls the REST API.
- Activity in GitLab Duo Agent Platform sessions. These sessions can continue after the
  impersonation ends.

[Impersonation tokens](../../api/rest/authentication.md#impersonation-tokens) do not start
an impersonation session, so GitLab does not record start or end events for them. Actions
performed with an impersonation token, such as REST API, GraphQL API, or Git over HTTPS requests,
are attributed only to the impersonated user.

Merge request approval events are not saved to the database, so they do not appear in the
audit event report. They are sent only to [streaming destinations](../../user/compliance/audit_event_streaming.md).

[An audit event with an impersonated user.]

## Time zones

For information on timezones and audit events, see [Time zones](../../user/compliance/audit_events.md#time-zones).

## Contribute to audit events

For information on contributing to audit events, see
[Contribute to audit events](../../user/compliance/audit_events.md#contribute-to-audit-events).
