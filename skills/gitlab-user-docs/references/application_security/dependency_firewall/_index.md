# Dependency firewall

Block packages with disallowed licenses, high vulnerability risk, or malicious code before a package manager installs them.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed
- Status: Beta

- [Introduced](https://gitlab.com/groups/gitlab-org/-/epics/22189) in GitLab 19.0 as an
  [experiment](../../../policy/development_stages_support.md).
- Changed to [beta](../../../policy/development_stages_support.md) in GitLab 19.5.

> [!note]
> The dependency firewall is in [beta](../../../policy/development_stages_support.md#beta).
> The policy schema and supported ecosystems might change between releases.
>
> The dependency firewall is free during beta. It is planned to become a paid feature, billed
> through [GitLab Credits](../../../subscriptions/gitlab_credits.md). You must opt in before you
> are charged, and GitLab gives notice first.

Use the dependency firewall to control which packages your developers and CI/CD jobs install.
Run your package manager through the [GitLab CLI](https://docs.gitlab.com/cli/)
with `glab dependency-firewall`, or its shorter alias `glab df`. GitLab checks each package
against your dependency firewall policies before the package reaches your machine. Policies
match packages by license, vulnerability risk, and malicious code.

The firewall works with the registries your project already uses, such as npmjs.com, PyPI,
Maven Central, or RubyGems.org. GitLab does not host or mirror the packages it evaluates, so you
do not have to move your dependencies into the GitLab package registry or change your registry
configuration.

For each package, the firewall returns one of these outcomes:

- Allowed: The package manager fetches the package as usual.
- Warned: The package manager fetches the package, and the CLI reports it.
- Blocked: The firewall refuses the package, and the package manager receives a `403` response.

GitLab records each decision as an [audit event](#view-audit-events).

## Supported ecosystems

| Ecosystem | Package managers |
|-----------|------------------|
| Java      | Maven, Gradle |
| Node.js   | npm, pnpm, Yarn |
| Python    | pip, uv, Poetry, pipenv, Twine |
| Ruby      | RubyGems, Bundler |
| Rust      | Cargo |
| Go        | GitHub |

Packages in other ecosystems are fetched without evaluation.

For the command to use with each package manager, see
[`glab dependency-firewall`](https://docs.gitlab.com/cli/dependency-firewall/).

## Turn on the dependency firewall

Turn on the dependency firewall before you create policies. While the firewall is off, GitLab
does not evaluate packages, and `glab df` allows every package.

### GitLab.com

On GitLab.com, you turn on the firewall for each top-level group. Subgroups and projects inherit
the setting from their top-level group.

Prerequisites:

- The Owner role for the top-level group.

To turn on the dependency firewall:

1. In the top bar, select **Search or go to** and find your top-level group.
1. In the left sidebar, select **Settings** > **Secure**.
1. Turn on the **Enable dependency firewall** toggle.

### GitLab Self-Managed

On GitLab Self-Managed, you turn on the firewall once for the whole instance. The setting
applies to every project on the instance. There is no per-group toggle.

Prerequisites:

- Administrator access.

To turn on the dependency firewall:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **Security and compliance**.
1. Expand **Dependency firewall**.
1. Select the **Enable dependency firewall** checkbox.
1. Select **Save changes**.

To turn off the firewall, repeat the steps for your offering and turn the setting off. Existing
policies are preserved, but the firewall stops evaluating packages.

## Upgrade from GitLab 19.5

- Offering: GitLab Self-Managed

GitLab 19.6 removed the `vulnerability` rule type and changed the dependency firewall feature
flags. After an upgrade from GitLab 19.5, a `policy.yml` file that contains a `vulnerability`
rule fails validation. GitLab then stops applying the other policies in that file, such as
scan execution policies. The dependency firewall policies saved on GitLab 19.5 keep their other
rules until the next policy sync, and the firewall skips their `vulnerability` rules. A policy
sync while `policy.yml` on the default branch contains a `vulnerability` rule deletes the saved
policies of the file. The firewall then stops applying those policies and allows the packages
that they blocked or warned about. A sync starts within a minute when you merge to the
security policy project or resynchronize the policies. A push to any branch, including a branch
that converts the rules, can start one in the next 10 minutes.

Before you create policies on GitLab 19.5,
[enable the feature flags](../../../administration/feature_flags/_index.md) named
`dependency_firewall_phase2` and `dependency_firewall_risk_severity_rule`. With both flags,
the  card in rule mode creates
`risk_severity` rules instead of `vulnerability` rules. Without `dependency_firewall_phase2`, the
editor has only YAML mode, and its default policy contains a `vulnerability` rule. In either
mode, check `policy.yml` for `type: vulnerability` before you upgrade.

Prerequisites:

- Administrator access.
- Permission to merge changes to each security policy project.

To upgrade from GitLab 19.5:

1. Before you upgrade, in the `.gitlab/security-policies/policy.yml` file of each
   security policy project, replace each `vulnerability` rule with a
   [`risk_severity` rule](#risk-severity-rules). GitLab 19.5 enforces `risk_severity` rules even
   when `dependency_firewall_risk_severity_rule` is turned off, so the converted rules keep
   blocking or warning until you upgrade.

   - For a `denied` rule with the `low` severity or higher, add a `denied` entry with
     `threshold: 0` for its severity and for each higher severity.
   - For an `allowed` rule with the `low` severity or higher, add a `denied` entry with
     `threshold: 0` for each severity higher than its severity. If its severity is `critical`,
     delete the rule, because it never blocks a package. If it is the only rule in the policy,
     delete the policy instead, because a policy must have at least one rule.
   - If the rule uses the `info` or `unknown` severity, add `denied` entries for `critical`,
     `high`, `medium`, and `low`. `risk_severity` rules do not count `info` or `unknown`
     vulnerabilities.
   - Keep the `exceptions` of the rule.
   - A policy can have only one `risk_severity` rule. If the policy already has one, add the
     entries to that rule instead. List each severity once, with the lower of the two thresholds.
     The `exceptions` of a `risk_severity` rule apply to all of its entries.

   For example, replace this rule, which denies packages with a high or critical vulnerability:

   ```yaml
   rules:
     - type: vulnerability
       denied:
         - severity: high
   ```

   With this rule:

   ```yaml
   rules:
     - type: risk_severity
       denied:
         - severity: critical
           threshold: 0
         - severity: high
           threshold: 0
   ```

1. Upgrade GitLab.
1. Enable the feature flag named `dependency_firewall_access`, for the instance or for each
   top-level group, the same way you enabled `dependency_firewall_phase1`. This flag replaces
   `dependency_firewall_phase1`. Until you enable it, the dependency firewall is turned off.
1. On GitLab 19.6 only, to show the new dashboard for groups, also enable the feature flag named
   `dependency_firewall_group_prevented_stats`. GitLab 19.7 and later do not use this flag.

If you already upgraded, enable the feature flags first, then complete the first step on your
current version. On GitLab 19.6 and later, GitLab saves dependency firewall policy changes only
while `dependency_firewall_access` is enabled. If you converted the rules on GitLab 19.6 or later
while the flag was turned off, enabling the flag does not save them. The firewall allows the
packages that the old `vulnerability` rules matched. If a policy sync deleted the saved
policies, the firewall also allows the packages that their other rules matched. To save the
converted rules,
[resynchronize the policies](../policies/_index.md#resynchronize-policies-with-the-graphql-api)
of each group or project that the security policy project is linked to.

## Use the dependency firewall

Run your package manager through the GitLab CLI to check each package against your policies. You
can run it on your machine or in a CI/CD job. Authentication is required.

Prerequisites:

- The dependency firewall turned on for your group or instance.
- The GitLab CLI installed and authenticated.
- The Reporter, Security Manager, Developer, Maintainer, or Owner role for the project.

To get started, follow the [dependency firewall tutorial](quickstart.md).

## Prevent bypassing the firewall

The firewall evaluates only the traffic that `glab df` can see. A package manager run on its
own installs whatever it resolves, and so does an AI coding agent that calls a package manager
for you. Neither reaches the firewall, so neither sees a block.

Packages already in a package manager cache are also not re-evaluated. Maven reads from
`~/.m2/repository/`, npm from `node_modules/`, and Bundler from `vendor/bundle/`. The firewall
evaluates a package only when the package manager fetches it over the network.

To close that gap, enforce the firewall at your network egress point instead of relying on
every caller to remember the prefix.

The CLI adds the following header to every request it forwards to a registry, including
metadata and index requests, and requests for allowed and warned packages:

```plaintext
X-Gitlab-Dependency-Firewall: allowed
```

Configure your egress proxy or gateway to allow HTTPS traffic to package registries only when
that header is present. A package manager that runs outside `glab df` sends no such header, so
the request is refused at the network boundary rather than quietly succeeding.

This control needs:

- An egress control point that inspects HTTPS traffic. The header travels inside the TLS
  session the CLI opens to the registry, so a gateway that sees only the destination host
  cannot read it.
- A rule for each registry hostname your teams use, such as `registry.npmjs.org`, `pypi.org`,
  `files.pythonhosted.org`, `repo.maven.apache.org`, and `rubygems.org`.

The header is set by the CLI, so this is a guardrail rather than a boundary. It stops a package
manager or agent that does not know about the header. A caller that sets the header itself
still reaches the registry.

The header also does not prove that a policy evaluated the request. The CLI adds it even when
the firewall is not evaluating the project, for example when the firewall is turned off or the
project cannot be found. The header shows only that the request went through `glab df`. The CLI
never forwards blocked packages.

Some configurations also send traffic around the CLI. For example, an `http_proxy:` setting in a
`gemrc` file takes precedence over the proxy settings the CLI applies for `gem` and `bundle`, so
that traffic is not inspected. RubyGems reads the system `gemrc` file, `~/.gemrc`, and the file
named by the `GEMRC` variable. It does not read these files from the repository, so a committed
project file cannot cause this, but a CI image or a developer machine can.

## Create a dependency firewall policy

Dependency firewall policies are stored in the `.gitlab/security-policies/policy.yml` file of a
[security policy project](../policies/enforcement/security_policy_projects.md). Build a policy
in the policy editor, or edit that file in a merge request. GitLab applies policy changes only
when a merge request is merged. For more information, see
[policy editor](../policies/_index.md#policy-editor).

A security policy project can have a maximum of five dependency firewall policies. This limit is
controlled by the `dependency_firewall_policies_per_configuration_limit` application setting.

Creating a policy in a group means the policy applies to every project in the group and its
subgroups.
Creating a policy in a project means the policy applies only to that project.

Prerequisites:

- By default, only group, subgroup, or project Owners have the [permissions](../../permissions.md#project-application-security)
  required to create or assign a security policy project. Alternatively, you can create a custom
  role with the permission to [manage security policy links](../../custom_roles/abilities.md#security-policy-management).

To create a dependency firewall policy:

1. In the top bar, select **Search or go to** and find your group or project.
1. In the left sidebar, select **Secure** > **Policies**.
1. Select **New policy**.
1. In **Dependency firewall policy**, select **Select policy**.
1. Complete the fields. For what each one means, see [Policy schema](#policy-schema).
1. Select **Configure with a merge request**.
1. Review and merge the merge request.

After the merge request is merged, the policy takes effect on the next evaluation.

### Editor modes

The policy editor opens in rule mode, a form that builds the policy for you. Rule mode covers
the name, description, scope, enforcement mode, and rules. Bypass settings are under
**Advanced**.

To write the policy as YAML instead, select .
Use YAML mode to copy a policy between projects, or to use a field that rule mode does not show.

You can switch between the two modes at any time. If the YAML contains an error, rule mode is
turned off until you fix it. For more information, see
[Policy editor](../policies/_index.md#policy-editor).

### Policy schema

A dependency firewall policy has the following top-level fields.

| Field              | Type    | Required | Description |
|--------------------|---------|----------|-------------|
| `name`             | string  | yes      | Name of the policy. Maximum 255 characters. |
| `description`      | string  | no       | Longer description of the policy. |
| `enabled`          | boolean | yes      | Whether the policy is evaluated. Set to `false` to turn off the policy without removing it. |
| `enforcement_type` | string  | yes      | One of `enforced` or `warn`. See [Enforcement modes](#enforcement-modes). |
| `rules`            | array   | yes      | One or more rules. See [Rule types](#rule-types). |
| `bypass_settings`  | object  | no       | Users and access tokens that bypass the policy. See [Bypass settings](#bypass-settings). |
| `policy_scope`     | object  | no       | Groups and projects that the policy applies to. See [Policy scope](#policy-scope). |

### Enforcement modes

The `enforcement_type` field controls what happens when a rule matches:

- `enforced`: The firewall refuses the package. The package manager receives a `403` response
  and the package is not installed.
- `warn`: The firewall fetches the package and reports it in the run summary. Use this mode to
  test a policy before you enforce it.

When no rule in any active policy matches a package, the firewall allows it.

A package that is absent from the package metadata database is also allowed. An allowed outcome
is not an assertion that GitLab holds license or vulnerability data for the package.

### Rule types

A policy must contain at least one rule. Each rule has a `type` field that is one of `license`,
`risk_severity`, or `malicious`. In rule mode, select the type from **Choose a rule type**.

Rules match against the package name, version, and ecosystem. The firewall resolves license,
vulnerability, and malicious package data from the package metadata database and the
[GitLab advisory database](../gitlab_advisory_database/_index.md).

#### License rules

License rules match packages by their SPDX license name. Use `denied` to block packages that
declare any of the listed licenses. Use `allowed` to block packages that declare a license that
is not in the list. The two keys are mutually exclusive.

```yaml
rules:
  - type: license
    denied:
      - name: GNU General Public License v3.0 only
      - name: GNU Affero General Public License v3.0 only
```

```yaml
rules:
  - type: license
    allowed:
      - name: MIT License
      - name: Apache License 2.0
```

#### Risk severity rules

Risk severity rules match packages by how many known vulnerabilities they carry at each
severity. Each entry pairs a `severity` with a `threshold`, which is the maximum number of
vulnerabilities you permit at that severity. A package is denied when it carries more than that
number.

A `threshold` of `0` permits none, so it denies a package that has even one vulnerability at
that severity. A `threshold` of `2` permits two and denies a third.

Severities are `critical`, `high`, `medium`, and `low`. List each severity at most once. Only
`denied` is supported.

The following rule blocks any package with a critical vulnerability, with more than two high
vulnerabilities, or with more than ten medium vulnerabilities:

```yaml
rules:
  - type: risk_severity
    denied:
      - severity: critical
        threshold: 0
      - severity: high
        threshold: 2
      - severity: medium
        threshold: 10
```

Vulnerabilities of unknown severity are never counted.

#### Malicious package rules

Malicious package rules block packages that the GitLab malicious packages data feed has flagged.
Only `denied` is supported, and the single entry must be `is_malicious: true`.

```yaml
rules:
  - type: malicious
    denied:
      - is_malicious: true
```

### Rule exceptions

Each rule supports an optional `exceptions` array. An exception entry is either a package URL
(PURL) or a vulnerability identifier such as a CVE. A matching exception removes the package or
the vulnerability from the evaluation of that rule.

Use PURL exceptions to exempt internal packages from a license or malicious rule. The PURL can
include or omit a version. When the version is omitted, the exception applies to every version
of the package.

```yaml
rules:
  - type: license
    denied:
      - name: GNU General Public License v3.0 only
    exceptions:
      - purl: pkg:npm/my-internal-lib
      - purl: pkg:npm/another-lib@1.2.3
```

Use ID exceptions to exempt specific CVEs from a risk severity rule. An excepted vulnerability
is not counted toward any threshold.

```yaml
rules:
  - type: risk_severity
    denied:
      - severity: high
        threshold: 0
    exceptions:
      - id: CVE-2024-12345
```

### Bypass settings

Bypass settings let specific users or access tokens skip a policy. A request made by a listed
user, or with a listed access token, skips that policy. Each bypass is recorded as an
[audit event](#view-audit-events) in the security policy project, even when another policy
warns about or blocks the package.

```yaml
bypass_settings:
  users:
    - id: 1234
  access_tokens:
    - id: 5678
```

To find a user ID, view the user's profile and append `.json` to the URL. To find an access
token ID, view the project or group access token list.

Use bypass settings for service accounts that must install internal packages, or for emergency
access during an incident.

### Policy scope

By default, a dependency firewall policy applies to every project that the policy is enforced
on. Use `policy_scope` to narrow that to a specific set of groups or projects, or to exclude
projects from a broader rollout.

`policy_scope` accepts two keys, `groups` and `projects`. Each key takes an `including` list, an
`excluding` list, or both.

Each entry is an object with an `id`, except `projects.excluding` entries that use a `type`.

| Field                | Type  | Description |
|----------------------|-------|-------------|
| `groups.including`   | array | Groups that the policy applies to. |
| `groups.excluding`   | array | Groups that the policy does not apply to. |
| `projects.including` | array | Projects that the policy applies to. |
| `projects.excluding` | array | Projects that the policy does not apply to. A `type` of `personal` or `archived` excludes all personal or archived projects. |

For example, the following scope applies the policy to two groups, but excludes one project and
all archived projects in those groups:

```yaml
policy_scope:
  groups:
    including:
      - id: 100
      - id: 101
  projects:
    excluding:
      - id: 555
      - type: archived
```

When `policy_scope` is omitted, the policy applies to every project in the security policy
project's enforcement target.

> [!note]
> Dependency firewall `policy_scope` supports `groups` and `projects` only. Compliance
> frameworks and security attributes are not supported.

### Example policy

The following policy:

- Blocks copyleft licenses
- Blocks packages that carry a critical vulnerability or more than two high vulnerabilities
- Blocks malicious packages
- Exempts an internal library from the license rule and a known false-positive CVE from the risk severity rule

```yaml
---
dependency_firewall_policy:
  - name: Restrict copyleft licenses and high-risk packages
    description: Blocks copyleft-licensed packages, high-risk packages, and malicious packages.
    enabled: true
    enforcement_type: enforced
    rules:
      - type: license
        denied:
          - name: GNU General Public License v3.0 only
          - name: GNU Affero General Public License v3.0 only
        exceptions:
          - purl: pkg:npm/my-internal-lib
      - type: risk_severity
        denied:
          - severity: critical
            threshold: 0
          - severity: high
            threshold: 2
        exceptions:
          - id: CVE-2024-12345
      - type: malicious
        denied:
          - is_malicious: true
    bypass_settings:
      users:
        - id: 1234
    policy_scope:
      projects:
        excluding:
          - type: archived
```

## Edit a dependency firewall policy

Edit a policy in the group or project where it is defined. A policy inherited from a parent group
cannot be edited from a subgroup or project.

Prerequisites:

- The Developer, Maintainer, or Owner role for the security policy project.

To edit a dependency firewall policy:

1. In the top bar, select **Search or go to** and find your group or project.
1. In the left sidebar, select **Secure** > **Policies**.
1. Next to the policy, select the vertical ellipsis () > **Edit**.
1. Edit the policy.
1. Select **Configure with a merge request**.
1. Review and merge the merge request.

The updated policy takes effect on the next evaluation after the merge request is merged.

## Delete a dependency firewall policy

Prerequisites:

- The Developer, Maintainer, or Owner role for the security policy project.

To delete a dependency firewall policy:

1. In the top bar, select **Search or go to** and find your group or project.
1. In the left sidebar, select **Secure** > **Policies**.
1. Next to the policy, select the vertical ellipsis () > **Delete**.
   GitLab opens a merge request that removes the policy.
1. Review and merge the merge request.

After the merge request is merged, the policy no longer applies.

## View the dependency firewall dashboard

Use the dependency firewall dashboard to see how your policies affect the packages your teams
install. The dashboard counts the packages the firewall blocked or warned on over a time period.
It also lists each active policy rule with its mode and how often it was triggered.

GitLab deletes the record of a package 90 days after the firewall last blocked or warned on it.
Dashboard counts are not affected, because they cover at most the last 30 days.

Prerequisites:

- The dependency firewall turned on for your group or instance.
- The Security Manager, Developer, Maintainer, or Owner role for the group or project.

To view the dependency firewall dashboard:

1. In the top bar, select **Search or go to** and find your group or project.
1. In the left sidebar, select **Secure** > **Dependency firewall**.
1. Optional. To change the time period from the default of seven days, select **Last 30 days**
   from the dropdown list.

## View audit events

GitLab records a project audit event for every package the firewall evaluates. Each event
includes the package, the operation, the policy name, and the rule that matched. For more
information, see [audit event types](../../compliance/audit_event_types.md#dependency-firewall).

Prerequisites:

- To view events for all users, the Security Manager, Maintainer, or Owner role for the project.
- To view events for your own actions only, the Developer role for the project.

To view audit events:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Secure** > **Audit events**.

The following audit event types are recorded:

| Event type                    | Recorded when |
|-------------------------------|---------------|
| `dependency_firewall_allowed` | The firewall allows the package, including through a bypass or an exception. |
| `dependency_firewall_warned`  | A `warn` policy matches the package. |
| `dependency_firewall_blocked` | An `enforced` policy matches the package. |

A request that bypasses a policy also records one of these events for each bypassed policy.
These events are recorded in the [security policy project](../policies/enforcement/security_policy_projects.md),
like bypass events for other security policy types:

| Event type                                | Recorded when |
|-------------------------------------------|---------------|
| `dependency_firewall_access_token_bypass` | A request made with an access token in the policy's bypass settings skips the policy. |
| `dependency_firewall_user_bypass`         | A request made by a user in the policy's bypass settings skips the policy. |

## Troubleshooting

When you use the dependency firewall, you might encounter blocked packages, policy changes that do not apply, or TLS errors.
For more information, see [troubleshooting the dependency firewall](troubleshooting.md).
