# Manage security configuration profiles

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/19802) in GitLab 18.9 [with a feature flag](../../../administration/feature_flags/_index.md) named `security_scan_profiles_feature`. Enabled by default.
- Secret detection profile [added](https://gitlab.com/groups/gitlab-org/-/epics/19903) in GitLab 18.10.
- SAST profile [added](https://gitlab.com/groups/gitlab-org/-/epics/19951) in GitLab 18.11.
- Dependency scanning profile [introduced](https://gitlab.com/groups/gitlab-org/-/epics/19952) in GitLab 19.0 [with a feature flag](../../../administration/feature_flags/_index.md) named `security_scan_profiles_dependency_scanning`. Enabled by default.
- Feature flag `security_scan_profiles_dependency_scanning` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/593778) in GitLab 19.1.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/250556) in GitLab 19.4. Feature flag `security_scan_profiles_feature` removed.

Security configuration profiles are centralized settings that define how and when security scanners run across your projects.
Use security configuration profiles to manage security scanners across your organization efficiently. A profile-based approach applies best practices with minimal manual setup.
Legacy scanner configuration requires you to edit YAML files or individual project settings.
With profiles, you can apply the same scanner settings to multiple projects at once without changing code.

<i class="fa-youtube-play" aria-hidden="true"></i>
For an overview, see [Introducing security configuration profiles](https://www.youtube.com/watch?v=QbnLGzTEqGI).

When you apply a profile to a group, GitLab applies it to each project in the group and its subgroups.
Profiles are not attached to the group itself, so projects that you add to the group later do not get the profile.
To cover them, [apply the profile](#apply-profiles) again.
For dependency scanning, SAST, secret detection, business logic, and Skill Analyzer profiles,
you can also use the [Scanner Enablement Wizard](scanner_enablement_wizard.md#quick-setup).

You can use two kinds of profiles:

- [Default profiles](#default-profiles): Preconfigured by GitLab. Use them to enable security scanning in minutes and with minimal configuration.
- [Custom profiles](#custom-profiles): Created by you, with your own scan triggers and scanner settings.

## View profile details

To view the settings of a profile:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security configuration**.
1. Select the **Scanners** tab.
1. On the row for the scanner, select **Manage profiles**.
1. Select the profile.

The profile details show the description, analyzer type, scan triggers, and any advanced configuration.

To view the details of an automated triage and remediation profile:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security configuration**.
1. Select the **Automated Triage and Remediation** tab.
   The tab lists profiles only after at least one project has a profile.
1. Next to the profile, select **Manage profile**.

To see which projects each scanner covers, view the
[scanner coverage](../security_inventory/_index.md#scanner-coverage) in the security inventory.

## Apply profiles

You can apply any default or custom profile to subgroups and projects.

Prerequisites:

- The Security Manager, Maintainer, or Owner role for the project or group, or a custom role with the `apply_security_scan_profiles` permission.

### Apply profiles in the UI

Use the security inventory to apply profiles to a single project, or to multiple subgroups and projects at once.
You can also apply an automated triage and remediation profile with the
[triage and remediation wizard](#apply-an-automated-triage-and-remediation-profile-with-the-triage-and-remediation-wizard).

### Individual projects

Enable or disable security scanners for a single project.

To apply a profile to a project:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security inventory**.
1. Next to the project, select the vertical ellipsis () > **Manage security configuration**.
1. On the **Security testing** tab, under **Profile-based scanner configuration**, find a scanner.
1. Optional. To apply a custom profile, select it from the **Profile** dropdown list.
1. Select **Apply default profile** or, for a custom profile, **Apply profile**.

To disable a scanner, next to the scanner, select the vertical ellipsis () > **Disable**.

### Individual subgroups

To apply a profile to a subgroup:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security inventory**.
1. Next to the group, select the vertical ellipsis () > **Manage security scanners for subgroup projects**.
1. Optional. To apply a custom profile, select it from the **Profile** dropdown list.
1. For each scanner, select **Apply default profile to all** or, for a custom profile, **Apply profile to all**.

To disable a scanner for the subgroup, select **Disable for all**.

### Multiple groups or projects

To save time, you can apply security profiles to multiple projects and subgroups at once:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security inventory**.
1. Select one or more projects or subgroups to apply the profile to.
1. From the **Select bulk action** dropdown list, select **Manage security scanners**.
1. Optional. To apply a custom profile, select it from the **Profile** dropdown list.
1. For each scanner, select **Apply default profile to all** or, for a custom profile, **Apply profile to all**.

To disable a scanner for the selected projects, select **Disable for all**.

An automated triage and remediation profile runs only after you meet the
[automated triage and remediation profile prerequisites](#automated-triage-and-remediation-profile).

To apply an automated triage and remediation profile to multiple projects and subgroups:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security inventory**.
1. Select one or more projects or subgroups to apply the profile to.
1. From the **Select bulk action** dropdown list, select **Apply Automated Triage and Remediation profile**.
1. Select a profile, then select **Apply profile**.
1. In the confirmation dialog, select **Apply profile**.

To turn off automated triage and remediation for projects and subgroups:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security inventory**.
1. Select one or more projects or subgroups.
1. From the **Select bulk action** dropdown list, select **Turn off Automated Triage and Remediation**.
1. In the confirmation dialog, select **Turn off**.

After you turn off automated triage and remediation, GitLab no longer triages or fixes new vulnerabilities.
Merge requests that the flows already opened stay open.

### Apply an automated triage and remediation profile with the triage and remediation wizard

- Credit estimate [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/639406) in GitLab 19.7 [with a feature flag](../../../administration/feature_flags/_index.md) named `triage_and_remediation_credit_estimate`. Enabled by default.

Prerequisites:

- Have the Security Manager, Maintainer, or Owner role for the group, or a custom role with the `apply_security_scan_profiles` permission.
- Meet the [automated triage and remediation profile prerequisites](#automated-triage-and-remediation-profile).

To apply an automated triage and remediation profile:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security configuration**.
1. Select the **Automated Triage and Remediation** tab.
1. Select **Apply profile**.
   If no project has a profile yet, select **Get started**.
1. Select an approach:
   - To apply one profile to the whole group, select **Apply one profile group-wide** >
     **Start quick setup**.
     Then select which projects get the profile:
     - **All projects**: Applies the profile to every project, including projects where automated
       triage and remediation is turned off.
       Replaces any automated triage and remediation profile a project already has.
     - **Fill gaps**: Applies the profile only to projects without one.
     - **Replace existing profiles**: Replaces the profile only on projects that already have one.

     To use a different preset, by **Profile**, select **Change profile** ().
   - To pick the projects, select **Choose projects and a profile** > **Start advanced setup**.
     Select the projects, then choose a profile.
1. On the **Review capabilities** step, check which capabilities can run.
   Capabilities under **Off for** `<top-level group name>` are turned off for that group.
   You can still apply the profile, but those capabilities don't run until they are
   [turned on for the top-level group](../../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).
1. Review the configuration.
   Under **Estimated credit usage**, check the estimated monthly
   [GitLab Credits](../../../subscriptions/gitlab_credits.md) for this profile.
   The estimate covers every project in the selected scope, including projects that already have
   the profile, not only the projects this change adds.
   The estimate is based on vulnerability activity in the last 30 days, so actual usage might differ.
1. Select **Apply configuration**.

GitLab applies the profile to selected projects right away.
For a group or subgroup, GitLab applies the profile to its projects in the background.

### Apply profiles with the scanner enablement wizard

Use the [Scanner Enablement Wizard](scanner_enablement_wizard.md) to apply profiles to projects that lack scanner
coverage. The wizard configures dependency scanning, SAST, and secret detection, and updates the coverage shown in
the [security inventory](../security_inventory/_index.md). When the [business logic profile](#business-logic-profile)
or the [Skill Analyzer profile](#skill-analyzer-profile) is available for the top-level group, the wizard also offers those
profiles, and Quick setup selects them by default.

### Apply profiles with the GitLab CLI

- Status: Experiment

The [GitLab CLI](https://docs.gitlab.com/cli/security/config/) (`glab`) is a command-line tool for working with
GitLab. Use it to apply, remove, or check the status of a profile for a single project.

### Apply profiles with the GraphQL API

- Status: Experiment

- `mode` argument [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262310) in GitLab 19.6.

Use the [GraphQL API](../../../api/graphql/getting_started.md) to apply profiles to subgroups and projects.
When you apply a profile to a group, GitLab applies it to every project in the group and its subgroups.

To apply a profile:

1. Get the profile ID from the
   [`Group.availableSecurityScanProfiles`](../../../api/graphql/reference/objects.md#group) field.
1. Apply the profile with the
   [`securityScanProfileAttach`](../../../api/graphql/reference/mutations.md#securityscanprofileattach) mutation. For example:

   ```graphql
   mutation {
     securityScanProfileAttach(input: {
       securityScanProfileId: "gid://gitlab/Security::ScanProfile/sast",
       projectIds: ["gid://gitlab/Project/123"],
       groupIds: ["gid://gitlab/Group/456"]
     }) {
       errors
     }
   }
   ```

All projects and groups in one mutation must belong to the same top-level group.
Each mutation accepts up to 100 project and group IDs combined.

By default, the profile replaces any other profile of the same scan type on every target project.
To change this behavior, set the `mode` argument of the `securityScanProfileAttach` mutation to a
[`SecurityScanProfileAttachMode`](../../../api/graphql/reference/enums.md#securityscanprofileattachmode) value.
For example, to apply a profile only to projects that don't have one yet, use `FILL_PROFILE_GAPS`.
To also skip projects that already have scan coverage for the profile's scan type, use `FILL_SCAN_GAPS`.

In `FILL_SCAN_GAPS` mode, a project has scan coverage for a scan type when it has an
[`analyzerStatuses`](../../../api/graphql/reference/objects.md#analyzerprojectstatustype) entry for
that `analyzerType` with a `status` other than `NOT_CONFIGURED`.
A project with no entry for the type, or with a `NOT_CONFIGURED` entry, has no coverage.
For secret detection and container scanning, only pipeline-based scans count as coverage.
Secret push protection and container registry scanning do not stop the profile from applying.

`FILL_SCAN_GAPS` is not available for profiles of a scan type that has no analyzer status, like
automated triage and remediation.

To remove a profile, use the
[`securityScanProfileDetach`](../../../api/graphql/reference/mutations.md#securityscanprofiledetach) mutation.

## Profiles and transfers

Profiles belong to a top-level group.
When you [transfer a project](../../project/working_with_projects.md#transfer-a-project) or [transfer a group](../../group/manage.md#transfer-a-group), the effect on profiles depends on the destination:

- A project or subgroup that stays in the same top-level group keeps its profiles.
- A project or subgroup transferred to a different top-level group loses the original top-level group's profiles.
  The profiles stay in the original top-level group.
- A project transferred to a personal namespace loses its profiles.
  Projects in a personal namespace cannot use profiles.
- A subgroup that becomes a top-level group loses the original top-level group's profiles.
- A top-level group that becomes a subgroup loses its profiles.
  GitLab deletes the group's profiles, including its custom profiles.

> [!warning]
> Before you convert a top-level group into a subgroup, record the settings of its custom profiles.
> To keep them, create them again in the top-level group that now contains the converted group.

After a transfer to a different top-level group, [apply profiles](#apply-profiles) from the new top-level group to the projects to restore scanning.

## Default profiles

GitLab provides default profiles that are preconfigured so you can enable security scanning,
triage, and remediation with minimal configuration.

| Profile | Description | Apply with |
| ------- | ----------- | ---------- |
| [Secret detection](#secret-detection-profile) | Scans for secrets with the recommended configuration. | [UI](#apply-profiles-in-the-ui), [wizard](#apply-profiles-with-the-scanner-enablement-wizard), [CLI](#apply-profiles-with-the-gitlab-cli), [API](#apply-profiles-with-the-graphql-api) |
| [SAST](#sast-profile) | Scans source code with the recommended configuration. | [UI](#apply-profiles-in-the-ui), [wizard](#apply-profiles-with-the-scanner-enablement-wizard), [CLI](#apply-profiles-with-the-gitlab-cli), [API](#apply-profiles-with-the-graphql-api) |
| [Dependency scanning](#dependency-scanning-profile) | Scans dependencies with the recommended configuration. | [UI](#apply-profiles-in-the-ui), [wizard](#apply-profiles-with-the-scanner-enablement-wizard), [CLI](#apply-profiles-with-the-gitlab-cli), [API](#apply-profiles-with-the-graphql-api) |
| [Dependency scanning auto-remediation](#dependency-scanning-auto-remediation-profile) | Opens merge requests that upgrade vulnerable dependencies. | [CLI](#apply-profiles-with-the-gitlab-cli), [API](#apply-profiles-with-the-graphql-api) |
| [Automated triage and remediation](#automated-triage-and-remediation-profile) | Turns on GitLab Duo triage flows and dependency scanning auto-remediation. | [UI](#apply-profiles-in-the-ui), [wizard](#apply-an-automated-triage-and-remediation-profile-with-the-triage-and-remediation-wizard), [CLI](#apply-profiles-with-the-gitlab-cli), [API](#apply-profiles-with-the-graphql-api) |
| [Business logic](#business-logic-profile) | Uses an AI agent to find business logic vulnerabilities. | [UI](#apply-profiles-in-the-ui), [wizard](#apply-profiles-with-the-scanner-enablement-wizard), [CLI](#apply-profiles-with-the-gitlab-cli), [API](#apply-profiles-with-the-graphql-api) |
| [Security Review](#security-review-profile) | Posts review threads on merge requests instead of running the business logic scan. | [UI](#apply-profiles-in-the-ui), [wizard](#apply-profiles-with-the-scanner-enablement-wizard), [API](#apply-profiles-with-the-graphql-api) |
| [Skill Analyzer](#skill-analyzer-profile) | Uses an AI agent to find security risks in AI agent skill files. | [UI](#apply-profiles-in-the-ui), [wizard](#apply-profiles-with-the-scanner-enablement-wizard), [API](#apply-profiles-with-the-graphql-api) |

### Secret detection profile

The secret detection profile scans for secrets with the recommended configuration.
The profile turns on the following scan triggers:

- **Push protection**: Scans all Git push events and blocks pushes where secrets are detected, preventing secrets from ever entering your codebase.
- **Merge request pipelines**: Runs a scan each time new commits are pushed to a branch with an open merge request. Results include only new vulnerabilities introduced by the merge request. Targets all branches.
- **Default branch pipelines**: Runs when changes are merged or pushed to the default branch, providing a complete picture of your default branch's security posture. Targets the default branch.

### SAST profile

The SAST profile scans source code with the recommended configuration.
The profile turns on the following scan triggers:

- **Merge request pipelines**: Runs a scan each time new commits are pushed to a branch with an open merge request. Results include only new vulnerabilities introduced by the merge request. Targets all branches.
- **Default branch pipelines**: Runs when changes are merged or pushed to the default branch, providing a complete picture of your default branch's security posture. Targets the default branch.

### Dependency scanning profile

The dependency scanning profile scans dependencies with the recommended configuration.
The profile turns on the following scan triggers:

- **Merge request pipelines**: Runs a scan each time new commits are pushed to a branch with an open merge request. Results include only new vulnerabilities introduced by the merge request. Targets all branches.
- **Default branch pipelines**: Runs when changes are merged or pushed to the default branch, providing a complete picture of your default branch's security posture. Targets the default branch.

### Dependency scanning auto-remediation profile

- Dependency scanning auto-remediation profile [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/604588) in GitLab 19.2 [with a feature flag](../../../administration/feature_flags/_index.md) named `security_remediation_profiles`. Enabled by default.
- Feature flag `security_remediation_profiles` removed in GitLab 19.4.
- Triage and remediation profile support for auto-remediation [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253780) in GitLab 19.4 [with a feature flag](../../../administration/feature_flags/_index.md) named `triage_and_remediation_profile`. Enabled by default.

The dependency scanning auto-remediation profile opens merge requests that bump vulnerable
dependencies to non-vulnerable versions. For more information, see
[dependency scanning auto-remediation](../remediate/dependency_scanning_auto_remediation.md).

### Automated triage and remediation profile

- Triage and remediation profile [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/622469) in GitLab 19.4 [with a feature flag](../../../administration/feature_flags/_index.md) named `triage_and_remediation_profile`. Enabled by default.
- Triage and remediation profiles UI [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/631416) in GitLab 19.6 [with a feature flag](../../../administration/feature_flags/_index.md) named `triage_and_remediation_profiles_ui`. Enabled by default.
- Custom profiles in the UI, **Delete** for custom profiles, and **Turn off** for a project [introduced](https://gitlab.com/groups/gitlab-org/-/work_items/24451) in GitLab 19.7 [with a feature flag](../../../administration/feature_flags/_index.md) named `triage_and_remediation_profile_authoring`. Enabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag. For more information, see the
> history.

The automated triage and remediation profile turns on GitLab Duo triage flows and dependency scanning
auto-remediation for your projects. The GitLab Duo flows use AI to assess and resolve
findings. A profile can enable a flow on its own, or replace the equivalent per-project setting
where one exists.

GitLab provides three presets: Conservative, Standard, and Proactive. Each one applies a
different configuration to every flow, so you can choose how broadly and how often the flows trigger
and run. You can also create a profile and configure it yourself.

> [!note]
> A project can have both the dependency scanning auto-remediation profile and a triage and
> remediation profile attached at the same time. In that situation, GitLab uses only the profile that
> was applied first. The configuration for the other profile is ignored.
>
> Most of these flows are AI-native and consume [GitLab Credits](../../../subscriptions/gitlab_credits.md).
> Consumption scales with the number of findings.

Prerequisites:

- Meet the [prerequisites for the GitLab Duo Agent Platform](../../duo_agent_platform/_index.md#prerequisites).
- Turn on  and select each flow you want to use under
  [for the top-level group](../../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).
  You turn flows on once for the top-level group, not for each project.

Each preset configures the flows as follows:

| Flow | `Triage and Remediation (Conservative)` | `Triage and Remediation (Standard)` | `Triage and Remediation (Proactive)` |
| ---- | ------------ | -------- | --------- |
| [SAST false positive detection](../vulnerabilities/false_positive_detection.md) | `high` and above, on demand | `medium` and above, automatic | `info` and above, automatic |
| [SAST vulnerability resolution](../vulnerabilities/agentic_vulnerability_resolution.md) | `high` and above, on demand, up to five open merge requests | `medium` and above, automatic, up to 15 open merge requests | `info` and above, automatic, no merge request limit |
| [Secret detection false positive detection](../vulnerabilities/secret_false_positive_detection.md) | `high` and above, on demand | `medium` and above, automatic | `info` and above, automatic |
| [Dependency scanning auto-remediation](../remediate/dependency_scanning_auto_remediation.md) | `high` and above, minor version upgrades, up to five open merge requests, skips fix versions from the last seven days | `high` and above, minor version upgrades, up to 30 open merge requests, skips fix versions from the last seven days | `info` and above, major version upgrades, up to 30 open merge requests, skips fix versions from the last seven days |

After at least one project has a profile, the **Automated Triage and Remediation** tab on the
[security configuration page](#view-profile-details) shows:

- **Projects without a profile**: The number of projects that have no automated triage and
  remediation profile.
- **Capabilities off for group**: The flows that are turned off for the top-level group.
  These flows do not run on any project.
  If you are not assigned the Owner role for the top-level group, ask someone who is to turn them on.

The tab also lists each preset with the severities and capabilities it covers.

To apply a profile, see [apply profiles in the UI](#apply-profiles-in-the-ui) or
[apply an automated triage and remediation profile with the triage and remediation wizard](#apply-an-automated-triage-and-remediation-profile-with-the-triage-and-remediation-wizard).

#### Create a custom automated triage and remediation profile

Create a custom profile when the presets do not fit your projects.
For example, to act on fewer severities, to open fewer merge requests,
or to run a flow only on demand.

A new custom profile starts with the settings of the Standard preset.
A duplicate starts with the settings of the profile you duplicate.
Before you create the profile, you can change which flows it turns on and their settings.

Prerequisites:

- The Security Manager, Maintainer, or Owner role for the top-level group,
  or a custom role with the `apply_security_scan_profiles` and `create_security_scan_profiles` permissions.

To create a custom profile:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security configuration**.
1. Select the **Automated Triage and Remediation** tab.
   If the tab shows **Get started** instead of a list of profiles, apply a preset first with the [triage and remediation wizard](#apply-an-automated-triage-and-remediation-profile-with-the-triage-and-remediation-wizard).
1. Next to any preset, select **Manage profile**.
1. Start the profile:
   - To start from the Standard preset, select **Create new profile**.
   - To start from another profile, select the profile, then select the vertical ellipsis () > **Duplicate**.
1. Enter a **Name**.
   The name must be unique among your automated triage and remediation profiles.
   The name of a duplicate starts as the original name followed by `(copy)`.
1. Optional. Enter a **Description**.
1. For each flow, use the toggle to turn the flow on or off.
   For a flow that is on, expand the flow () and change its settings.
1. Select **Create profile**.

**Create profile** is unavailable until the profile has a name,
at least one flow is on, and every field is valid.
If you do not meet the prerequisites, **Create new profile** and **Duplicate** are unavailable,
and a message names the roles that can use them.

#### Edit a custom automated triage and remediation profile

Edit a custom profile to change its name, its description, the flows the profile turns on,
and the settings of each flow.

You cannot edit the GitLab-managed presets.
To customize a preset, duplicate the preset and edit the duplicate.

Prerequisites:

- The Security Manager, Maintainer, or Owner role for the top-level group,
  or a custom role with the `apply_security_scan_profiles` and `update_security_scan_profiles` permissions.

To edit a custom profile:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security configuration**.
1. Select the **Automated Triage and Remediation** tab.
1. Next to any preset, select **Manage profile**.
1. Select the custom profile, then select the vertical ellipsis () > **Edit**.
1. Optional. Change the **Name** or **Description**.
1. For each flow, use the toggle to turn the flow on or off.
   For a flow that is on, expand the flow () and change its settings.
1. Select **Save changes**.

**Save changes** is unavailable until at least one flow is on and every field is valid.
GitLab outlines each field with an error and shows the accepted values.
If the save fails, GitLab shows the error in an alert and keeps your changes.

Changes apply to every project that uses the profile.
After the save, GitLab shows how many projects the changes apply to.
If you do not meet the prerequisites, **Edit** is unavailable, and its tooltip names the roles that can use it.

#### Automated triage and remediation profile settings

Each flow has some of the following settings:

| Setting | Flows | Description |
| ------- | ----- | ----------- |
| **Severity** | All flows | The lowest severity the flow acts on. The flow also acts on every higher severity. To set it, select a severity chip. The chips are listed after this table. |
| **Run mode** | SAST false positive detection, SAST vulnerability resolution, and secret detection false positive detection | **Automatic** runs on every vulnerability that matches. **On demand** runs when someone starts the flow from the vulnerability report. Dependency scanning auto-remediation has no run mode and always runs automatically. |
| **CWE class targeting** | SAST false positive detection and SAST vulnerability resolution | The Common Weakness Enumeration (CWE) classes the flow acts on. If you select none, the flow acts on all classes. |
| **False-positive assessment** | SAST vulnerability resolution | Only findings with this assessment are resolved. Options are **Likely not a false positive, or assessment failed**, **Likely not a false positive**, and **Likely false positive**. |
| **Upgrade policy** | Dependency scanning auto-remediation | The highest version bump allowed. Projects with agentic breaking change resolution turned on can also get major version upgrades. The options are listed after this table. |
| **Cooldown** | Dependency scanning auto-remediation | The minimum number of days after a package is released before GitLab can use the package. A whole number from 0 to 100. 0 means no cooldown. Required. |
| **Open merge requests** | Dependency scanning auto-remediation | How many merge requests the flow can have open at once. A whole number from 0 to 30. 0 means the flow opens no merge requests. Required. |
| **Runner tags** | Dependency scanning auto-remediation | Tags of the runners that run the auto-remediation job. Optional, up to 20 tags. For the rules for each tag, see [set runner tags for auto-remediation jobs](../remediate/dependency_scanning_auto_remediation.md#set-runner-tags-for-auto-remediation-jobs). |

The UI does not show the open merge request limit of SAST vulnerability resolution.
A profile you create in the UI uses the default limit of 15 open merge requests for SAST vulnerability resolution.
If you save changes to the flows of a profile in the UI, the limit resets to 15, including a limit set with the GraphQL API.

##### Severity chips

Severity has a chip for each of the following severities:

- **Critical**
- **High**
- **Medium**
- **Low**
- **Unknown**
- **Info**

Select a chip to set the lowest severity the flow acts on.
If you select the chip that is already the lowest, the lowest severity moves up one level.
**Critical** is always selected.

For dependency scanning auto-remediation, the lowest chip is **Low**.
If the profile you start from uses `info` or `unknown` for this flow, as the Proactive preset does, the flow shows **Low**.

The profile summary shows the setting as a scope, for example **Critical only** or **High and above**.

##### Upgrade policy options

Upgrade policy has the following options:

- **Patch versions**
- **Minor and patch versions**
- **Major, minor and patch versions**

#### Delete a custom automated triage and remediation profile

Delete a custom profile that you no longer use.

You cannot delete the GitLab-managed presets, or a profile that projects use.
To delete a profile that projects use, apply another profile to those projects first.
Archived projects do not count, and GitLab removes the profile from them when you delete it.

Prerequisites:

- The Security Manager, Maintainer, or Owner role for the top-level group,
  or a custom role with the `apply_security_scan_profiles` and `delete_security_scan_profiles` permissions.

> [!warning]
> GitLab deletes the profile permanently. You cannot undo this action.

To delete a custom profile:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security configuration**.
1. Select the **Automated Triage and Remediation** tab.
1. Next to any preset, select **Manage profile**.
1. Select the custom profile, then select the vertical ellipsis () > **Delete**.
1. In the confirmation dialog, select **Delete profile**.

If you do not meet the prerequisites, or if projects use the profile,
**Delete** is unavailable and its tooltip says why.

#### Turn off automated triage and remediation for a project

Turn off automated triage and remediation for a project to stop its flows there.

Prerequisites:

- The Security Manager, Maintainer, or Owner role for the project,
  or a custom role with the `apply_security_scan_profiles` permission.

To turn off automated triage and remediation for a project:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Secure** > **Security configuration**.
1. Select the **Automated Triage and Remediation** tab.
1. Select **Change profile**.
1. Select the profile that is applied to the project, then select the vertical ellipsis () > **Turn off**.
1. In the confirmation dialog, select **Turn off**.

After you turn off automated triage and remediation, its flows no longer run on the project.
Merge requests that the flows already opened stay open.
You can apply a profile again at any time.

You can also select **Remove profile** () next to **Change profile**.
**Remove profile** has the same effect as **Turn off**.

To turn off several projects that use a GitLab-managed preset at once,
use the **Turn off Automated Triage and Remediation** bulk action in the security inventory.
The bulk action does not turn off projects that use a custom profile.

### Business logic profile

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257199) in GitLab 19.5.

The business logic profile uses an AI agent to find business logic vulnerabilities, like missing
authorization, broken object-level access, and mass assignment. When you apply the profile to a project,
the scan turns on for that project. Applying the profile does not start a scan or use credits.

When a merge request's head pipeline succeeds, the scan runs on the files the merge request adds or
modifies. It does not run on default branch pipelines. To cover the default branch,
[scan the whole repository from the scan profile](../business_logic_scanning/_index.md#scan-the-whole-repository-from-the-scan-profile),
or [start a scan from GitLab Duo Chat](../business_logic_scanning/_index.md#start-a-scan-from-gitlab-duo-chat).
If the project has no CI/CD pipelines, no merge request scans run. For more information, see
[business logic scanning](../business_logic_scanning/_index.md).

Findings appear in the merge request security widget.
To get findings as review threads on the merge request instead,
apply the [Security Review profile](#security-review-profile).

Prerequisites:

- Turn on  and select the  flow under
  [for the top-level group](../../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).

### Security Review profile

- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/602320) as a [beta](../../../policy/development_stages_support.md#beta) in GitLab 19.6.

The Security Review profile is a business logic profile that
[runs Security Review Flow automatically](../security_review.md#review-merge-requests-automatically)
instead of the business logic scan, so findings are posted only as review threads on the merge request.
They are not added to the [vulnerability report](../vulnerability_report/_index.md)
or the merge request security widget.
If both business logic profiles are applied to a project,
the profile that was created first in the group applies.
If Security Review Flow is turned off for the top-level group,
a project with this profile applied runs the business logic scan instead.
To apply it with the GraphQL API, use the profile ID
`gid://gitlab/Security::ScanProfile/business_logic_security_review`.

Prerequisites:

- Meet the [business logic profile prerequisites](#business-logic-profile).
- Turn on [Security Review Flow](../security_review.md#prerequisites) for the top-level group.

### Skill Analyzer profile

- Offering: GitLab.com
- Status: Experiment

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/634364) in GitLab 19.6 [with feature flags](../../../administration/feature_flags/_index.md) named `skillguard_analyzer` and `skillguard_scan_flow`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by feature flags. For more information, see the
> history.

The Skill Analyzer profile uses an AI agent to find security risks in the AI agent skill files
(`SKILL.md`) in your repository.
Skill Analyzer reports risks like prompt injection, credential exfiltration, and unsafe command execution.
When you apply the profile to a project, the scan turns on for that project.

The scan runs when a default branch pipeline succeeds.
If the project has no CI/CD pipelines, no scans run.

Skill Analyzer publishes its findings as a SAST report, so they appear in the vulnerability report
alongside other scanners' findings.

Prerequisites:

- Turn on  and select the  flow under
  [for the top-level group](../../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).
- Turn on **Include recommended domains in the allowlist**
  [for the top-level group](../../duo_agent_platform/environment_sandbox.md#configure-top-level-group-network-access-controls-gitlabcom).

## Custom profiles

- Secret detection scan profile configuration [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/606237) in GitLab 19.3 as an [experiment](../../../policy/development_stages_support.md), available through the GraphQL API only.
- SAST scan profile configuration [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/617070) in GitLab 19.4 as an [experiment](../../../policy/development_stages_support.md), available through the GraphQL API only.
- Custom profiles in the UI [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/624191) in GitLab 19.4 [with a feature flag](../../../administration/feature_flags/_index.md) named `custom_scan_profiles_ui`. Disabled by default.
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259962) in GitLab 19.5.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/629160) in GitLab 19.8. Feature flag `custom_scan_profiles_ui` removed.
- Dependency scanning scan profile configuration [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/629403) in GitLab 19.5 as an [experiment](../../../policy/development_stages_support.md#experiment), available through the GraphQL API only.
- Dependency scanning custom profiles in the UI [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/634032) in GitLab 19.6.
- `runnerTags` setting for SAST, dependency scanning, and secret detection profiles [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/636166) in GitLab 19.7 as an [experiment](../../../policy/development_stages_support.md#experiment).
- GitLab Secret Scanning settings for secret detection profiles [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/647138) in GitLab 19.8 as an [experiment](../../../policy/development_stages_support.md#experiment).

Custom profiles override the configuration a scanner uses when it runs.
Most settings map to an existing CI/CD variable for that scanner.
The `runnerTags` setting sets the job `tags` keyword instead.

Create a custom profile when the default configuration does not fit your projects. For example,
use a custom profile to:

- Exclude paths, like test fixtures or vendored code, from scans.
- Pull analyzer images from your own container registry, like in an offline environment.
- Use FIPS-compliant analyzer images.
- Skip SAST analyzers that do not apply to your project.
- Scan the full Git history for secrets.

You can apply a custom profile to many projects at once.
You do not have to set the same CI/CD variables in each project's `.gitlab-ci.yml` file.

Jobs that a profile adds to a pipeline follow the same [CI/CD variable precedence](../../../ci/variables/_index.md#cicd-variable-precedence) as other jobs.
Variables with higher precedence, such as pipeline, project, group, and instance variables, override most of a profile's settings.
They cannot override : a higher-precedence `DS_DISABLED_RESOLUTION_JOBS` variable can skip more resolution jobs, but cannot run a job that the profile skips.

Variables in the project's `.gitlab-ci.yml` file do not override a profile's settings or the variables that profile jobs set by default, such as `SECURE_ANALYZERS_PREFIX` and `DS_EXCLUDED_PATHS`.
A `DS_MAX_DEPTH` variable in the `.gitlab-ci.yml` file still applies when the dependency scanning profile does not set .
Jobs that a profile adds do not replace the jobs from a scanner template in the `.gitlab-ci.yml` file, so a pipeline can run both.

You can create secret detection, SAST, and dependency scanning profiles in the UI or with the GraphQL API.
To create an automated triage and remediation profile, see
[create a custom automated triage and remediation profile](#create-a-custom-automated-triage-and-remediation-profile).

### Create a custom profile in the UI

Prerequisites:

- The Security Manager, Maintainer, or Owner role for the top-level group.

To create a custom profile in the UI:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Secure** > **Security configuration**.
1. Select the **Scanners** tab.
1. On the **Secret detection**, **Static application security testing (SAST)**, or **Dependency scanning** row, select **Manage profiles**.
1. Select **Create new profile**.
1. Enter a **Name** and a **Description**.
1. Under **Scan triggers**, turn on the triggers you want.
1. Optional. Under **Advanced configuration**, add the settings to override.
1. Select **Create profile**.

To change a profile later, select it, then select the vertical ellipsis () > **Edit**, then **Save changes**.
Changes apply to every project that uses the profile.

### Create a custom profile with the GraphQL API

Prerequisites:

- The Security Manager, Maintainer, or Owner role for the top-level group.

To create a custom profile with the GraphQL API, use the `securityScanProfileCreate` or
`securityScanProfileUpdate` mutation. On each trigger you want to customize, set the configuration
object for the profile's scan type:

- `configuration.secretDetection` for a secret detection profile.
- `configuration.sast` for a SAST profile.
- `configuration.dependencyScanning` for a dependency scanning profile.

You can set only one configuration member per trigger, and it must match the profile's scan type.

By default, the `stripDefaults` argument removes trigger configuration values that match the
defaults before storing the profile, so only your overrides persist.

For the full list of arguments, see the
[`securityScanProfileCreate` mutation](../../../api/graphql/reference/mutations.md#securityscanprofilecreate).

### Secret detection configuration fields

- Status: Experiment

For more information about each setting, see [secret detection](../secret_detection/_index.md).

| Field | UI setting | Description | Equivalent CI/CD variable |
| ----- | ---------- | ----------- | ------------------------- |
| `secureAnalyzersPrefix` | **Analyzer image registry** | Prefix for the container registry the analyzer image is pulled from. | `SECURE_ANALYZERS_PREFIX` |
| `imageSuffix` | **Image variant** (Default, FIPS) | Suffix appended to the analyzer image name. Set to `DEFAULT` or `FIPS`. | `SECRET_DETECTION_IMAGE_SUFFIX` |
| `historicScan` | **Historic scan** | Whether to scan the full Git history instead of only the current state. | `SECRET_DETECTION_HISTORIC_SCAN` |
| `logOptions` | **Log options** | Options passed to `git log` to control the commit range scanned. | `SECRET_DETECTION_LOG_OPTIONS` |
| `excludedPaths` | **Paths to exclude** | Glob paths excluded from the scan. | `SECRET_DETECTION_EXCLUDED_PATHS` |
| `rulesetGitReference` | **Ruleset Git reference** | Git reference of the remote ruleset configuration to use. | `SECRET_DETECTION_RULESET_GIT_REFERENCE` |
| `enableGss` | **GitLab Secret Scanning** | Run the [GitLab Secret Scanning analyzer](../secret_detection/gitlab_secret_scanner/_index.md) instead of the default analyzer. | `SECRET_DETECTION_ENABLE_GSS` |
| `gssEnableGenericSecrets` | **Generic secrets** | Detect generic secrets with GitLab Secret Scanning. Requires `enableGss`. | `SECRET_DETECTION_GSS_ENABLE_GENERIC_SECRETS` |
| `gssMinConfidence` | **Minimum confidence** (Low and above, Medium and above, High only) | Minimum confidence of findings that GitLab Secret Scanning reports. Set to `LOW`, `MEDIUM`, or `HIGH`. Requires `enableGss`. | `SECRET_DETECTION_GSS_MIN_CONFIDENCE` |
| `gssAnalyzerVersion` | **GitLab Secret Scanning analyzer version** | Version tag of the GitLab Secret Scanning analyzer image. Requires `enableGss`. | `GSS_ANALYZER_VERSION` |
| `runnerTags` | **Runner tags** | Runner tags for the jobs the profile adds to pipelines. Overrides [`default:tags`](../../../ci/yaml/_index.md#default). Up to 20 tags, each up to 255 characters. Tags cannot contain commas or CI/CD variables. | None. Sets the job [`tags`](../../../ci/yaml/_index.md#tags) keyword. |

> [!warning]
> If your `.gitlab-ci.yml` file includes the Secret Detection template or defines a `secret_detection` job,
> and you also apply a secret detection profile, pipelines run two secret detection jobs.
> The profile adds its own `secret-detection-profile-<N>` job and does not replace the existing job,
> so you get duplicate findings.
> To use GitLab Secret Scanning with a profile, remove the Secret Detection template and any
> `secret_detection` job from your CI/CD configuration, and set the GitLab Secret Scanning fields in the profile.

For example, to create a secret detection profile with a customized merge request pipeline trigger:

```graphql
mutation {
  securityScanProfileCreate(input: {
    namespaceId: "gid://gitlab/Group/123",
    scanType: SECRET_DETECTION,
    name: "Custom secret detection profile",
    description: "Secret detection profile with a historic scan and path exclusions",
    triggers: [
      {
        triggerType: MERGE_REQUEST_PIPELINE,
        configuration: {
          secretDetection: {
            historicScan: true,
            excludedPaths: ["spec/**/*", "test/**/*"]
          }
        }
      }
    ]
  }) {
    scanProfile {
      id
      name
    }
    errors
  }
}
```

### SAST configuration fields

- Status: Experiment

For more information about each setting, see [SAST](../sast/_index.md).

| Field | UI setting | Description | Equivalent CI/CD variable |
| ----- | ---------- | ----------- | ------------------------- |
| `secureAnalyzersPrefix` | **Analyzer image registry** | Prefix for the container registry the analyzer image is pulled from. | `SECURE_ANALYZERS_PREFIX` |
| `imageSuffix` | **Image variant** (Default, FIPS) | Suffix appended to the analyzer image name. Set to `DEFAULT` or `FIPS`. | `SAST_IMAGE_SUFFIX` |
| `analyzerImageTag` | **Analyzer image tag** | Tag of the analyzer image to use. Overrides the pinned image tag for all SAST analyzers, which can cause analyzer failures if a specific version is required. | `SAST_ANALYZER_IMAGE_TAG` |
| `excludedAnalyzers` | **Analyzers to skip** | Analyzers excluded from the scan. | `SAST_EXCLUDED_ANALYZERS` |
| `excludedPaths` | **Paths to exclude** | Glob paths excluded from the scan. | `SAST_EXCLUDED_PATHS` |
| `advancedSastPartialScan` | **Advanced SAST partial scanning** (Enabled, Disabled) | Controls [diff-based scanning](../sast/gitlab_advanced_sast.md) for GitLab Advanced SAST. Set to `DIFFERENTIAL` or `DISABLED`. | `ADVANCED_SAST_PARTIAL_SCAN` |
| `gitlabAdvSastIncrScan` | **Advanced SAST incremental scanning** | Whether [incremental scanning](../sast/gitlab_advanced_sast.md) is enabled for GitLab Advanced SAST. | `GITLAB_ADV_SAST_INCR_SCAN` |
| `runnerTags` | **Runner tags** | Runner tags for the jobs the profile adds to pipelines. Overrides [`default:tags`](../../../ci/yaml/_index.md#default). Up to 20 tags, each up to 255 characters. Tags cannot contain commas or CI/CD variables. | None. Sets the job [`tags`](../../../ci/yaml/_index.md#tags) keyword. |

For example, to create a SAST profile with a customized merge request pipeline trigger:

```graphql
mutation {
  securityScanProfileCreate(input: {
    namespaceId: "gid://gitlab/Group/123",
    scanType: SAST,
    name: "Custom SAST profile",
    description: "SAST profile with custom analyzer exclusions and Advanced SAST settings",
    triggers: [
      {
        triggerType: MERGE_REQUEST_PIPELINE,
        configuration: {
          sast: {
            excludedAnalyzers: ["eslint"],
            excludedPaths: ["spec/**/*", "test/**/*"],
            advancedSastPartialScan: DIFFERENTIAL,
            gitlabAdvSastIncrScan: true
          }
        }
      }
    ]
  }) {
    scanProfile {
      id
      name
    }
    errors
  }
}
```

### Dependency scanning configuration fields

- Status: Experiment

For more information about each setting, see [dependency scanning](../dependency_scanning/dependency_scanning_sbom/_index.md).

| Field | UI setting | Description | Equivalent CI/CD variable |
| ----- | ---------- | ----------- | ------------------------- |
| `secureAnalyzersPrefix` | **Analyzer image registry** | Prefix for the container registry the analyzer image is pulled from. | `SECURE_ANALYZERS_PREFIX` |
| `additionalCaCertBundle` | **CA certificate bundle** | CA certificate bundle to trust. The bundle is added to the system's certificates and used by other tools during the scan. | `ADDITIONAL_CA_CERT_BUNDLE` |
| `secureLogLevel` | **Log level** (Fatal, Error, Warning, Info, Debug) | Logging level used by the analyzer. Set to `FATAL`, `ERROR`, `WARN`, `INFO`, or `DEBUG`. | `SECURE_LOG_LEVEL` |
| `excludedPaths` | **Paths to exclude** | Glob paths excluded from the scan. | `DS_EXCLUDED_PATHS` |
| `includeDevDependencies` | **Include development dependencies** | Whether to include development and test dependencies when a supported file is scanned. | `DS_INCLUDE_DEV_DEPENDENCIES` |
| `maxDepth` | **Maximum directory depth** | Directory depth the analyzer scans. A value of `-1` scans all directories. | `DS_MAX_DEPTH` |
| `pipDependencyPath` | **pip dependency path** | Path used to install Python packages for analysis. | `DS_PIP_DEPENDENCY_PATH` |
| `staticReachabilityEnabled` | **Static reachability** | Whether [static reachability](../dependency_scanning/static_reachability.md) is enabled. | `DS_STATIC_REACHABILITY_ENABLED` |
| `enableManifestFallback` | **Manifest fallback** | Whether to scan manifest files when no lockfile or dependency graph export is available. For more information, see [manifest fallback](../dependency_scanning/dependency_scanning_sbom/_index.md#manifest-fallback). | `DS_ENABLE_MANIFEST_FALLBACK` |
| `pipcompileLockfileFileNamePattern` | **pip-compile lockfile name pattern** | Glob pattern that selects which pip-compile lockfiles to process. The pattern matches filenames only, not directory paths. | `DS_PIPCOMPILE_LOCKFILE_FILE_NAME_PATTERN` |
| `pipManifestFileNamePattern` | **pip manifest name pattern** | Glob pattern that selects which pip manifest files to process for dependency resolution and manifest scanning. The pattern matches filenames only, not directory paths. | `DS_PIP_MANIFEST_FILE_NAME_PATTERN` |
| `enableVulnerabilityScan` | **Vulnerability scan** | Whether vulnerability analysis of generated SBOMs is enabled. | `DS_ENABLE_VULNERABILITY_SCAN` |
| `apiTimeout` | **API timeout** | Vulnerability scanning API request timeout in seconds, from 5 to 300. | `DS_API_TIMEOUT` |
| `apiScanDownloadDelay` | **API download delay** | Vulnerability scanning API initial delay in seconds before downloading scan results, from 1 to 120. | `DS_API_SCAN_DOWNLOAD_DELAY` |
| `mavenDependencyPluginVersion` | **maven-dependency-plugin version** | Version of `maven-dependency-plugin` used during resolution. | `DS_MAVEN_DEPENDENCY_PLUGIN_VERSION` |
| `mavenArgs` | **Maven arguments** | Additional arguments passed to Maven during dependency resolution. | `MAVEN_ARGS` |
| `gradleCliOpts` | **Gradle options** | Additional command-line options passed to Gradle during dependency resolution. | `GRADLE_CLI_OPTS` |
| `disabledResolutionJobs` | **Resolution jobs to skip** (Maven, Gradle, Python) | List of resolution jobs to disable. Valid values are `MAVEN`, `GRADLE`, and `PYTHON`. By default, all available resolution jobs are enabled. | `DS_DISABLED_RESOLUTION_JOBS` |
| `mavenResolutionImage` | **Maven resolution image** | Image used by the Maven dependency resolution job. | `DS_MAVEN_RESOLUTION_IMAGE` |
| `gradleResolutionImage` | **Gradle resolution image** | Image used by the Gradle dependency resolution job. | `DS_GRADLE_RESOLUTION_IMAGE` |
| `pythonResolutionImage` | **Python resolution image** | Image used by the Python dependency resolution job. | `DS_PYTHON_RESOLUTION_IMAGE` |
| `pipIndexUrl` | **pip index URL** | Base URL of the Python Package Index. | `PIP_INDEX_URL` |
| `pipExtraIndexUrl` | **pip extra index URLs** | Additional URLs of Python package indexes to use in addition to `pipIndexUrl`. | `PIP_EXTRA_INDEX_URL` |
| `searchIgnoreHiddenDirs` | **Ignore hidden directories** | Whether to ignore hidden directories when the analyzer searches for supported files. | `SEARCH_IGNORE_HIDDEN_DIRS` |
| `runnerTags` | **Runner tags** | Runner tags for the jobs the profile adds to pipelines. Overrides [`default:tags`](../../../ci/yaml/_index.md#default). Up to 20 tags, each up to 255 characters. Tags cannot contain commas or CI/CD variables. | None. Sets the job [`tags`](../../../ci/yaml/_index.md#tags) keyword. |

For example, to create a dependency scanning profile with a customized merge request pipeline trigger:

```graphql
mutation {
  securityScanProfileCreate(input: {
    namespaceId: "gid://gitlab/Group/123",
    scanType: DEPENDENCY_SCANNING,
    name: "Custom dependency scanning profile",
    description: "Dependency scanning profile that excludes development dependencies and scans all directories",
    triggers: [
      {
        triggerType: MERGE_REQUEST_PIPELINE,
        configuration: {
          dependencyScanning: {
            includeDevDependencies: false,
            excludedPaths: ["spec/**/*", "test/**/*"],
            maxDepth: -1,
            staticReachabilityEnabled: true
          }
        }
      }
    ]
  }) {
    scanProfile {
      id
      name
    }
    errors
  }
}
```

## Troubleshooting

When working with security configuration profiles, you might encounter the following issues.

### Profiles missing after a project or group transfer

After a transfer, the affected projects no longer have the profiles they had before.
Profiles belong to a top-level group.
After a transfer, a project loses them if its top-level group changes or if it moves to a personal namespace.
For details, see [profiles and transfers](#profiles-and-transfers).

To resolve this issue:

- For a project in a group, create any custom profiles you need in the new top-level group,
  then apply profiles to the project.
- For a project in a personal namespace, transfer the project to a group.
  Projects in a personal namespace cannot use profiles.

### Scanner status is active in the dashboard but not enabled in inventory tooltip

This can occur when a project uses legacy settings while also being assigned a new profile.

To resolve this issue:

1. Check the **Security configuration** page for the most accurate current profile state.
1. If needed, remove legacy scanner configurations from your `.gitlab-ci.yml` file to rely solely on the profile-based configuration.
