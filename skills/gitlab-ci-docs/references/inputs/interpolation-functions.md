# CI/CD input interpolation functions

Use interpolation functions to manipulate CI/CD input values.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

You can specify predefined functions in the interpolation block to manipulate the input value.
The format supported is the following:

```yaml
$[[ inputs.input-id | <function1> | <function2> | ... <functionN> ]]
```

With functions:

- Only the predefined functions on this page are permitted.
- A maximum of 3 functions may be specified in a single interpolation block.
- The functions are executed in the sequence they are specified.

```yaml
spec:
  inputs:
    test:
      default: 'test $MY_VAR'
---

test-job:
  script: echo $[[ inputs.test | expand_vars | truncate(5,8) ]]
```

In this example, assuming the input uses the default value and `$MY_VAR` is an unmasked project variable with value `my value`:

1. First, the function [`expand_vars`](#expand_vars) expands the value to `test my value`.
1. Then [`truncate`](#truncate) applies to `test my value` with a character offset of `5` and length `8`.
1. The output of `script` would be `echo my value`.

## `expand_vars`

Use `expand_vars` to expand [CI/CD variables](../variables/_index.md) in the input value.

Only variables you can [use with the `include` keyword](../yaml/includes.md#use-variables-with-include) and which are
not [masked](../variables/_index.md#mask-a-cicd-variable) can be expanded.
[Nested variable expansion](../variables/where_variables_can_be_used.md#nested-variable-expansion) is not supported.

> [!note]
> Environment-scoped project and group variables are not available to `expand_vars`,
> because input interpolation happens during pipeline creation, before jobs can be
> assigned to environments. If `expand_vars` cannot find a matching variable, it leaves
> the literal string (for example, `$MY_VAR`) in the configuration unchanged, which the
> shell might still expand at runtime. If both an environment-scoped variable and a
> non-scoped variable exist with the same name, `expand_vars` uses the non-scoped value.

Example:

```yaml
spec:
  inputs:
    test:
      default: 'test $MY_VAR'
---

test-job:
  script: echo $[[ inputs.test | expand_vars ]]
```

In this example, if `$MY_VAR` is unmasked (exposed in job logs) with a value of `my value`, then the input
would expand to `test my value`.

`expand_vars` has no effect in a [default value that references another input](_index.md#reference-another-input-in-a-default-value),
for example `default: $[[ inputs.path | expand_vars ]]`. Use `expand_vars` where you use the input instead,
as in the previous example.

## `truncate`

Use `truncate` to shorten the interpolated value. For example:

- `truncate(<offset>,<length>)`

| Name | Type | Description |
| ---- | ---- | ----------- |
| `offset` | Integer | Number of characters to offset by. |
| `length` | Integer | Number of characters to return after the offset. |

Example:

```yaml
$[[ inputs.test | truncate(3,5) ]]
```

Assuming the value of `inputs.test` is `0123456789`, then the output would be `34567`.

## `posix_escape`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/568289) in GitLab 18.6.

Use `posix_escape` to escape any POSIX _Bourne shell_ control or meta characters in input values.
`posix_escape` escapes the characters by inserting ` \ ` before relevant characters in the input.

Example:

```yaml
spec:
  inputs:
    test:
      default: |
        A string with single ' and double " quotes and   blanks
---

test-job:
  script: printf '%s\n' $[[ inputs.test | posix_escape ]]
```

In this example, `posix_escape` escapes characters that could be shell control or metadata characters:

```console
$ printf '%s\n' A\ string\ with\ single\ \'\ and\ double\ \"\ quotes\ and\ \ \ blanks
A string with single ' and double " quotes and   blanks
```

The escaped input preserves special characters and spacing as provided.

> [!warning]
> Do not rely on `posix_escape` for security purposes with untrusted input values.

`posix_escape` makes a best-effort attempt to preserve the input value exactly, but some
character combinations could still cause undesired results. Even when using `posix_escape`, it is possible that:

- Shell code included in the string might be executed.
- Single or double quotes might be used to escape any surrounding quoting.
- Variable references could be used to access protected variables.
- Input or output redirection might be used to read or write to local files.
- Unescaped spaces are used by shells to split a string into multiple arguments.

For security purposes you should ensure that your inputs are trusted. You can use:

- The [`spec:inputs:type`](../yaml/_index.md#specinputstype) `number` or `boolean`, which cannot contain problematic characters.
- The [`spec:inputs:regex`](../yaml/_index.md#specinputsregex) keyword to prevent problematic inputs.
- The [`spec:inputs:options`](../yaml/_index.md#specinputsoptions) keyword to define a predefined list of input options.

If you combine `posix_escape` with `expand_vars`, you must set `expand_vars` first.
Otherwise `posix_escape` would escape the `$` in the variable, preventing expansion.
For example:

```yaml
test-job:
  script: echo $[[ inputs.test | expand_vars | posix_escape ]]
```

## `slugify`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/606712) in GitLab 19.8.

Use `slugify` to convert a string input into a slug that is safe to use in values
with character restrictions, like [`cache:key`](../yaml/_index.md#cachekey), URLs, and domain names.
The output is similar to [`CI_COMMIT_REF_SLUG`](../variables/predefined_variables.md).
The function changes the value in this order:

- Converts the value to lowercase.
- Replaces every character that is not `a-z`, `0-9`, or `-` with `-`.
- Shortens the value to 63 characters then removes any leading and trailing hyphens.

If the input has no ASCII letters or digits, like `///`, the result is an empty string.

For example, to use the value of a CI/CD variable which might contain unsupported characters in a cache key:

```yaml
spec:
  inputs:
    branch:
      default: $CI_COMMIT_REF_NAME
---

test-job:
  cache:
    key: cache-$[[ inputs.branch | expand_vars | slugify ]]
    paths:
      - node_modules/
  script: npm test
```

In this example, if `$CI_COMMIT_REF_NAME` is `Feature/My_Branch`, the cache key is `cache-feature-my-branch`.
Without `slugify`, the `/` in the value makes the cache key invalid.

If you combine `slugify` with `expand_vars`, you must set `expand_vars` first.
`slugify` replaces `$` with `-`, so `expand_vars` can no longer find the variable afterwards.
If `expand_vars` cannot expand a variable, for example a variable defined in `variables:` or scoped to an environment,
`slugify` turns the variable name into plain text. For example, `$MY_VAR` becomes `my-var`,
and the value no longer changes per branch.

`slugify` works only with string inputs.

## `split`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/19368) in GitLab 19.2
  [with a feature flag](../../administration/feature_flags/_index.md) named `ci_interpolation_split_function`.
  Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/603990) in GitLab 19.2.
  Feature flag `ci_interpolation_split_function` removed.

Use `split` to divide a string input into an array of substrings on a separator. For example:

- `split('<separator>')`

| Name        | Type   | Description |
| ----------- | ------ | ----------- |
| `separator` | String | Character or string to split on. |

`split` strips leading and trailing whitespace from each element and removes empty elements.

Example:

```yaml
spec:
  inputs:
    runner_tags:
      default: 'docker,linux'
---

deploy:
  tags: $[[ inputs.runner_tags | split(',') ]]
  script: echo "Deploying..."
```

In this example, `inputs.runner_tags` with `'docker,linux'` produces `['docker', 'linux']`,
which is assigned to `tags` as an array.

## `default`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/578504) in GitLab 19.6
  [with a feature flag](../../administration/feature_flags/_index.md) named `ci_interpolation_default_function`.
  Enabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/578504) in GitLab 19.7.
  Feature flag `ci_interpolation_default_function` removed.

Use `default` to replace an empty value with a fallback value. A value is empty
when it is `null` or an empty string. `false`, `0`, and empty arrays are not empty values.

The fallback value can be either:

- A string in single quotes, for example `default('latest')`. The string cannot contain `'`.
- Another input or [component context](../components/_index.md#use-component-context-in-components) field,
  for example `default(inputs.image_tag)` or `default(component.sha)`. The field keeps its type,
  for example an array input stays an array. Component context fields must be listed in `spec:component`.

`true`, `false`, numbers, and arrays are not supported as fallback values. To use a fallback value of
another type, set it as the input's `default` in `spec:inputs`.

`default` does not interpolate the fallback value again.

Example:

```yaml
spec:
  component: [version, sha]
  inputs:
    image_tag:
      default: ''
---

build:
  image: registry.example.com/my-component:$[[ inputs.image_tag | default(component.version) | default(component.sha) ]]
  script: echo "Building..."
```

In this example:

- When `image_tag` is set, the image uses that tag.
- When `image_tag` is not set and the component is included with a released CI/CD Catalog version,
  for example `@1.2.3`, the image uses `1.2.3`.
- When `image_tag` is not set and the component is included with a branch or commit SHA,
  `component.version` is empty, and the image uses the commit SHA of the component.

If you combine `default` with other functions, you must set `default` first.
Other functions like [`truncate`](#truncate) return an error when the value is `null`. For example:

```yaml
$[[ component.version | default(component.sha) | truncate(0,8) ]]
```

The fallback value cannot contain `|` or `]]`. `|` separates the functions in an interpolation block,
and `]]` ends the block.
