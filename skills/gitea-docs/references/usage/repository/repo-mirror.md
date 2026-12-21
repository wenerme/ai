---
date: "2021-05-13T00:00:00-00:00"
aliases:
  - /en-us/repo-mirror
  - /repo-mirror
---

# Mirror Repository

Pull mirrors copy branches, tags and commits to Gitea. Push mirrors copy them to the remote.
Mirrors sync periodically. For an immediate sync, select **Synchronize Now** in repository settings.

## Pulling from a remote repository

> **warning**: You can't convert an existing Gitea repository to a pull mirror.

1. Select **Create...** > **New Migration** and choose the remote service.
2. Enter the repository URL and any required credentials.
3. Check **This repository will be a mirror** and select **Migrate Repository**.

## Pushing to a remote repository

> **warning**: Push mirrors force-push and overwrite changes on the remote.

1. Open **Settings** > **Repository** > **Mirror Settings**.
2. Enter the **Git Remote Repository URL**.
3. If required, enter your username under **Authorization**. Use your password or access token as **Password**.
4. Optionally select **Sync when commits are pushed** or disable periodic sync.
5. Select **Add Push Mirror**.

### GitHub

1. Create the GitHub repository or use one with the same history.
2. Create a [personal access token](https://docs.github.com/en/github/authenticating-to-github/creating-a-personal-access-token) with `public_repo` for a public repository or `repo` for a private one. Add `workflow` for GitHub Actions.
3. Use `https://github.com/<your_github_group>/<your_github_project>.git` and your GitHub username.

### GitLab

1. Create a [personal access token](https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html) with `write_repository`.
2. Use `https://<destination host>/<your_gitlab_group_or_name>/<your_gitlab_project>.git` and `oauth2` as **Username**.

### Bitbucket

1. Create a [Bitbucket API token](https://support.atlassian.com/bitbucket-cloud/docs/create-an-api-token/) with `read:repository:bitbucket` and `write:repository:bitbucket`.
2. Use `https://bitbucket.org/<your_bitbucket_group_or_name>/<your_bitbucket_project>.git` and your Bitbucket username.

## Mirroring over SSH

Only repository or organization owners can set up SSH mirroring.
For migrations and pull mirrors, select the **Git** service.

1. Generate a **Managed SSH Key** under **Settings** > **SSH / GPG Keys** or in the organization settings.
2. Add the public key to the remote. Grant write access for push mirrors.
3. Enter an SSH URL such as `git@example.com:owner/repo.git` or `ssh://git@example.com:2222/owner/repo.git`. Leave the username and password blank.
