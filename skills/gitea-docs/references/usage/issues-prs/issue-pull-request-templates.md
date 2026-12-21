---
date: "2018-05-10T16:00:00+02:00"
aliases:
  - /en-us/issue-pull-request-templates
---

# Issue and Pull Request Templates

Add templates to the repository's **default branch** to prefill issues and pull requests.

Append `?title=Issue+Title&body=Issue+Text` to the new issue URL to override the title and body. See [all query parameters](prefill-issues-pull-requests.md).

## File names

| Issue template | Pull request template |
| --- | --- |
| `ISSUE_TEMPLATE.md` | `PULL_REQUEST_TEMPLATE.md` |
| `ISSUE_TEMPLATE.yaml` | `PULL_REQUEST_TEMPLATE.yaml` |
| `ISSUE_TEMPLATE.yml` | `PULL_REQUEST_TEMPLATE.yml` |
| `issue_template.md` | `pull_request_template.md` |
| `issue_template.yaml` | `pull_request_template.yaml` |
| `issue_template.yml` | `pull_request_template.yml` |
| `.gitea/ISSUE_TEMPLATE.md` | `.gitea/PULL_REQUEST_TEMPLATE.md` |
| `.gitea/ISSUE_TEMPLATE.yaml` | `.gitea/PULL_REQUEST_TEMPLATE.yaml` |
| `.gitea/ISSUE_TEMPLATE.yml` | `.gitea/PULL_REQUEST_TEMPLATE.yml` |
| `.gitea/issue_template.md` | `.gitea/pull_request_template.md` |
| `.gitea/issue_template.yaml` | `.gitea/pull_request_template.yaml` |
| `.gitea/issue_template.yml` | `.gitea/pull_request_template.yml` |
| `.github/ISSUE_TEMPLATE.md` | `.github/PULL_REQUEST_TEMPLATE.md` |
| `.github/ISSUE_TEMPLATE.yaml` | `.github/PULL_REQUEST_TEMPLATE.yaml` |
| `.github/ISSUE_TEMPLATE.yml` | `.github/PULL_REQUEST_TEMPLATE.yml` |
| `.github/issue_template.md` | `.github/pull_request_template.md` |
| `.github/issue_template.yaml` | `.github/pull_request_template.yaml` |
| `.github/issue_template.yml` | `.github/pull_request_template.yml` |

## Multiple issue templates

Put `.md`, `.yaml` or `.yml` files in one of these directories.

- `ISSUE_TEMPLATE` or `issue_template`
- `.gitea/ISSUE_TEMPLATE` or `.gitea/issue_template`
- `.github/ISSUE_TEMPLATE` or `.github/issue_template`
- `.gitlab/ISSUE_TEMPLATE` or `.gitlab/issue_template`

## Markdown templates

Use `name` and `about` for the template chooser.
Set `title`, `ref` (branch), `assignees` and `labels` in the frontmatter. Write the description below it.

```md
---

name: "Template Name"
about: "This template is for testing!"
title: "[TEST] "
ref: "main"
assignees: ["user1"]
labels:

- bug
- "help needed"

---

This is the template!
```

## YAML templates

Provide `name`, `about` (or `description`) and a nonempty `body` list.
Use `title`, `ref`, `assignees` and `labels` as in Markdown templates.

Each optional `id` must be unique and contain only letters, digits, `-` and `_`.

```yaml
name: Bug Report
about: File a bug report
title: "[Bug]: "
body:
  - type: markdown
    attributes:
      value: |
        Thanks for taking the time to fill out this bug report!
  # some markdown that will only be visible once the issue has been created
  - type: markdown
    attributes:
      value: |
        This issue was created by an issue **template** :)
    visible: [content]
  - type: input
    id: contact
    attributes:
      label: Contact Details
      description: How can we get in touch with you if we need more info?
      placeholder: ex. email@example.com
    validations:
      required: false
  - type: textarea
    id: what-happened
    attributes:
      label: What happened?
      description: Also tell us, what did you expect to happen?
      placeholder: Tell us what you see!
      value: "A bug happened!"
    validations:
      required: true
  - type: dropdown
    id: version
    attributes:
      label: Version
      description: What version of our software are you running?
      options:
        - 1.0.2 (Default)
        - 1.0.3 (Edge)
    validations:
      required: true
  - type: dropdown
    id: browsers
    attributes:
      label: What browsers are you seeing the problem on?
      multiple: true
      options:
        - Firefox
        - Chrome
        - Safari
        - Microsoft Edge
  - type: textarea
    id: logs
    attributes:
      label: Relevant log output
      description: Please copy and paste any relevant log output. This will be automatically formatted into code, so no need for backticks.
      render: shell
  - type: checkboxes
    id: terms
    attributes:
      label: Code of Conduct
      hide_label: true
      description: By submitting this issue, you agree to follow our [Code of Conduct](https://example.com)
      options:
        - label: I agree to follow this project's Code of Conduct
          required: true
        - label: I have also read the CONTRIBUTION.MD
          required: true
          visible: [form]
        - label: This is a TODO only visible after issue creation
          visible: [content]
```

