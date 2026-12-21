---
date: "2018-11-23:00:00+02:00"
aliases:
  - /en-us/external-renderers
---

# External renderers

External renderers process whole files. For Markdown code blocks, see the [PlantUML example](./customizing-gitea.md#example-plantuml).

## Install renderers

Install the required tools on the server or add them to your `Dockerfile`.

```docker
FROM docker.gitea.com/gitea:@dockerVersion@

COPY custom/app.ini /data/gitea/conf/app.ini

RUN apk --no-cache add asciidoctor freetype freetype-dev gcc g++ libpng libffi-dev pandoc python3-dev py3-pyzmq pipx

RUN pipx install jupyter docutils --include-deps --global
```

## Configure `app.ini`

1. Add one `[markup.<name>]` section per renderer. Use `jupyter-render` to replace the built-in notebook renderer.
2. Set `IS_INPUT_FILE` to `true` for a file path or `false` for standard input.
3. Restart Gitea.

```ini
[markup.asciidoc]
ENABLED = true
FILE_EXTENSIONS = .adoc,.asciidoc
RENDER_COMMAND = "asciidoctor -s -a showtitle --safe-mode=secure --out-file=- -"
IS_INPUT_FILE = false

[markup.jupyter-render]
ENABLED = true
FILE_EXTENSIONS = .ipynb
RENDER_COMMAND = "jupyter nbconvert --stdin --stdout --to html --template basic"
IS_INPUT_FILE = false

[markup.restructuredtext]
ENABLED = true
FILE_EXTENSIONS = .rst
RENDER_COMMAND = "timeout 30s pandoc +RTS -M512M -RTS -f rst"
IS_INPUT_FILE = false
```

> **warning**: The renderer receives unsanitized input. Restrict file imports with options such as Asciidoctor's [`--safe-mode=secure`](https://docs.asciidoctor.org/asciidoctor/latest/safe-modes/).

### Sanitizer rules

Allow extra HTML attributes, such as [Pandoc](https://pandoc.org/) classes for [KaTeX](https://katex.org/).

```ini
[markup.sanitizer.TeX]
ELEMENT = span
ALLOW_ATTR = class
REGEXP = ^\s*((math(\s+|$)|inline(\s+|$)|display(\s+|$)))+$

[markup.markdown]
ENABLED         = true
FILE_EXTENSIONS = .md,.markdown
RENDER_COMMAND  = pandoc -f markdown -t html --katex
```

- Use unique suffixes, such as `[markup.sanitizer.1]` and `[markup.sanitizer.something]`.
- To target one renderer, add `[markup.sanitizer.<renderer>.rule-1]` after its section.
- Set both `ELEMENT` and `ALLOW_ATTR` for attribute rules.

### Example: HTML

```ini
[markup.html]
ENABLED         = true
FILE_EXTENSIONS = .html,.htm
RENDER_COMMAND  = cat
IS_INPUT_FILE   = true

[markup.sanitizer.html.1]
ELEMENT = div
ALLOW_ATTR = class

[markup.sanitizer.html.2]
ELEMENT = a
ALLOW_ATTR = class
```

### Example: Office DOCX

```ini
[markup.docx]
ENABLED = true
FILE_EXTENSIONS = .docx
RENDER_COMMAND = "pandoc --from docx --to html --embed-resources --standalone --template /path/to/basic.html"

[markup.sanitizer.docx.img]
ALLOW_DATA_URI_IMAGES = true
```

Save this template as `/path/to/basic.html`.

```
$body$
```

### Example: Jupyter Notebook

```ini
[markup.jupyter-render]
ENABLED = true
FILE_EXTENSIONS = .ipynb
RENDER_COMMAND = "jupyter-nbconvert --stdin --stdout --to html --template basic"

[markup.sanitizer.jupyter-render.img]
ALLOW_DATA_URI_IMAGES = true
```

## Custom CSS

Use `.markup.XXXXX` to style output from `[markup.XXXXX]`.

1. Save your styles in `custom/public/assets/css/my-style-XXXXX.css`.

   ```css
   .markup.XXXXX {
     color: #444;
     font-family: Georgia, Palatino, 'Palatino Linotype', Times, 'Times New Roman', serif;
     font-size: 12px;
     line-height: 1.7;
     padding: 1em;
     margin: auto;
     max-width: 42em;
     background: #fefefe;
   }

   .markup.XXXXX p {
     color: orangered;
   }
   ```

2. Load the stylesheet in `custom/templates/custom/header.tmpl`.

   ```html
   <link rel="stylesheet" href="{{AppSubUrl}}/assets/css/my-style-XXXXX.css" />
   ```
