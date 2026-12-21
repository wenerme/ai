---
date: "2019-12-28"
aliases:
  - /en-us/adding-legal-pages
---

# Adding Legal Pages

1. Download the sample privacy policy to `custom/public/assets/`.

   ```bash
   wget -O /path/to/custom/public/assets/privacy.html https://raw.githubusercontent.com/go-gitea/gitea/main/contrib/sample-page/privacy.html.sample
   ```

2. Replace the email addresses, URLs and "Your Gitea Instance" with your site's details.
3. Add this link to `/path/to/custom/templates/custom/extra_links_footer.tmpl`.

   ```go
   <a class="item" href="{{AppSubUrl}}/assets/privacy.html">Privacy Policy</a>
   ```

4. Restart Gitea.
