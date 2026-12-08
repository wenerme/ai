# Markdown uploads API

REST API to upload, list, download, and delete Markdown file uploads for a project.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Use this API to manage [Markdown uploads](../security/user_file_uploads.md) that can be referenced
in Markdown text in issues, merge requests, snippets, or wiki pages.

## Rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269433) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `markdown_uploads_rate_limit_enforce`. Disabled by default.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/work_items/639259) in GitLab 19.6.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

By default, you can upload 10,240 MB of files in a 24-hour window that starts with your
first upload.
Uploads to all projects and groups count toward the limit, including uploads in the UI and
with the GraphQL API.

Administrators can change the limit with the `markdown_upload_limit_megabytes_per_day`
[application setting](settings.md#available-settings).
After you reach the limit, you receive
[`429 Too Many Requests`](rest/troubleshooting.md#status-codes).

While the feature flag is disabled, uploads over the limit are logged but not blocked.

## Create an upload

- `full_path` response attribute pattern [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/150939) in GitLab 17.1.
- `id` attribute [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/161160) in GitLab 17.3.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269454) in GitLab 19.7 to return `403 Forbidden` for archived projects and projects pending deletion.

Uploads a file to the specified project to be used in an issue or merge request description, or a comment.

You cannot upload files to an archived project or a project pending deletion.
The endpoint returns `403 Forbidden` instead.

```plaintext
POST /projects/:id/uploads
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `file`    | string            | Yes      | File to be uploaded. |
| `id`      | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |

To upload a file from your file system, use the `--form` argument. This causes cURL to post data using the
`Content-Type: multipart/form-data` header. The `file=` parameter must point to a file on your file system and be
preceded by `@`.

Example request:

```shell
curl --request POST \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --form "file=@dk.png" \
    --url "https://gitlab.example.com/api/v4/projects/5/uploads"
```

Example response:

```json
{
  "id": 5,
  "alt": "dk",
  "url": "/uploads/66dbcd21ec5d24ed6ea225176098d52b/dk.png",
  "full_path": "/-/project/1234/uploads/66dbcd21ec5d24ed6ea225176098d52b/dk.png",
  "markdown": "![dk](/uploads/66dbcd21ec5d24ed6ea225176098d52b/dk.png)"
}
```

In the response, the:

- `full_path` is the absolute path to the file.
- `url` can be used in Markdown contexts. The link is expanded when the format in `markdown` is used.

To use the file in the same project, add the `markdown` value from the response to Markdown text.
For example, to create an issue with the file in its description:

```shell
curl --request POST \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --header "Content-Type: application/json" \
    --data '{"title": "Layout broken on mobile", "description": "![dk](/uploads/66dbcd21ec5d24ed6ea225176098d52b/dk.png)"}' \
    --url "https://gitlab.example.com/api/v4/projects/5/issues"
```

To add the file to a comment, use the same value in the `body` attribute when you [create an issue note](notes.md#create-an-issue-note).

To use the file in a different project, replace the `url` value in `markdown` with your GitLab instance URL followed by the `full_path` value.
For example, `https://gitlab.example.com/-/project/1234/uploads/66dbcd21ec5d24ed6ea225176098d52b/dk.png`.
Users who cannot view the original project cannot view the file, unless the file is a media file
and the original project has authorization checks for media files turned off.

## List uploads

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/157066) in GitLab 17.2.

Lists all uploads of a project sorted by `created_at` in descending order.

Prerequisites:

- the Maintainer or Owner role.

```plaintext
GET /projects/:id/uploads
```

Supported attributes:

| Attribute | Type              | Required | Description |
|:----------|:------------------|:---------|:------------|
| `id`      | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |

Example request:

```shell
curl --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/projects/5/uploads"
```

Example response:

```json
[
  {
    "id": 1,
    "size": 1024,
    "filename": "image.png",
    "created_at":"2024-06-20T15:53:03.067Z",
    "uploaded_by": {
      "id": 18,
      "name" : "Alexandra Bashirian",
      "username" : "eileen.lowe"
    }
  },
  {
    "id": 2,
    "size": 512,
    "filename": "other-image.png",
    "created_at":"2024-06-19T15:53:03.067Z",
    "uploaded_by": null
  }
]
```

