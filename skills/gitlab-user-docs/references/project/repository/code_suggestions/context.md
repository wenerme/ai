# Code Suggestions context

Understand what context Code Suggestions can use, and change which files it uses as context.

Code Suggestions uses context to make decisions and offer suggestions.
Context can be available always or based on your location.
Context that depends on your location changes when you navigate.

## Context available to Code Suggestions

| Context | Availability | Notes |
|---------|--------------|-------|
| General programming knowledge, best practices, and language specifics | Always | None |
| The name, extension, and content of the file you're viewing or editing, including content before and after your cursor | Always | None |
| Files open in tabs in the IDE | Based on location | Optional, on by default. Provides information about the standards and practices in your project. |
| Files imported in the file you're viewing or editing | Based on location | Optional, off by default. Provides information about the classes and methods in your file. Supported for JavaScript and TypeScript files, including `.js`, `.jsx`, `.ts`, `.tsx`, and `.vue` file types. |
| Code selected in your editor | Based on location | None |
| Repository X-Ray files from Code Suggestions | Based on location | None |

For files open in tabs:

- You must use a supported extension. For optimal context weighting, use GitLab 17.2 or later.
  For version requirements, see [using open files as context](#using-open-files-as-context).
- The most recently opened or changed files are prioritized.
- Close files you do not want used.
- Code completion is aware of all languages supported by Code Suggestions.
- Code generation is aware of files in these languages only:
  Go, Java, JavaScript, Kotlin, Python, Ruby, Rust, TypeScript (`.ts` and `.tsx` files), Vue, and YAML.

Secrets and sensitive values that match known formats are redacted before
they are used to generate code.
This applies to files added by using `/include`.

For more information about how Code Suggestions uses context in IDEs, see the
[GitLab Language Server documentation](https://gitlab.com/gitlab-org/editor-extensions/gitlab-lsp#use-open-tabs-as-context).

## Change what Code Suggestions uses for context

You can change whether or not Code Suggestions uses other files as context.

### Using open files as context

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/464767) in GitLab 17.1 [with a feature flag](../../../../administration/feature_flags/_index.md) named `advanced_context_resolver`. Disabled by default.
- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/462750) in GitLab 17.1 [with a feature flag](../../../../administration/feature_flags/_index.md) named `code_suggestions_context`. Disabled by default.
- [Introduced](https://gitlab.com/gitlab-org/editor-extensions/gitlab-lsp/-/issues/276) in GitLab for VS Code 4.20.0.
- [Introduced](https://gitlab.com/gitlab-org/editor-extensions/gitlab-jetbrains-plugin/-/issues/462) in GitLab Duo for JetBrains 2.7.0.
- [Added](https://gitlab.com/gitlab-org/editor-extensions/gitlab.vim/-/merge_requests/152) to the GitLab Neovim plugin on July 16, 2024.
- Feature flags `advanced_context_resolver` and `code_suggestions_context` enabled on GitLab.com in GitLab 17.2 and on GitLab Self-Managed in GitLab 17.4.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/462750) in GitLab 18.6. Feature flag `code_suggestions_context` removed.

By default, Code Suggestions uses the open files in your IDE for context when making suggestions.
However, you can turn this setting off.

Prerequisites:

- GitLab 17.2 or later. Earlier GitLab versions that support Code Suggestions
  cannot weigh the content of open tabs more heavily than other files in your project.
- A supported extension:
  - GitLab for VS Code extension 6.2.2 or later.
  - GitLab Duo plugin for JetBrains IDEs 3.6.5 or later.
  - GitLab plugin for Neovim 1.1.0 or later.
  - GitLab for Visual Studio extension 0.51.0 or later.

To change open files being used as context:

### Visual Studio Code

1. In VS Code, open the Settings editor:
   - For macOS, press <kbd>Command</kbd>+<kbd>,</kbd>.
   - For Windows or Linux, press <kbd>Control</kbd>+<kbd>,</kbd>.
1. Select **Extensions** > **GitLab** > **GitLab Duo**.
1. Under **GitLab › Duo Code Suggestions: Open Tabs Context**,
   select or clear **Use the contents of open tabs as context**.

### JetBrains IDEs

1. Go to your IDE's top menu bar and select **Settings**.
1. In the left sidebar, expand **Tools**, then select **GitLab Duo**.
1. Under **Features**, below **Enable Code Suggestions**, select or clear
   **Send open tabs as context**.
1. Select **Apply** or **Save**.

### Using imported files as context

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/514124) in GitLab 17.9 [with a feature flag](../../../../administration/feature_flags/_index.md) named `code_suggestions_include_context_imports`. Disabled by default.
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/issues/514124) in GitLab 17.11.
- Feature flag `code_suggestions_include_context_imports` [removed](https://gitlab.com/gitlab-org/gitlab/-/issues/536129) in GitLab 18.0.

Use the imported files in your IDE to provide context about your code project. Imported file context is supported for JavaScript and TypeScript files, including `.js`, `.jsx`, `.ts`, `.tsx`, and `.vue` file types.
