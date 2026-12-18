# Security and compliance settings

Configure security and compliance administration settings, including which package repositories are synchronized.

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

## Dependency scanning

- Tier: Ultimate

### SBOM Scan API limits

The [dependency scanning using SBOM feature](../../user/application_security/dependency_scanning/dependency_scanning_sbom/_index.md) uses an internal API
with [predefined limits](../instance_limits.md#dependency-scanning-using-sbom-limits).

Prerequisites:

- Administrator access.

To configure different values for these limits:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **Security and compliance**.
1. Expand **Dependency scanning**.
1. Change the value of any rate limit, or set a rate limit to `0` to disable it.
1. Select **Save changes**.

## Package Metadata Database synchronization

### Choose package registry metadata to sync

Prerequisites:

- Administrator access.
- On GitLab Premium, the dependency firewall must be available.

To choose the package registries to sync with the GitLab Package Metadata Database (PMDB) for [license compliance](../../user/compliance/license_scanning_of_cyclonedx_files/_index.md), [continuous vulnerability scanning](../../user/application_security/continuous_vulnerability_scanning/_index.md), and the [dependency firewall](../../user/application_security/dependency_firewall/_index.md):

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **Security and compliance**.
1. Expand **License compliance**.
1. In **Package registry metadata to sync**, select or clear checkboxes for the
   package registries that you want to sync.
1. Select **Save changes**.

For this data synchronization to work, you must allow outbound network traffic from your GitLab instance to the domains `storage.googleapis.com`, `pmdb-dist-svc.runway.gitlab.net`, and `852e9d53d0f8adbd9205389356f2303d.r2.cloudflarestorage.com`. See also the offline setup instructions described in [Package Metadata Database for offline instances](../../topics/offline/package-metadata-database.md).

### Security considerations

PMDB is a service that publishes license and advisory data to publicly accessible (read-only) Google Cloud Storage buckets.
The buckets can be read by anyone, but only authorized GitLab maintainers have write access through IAM controls.
GitLab continuously ingests data from a secured PostgreSQL database and exports it by using a private service using OIDC authentication.
GitLab instances sync data from the public buckets, perform schema validation,
and then upsert the validated data into the GitLab database.

## Security scans

- Tier: Ultimate

Configure how GitLab stores and retains security scan data.

### Security scan retention period

Security scan records and the
[findings](../../user/application_security/detect/security_scanning_results.md) associated with
them are purged after a retention period. After a scan is purged, its findings are no longer
shown in the pipeline's **Security** tab. To reproduce them, re-run the pipeline.

The default retention period is 90 days.

Prerequisites:

- You must have administrator access.

To change the retention period:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **Security and compliance**.
1. Expand **Security scans**.
1. In **Security scan retention period (days)**, enter a value from `7` to `90`.
1. Select **Save changes**.
