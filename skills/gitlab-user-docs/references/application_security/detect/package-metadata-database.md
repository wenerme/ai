# Package Metadata Database

What the Package Metadata Database contains, how GitLab synchronizes it, and which data format version each GitLab version reads.

- Tier: Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

The Package Metadata Database (PMDB) is a collection of license and security advisory data for
open source packages, maintained by GitLab.
GitLab synchronizes it into the database of your instance, where the following features read it:

- [Container scanning for registry](../container_scanning/_index.md#container-scanning-for-registry)
- [Continuous vulnerability scanning](../continuous_vulnerability_scanning/_index.md)
- [Dependency scanning](../dependency_scanning/_index.md)
- [License scanning of CycloneDX files](../../compliance/license_scanning_of_cyclonedx_files/_index.md)

The Package Metadata Database is licensed under the
[EE License](https://storage.googleapis.com/prod-export-license-bucket-1a6c642fc4de57d4/LICENSE).

## Datasets

- Malware advisories [introduced](https://gitlab.com/groups/gitlab-org/-/epics/20876) as a [beta](../../../policy/development_stages_support.md#beta) in GitLab 19.3 [with flags](../../../administration/feature_flags/_index.md) named `sync_malware_advisories` and `ingest_malware_advisories`. Enabled by default.
- v3 license data [introduced](https://gitlab.com/groups/gitlab-org/-/epics/22880) in GitLab 19.4 with a flag named `sync_v3_license_expressions`. Enabled by default.
- Malware advisories [generally available](https://gitlab.com/groups/gitlab-org/-/epics/20876) in GitLab 19.5. Feature flags `sync_malware_advisories` and `ingest_malware_advisories` removed.
- v3 advisory data [introduced](https://gitlab.com/groups/gitlab-org/-/epics/23045) in GitLab 19.6 with a flag named `sync_v3_advisories`. Disabled by default.
- v3 license data [generally available](https://gitlab.com/groups/gitlab-org/-/epics/22880) in GitLab 19.7. Feature flag `sync_v3_license_expressions` removed.
- v3 advisory data [enabled on GitLab Self-Managed and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273408) in GitLab 19.7.

The Package Metadata Database holds four datasets:

| Dataset            | Contents                                              | Used by |
|--------------------|-------------------------------------------------------|---------|
| Licenses           | License data for package versions.                    | License scanning |
| Advisories         | Security advisories for package versions.             | Dependency scanning, continuous vulnerability scanning, and container scanning for registry |
| CVE enrichment     | The EPSS score and KEV status of vulnerabilities.     | [Vulnerability risk assessment data](../vulnerabilities/risk_assessment_data.md) |
| Malware advisories | Known malicious packages found in package registries. | Dependency scanning, continuous vulnerability scanning, and merge request approval policies. For more information, see [GitLab advisories for malware](../gitlab_advisory_database/_index.md#gitlab-advisories-for-malware). |

By default, GitLab synchronizes data for all package registry types.
To synchronize less data, clear the package registry types that you do not use in the
[admin settings](../../../administration/settings/security_and_compliance.md#choose-package-registry-metadata-to-sync).

## Data format versions

Each dataset is published in one of two data format versions, v2 or v3.
These are versions of the data format, not GitLab versions.

| Format version | Datasets | Distributed from |
|----------------|----------|------------------|
| v2             | Licenses for GitLab 19.3 and earlier, advisories for GitLab 19.5 and earlier or with the `sync_v3_advisories` flag disabled, and CVE enrichment. | Public Google Cloud Storage buckets, readable without credentials. |
| v3             | Licenses for GitLab 19.4 and later, malware advisories, and advisories for GitLab 19.6 and later with the `sync_v3_advisories` flag enabled. The flag is enabled by default in GitLab 19.7 and later. | The Package Metadata Database distribution service, an authenticated GitLab service. |

v3 license data carries Software Package Data Exchange (SPDX) license expressions instead of
single license identifiers. For example, `MIT OR Apache-2.0`.

You do not choose the format version. Your GitLab version determines which one it reads, and for
advisories, the `sync_v3_advisories` flag:

| GitLab version   | Licenses | Advisories | CVE enrichment | Malware advisories |
|------------------|----------|------------|----------------|--------------------|
| 19.2 and earlier | v2       | v2         | v2             | Not available      |
| 19.3             | v2       | v2         | v2             | v3                 |
| 19.4 and 19.5    | v3       | v2         | v2             | v3                 |
| 19.6             | v3       | v2, or v3 with the `sync_v3_advisories` flag enabled | v2 | v3 |
| 19.7 and later   | v3       | v3, or v2 with the `sync_v3_advisories` flag disabled | v2 | v3 |

## Synchronization

Cron jobs in Sidekiq synchronize each dataset into the database of your instance.
Each run resumes from the checkpoint that the previous run recorded, so it imports only data
that is newer than what the instance already holds.

### Instances with internet access

An instance with internet access downloads v2 data from the public buckets and v3 data from the
distribution service.
Allow outbound network access to the hosts for each format version:

| Format version | Datasets | Hosts |
|----------------|----------|-------|
| v2             | Licenses for GitLab 19.3 and earlier, advisories for GitLab 19.5 and earlier or with the `sync_v3_advisories` flag disabled, and CVE enrichment. | `storage.googleapis.com` |
| v3             | Licenses for GitLab 19.4 and later, malware advisories, and advisories for GitLab 19.6 and later with the `sync_v3_advisories` flag enabled. The flag is enabled by default in GitLab 19.7 and later. | `pmdb-dist-svc.runway.gitlab.net` and `852e9d53d0f8adbd9205389356f2303d.r2.cloudflarestorage.com` |

For v3 data, the instance requests the archives from the distribution service, which returns a
download link on `852e9d53d0f8adbd9205389356f2303d.r2.cloudflarestorage.com` for each one.

### Offline instances

An offline instance cannot download the data itself.
Instead, you download it on a machine with internet access and copy it into the
`vendor/package_metadata` directory of the offline instance.
Downloading v3 data requires an offline license.

When the directory for a dataset exists under `vendor/package_metadata`, GitLab reads that
directory instead of downloading the data.
There is no fallback to the network, so a directory that holds stale data serves stale data
and reports no error.

For the download procedures and feature flag details for each dataset, see
[Package Metadata Database for offline instances](../../../topics/offline/package-metadata-database.md).

### Check when a dataset last synchronized

The UI does not show the synchronization status.
To check when each dataset in the v3 data format last synchronized, run this command in a
[Rails console](../../../administration/operations/rails_console.md):

```ruby
%w[licenses advisories malware_advisories].to_h do |data_type|
  sequence = PackageMetadata::Checkpoint.for_dataset(data_type, 'v3').maximum(:sequence).to_i
  [data_type, sequence.zero? ? 'not synchronized' : Time.at(sequence).utc]
end
```

For each dataset, the command returns the time of the newest v3 data:

- If a time stops advancing, the data is no longer updating.
- `not synchronized` means the instance has no v3 data for that dataset yet.
  For example, the instance still reads v2 data for the dataset,
  or the hosts are blocked after an upgrade moves the dataset to v3.

The command does not cover v2 data, such as CVE enrichment.

On an instance with internet access, confirm that the instance can reach the
[hosts for v3 data](#instances-with-internet-access).

## Related topics

- [Offline environments](../offline_deployments/_index.md)