## Download an uploaded file by ID

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/157066) in GitLab 17.2.

Downloads an uploaded file by ID.

Prerequisites:

- the Maintainer or Owner role.

```plaintext
GET /projects/:id/uploads/:upload_id
```

Supported attributes:

| Attribute   | Type              | Required | Description |
|:------------|:------------------|:---------|:------------|
| `id`        | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `upload_id` | integer           | Yes      | ID of the upload. |

If successful, returns [`200`](rest/troubleshooting.md#status-codes) and the uploaded file in the response body.

Example request:

```shell
curl --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/projects/5/uploads/1"
```

## Download an uploaded file by secret and filename

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/164441) in GitLab 17.4.

Download an uploaded file by secret and filename.

Prerequisites:

- the Guest, Planner, Reporter, Developer, Maintainer, or Owner role.

```plaintext
GET /projects/:id/uploads/:secret/:filename
```

Supported attributes:

| Attribute  | Type              | Required | Description |
|:-----------|:------------------|:---------|:------------|
| `id`       | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `secret`   | string            | Yes      | 32-character secret of the upload. |
| `filename` | string            | Yes      | Filename of the upload. |

If successful, returns [`200`](rest/troubleshooting.md#status-codes) and the uploaded file in the response body.

Example request:

```shell
curl --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/projects/5/uploads/648d97c6eef5fc5df8d1004565b3ee5a/sample.jpg"
```

### Download a file linked from a description or comment

To download a file that is linked from a description or comment, get the secret and filename from the link.
The link to an uploaded file has one of these formats:

- On the rendered page: `https://gitlab.example.com/-/project/<project_id>/uploads/<secret>/<filename>`.
  To get the API URL, replace `/-/project/` with `/api/v4/projects/`.
- In the raw Markdown: `/uploads/<secret>/<filename>`.
  This link does not include the project or group.
  If the file belongs to a group (for example, in an epic), use the
  [group Markdown uploads API](group_markdown_uploads.md#download-an-uploaded-file-by-secret-and-filename).
  The project endpoint returns `404` for files uploaded to a group.

Copy the filename from the link, not from your original file.
GitLab can change the filename when the file is uploaded. For example, GitLab replaces spaces with underscores.

For example, for this link on a rendered page:

```plaintext
https://gitlab.example.com/-/project/5/uploads/648d97c6eef5fc5df8d1004565b3ee5a/sample.jpg
```

Use this request:

```shell
curl --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/projects/5/uploads/648d97c6eef5fc5df8d1004565b3ee5a/sample.jpg"
```

## Delete an uploaded file by ID

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/157066) in GitLab 17.2.

Deletes an uploaded file by ID.

Prerequisites:

- the Maintainer or Owner role.

```plaintext
DELETE /projects/:id/uploads/:upload_id
```

Supported attributes:

| Attribute   | Type              | Required | Description |
|:------------|:------------------|:---------|:------------|
| `id`        | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `upload_id` | integer           | Yes      | ID of the upload. |

If successful, returns [`204`](rest/troubleshooting.md#status-codes) status code without any response body.

Example request:

```shell
curl --request DELETE \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/projects/5/uploads/1"
```

## Delete an uploaded file by secret and filename

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/164441) in GitLab 17.4.

Deletes an uploaded file by secret and filename.

Prerequisites:

- the Maintainer or Owner role.

```plaintext
DELETE /projects/:id/uploads/:secret/:filename
```

Supported attributes:

| Attribute  | Type              | Required | Description |
|:-----------|:------------------|:---------|:------------|
| `id`       | integer or string | Yes      | ID or [URL-encoded path of the project](rest/_index.md#namespaced-paths). |
| `secret`   | string            | Yes      | 32-character secret of the upload. |
| `filename` | string            | Yes      | Filename of the upload. |

If successful, returns [`204`](rest/troubleshooting.md#status-codes) status code without any response body.

Example request:

```shell
curl --request DELETE \
    --header "PRIVATE-TOKEN: <your_access_token>" \
    --url "https://gitlab.example.com/api/v4/projects/5/uploads/648d97c6eef5fc5df8d1004565b3ee5a/sample.jpg"
```
