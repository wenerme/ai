# CI/CD Catalog API

REST API to publish releases of CI/CD component projects to the CI/CD Catalog.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Use this API to publish releases of [CI/CD component projects](../ci/components/_index.md)
to the [CI/CD Catalog](../ci/components/_index.md#cicd-catalog).

## Publish a release to the CI/CD Catalog

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/164858) in GitLab 17.5.
- Response for a release that is already published [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273574) to `201` in GitLab 19.7, when the `ci_release_cli_catalog_publish_option` feature flag is disabled.
- Response for a release that is already published [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/282196) to `201` in GitLab 19.8, when the `ci_release_cli_catalog_publish_option` feature flag is enabled.

Publishes a release of a [catalog project](../ci/components/_index.md#set-a-component-project-as-a-catalog-project)
as a new version in the CI/CD Catalog.
The release must already exist.

If the release is already published, this endpoint returns the published version,
and does not publish the release again.
For example, when the `ci_release_cli_catalog_publish_option` feature flag is disabled,
creating a release for a catalog project already publishes the release.

Prerequisites:

- You must have the Developer, Maintainer, or Owner role for the project.
- You must be the author of the release.
- If the tag of the release is [protected](../user/project/protected_tags.md), you must be allowed to create the tag.
- If an administrator [restricted CI/CD Catalog publishing](../administration/settings/continuous_integration.md#restrict-cicd-catalog-publishing),
  the project must be in the allowlist.
- The project must have a description.
- At the commit of the release tag, the project must have a `README.md` file in the root directory
  and at least one component in the `templates/` directory.
- The tag of the release must use [semantic versioning](../ci/components/_index.md#semantic-versioning).

In a CI/CD job, you can authenticate with a [CI/CD job token](../ci/jobs/ci_job_token.md).

```plaintext
POST /projects/:id/catalog/publish
```

Supported attributes:

| Attribute                                 | Type              | Required | Description |
|-------------------------------------------|-------------------|----------|-------------|
| `id`                                      | integer or string | Yes      | The ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `metadata`                                | hash              | Yes      | Metadata of the release. |
| `metadata.components`                     | array             | Yes      | Components in the release. You can publish up to 100 components in a release. |
| `metadata.components[].component_type`    | string            | Yes      | Type of the component. Must be `template`. |
| `metadata.components[].name`              | string            | Yes      | Name of the component. |
| `metadata.components[].spec`              | hash              | Yes      | The [`spec` section](../ci/yaml/_index.md#spec) of the component. |
| `version`                                 | string            | Yes      | Tag name of the release to publish. |

If successful, returns [`201 Created`](rest/troubleshooting.md#status-codes) and the following
response attributes:

| Attribute     | Type   | Description |
|---------------|--------|-------------|
| `catalog_url` | string | URL of the project in the CI/CD Catalog. |

Example request:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{
    "version": "1.0.0",
    "metadata": {
      "components": [
        {
          "name": "my-component",
          "spec": {
            "inputs": {
              "stage": {
                "default": "test"
              }
            }
          },
          "component_type": "template"
        }
      ]
    }
  }' \
  --url "https://gitlab.example.com/api/v4/projects/1/catalog/publish"
```

Example response:

```json
{
  "catalog_url": "https://gitlab.example.com/explore/catalog/my-group/my-components"
}
```