Use `visible` to show fields in the form (`form`), the submitted text (`content`) or both.
Markdown defaults to `[form]` and other fields to `[form, content]`.

### Markdown

| Attribute | Description | Required | Type | Default |
| --- | --- | --- | --- | --- |
| `value` | Markdown text | Yes | String | - |

### Textarea

Use `textarea` for multiline text and attachments.

| Attribute | Description | Required | Type | Default |
| --- | --- | --- | --- | --- |
| `label` | Field heading | Yes | String | - |
| `hide_label` | Hide the heading | No | Boolean | `false` |
| `description` | Help text | No | String | Empty string |
| `placeholder` | Empty field hint | No | String | Empty string |
| `value` | Prefilled text | No | String | - |
| `render` | Code block language. Disables attachments and Markdown editing | No | String | - |

| Validation | Description | Required | Type | Default |
| --- | --- | --- | --- | --- |
| `required` | Require text | No | Boolean | `false` |

### Input

Use `input` for single-line text.

| Attribute | Description | Required | Type | Default |
| --- | --- | --- | --- | --- |
| `label` | Field heading | Yes | String | - |
| `hide_label` | Hide the heading | No | Boolean | `false` |
| `description` | Help text | No | String | Empty string |
| `placeholder` | Empty field hint | No | String | Empty string |
| `value` | Prefilled text | No | String | - |

| Validation | Description | Required | Type | Default |
| --- | --- | --- | --- | --- |
| `required` | Require a value | No | Boolean | `false` |
| `is_number` | Accept only numbers | No | Boolean | `false` |
| `regex` | Match a [regular expression](https://en.wikipedia.org/wiki/Regular_expression) | No | String | - |

### Dropdown

| Attribute | Description | Required | Type | Default |
| --- | --- | --- | --- | --- |
| `label` | Field heading | Yes | String | - |
| `hide_label` | Hide the heading | No | Boolean | `false` |
| `description` | Help text | No | String | Empty string |
| `multiple` | Allow multiple selections | No | Boolean | `false` |
| `list` | Show selections as a list | No | Boolean | `false` |
| `options` | Nonempty list of choices. Quote numbers such as `"1.0"` | Yes | String array | - |
| `default` | Zero-based index of the default choice | No | Integer | - |

| Validation | Description | Required | Type | Default |
| --- | --- | --- | --- | --- |
| `required` | Mark as required and hide the clear button without enforcing a selection | No | Boolean | `false` |

### Checkboxes

| Attribute | Description | Required | Type | Default |
| --- | --- | --- | --- | --- |
| `label` | Group heading | Yes | String | - |
| `hide_label` | Hide the heading | No | Boolean | `false` |
| `description` | Markdown help text | No | String | Empty string |
| `options` | List of checkboxes | Yes | Array | - |

Set these keys on each entry in `options`.

| Key | Description | Required | Type | Default |
| --- | --- | --- | --- | --- |
| `label` | Checkbox text with Markdown bold, italics or links | Yes | String | - |
| `required` | Require users to check the box | No | Boolean | `false` |
| `visible` | Show in `form`, `content` or both | No | String array | `[form, content]` |

## Issue configuration

| `config.yaml` | `config.yml` |
| --- | --- |
| `.gitea/ISSUE_TEMPLATE/config.yaml` | `.gitea/ISSUE_TEMPLATE/config.yml` |
| `.gitea/issue_template/config.yaml` | `.gitea/issue_template/config.yml` |
| `.github/ISSUE_TEMPLATE/config.yaml` | `.github/ISSUE_TEMPLATE/config.yml` |
| `.github/issue_template/config.yaml` | `.github/issue_template/config.yml` |

```yaml
blank_issues_enabled: true
contact_links:
  - name: Gitea
    url: https://gitea.com
    about: Visit the Gitea Website
```

| Key | Description | Type | Default |
| --- | --- | --- | --- |
| `blank_issues_enabled` | Set to `false` to require a template | Boolean | `true` |
| `contact_links` | Links in the template chooser | Contact link array | `[]` |

### Contact links

| Key | Description | Type | Required |
| --- | --- | --- | --- |
| `name` | Link text | String | Yes |
| `url` | Link URL | String | Yes |
| `about` | Short description | String | Yes |
