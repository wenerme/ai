---
date: "2019-10-23T17:00:00-03:00"
aliases:
  - /en-us/mail-templates
---

# Mail templates

1. Save a UTF-8 `.tmpl` file under [`custom/templates/mail/`](customizing-gitea.md). To override a [built-in template](https://github.com/go-gitea/gitea/tree/main/templates/mail), match its relative path.
2. Restart Gitea or run `gitea manager reload-templates`.

## Issues and pull requests

Use `custom/templates/mail/repo/{action type}/{action name}.tmpl` with `issue` or `pull` as the action type.

| Action name | Notification |
| --- | --- |
| `new` | New issue or pull request |
| `comment` | New comment |
| `close` | Issue or pull request closed |
| `reopen` | Issue or pull request reopened |
| `review` | Review summary |
| `approve` | Approving review |
| `reject` | Review requesting changes |
| `code` | Individual code comment |
| `assigned` | New assignee |
| `merge` | Pull request merged |
| `push` | Push to a pull request |
| `review_dismissed` | Review dismissed |
| `ready_for_review` | Pull request ready for review |
| `default` | Fallback for other actions or missing templates |

## Other notifications

Customize only the body. See the built-in templates for available fields.

| Template | Notification |
| --- | --- |
| `mail/user/auth/activate.tmpl` | Account activation |
| `mail/user/auth/activate_email.tmpl` | Additional email confirmation |
| `mail/user/auth/register_notify.tmpl` | Account created by an administrator |
| `mail/user/auth/reset_passwd.tmpl` | Account recovery |
| `mail/org/team_invite.tmpl` | Team invitation |
| `mail/repo/collaborator.tmpl` | New collaborator |
| `mail/repo/transfer.tmpl` | Repository transfer |
| `mail/repo/release.tmpl` | New release |
| `mail/repo/actions/workflow_run.tmpl` | Actions workflow result |

## Template syntax

Separate the subject and body with a line of at least three dashes.

```text
Text and macros for the subject line
------------
Text and macros for the mail body
```

Without a subject, omit the separator.

```text
Text and macros for the mail body
```

Issue and pull request templates use these case-sensitive fields.

| Name | Type | Available | Meaning |
| --- | --- | --- | --- |
| `.FallbackSubject` | string | Always | Default subject |
| `.Subject` | string | Body only | Rendered subject |
| `.Body` | HTML | Always | Sanitized issue, pull request or comment text |
| `.Link` | string | Always | Issue, pull request or comment URL |
| `.Issue` | Issue | Always | Issue or pull request details |
| `.Comment` | Comment | For comments | Source comment |
| `.IsPull` | bool | Always | True for pull requests |
| `.Repo` | string | Always | Repository with owner, e.g. `mike/stuff` |
| `.User` | User | Always | Repository owner |
| `.Doer` | User | Always | User who triggered the notification |
| `.IsMention` | bool | Always | True if a mention triggered the notification |
| `.SubjectPrefix` | string | Always | Empty for `new`, otherwise `Re: ` |
| `.ActionType` | string | Always | `issue` or `pull` |
| `.ActionName` | string | Always | Original action name |
| `.ReviewComments` | List of comments | Always | Comment text (`.RenderedContent`) and code (`.Patch`) |
| `.CanReply` | bool | Always | Whether the recipient can [reply by email](../usage/repository/incoming-email.md) |
| `.Language` | string | Always | Recipient's language |
| `.locale` | Locale | Always | Translations, e.g. `{{.locale.Tr "mail.reply"}}` |

### Subject

Use Go's [`text/template`](https://pkg.go.dev/text/template) syntax.
Gitea uses `.FallbackSubject` for missing or empty subjects.

```text
{{.SubjectPrefix}}[{{.Repo}}] {{.Issue.Title}} (#{{.Issue.Index}})
```

### Mail body

Write a complete HTML document with Go's [`html/template`](https://pkg.go.dev/html/template).

Include `custom/templates/mail/styles/base.tmpl` with `{{template "mail/styles/base"}}`.

Gitea sends HTML and plain text by default. Set `[mailer].SEND_AS_PLAIN_TEXT = true` for plain text only.

## Troubleshooting

Template syntax errors and unknown functions prevent startup. Check [Gitea's logs](logging-config.md).

## Example

Save this as `custom/templates/mail/repo/issue/default.tmpl`.

```html
[{{.Repo}}] @{{.Doer.Name}}
{{if eq .ActionName "new"}}
    created
{{else if eq .ActionName "comment"}}
    commented on
{{else if eq .ActionName "close"}}
    closed
{{else if eq .ActionName "reopen"}}
    reopened
{{else}}
    updated
{{end}}
{{if eq .ActionType "issue"}}
    issue
{{else}}
    pull request
{{end}}
#{{.Issue.Index}}: {{.Issue.Title}}
------------
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <title>{{.Subject}}</title>
</head>

<body>
    {{if .IsMention}}
    <p>@{{.Doer.Name}} mentioned you.</p>
    {{end}}
    <p>
        <a href="{{AppUrl}}{{.Doer.LowerName}}">@{{.Doer.Name}}</a>
        {{if not (eq .Doer.FullName "")}}
            ({{.Doer.FullName}})
        {{end}}
        {{if eq .ActionName "new"}}
            created
        {{else if eq .ActionName "close"}}
            closed
        {{else if eq .ActionName "reopen"}}
            reopened
        {{else}}
            updated
        {{end}}
        <a href="{{.Link}}">{{.Repo}}#{{.Issue.Index}}</a>.
    </p>
    {{if not (eq .Body "")}}
        <h3>Message content</h3>
        <hr>
        {{.Body}}
    {{end}}
    <hr>
    <p><a href="{{.Link}}">View it on Gitea</a>.</p>
</body>
</html>
```

## Template functions

`{{AppUrl}}` calls a function. `{{.AppUrl}}` looks up a field.

| Function | Parameters | Available | Result |
| --- | --- | --- | --- |
| `AppUrl` | None | Body | Gitea URL with trailing slash |
| `AppName` | None | Both | Application name from `app.ini` |
| `AppDomain` | None | Both | Gitea hostname |
| `EllipsisString` | string, int | Subject | Text shortened with an ellipsis |
| `StringUtils.EllipsisString` | string, int | Body | Same as `EllipsisString` |
| `HTMLFormat` | string, any | Body | `printf`-style HTML with escaped arguments |
| `SanitizeHTML` | string | Body | Filtered HTML (deprecated, use `HTMLFormat`) |

```html
{{HTMLFormat "<b>%s</b>" .Doer.Name}}
```
