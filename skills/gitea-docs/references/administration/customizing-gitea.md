---
date: "2017-04-15T14:56:00+02:00"
aliases:
  - /en-us/customizing-gitea
---

# Customizing Gitea

Run `gitea help` or open **Site Administration → Configuration → Summary** to find these paths.

| Path | Default | Override |
| --- | --- | --- |
| `CustomPath` | `custom/` under `WorkPath` | `--custom-path` overrides `GITEA_CUSTOM` |
| `ConfigFile` | `$GITEA_CUSTOM/conf/app.ini` | `--config` |

For [binary installations](../installation/from-binary.md), `WorkPath` defaults to the executable's directory.

See the [configuration cheat sheet](config-cheat-sheet.md), [sample configuration](https://github.com/go-gitea/gitea/blob/main/custom/conf/app.example.ini) and [environment variables](environment-variables.md).

> **note**: Restart Gitea after changing the configuration.

## Public files

Gitea serves only `robots.txt`, `.well-known/` and `assets/` from `$GITEA_CUSTOM/public/`.

## Logo and favicon

1. Clone the Gitea source repository.
2. Replace `assets/logo.svg`, `assets/favicon.svg` or both.
3. Run `make generate-images`.
4. Copy the generated images you need from `public/assets/img/` to `$GITEA_CUSTOM/public/assets/img/`.

| File | Use |
| --- | --- |
| `logo.svg` | Site and app icon |
| `logo.png` | Open Graph |
| `avatar_default.png` | Default avatar |
| `apple-touch-icon.png` | iOS bookmarks |
| `favicon.svg` | Browser tab icon |
| `favicon.png` | Fallback favicon |

## Pages and resources

1. Extract the file with [`gitea embedded`](cmd-embedded.md) or copy it from your version's source.
2. Save the edited file at the same relative path under `$GITEA_CUSTOM/`.

In `$GITEA_CUSTOM/templates/`, `{{` and `}}` delimit [Go template](https://pkg.go.dev/html/template) expressions.
For inline scripts, use `<script nonce="{{ctx.CspScriptNonce}}">...</script>`.

### Home page

Edit [`home.tmpl`](https://github.com/go-gitea/gitea/blob/main/templates/home.tmpl) in `$GITEA_CUSTOM/templates/` and restart Gitea.

### Links, tabs and page templates

Add files under `$GITEA_CUSTOM/templates/custom/`.

| File | Location |
| --- | --- |
| `extra_links.tmpl` | Top navigation bar |
| `extra_links_footer.tmpl` | Left side of footer |
| `extra_tabs.tmpl` | [Repository tabs](https://github.com/go-gitea/gitea/blob/main/templates/repo/header.tmpl) |
| `header.tmpl` | Before `</head>`, for custom CSS |
| `body_outer_pre.tmpl` | After `<body>` |
| `body_inner_pre.tmpl` | Inside the main container before navigation |
| `body_inner_post.tmpl` | End of the main container |
| `body_outer_post.tmpl` | Before `<footer>` |
| `footer.tmpl` | Before `</body>`, for JavaScript |
| `extra_repo_issue_sidebar_top.tmpl` | Top of the issue and pull request sidebar |

Link to `$GITEA_CUSTOM/public/assets/impressum.html` from `extra_links.tmpl` or `extra_links_footer.tmpl`.
Use `{{AppSubUrl}}` for the base path.

```html
<a class="item" href="{{AppSubUrl}}/assets/impressum.html">Impressum</a>
```

See [Adding Legal Pages](adding-legal-pages.md).

### Template variables

1. Temporarily set `RUN_MODE = dev` in `app.ini`.
2. Add `{{ $ | DumpVar }}` to the template. Restart Gitea and refresh the page.
3. Replace the dump with a variable such as `{{.Repository.Name}}`.
4. Restore `RUN_MODE = prod` and restart Gitea.

### Example: PlantUML

For sensitive diagrams, [host your own PlantUML server](https://plantuml.com/server).

1. Copy the [PlantUML scripts](https://gitea.com/davidsvantesson/plantuml-code-highlight) to `$GITEA_CUSTOM/public/assets/`.
2. Add this script to `$GITEA_CUSTOM/templates/custom/footer.tmpl`. Substitute your Gitea and PlantUML URLs.

```html
<script nonce="{{ctx.CspScriptNonce}}">
  document.addEventListener('DOMContentLoaded', async () => {
    if (!document.querySelector('.language-plantuml')) return;
    const loadScript = (src) => new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.addEventListener('load', resolve);
      script.addEventListener('error', reject);
      document.head.append(script);
    });
    await Promise.all([
      loadScript('https://your-gitea-server.com/assets/deflate.js'),
      loadScript('https://your-gitea-server.com/assets/encode.js'),
      loadScript('https://your-gitea-server.com/assets/plantuml_codeblock_parse.js'),
    ]);
    parsePlantumlCodeBlocks("https://www.plantuml.com/plantuml");
  });
</script>
```

Use a `plantuml` code block in Markdown.

```plantuml
Alice -> Bob: Authentication Request
Bob --> Alice: Authentication Response

Alice -> Bob: Another authentication Request
Alice <-- Bob: Another authentication Response
```

## Email

Override [mail templates](mail-templates.md) in `$GITEA_CUSTOM/templates/mail/`.

## Analytics

Add tracking code to `$GITEA_CUSTOM/templates/custom/header.tmpl` with `nonce="{{ctx.CspScriptNonce}}"` on each script tag.

## Repository templates and locales

> **note**: Omit file extensions for these templates.

| Template | Directory |
| --- | --- |
| [.gitignore rules](https://git-scm.com/docs/gitignore) | `$GITEA_CUSTOM/options/gitignore/` |
| License text | `$GITEA_CUSTOM/options/license/` |
| Markdown readmes | `$GITEA_CUSTOM/options/readme/` |

> **note**: Readme templates expand `{Name}`, `{Description}`, `{CloneURL.SSH}`, `{CloneURL.HTTPS}` and `{OwnerName}`.

### Labels

Save [label templates](https://github.com/go-gitea/gitea/blob/main/options/label/Advanced.yaml) as `.yaml` or `.yml` files in `$GITEA_CUSTOM/options/label/`.

```yaml
labels:
  - name: "foo/bar"
    exclusive: true
    color: aabbcc
    description: Some label
```

Use `scope/name` for [scoped labels](../usage/issues-prs/labels.md). Set `exclusive: true` to allow one label per scope.
The [plain-text format](https://github.com/go-gitea/gitea/blob/main/options/label/Default) uses `#hex-color label name ; label description`.

### Locales

1. Copy a [locale file](https://github.com/go-gitea/gitea/tree/main/options/locale) to `$GITEA_CUSTOM/options/locale/locale_<lang>.json` and edit it.
2. For a new locale, set `LANGS` and `NAMES` in `app.ini`. Include all languages you want to keep.

```ini title="app.ini"
[i18n]
LANGS = en-US,foo-BAR
NAMES = English,FooBar
```

## Reactions

For `REACTIONS`, use [standard emoji aliases](https://github.com/go-gitea/gitea/blob/main/public/assets/emoji.json) or `<name>` for images at `/assets/img/emoji/<name>.png`.
Use `RELEASE_REACTIONS` for releases.

```ini title="app.ini"
[ui]
REACTIONS = +1, -1, laugh, confused, heart, hooray, eyes
```

## Git configuration

Use `[git.config]` in `app.ini` or `.gitconfig` in `[git].HOME_PATH`. Gitea ignores `/etc/gitconfig`.

### Signed pushes

1. Enable [signed pushes](https://git-scm.com/docs/git-push#Documentation/git-push.txt---signedtruefalseif-asked) in `app.ini` with a secret random string.

   ```ini
   [git.config]
   receive.certNonceSeed = <randomstring>
   ```

2. Use `git push --signed` for one push or `git config --global push.gpgSign if-asked` to sign on request.

### Short hash length

Set `core.abbrev` to 7 or more to change the length of short hashes in Gitea (default 10).

```ini
[git.config]
core.abbrev = 12
```

## Themes

Set `DEFAULT_THEME` in [`[ui]`](config-cheat-sheet.md#ui-ui) to `gitea-light`, `gitea-dark` or `gitea-auto` (OS theme).
Append `-protanopia-deuteranopia` for red-green colorblindness or `-tritanopia` for blue-yellow colorblindness.

1. Save a custom theme as `$GITEA_CUSTOM/public/assets/css/theme-<theme-name>.css`.
2. Add `<theme-name>` to `[ui].THEMES` or leave the list empty to allow all themes.

For dark themes, set `--is-dark-theme: true` in `:root`.

```css
gitea-theme-meta-info {
  --theme-display-name: "My Awesome Theme";
}
:root {
  --is-dark-theme: true;
  --color-primary: #112233;
}
```

See [built-in themes](https://github.com/go-gitea/gitea/tree/main/web_src/css/themes) and [community themes](https://gitea.com/gitea/awesome-gitea#themes).

## Fonts

```css
:root {
  --fonts-proportional: /* custom proportional fonts */ !important;
  --fonts-monospace: /* custom monospace fonts */ !important;
  --fonts-emoji: /* custom emoji fonts */ !important;
}
```
