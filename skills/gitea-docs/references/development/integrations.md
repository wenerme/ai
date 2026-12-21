---
date: "2019-04-15T17:29:00+08:00"
aliases:
  - /en-us/integrations
---

# Integrations

See [Awesome Gitea](https://gitea.com/gitea/awesome-gitea) for [CI/CD tools](https://gitea.com/gitea/awesome-gitea#user-content-devops), [SDKs](https://gitea.com/gitea/awesome-gitea#user-content-sdk) and [themes](https://gitea.com/gitea/awesome-gitea#user-content-themes).

## Pre-fill a new file

1. Pass the URL-encoded file contents in `value`.

   ```txt
   GET /{{org}}/{{repo}}/_new/{{branch}}/{{directory}}/?value={{content}}
   ```

   ```txt
   GET https://git.example.com/johndoe/bliss/_new/main/articles/?value=Hello%2C%20World!
   ```

2. Enter `{{filename}}` in the editor.
