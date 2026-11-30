# Git file blame

Documentation on Git file blame.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

[Git blame](https://git-scm.com/docs/git-blame) provides more information
about every line in a file, including the last modified time, author, and
commit hash.

## View blame for a file

- Viewing blame directly in the file view [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/430950) in GitLab 16.7 [with a feature flag](../../../../administration/feature_flags/_index.md) named `inline_blame`. Disabled by default.
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/issues/501539) in GitLab 19.1.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/602273) in GitLab 19.5. Feature flag `inline_blame` removed.

Prerequisites:

- The file must contain readable text content. The GitLab UI displays `git blame` results for text
  files like `.rb`, `.js`, `.md`, `.txt`, `.yml`, and similar formats. Binary files, such as images
  and PDFs, are not supported.

To view the blame for a file:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Code** > **Repository**.
1. Select the file you want to review.
1. In the file header, select **Blame**.
1. Go to the line you want to see.

When you select **Blame**, this information is displayed:

[Git blame output]

To see the precise date and time of the commit, hover over the date.
To display a color legend for commit age, see [Show age indicator legend](#show-age-indicator-legend).

### Blame previous commit

To see earlier revisions of a specific line:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Code** > **Repository**.
1. Select the file you want to review.
1. In the file header, select **Blame**, and go to the line you want to see.
1. Select **View blame prior to this change** ()
   until you've found the changes you're interested in viewing.

### Ignore specific revisions

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/514684) in GitLab 17.10 [with a feature flag](../../../../administration/feature_flags/_index.md) named `blame_ignore_revs`. Disabled by default.
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/issues/514325) in GitLab 17.10.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/525095) in GitLab 17.11. Feature flag `blame_ignore_revs` removed.

To configure Git blame to ignore specific revisions:

1. On the default branch, create a `.git-blame-ignore-revs` file in the root of your repository.
1. Add the commit hashes you want to ignore, one per line.
   For example:

   ```plaintext
   a24cb33c0e1390b0719e9d9a4a4fc0e4a3a069cc
   676c1c7e8b9e2c9c93e4d5266c6f3a50ad602a4c
   ```

1. Open a file in the blame view.
1. Select **Blame preferences** ().
1. Select the **Ignore specific revisions** checkbox.

The blame view refreshes and skips the revisions specified in the `.git-blame-ignore-revs` file,
showing the previous meaningful changes instead.

GitLab reads the `.git-blame-ignore-revs` file only from the default branch,
even when you view the blame for another branch.
If the file does not exist on the default branch,
the  checkbox does not appear.

### Show age indicator legend

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/589722) in GitLab 18.11.

In the inline blame view, you can show or hide the age indicator legend.
The legend displays a color scale from **Newer** to **Older** to help you interpret the age of each commit.

To show or hide the age indicator legend:

1. Open a file in the blame view.
1. Select **Blame preferences** ().
1. Select or clear the **Show age indicator legend** checkbox.

### Resize the blame column

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/239543) in GitLab 19.3.

In the inline blame view, drag the divider between the blame column and the file content
to resize the blame column.
Your browser saves the selected width and uses it the next time you view a file in blame view.

The blame column width has a minimum of 250 pixels and a maximum of 600 pixels.
On smaller screens, the column uses its minimum width, and you cannot resize it.

To resize the blame column:

1. Open a file in the blame view.
1. Hover over the divider between the blame column and the file content.
1. When the resize cursor appears, drag the divider left or right to adjust the width.

## Related topics

- [Git file blame REST API](../../../../api/repository_files.md#retrieve-file-blame-history-from-a-repository)
- [Common Git commands](../../../../topics/git/commands.md)
- [File management with Git](../../../../topics/git/file_management.md)
- [File tree browser](file_tree_browser.md)
