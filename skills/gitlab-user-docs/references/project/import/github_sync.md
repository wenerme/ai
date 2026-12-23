# Keep a GitHub project updated in GitLab

Keep a project imported from GitHub in sync with its GitHub repository until you switch to GitLab.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Experiment

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/23553) as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4 [with a feature flag](../../../administration/feature_flags/_index.md) named `github_continuous_import`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.
> This feature is available for testing, but not ready for production use.

When you import a GitHub project, you can choose to keep it updated.
GitLab then copies later changes to the project in GitHub into the project in GitLab.
Use this option to help move to GitLab in stages.
You can import the project and check the migrated data in GitLab.
GitHub remains the source of truth until you're ready to switch.

While updates are on, the project is read-only in GitLab, including uploads and merge request approvals.
GitLab copies changes from GitHub when GitHub sends an event, such as a push, an issue comment, or a pull request review.
GitLab creates the webhook for you when updates are set up, so you don't need to create one in GitHub.
GitLab also checks GitHub every 30 minutes for missed changes.

## Keep a project updated

To keep an imported project updated, select the option when you import the project:

1. Connect with GitHub, as described in [Migrate from GitHub](github.md#use-github-oauth).
   Personal access tokens don't support this option in the UI.
   To use a personal access token, use the [import API](../../../api/import.md#continuous-sync-with-a-personal-access-token).
1. Expand .
1. Select .
1. Import the project into a group on the Premium or Ultimate tier.

GitLab keeps the following updated from GitHub, and you can't modify them directly in GitLab:

- Code, including branches, tags, and Large File Storage (LFS) files
- Issues
- Pull requests, as merge requests
- Comments
- Reviews
- Reviewers requested on pull requests
- Releases
- Labels and milestones added after the import

Wikis are imported once and are not kept updated.
New reviews are copied during the next update.
GitLab replaces the assignees of issues and merge requests with the GitHub assignees.
An assignee removed on GitHub is removed in GitLab.
Issues and merge requests keep one assignee unless your license allows several.

GitLab copies a release change when GitHub sends the release event.
If the event doesn't reach GitLab, GitLab copies the change during the next check for missed changes.
GitLab checks all releases again when you select ,
when you reconnect GitHub, and when you stop updates.
GitLab also checks all releases when it can't read the list of events GitHub failed to send,
or when it hasn't read that list in more than three days.

## Skipped GitHub objects

If GitLab can't save a GitHub object, updates skip that object and continue with the others.
For example, GitLab can't save a release with a name longer than 255 characters.
The  section then shows how many objects were skipped.

To see the objects that GitLab couldn't save and why, select .
The list also includes objects that failed during the initial import.
You can view the list only if both of these are true:

- You have the Owner role for the project, or you are an administrator or an [auditor user](../../../administration/auditor_users.md).
- GitHub is an [allowed import source](../../../administration/settings/import_and_export_settings.md#configure-allowed-import-sources) on the instance.

If you can't view the list, ask someone who can view it to review the skipped objects.

GitLab tries again when the object changes on GitHub.

## Reconnect GitHub

If GitHub rejects the token five times in a row, GitLab disconnects the project from GitHub.
For example, GitHub rejects a token that was revoked.
The  section then shows
.
The project stays read-only until you reconnect.

Prerequisites:

- You must have at least the Maintainer role for the project.

To reconnect a project imported with GitHub OAuth:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Expand the  section.
1. Select .
1. On GitHub, authorize GitLab with the GitHub account that connected the project.

After you reconnect, GitLab copies the changes made on GitHub while the project was disconnected.

To reconnect a project imported with a personal access token, use the
[restore endpoint](../../../api/import.md#restore-github-updates-with-a-new-personal-access-token).

## Stop updates

When you're ready to use the GitLab project for development instead of GitHub, stop updates.

> [!warning]
> Stopping updates is final. You can't turn updates back on for the project.

Prerequisites:

- You must have at least the Maintainer role for the project.

To stop updates:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Expand the  section.
1. In the  section, select .
1. In the  dialog, enter the project path.
1. Select .

After you choose to stop updates, GitLab runs one final update that copies any remaining changes.
If that final update fails, the project stays read-only, and GitLab tries again after about six hours.
When updates are stopped, you can make changes in GitLab.

## Known issues

- Changes to existing milestones on GitHub are not copied.
- Review requests for teams on GitHub are not copied to merge requests.
  Only requests for individual users are copied.
- A reviewer who already reviewed keeps their review state if GitHub requests their review again.
- The count of [skipped GitHub objects](#skipped-github-objects) includes objects that GitLab saved later.
