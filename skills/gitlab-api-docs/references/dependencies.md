# Dependencies API

Access the Dependencies API to retrieve project dependency information, including package details, versions, vulnerabilities, and licenses for supported package managers.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Every call to this endpoint requires authentication. To perform this call, the user must be authorized to read the repository.
To see vulnerabilities and malware status in the response, you must have access to the
[project security dashboard](../user/application_security/security_dashboard/_index.md).

## List project dependencies

- `malware` response attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/233323) in GitLab 19.1 with a [feature flag](../administration/feature_flags/_index.md) named `dependency_malware_field_project`. Disabled by default.
- `malware` response attribute feature flag [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/251948) to `dependency_malware_detection` and [enabled by default](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254356) in GitLab 19.4. Feature flag `dependency_malware_field_project` removed.
- `malware` response attribute [generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/258729) in GitLab 19.5. Feature flag `dependency_malware_detection` removed.

Lists all dependencies for a specified project. This operation partially mirrors the [dependency list](../user/application_security/dependency_list/_index.md) feature, which is available only for [languages and package managers](../user/application_security/dependency_scanning/dependency_scanning_sbom/_index.md#supported-languages-and-files) supported by Gemnasium.

Responses are [paginated](rest/_index.md#pagination) and return 20 results by default.

```plaintext
GET /projects/:id/dependencies
GET /projects/:id/dependencies?package_manager=maven
GET /projects/:id/dependencies?package_manager=yarn,bundler
```

| Attribute     | Type           | Required | Description                                                                                                                                                                 |
| ------------- | -------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `id`          | integer or string | yes      | The ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths).                                                            |
| `package_manager` | string array   | no       | Returns dependencies belonging to specified package manager. Valid values: `bundler`, `composer`, `conan`, `go`, `gradle`, `maven`, `npm`, `nuget`, `pip`, `pipenv`, `pnpm`, `yarn`, `sbt`, or `setuptools`. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following response attributes:

| Attribute | Type | Description |
| --------- | ---- | ----------- |
| `dependency_file_path` | string | Path to the dependency file. Can be `null`. |
| `licenses` | object array | Licenses associated with the dependency. Included if you can view license information for the project. |
| `licenses[].name` | string | License name. |
| `licenses[].spdx_identifier` | string | Software Package Data Exchange (SPDX) identifier, if available. |
| `licenses[].url` | string | URL for the license. Can be `null`. |
| `malware` | boolean | `true` if the package version matches an active GitLab malware advisory, `false` otherwise. |
| `name` | string | Package name. |
| `package_manager` | string | Package manager for the dependency. |
| `version` | string | Package version. |
| `vulnerabilities` | object array | Vulnerabilities associated with the dependency. |
| `vulnerabilities[].id` | integer | Vulnerability ID. |
| `vulnerabilities[].name` | string | Vulnerability title. |
| `vulnerabilities[].severity` | string | Vulnerability severity. |
| `vulnerabilities[].url` | string | URL for the vulnerability. |

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/projects/4/dependencies"
```

Example response:

```json
[
  {
    "name": "rails",
    "version": "5.0.1",
    "package_manager": "bundler",
    "dependency_file_path": "Gemfile.lock",
    "vulnerabilities": [
      {
        "name": "DDoS",
        "severity": "unknown",
        "id": 144827,
        "url": "https://gitlab.example.com/group/project/-/security/vulnerabilities/144827"
      }
    ],
    "licenses": [
      {
        "name": "MIT",
        "url": "https://opensource.org/licenses/MIT"
      }
    ],
    "malware": false
  },
  {
    "name": "hanami",
    "version": "1.3.1",
    "package_manager": "bundler",
    "dependency_file_path": "Gemfile.lock",
    "vulnerabilities": [],
    "licenses": [
      {
        "name": "MIT",
        "url": "https://opensource.org/licenses/MIT"
      }
    ],
    "malware": false
  },
  {
    "name": "pako",
    "version": "2.2.0",
    "package_manager": "yarn",
    "dependency_file_path": "yarn.lock",
    "vulnerabilities": [],
    "licenses": [
      {
        "name": "MIT AND Zlib",
        "url": null
      }
    ],
    "malware": false
  }
]
```
