# License usage

View and export usage associated with your GitLab license.

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed

You can view the usage associated with your GitLab license
and export the license usage file or usage report file.

## License usage file

You can export your license usage into a CSV file.

This file contains the information GitLab uses to manually process
[quarterly reconciliations](../subscriptions/quarterly_reconciliation.md)
and [renewals](../subscriptions/manage_subscription.md#renew-subscription).
If your instance is firewalled or an offline environment, you must provide GitLab with this information.

The license usage file contains the following information:

- License key
- Licensee email
- License start date (UTC)
- License end date (UTC)
- Company
- Timestamp the file was generated at and exported (UTC)
- Table of historical user counts for each day in the period:
  - Timestamp the count was recorded (UTC)
  - Billable user count

> [!note]
> A custom format is used for [dates](https://gitlab.com/gitlab-org/gitlab/blob/3be39f19ac3412c089be28553e6f91b681e5d739/config/initializers/date_time_formats.rb#L7) and [times](https://gitlab.com/gitlab-org/gitlab/blob/3be39f19ac3412c089be28553e6f91b681e5d739/config/initializers/date_time_formats.rb#L13) in CSV files.

### Export a license usage file

Prerequisites:

- Administrator access.

To export your license usage file:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Subscription**.
1. In the upper-right corner, select **Export license usage file**.

> [!warning]
> Do not open the license usage file. If you open the file, failures might occur when [you submit your license usage data](license_file.md#submit-license-usage-data).

## Usage report

- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/258909) in GitLab 19.6 [with a feature flag](feature_flags/_index.md) named `billable_usage_export`. Disabled by default.
- [Enabled on GitLab Self-Managed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272049) and changed to [beta](../policy/development_stages_support.md#beta) in GitLab 19.7.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

If your instance is in an offline environment, it cannot send usage data to GitLab.
You should export a usage report instead, and upload it to Customers Portal
by the second working day after the end of each month.

The usage report is a JSON file that covers one subscription term,
from the term start date up to the last completed day.
The report contains:

- Your license key and instance details, like the instance ID, hostname, and GitLab version
- The report start and end dates, and date and time when the report was generated (UTC)
- Daily usage totals for each usage meter, like GitLab Duo Agent Platform flows and Secrets Manager
- The highest billable user count for each day
- The days with no recorded data. The report marks these days as unknown, not as zero usage.

The report contains only daily totals.
It does not attribute usage to users, and contains no usernames, email addresses, or user IDs.

Each report covers the whole term, so if a report is not uploaded,
the next report includes the same usage.
GitLab records each day once, so days you've already uploaded are not counted twice.

When the usage report is available, **Export usage report** replaces
**Export license usage file** on the **Subscription** page.

The export page shows only the report period and seat usage.

### Export a usage report

Prerequisites:

- Administrator access.
- An instance activated with an offline license or a license file.

To export a usage report:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Subscription**.
1. In the upper-right corner, select **Export usage report**.
1. Optional. If your subscription has renewed, from the **Subscription term** dropdown list,
   select the term to export. Export the previous term if you did not upload its last month.
1. Review the report period and seat usage, then select **Export JSON**.
1. Upload the downloaded file to the Customers Portal.

Before you move the instance to an online license, export and upload a final usage report.
After the move, you cannot export a usage report.
You cannot upload usage from days that you did not export.

## Upload a usage report

Prerequisites:

- The billing account manager role.

To upload a usage report:

1. Sign in to the [Customers Portal](https://customers.gitlab.com/customers/sign_in).
1. By the relevant subscription, select **Upload usage report**.
1. Add the license usage CSV file or the usage report JSON file.
1. Select **Submit report**.

After you upload a usage report, the subscription shows that the report was received,
with the file name and the period the file covers.
The subscription does not show seat or consumption feature usage totals.
