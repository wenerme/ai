# Set up Code Suggestions

Set up Code Suggestions in your IDE.

GitLab Duo Code Suggestions is available for use through an editor extension in your IDE.

## Prerequisites

- GitLab Duo Core [turned on](../../../gitlab_duo/turn_on_off.md#turn-gitlab-duo-core-on-or-off) for the instance,
  or  turned on for the top-level group.
- Code Suggestions [turned on](../../../gitlab_duo/turn_on_off.md#turn-code-suggestions-on-or-off) for the group or instance.
- A [supported language and IDE](supported_extensions.md).
- A [default GitLab Duo namespace](../../../profile/preferences.md#namespace-resolution-in-your-local-environment)
  set, or a project open that has GitLab Duo access.

## Configure an editor extension

To use Code Suggestions, install the extension for your IDE, then authenticate and configure it for
GitLab Duo. Code Suggestions is on by default.

- [Visual Studio Code](../../../../editor_extensions/visual_studio_code/setup.md)
- [GitLab Duo plugin for JetBrains IDEs](../../../../editor_extensions/jetbrains_ide/setup.md)
- [Visual Studio](../../../../editor_extensions/visual_studio/setup.md)
- [`gitlab.vim` plugin for Neovim](../../../../editor_extensions/neovim/setup.md)
- [GitLab for Eclipse](../../../../editor_extensions/eclipse/setup.md)

In the GitLab Web IDE, Code Suggestions does not require additional configuration.
You can [start using Code Suggestions](_index.md#use-code-suggestions) right away.

## Verify that Code Suggestions is on

All editor extensions from GitLab, except Neovim, add an icon to your IDE's status bar. Check the icon to verify that suggestions are working.

For example, in Visual Studio:

[The status bar in Visual Studio.]

| Icon | Status | Meaning |
| :--- | :----- | :------ |
|  | **Ready** | You've configured and enabled GitLab Duo, and you're using a language that supports Code Suggestions. |
|  | **Not configured** | You haven't entered a personal access token, or you're using a language that Code Suggestions doesn't support. |
| [The status icon for fetching Code Suggestions.] | **Loading suggestion** | GitLab Duo is fetching Code Suggestions for you. |
| [The status icon for a Code Suggestions error.] | **Error** | GitLab Duo has encountered an error. |
