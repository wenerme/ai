# Wiki

Documentation, external wikis, wiki events, and history.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Wiki provides project and group documentation in a familiar format.
Wiki pages:

- Generate technical documentation, guides, and knowledge bases in Markdown, RDoc, AsciiDoc, or Org formats.
- Create collaborative documents that integrate directly with GitLab projects and groups.
- Store documentation in Git repositories for version control and collaboration.
- Support custom navigation and organization through sidebar customization.
- Export content as PDF files for offline access and sharing.
- Maintain your content separately from your codebase while keeping it in the same project.
- Support emoji reactions on pages for feedback and engagement.

Each wiki is a separate Git repository.
You can create and edit wiki pages through the GitLab web interface or
[locally using Git](#create-or-edit-wiki-pages-locally).
Wiki pages written in Markdown support all [Markdown features](../../markdown.md) and provide
[wiki-specific behavior](markdown.md) for links.

Wiki pages display a [sidebar](#sidebar), which you can customize.

## View a project wiki

To access a project wiki:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .

If  >  is not listed in the left sidebar of your project, a project administrator
has [disabled it](#enable-or-disable-a-project-wiki).

## View all wiki pages

- Page details in the list of all pages [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276911) in GitLab 19.7 [with a feature flag](../../../administration/feature_flags/_index.md) named `wiki_vue_pages`. Disabled by default.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/work_items/644097) in GitLab 19.7.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279956) in GitLab 19.8. Feature flag `wiki_vue_pages` removed.

View all pages in a wiki to see the pages as a tree, with pages nested under their folders.
For each page, the list shows the user who last edited the page and the time of the last update.
If the page has comments, the list also shows the number of comments.

To view all pages in a wiki:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. In the wiki sidebar, select .

To reverse the order, select  ().

## Configure a default branch for your wiki

Your wiki repository inherits the [default branch name](../repository/branches/default.md)
from your instance or group. If no custom branch name is configured, GitLab uses `main`.
To rename your wiki's default branch, [update the default branch name in your repository](../repository/branches/default.md#update-the-default-branch-name-in-your-repository).

## Create the wiki home page

- Separation of page title and path [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/30758) in GitLab 17.2 [with feature flags](../../../administration/feature_flags/_index.md) named `wiki_front_matter` and `wiki_front_matter_title`. Enabled by default.
- Feature flags `wiki_front_matter` and `wiki_front_matter_title` removed in GitLab 17.3.
- Immersive editor:
  - [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231662) in GitLab 19.1 [with a feature flag](../../../administration/feature_flags/_index.md) named `wiki_immersive_editor`. Enabled by default.
  - [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/238053) in GitLab 19.2. Feature flags `wiki_immersive_editor` removed.

When a wiki is created, it is empty. On your first visit, you can create the
home page users see when viewing the wiki. This page requires a specific path
to be used as your wiki's home page. To create it:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Select .
1. Optional. Change the  of the home page.
1. GitLab requires this first page to have the path `home`. The page on this
   path serves as the front page for your wiki.
1. Optional. Select  () to:
   - Change the  of the page. By default, the path is generated from the title.
     Page paths use [special characters](#special-characters-in-page-paths) for subdirectories and formatting,
     and have [length restrictions](#length-restrictions-for-file-and-directory-names).
   - Change the content .
   - Select a . For more information, see [from a template](#from-a-template).
1. Add a welcome message for your home page in the content area. You can
   always edit it later.
1. Select . To add a commit message before saving, select the arrow next to
    and select .

## Create a new wiki page

- Separation of page title and path [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/30758) in GitLab 17.2 [with feature flags](../../../administration/feature_flags/_index.md) named `wiki_front_matter` and `wiki_front_matter_title`. Enabled by default.
- Feature flags `wiki_front_matter` and `wiki_front_matter_title` removed in GitLab 17.3.
- Create a wiki page from the top bar [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/591976) in GitLab 18.10.
- Immersive editor:
  - [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231662) in GitLab 19.1 [with a feature flag](../../../administration/feature_flags/_index.md) named `wiki_immersive_editor`. Enabled by default.
  - [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/238053) in GitLab 19.2. Feature flags `wiki_immersive_editor` removed.

Prerequisites:

- The Developer, Maintainer, or Owner role.

To create a new wiki page from a project or group:

1. On the top bar, select  and find your group or project.
1. In the upper-right corner, select  (), then .

Alternatively:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Select  (), then  on this page, or any other wiki page.

After opening the new page form, complete the following steps:

1. Add a  for your new page in the editor header.
   If you leave the title empty, GitLab saves the page with the title .
   If you never enter a title and don't set a path, the path is `untitled-<timestamp>`.
   If you select **Create a new page under** () next to a page in the sidebar,
   and never enter a title or set a path, the path is `<parent>/untitled-<timestamp>`.
1. Optional. Select  () to:
   - Change the  of the page. By default, the path is generated from the title.
     Page paths use [special characters](#special-characters-in-page-paths) for subdirectories and formatting,
     and have [length restrictions](#length-restrictions-for-file-and-directory-names).
   - Change the content .
   - Select a . For more information, see [from a template](#from-a-template).
1. Optional. Add content to your wiki page.
1. Optional. Attach a file, and GitLab stores it in the wiki's Git repository.
1. Select . To add a commit message before saving, select the arrow next to
    and select .

### From a template

- Create a new wiki page directly from a template [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/474328) in GitLab 18.6.

You can create a new wiki page from a [template](#create-a-template) if you have at least one
template in your project.

Prerequisites:

- You must have [created](#create-a-template) at least one template already.

### From template list

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Select  to view all available templates.
1. Next to the template you want to use, select .
1. The new page form opens with:
   - The template content pre-filled in the content area.
   - The template selected in the template dropdown list.
1. Enter a title for your new page.
1. Modify the content as needed.
1. Select .

### From template page

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Select  to view all available templates.
1. Choose and select the template you want to use.
1. In the page header, select .
1. The new page form opens with the current template pre-selected and its content loaded.
1. Enter a title for your new page.
1. Modify the content as needed.
1. Select .

### From new page form

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Select .
1. In the  dropdown list, select your desired template.
1. The template content is automatically loaded into the content area.
1. Enter a title for your page.
1. Modify the content as needed.
1. Select .

### Create or edit wiki pages locally

Wikis are based on Git repositories, so you can clone them locally and edit
them as you would do with every other Git repository. To clone a wiki repository
locally:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Select  (), then .
1. Follow the on-screen instructions.

Files you add to your wiki locally must use one of the following
supported extensions, depending on the markup language you wish to use.
Files with unsupported extensions don't display when pushed to GitLab:

- Markdown extensions: `.mdown`, `.mkd`, `.mkdn`, `.md`, `.markdown`.
- AsciiDoc extensions: `.adoc`, `.ad`, `.asciidoc`.
- Other markup extensions: `.textile`, `.rdoc`, `.org`, `.creole`, `.wiki`, `.mediawiki`, `.rst`.

### Special characters in page paths

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/133521) front matter based titles in GitLab 16.6 [with feature flags](../../../administration/feature_flags/_index.md) named `wiki_front_matter` and `wiki_front_matter_title`. Disabled by default.
- Feature flags [`wiki_front_matter`](https://gitlab.com/gitlab-org/gitlab/-/issues/435056) and [`wiki_front_matter_title`](https://gitlab.com/gitlab-org/gitlab/-/issues/428259) enabled by default in GitLab 17.2.
- Feature flags `wiki_front_matter` and `wiki_front_matter_title` removed in GitLab 17.3.

Wiki pages are stored as files in a Git repository, and by default, the filename of
a page is also its title. Certain characters in the filename have a special meaning:

- Spaces are converted into hyphens when storing a page.
- Hyphens (`-`) are converted back into spaces when displaying a page.
- Slashes (`/`) are used as path separators, and can't be displayed in titles. If you
  create a file with a title containing `/` characters, GitLab creates all the subdirectories
  needed to build that path. For example, a title of `docs/my-page` creates a wiki
  page with a path `/wikis/docs/my-page`.

To circumvent these limitations, you can also store the title of a wiki page in a
front matter block before a page's contents. For example:

```yaml
---
title: Page title
---
```

### Length restrictions for file and directory names

Many common file systems have a [limit of 255 bytes](https://en.wikipedia.org/wiki/Comparison_of_file_systems#Limits)
for file and directory names. Git and GitLab both support paths exceeding
those limits. However, if your file system enforces these limits, you cannot check out a
local copy of a wiki that contains filenames exceeding this limit. To prevent this
problem, the GitLab web interface and API enforce these limits:

- 245 bytes for filenames (reserving 10 bytes for the file extension).
- 255 bytes for directory names.

Non-ASCII characters take up more than one byte.

While you can still create files locally that exceed these limits, your teammates
might not be able to check out the wiki locally afterward.

## Edit a wiki page

- Sticky **Edit** in preview mode [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/590255) in GitLab 18.11.
- Immersive editor:
  - [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231662) in GitLab 19.1 [with a feature flag](../../../administration/feature_flags/_index.md) named `wiki_immersive_editor`. Enabled by default.
  - [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/238053) in GitLab 19.2. Feature flags `wiki_immersive_editor` removed.
- Viewing the other version or discarding your draft after an edit conflict [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/632887) in GitLab 19.7.

Prerequisites:

- You must have the Developer, Maintainer, or Owner role.

The wiki editor opens with a sticky header that contains:

- The page title. You can edit this inline.
-  () to change the page path, format, or select a template.
- A sidebar toggle () to show or hide the wiki sidebar.
-  and  to save or discard your changes.

To edit a wiki page:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Go to the page you want to edit, and select .
1. Edit the content.
1. Select . To add a commit message before saving, select the arrow next to
    and select .

When you preview a page and scroll, a sticky bar at the top of the page keeps
 and other actions accessible.

Unsaved changes to a wiki page are preserved in local browser storage to prevent accidental data loss.
If you try to leave the editor with unsaved changes, you must confirm that you want to leave.

If someone else saves the page while you edit it, GitLab does not save your changes, but keeps your draft.
The editor shows an alert with these options:

- To view their saved page as read-only, select .
  To return to your draft, select .
- To delete your draft, select , then confirm.

### Create a table of contents

- Table of contents in the wiki sidebar [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/281570) in GitLab 17.2.
- Table of contents toggle [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277380) in GitLab 19.7.
- Table of contents [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277380) from pages with a single heading in GitLab 19.7.

Wiki pages with two or more headings automatically display a table of contents
section in the sidebar.

To hide or show the table of contents, in the upper-right corner of the page, select
 or  ().
GitLab saves this choice in your browser and applies it to every wiki page.
On narrow screens, the table of contents is a collapsed  section above the page content, and you cannot hide it.

You can also choose to optionally display a separate table of contents section on the page
itself. To generate a table of contents from a wiki page's subheadings, use the
`[[_TOC_]]` tag. For an example, see [table of contents](../../markdown.md#table-of-contents).

## React to a wiki page

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/510116) in GitLab 19.1.

You can add emoji reactions directly to a wiki page. Reactions appear below the page content,
above the comments section.

To react to a wiki page:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Go to the page you want to react to.
1. Below the page content, select an existing emoji to add your reaction, or select
    () to choose a different emoji.

To remove a reaction, select the emoji again. Each user can add only one reaction of each type per page.

When you add your first reaction to a page, GitLab subscribes you to notifications for that page.

## Delete a wiki page

Prerequisites:

- You must have the Developer, Maintainer, or Owner role.

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Go to the page you want to delete.
1. Select  (), then .
1. Confirm the deletion.

## Move or rename a wiki page

- Redirects for moved or renamed wiki pages [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/257892) in GitLab 17.1 [with a feature flag](../../../administration/feature_flags/_index.md) named `wiki_redirection`. Enabled by default.
- Separation of page title and path [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/30758) in GitLab 17.2 [with feature flags](../../../administration/feature_flags/_index.md) named `wiki_front_matter` and `wiki_front_matter_title`. Enabled by default.
- Feature flags `wiki_redirection`, `wiki_front_matter`, and `wiki_front_matter_title` removed in GitLab 17.3.

In GitLab 17.1 and later, when you move or rename a page, a redirect is
automatically set up from the old page to the new page. A list of redirects
is stored in the `.gitlab/redirects.yml` file in the wiki repository.

For more information about the page history after a move, see
[history of moved or renamed pages](#history-of-moved-or-renamed-pages).

Prerequisites:

- You must have the Developer, Maintainer, or Owner role.

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Go to the page you want to move or rename.
1. Select .
1. In the editor header, select  ().
1. To move the page, change the  field. For example,
   if you have a wiki page called `About` under `Company` and you want to
   move it to the wiki's root, change the  from `About` to `/About`.
1. To rename the page, change the .
1. Select .

## Copy a link to a wiki page

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277979) in GitLab 19.7.

To copy the URL of a wiki page to your clipboard:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Go to the page you want to share.
1. In the upper right, select  (), then select .

## Export a wiki page

You can export a wiki page as a PDF file:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Go to the page you want to export.
1. In the upper right, select  (), then select .

A PDF of the wiki page is created.

## Create diagrams in the wiki with Draw.io

With the diagrams.net integration, you can create and embed SVG diagrams on wiki pages. The diagram editor is available in both the plain text editor and the rich text editor.

On GitLab.com, this integration is enabled for all users and does not require any additional configuration.

On GitLab Self-Managed, you can integrate with the free diagrams.net website or host your own diagrams.net site in offline environments.

To set up the integration, you must:

1. Choose to integrate with the free diagrams.net website or configure your diagrams.net server.
1. Enable the integration.

After completing the integration, the diagrams.net editor opens with the URL you provided.

## Wiki page templates

You can create templates to use when creating new pages, or to apply
to existing pages. Templates are wiki pages that are stored in the `templates/`
directory in the wiki repository.

### Create a template

Prerequisites:

- You must have the Developer, Maintainer, or Owner role.

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Select  (), then .
1. Select .
1. Enter the template title, format, and content.

The template path is generated from the title and cannot be edited. To rename a template,
change its title. The title is stored only as part of the path, so applying the template
to a page does not insert any title metadata into the page content. To create nested
templates, use `/` as a path separator in the title.

Templates of a particular format can only be applied to pages of the same format.
For example, Markdown templates only apply to Markdown pages.

### Apply a template

When you are [creating](#create-a-new-wiki-page) or [editing](#edit-a-wiki-page) a wiki page,
you can apply a template.

Prerequisites:

- You must have [created](#create-a-template) at least one template already.

1. In the  section, select the  dropdown list.
1. Select a template from the list.
   If the page already has some content, a warning displays indicating that the existing content will be overwritten.
1. To replace the content with the template, select .

### Restore a page template to a previous version

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/383833) in GitLab 18.6.

You can restore a wiki page template to any previous version from its history.
This creates a new version with the restored content while preserving the full version history.

Prerequisites:

- You must have the Developer, Maintainer, or Owner role.

To restore a wiki page template to a previous version:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Select  (), then .
1. Select a template.
1. Select  (), then .
1. Select the version you want to restore.
1. In the upper right, select .
1. In the commit dialog, add a  to describe why you're restoring this version.
1. Select .

The page template is restored to the selected version. All previous versions remain in the page history.

You can also [restore wiki pages](#restore-a-wiki-page-to-a-previous-version) using the same process.

## Wiki page subscriptions

The wiki page subscriptions feature allows you to receive notifications when changes are made to wiki pages you're interested in.
This feature can enhance collaboration by keeping team members informed about updates to important documentation.

You can subscribe to specific wiki pages to receive notifications when someone:

- Adds a comment to the page
- Replies to a comment

### Subscribe to a wiki page

1. Open the wiki page you want to follow.
1. In the upper-right corner, next to , select the bell icon ().
1. Select the bell icon () again to unsubscribe.

When you change your subscription status, GitLab shows a confirmation message:

- If subscribed, `Notifications turned on`
- If unsubscribed, `Notifications turned off`

### Subscription permissions

Any user with access to view a wiki page can subscribe to it. Your subscription status is personal and doesn't affect other users.

### Notification settings

Notifications follow your project notification settings. They are delivered through your configured notification channels.

## View history of a wiki page

- History as a list in a panel next to the page [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278599) in GitLab 19.7 [with a feature flag](../../../administration/feature_flags/_index.md) named `wiki_vue_pages`. Disabled by default.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/work_items/644097) in GitLab 19.7.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279956) in GitLab 19.8. Feature flag `wiki_vue_pages` removed.

The changes of a wiki page over time are recorded in the wiki's Git repository.
The history shows:

- The revision of the page.
- The page author.
- The commit message.
- The last update.
- Previous revisions, by selecting the commit message of a version.

To view the changes for a wiki page:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Go to the page you want to view history for.
1. Select  (), then .

The history opens in a panel next to the page.
To open the full history page, in the panel, select  ().

### History of moved or renamed pages

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/25083) in GitLab 19.5 [with a feature flag](../../../administration/feature_flags/_index.md) named `wiki_page_history_follow_renames`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/632767) in GitLab 19.6. Feature flag `wiki_page_history_follow_renames` removed.

When you move or rename a wiki page, the page history includes the versions
from before the move. You can view, compare, and restore these versions
like any other version. When you restore a version from before the move, GitLab saves the
restored content at the current path of the page.

The history follows a move or rename when either:

- You move or rename the page in GitLab.
- You move or rename the page locally with Git, and Git detects the change as a rename.
  Git might not detect a rename if the same commit also changes most of the page content.

If a page has more than 1,000 versions, the history shows only the versions of the page
at its current path.

### View changes between page versions

- Moves and renames shown in diffs [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/260204) in GitLab 19.6.

You can see the changes made in a version of a wiki page, similar to versioned diff file views:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Go to the wiki page you're interested in.
1. Select  (), then  to see all page versions.
1. Next to the version you're interested in, select  ().

If a version includes a move or rename, the diff shows the change from the previous path
to the new path.

### Restore a wiki page to a previous version

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/383833) in GitLab 18.6.

You can restore a wiki page to any previous version from its history.
This creates a new version with the restored content while preserving the full version history.

Prerequisites:

- You must have the Developer, Maintainer, or Owner role.

To restore a wiki page to a previous version:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Go to the page you want to restore.
1. Select  (), then .
1. Select the version you want to restore.
1. In the upper right, select .
1. In the commit dialog, add a  to describe why you're restoring this version.
1. Select .

The page is restored to the selected version. All previous versions remain in the page history.

You can also [restore wiki page templates](#restore-a-page-template-to-a-previous-version) using the same process.

## Sidebar

- Searching by title in the sidebar [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/156054) in GitLab 17.1.
- Limit of 15 items in the sidebar [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/158084) in GitLab 17.2.
- Sidebar [moved](https://gitlab.com/gitlab-org/gitlab/-/issues/569910) from the upper right to the upper left of the page in GitLab 18.6.
- Floating sidebar toggle [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/221019) in GitLab 18.9 with a flag named `wiki_floating_sidebar_toggle`. Disabled by default.
- Floating sidebar toggle [generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/227437) in GitLab 18.11. Feature flag `wiki_floating_sidebar_toggle` removed.
- Sort direction toggle in the sidebar [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276934) in GitLab 19.7.
- Sidebar folders [changed](https://gitlab.com/gitlab-org/gitlab/-/issues/409915) to collapsed by default in GitLab 19.7.

Wiki pages display a sidebar that contains a list of pages in the wiki,
displayed as a nested tree, with sibling pages listed in alphabetical order.
To reverse the order, at the top of the sidebar, select
 ().
GitLab saves this choice in your browser.
If the wiki has a custom sidebar, the button appears only when the list of pages is shown.

Folders in the sidebar are collapsed by default.
GitLab saves in your browser which folders you expand or collapse.
When you open a page, the sidebar expands the folders that contain it, even ones you collapsed.
If the page has child pages, the sidebar shows them too.
The sidebar then scrolls to the page.
When you search, the sidebar expands every folder that contains a matching page.

You can find a page by its title in the wiki using the search box in
the sidebar. You can toggle the sidebar open or closed using
the sidebar toggle () located in the upper-left corner of the page.

For performance reasons, the sidebar is limited to displaying 5000 entries. To
view a list of all pages, select  in the sidebar.

### Customize sidebar

You can manually edit the contents of the sidebar navigation.
This process creates a wiki page named `_sidebar`.
The sidebar then displays the content of this page.
The list of pages, the search box, and the table of contents are collapsed by default.

Prerequisites:

- You must have the Developer, Maintainer, or Owner role.

To create the page:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. In the upper-left corner of the page, select  ().
1. When complete, select .

To show the list of pages, select  at the top of the sidebar.
GitLab displays the list above the custom sidebar content.
GitLab saves this choice in your browser.

A `_sidebar` example, formatted with Markdown:

```markdown
### Home

- [Hello World](hello)
- [Foo](foo)
- [Bar](bar)

---

- [Sidebar](_sidebar)
```

## Enable or disable a project wiki

Wikis are enabled by default in GitLab. Project [administrators](../../permissions.md)
can enable or disable a project wiki by following the instructions in
[sharing and permissions](../settings/_index.md#configure-project-features-and-permissions).

Administrators for GitLab Self-Managed can
[configure additional wiki settings](../../../administration/wikis/_index.md).

You can disable group wikis from the [group settings](group.md#configure-group-wiki-visibility).

## Link an external wiki

To add a link to an external wiki from a project's left sidebar:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select .
1. Add the URL to your external wiki.
1. Optional. Select .
1. Select .

You can now see the  option from your project's
left sidebar.

When you enable this integration, the link to the external
wiki doesn't replace the link to the internal wiki.
To hide the internal wiki from the sidebar, [disable the project's wiki](#disable-the-projects-wiki).

To hide the link to an external wiki:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select .
1. Under , clear the  checkbox.
1. Select .

## Disable the project's wiki

To disable a project's internal wiki:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Expand .
1. Scroll down to find and turn off the  toggle (in gray).
1. Select .

The internal wiki is now disabled, and users and project members:

- Cannot find the link to the wiki from the project's sidebar.
- Cannot add, delete, or edit wiki pages.
- Cannot view any wiki page.

Previously added wiki pages are preserved in case you
want to re-enable the wiki. To re-enable it, repeat the process
to disable the wiki but toggle it on (in blue).

## Rich text editor

GitLab provides a rich text editing experience for GitLab Flavored Markdown in wikis.

Support includes:

- Formatting text, including using bold, italics, block quotes, headings, and inline code.
- Formatting ordered lists, unordered lists, and checklists.
- Creating and editing table structure.
- Inserting and formatting code blocks with syntax highlighting.
- Previewing Mermaid, PlantUML, and Kroki diagrams.

### Use the rich text editor

- Immersive editor:
  - [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231662) in GitLab 19.1 [with a feature flag](../../../administration/feature_flags/_index.md) named `wiki_immersive_editor`. Enabled by default.
  - [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/238053) in GitLab 19.2. Feature flags `wiki_immersive_editor` removed.

1. [Create](#create-a-new-wiki-page) a new wiki page, or [edit](#edit-a-wiki-page) an existing one.
1. Select **Markdown** as your format. Select
   () in the editor header to change the format.
1. In the editor's header, select .
1. Customize your page's content using the various formatting options available in the rich text editor.
1. Select  for a new page, or  for an existing page.

To switch back to plain text, select .

See also:

- [Rich text editor](../../rich_text_editor.md)

### GitLab Flavored Markdown support

Supporting all GitLab Flavored Markdown content types in the rich text editor is a work in progress.
For the status of the ongoing development for CommonMark and GitLab Flavored Markdown support, read:

- [Basic Markdown formatting extensions](https://gitlab.com/groups/gitlab-org/-/epics/5404) epic.
- [GitLab Flavored Markdown extensions](https://gitlab.com/groups/gitlab-org/-/epics/5438) epic.

## Track wiki events

GitLab tracks wiki creation, deletion, and update events. These events are displayed on the following pages:

- [User profile](../../profile/_index.md#access-your-user-profile).
- Activity pages, depending on the type of wiki:
  - [Group activity](../../group/manage.md#view-group-activity).
  - [Project activity](../working_with_projects.md#view-project-activity).

Commits to wikis are not counted in [repository analytics](../../analytics/repository_analytics.md).

## Troubleshooting

### Page slug rendering with Apache reverse proxy

Page slugs are encoded using the
[`ERB::Util.url_encode`](https://www.rubydoc.info/stdlib/erb/ERB%2FUtil.url_encode) method.
If you use an Apache reverse proxy, you can add a `nocanon` argument to the `ProxyPass`
line of your Apache configuration to ensure your page slugs render correctly.

### Recreate a project wiki with the Rails console

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

> [!warning]
> This operation deletes all data in the wiki.
>
> Any command that changes data directly could be damaging if not run correctly, or under the
> right conditions. We highly recommend running it in a test environment with a backup of the
> instance ready to be restored, just in case.

To clear all data from a project wiki and recreate it in a blank state:

1. Start a [Rails console session](../../../administration/operations/rails_console.md#starting-a-rails-console-session).
1. Run these commands:

   ```ruby
   # Enter your project's path
   p = Project.find_by_full_path('<username-or-group>/<project-name>')

   # This command deletes the wiki project from the filesystem.
   p.wiki.repository.remove

   # Refresh the wiki repository state.
   p.wiki.repository.expire_exists_cache
   ```

All data from the wiki has been cleared, and the wiki is ready for use.

## Related topics

- [Wiki settings for administrators](../../../administration/wikis/_index.md)
- [Project wikis API](../../../api/wikis.md)
- [Group wikis API](../../../api/group_wikis.md)
- [Group repository storage moves API](../../../api/group_repository_storage_moves.md)
- [Wiki keyboard shortcuts](../../shortcuts.md#wiki-pages)
- [GitLab Flavored Markdown](../../markdown.md)
- [AsciiDoc](../../asciidoc.md)
