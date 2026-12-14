# Import CI/CD variables into GitLab Secrets Manager

Create GitLab Secrets Manager secrets from the CI/CD variables of a project that are masked, hidden, or match a secret detection rule.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/24424) in GitLab 19.7 [with a feature flag](../../../administration/feature_flags/_index.md) named `secrets_manager_ci_variables_migration_phase1`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.
> This feature is available for testing, but not ready for production use.

You can import CI/CD variables that look like secrets into GitLab Secrets Manager.
The import creates a project secret from each variable you select, with the same value and environment.
The import does not change or delete your variables, so your jobs keep using them
until you update the jobs to read the secrets.

## Variables that can be imported

The import lists the project's masked and hidden variables, and the variables whose value matches a
[secret detection rule](../../../user/application_security/secret_detection/detected_secrets.md#rule-based-detection).
Group and instance variables are not listed.
GitLab checks the values in the background, so the import page can take a minute to list the variables.

A variable is not listed when:

- The variable was already imported.
- A secret in the project has the variable key as its name.
- The environment scope of the variable is a wildcard pattern, like `review/*`.
  Variables for all environments (`*`) or for one environment are listed.
- The variable is protected, and neither the project nor its group has a protected branch with an exact name.
  Protected branches that use a wildcard, like `release/*`, do not count.
- The variable matches a rule, [expands variable references](../../variables/_index.md#allow-cicd-variable-expansion),
  and its value contains `$` or `%`. A job would expand the value, but a secret keeps it unchanged.

## Imported secret settings

Each secret takes its settings from its variable:

| Setting      | Set to |
|--------------|--------|
| Name         | The variable key. When several selected variables share a key, the variable created first keeps the key and the others get a numbered name, like `API_KEY_2`. |
| Environments | The environment scope of the variable. |
| Branches     | All branches (`*`) for an unprotected variable. For a protected variable, the default branch if a protected branch has its exact name. Otherwise, the first protected branch with an exact name, sorted by name. |
| Description  | The variable description, or the variable key if the variable has no description. |

Before you create the secrets, you can change the name and branch of each one.
A secret name must be unique in the project, 255 characters or fewer, and contain only letters, digits, and underscores.

Each secret is limited to one protected branch or to all branches in the project.
A protected variable is available on every protected branch and protected tag.
If its secret is limited to one protected branch, jobs on the other protected branches and jobs for tags cannot read the secret.
If you select , jobs on any branch or tag can read the secret, including unprotected ones.

## Import variables

Import variables to copy their values into GitLab Secrets Manager, where a job gets a secret only when it requests the secret.

Prerequisites:

- GitLab Secrets Manager [enabled](_index.md#enable-gitlab-secrets-manager) and active for the project.
- The Maintainer or Owner role for the project, or a custom role with the `admin_cicd_variables` permission.
- Permission to [read metadata and create secrets](_index.md#manage-secrets-permissions) in the project.

To import variables:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. In the  section,
   select the button that shows the number of variables, for example **Review 3 variables**.
   If the page shows the results of an import that ended instead, select the close icon () on the results to show the section.
   If you dismissed the section, it appears again when the number of variables changes.
1. Clear the checkbox of each variable you do not want to import.
   GitLab selects as many variables as the project can still store, up to 1,000.
1. Select .
1. Optional. Change the secret name or branch of a variable.
1. Select .

GitLab creates the secrets in the background, so you can leave the page.
Each secret shows , then  or .
A created secret also appears on the  page.
If the import makes no progress for 15 minutes, it stops, and the secrets it did not create show .

The import ends early, and the secrets it did not create show , when:

- The user who started the import loses permission to manage CI/CD variables or to create secrets, or their account is blocked or deactivated.
- The project is archived or scheduled for deletion.
- GitLab Secrets Manager is no longer active in the project.
- The subscription no longer allows new secrets.

Fix the cause before you import those variables again.

A project runs one import at a time.
An import cannot take the project over its [secrets limit](../../../administration/instance_limits.md#secrets-manager-limits).

## Update your jobs to use the secrets

Update a job to read a secret instead of the CI/CD variable it came from.
The import page has a YAML snippet for each created secret.
To open the import page again after you leave it, on the  page:

- While the import runs, select ,
  or  if some secrets failed.
- After the import ends, select  on the import results.
  If the page does not show the results, select
  in the  section.

That section shows only while some variables are left to import and you have not dismissed it.
A new import also replaces the results.
Copy the YAML snippets you need before you leave the import page.

To update a job:

1. On the import page, next to a created secret, select .
1. In your `.gitlab-ci.yml` file, add the snippet to the job.
   If the job already has a `secrets` keyword, add only the lines under `secrets:`.

For example, the snippet for the variable `API_KEY` that became the secret `API_KEY_2` is:

```yaml
secrets:
  API_KEY:
    gitlab_secrets_manager:
      name: API_KEY_2
    file: false
```

The job still gets the secret in the `API_KEY` variable, so your job scripts do not change.
With [`file: false`](_index.md#use-a-secret-as-an-environment-variable-with-file-false), the variable holds the value, like the CI/CD variable did.
The snippet for a [file type variable](../../variables/_index.md#use-file-type-cicd-variables) leaves out `file: false`,
so the variable still holds the path to a temporary file that contains the value.

After your jobs use the secrets, you can delete the CI/CD variables.
For more information about how jobs use secrets, see [use secrets in job scripts](_index.md#use-secrets-in-job-scripts)
and the [`secrets`](../../yaml/_index.md#secrets) keyword.

## Troubleshooting

### Error: `Secret creation failed`

When GitLab cannot create a secret, the import page shows the secret as .
When you hover over the badge, it shows this message:

```plaintext
Secret creation failed. Import the variable again, or create the secret manually.
```

To resolve this issue:

1. If the  page lists a secret with the name of the failed secret and the  status, delete that secret.
   The import created only part of it.
1. Import the variable again.
   If the variable is not listed because a secret in the project has the variable key as its name,
   [create the secret](_index.md#define-a-secret) manually instead.

### Error: `Secret creation has stopped`

When an import makes no progress for 15 minutes, it stops, and the import page shows this message:

```plaintext
Secret creation has stopped. The secrets already created are stored in GitLab Secrets Manager. To create the rest, import the variables again.
```

To resolve this issue:

1. If the  page lists a secret with the  status and the name of a row that shows , delete that secret.
   The import created only part of it.
1. Import the remaining variables again.
   If a variable is not listed because a secret in the project has the variable key as its name, create the secret manually instead.
