# False positive reduction

How GitLab Secret Scanning lowers the noise from findings that are probably not real secrets, with the value checks and the confidence-lowering signals it uses.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Secret detection reports values that look like credentials.
Some of these values aren't real secrets, such as placeholder values, examples, or test data.
These false positives increase the number of findings in the
vulnerability report and make triage more difficult.
Your team spends time on findings that aren't secrets, and real secrets can get less attention.

In [GitLab Secret Scanning](_index.md), false positive reduction lowers this noise.
It applies to all findings, from both [rule-based detection](../detected_secrets.md#rule-based-detection)
and [generic detection](generic_secrets.md).
It's always on.
It's separate from [secret false positive detection](../../vulnerabilities/secret_false_positive_detection.md),
which uses GitLab Duo.

False positive reduction doesn't remove findings.
Instead, the analyzer assigns each finding a [confidence level](#meaning-of-each-confidence-level)
that estimates how likely the finding is to be a real secret.
The minimum confidence level determines which findings the analyzer reports.

Generic detection first excludes values that are clearly not credentials.
These values aren't findings, so the [debug report](_index.md#view-findings-suppressed-by-confidence-threshold)
doesn't list them.

The analyzer uses two kinds of evidence:

- The value of the finding
- The context of the value, which includes the file, the line of the finding, and the nearby lines

## Meaning of each confidence level

The confidence level shows how likely a finding is to be a real secret.
The analyzer reports only the findings that meet or exceed the minimum confidence level, which is `high` by
default.

| Confidence level | Description |
|------------------|-------------|
| `high` | Probably a real secret. The analyzer found no strong sign that the value isn't a secret. For example, a random value in application code or configuration. |
| `medium` | Possibly a real secret. The analyzer found some signs that the value isn't a secret. For example, a value in documentation, a common password, or a value next to a local network host. |
| `low` | Probably not a real secret. The analyzer found strong signs that the value isn't a secret. For example, placeholder text, a value that reads like words, a default credential, or a value in a test, example, guide, or translation file. |

You can't change how the analyzer sets the confidence level of a finding.
To set the minimum confidence level, see [confidence level](_index.md#confidence-level).
To ignore a finding that isn't a secret, see [ignore secrets inline](_index.md#ignore-secrets-inline).

## Value checks

The analyzer checks the value of each finding for:

- Placeholder text, such as `EXAMPLE` or a run of `x` characters
- Template credentials in a URL, such as `postgres://username:password@db.example.com`
- A value that resembles words or code names instead of random characters
- Encoded text that decodes to readable words
- A value with low character variety, or a long run of repeated or consecutive characters, such as `abcdef`

Some checks show that a value is probably not a secret.
Other checks show that a value is probably a secret, such as a value that looks random.
The analyzer combines all the evidence into one confidence level.

The file type is also weak evidence.
For example, a stylesheet or a page template, such as a `.vue` file, is weak evidence of a false
positive.

The analyzer checks passwords differently from machine-generated credentials.
People often make passwords from words, so the analyzer doesn't check a password for randomness, low
variety, sequences, or runs of placeholder characters.
It still checks a password for placeholder words and for code names, such as `PageModel`.

## Confidence-lowering signals

A confidence-lowering signal is evidence about the value or its context that makes a finding less
likely to be a real secret.
When a signal matches, the confidence level of the finding is
capped at the level in the following table.
When more than one signal matches, the lowest level applies.
A signal never raises the confidence level.
When the analyzer [scans commits](../pipeline/_index.md#how-the-analyzer-fetches-commits), the
nearby lines are only the lines that each commit adds.

| Signal | Maximum confidence level | Description |
|--------|--------------------------|-------------|
| Test file | `low` | The file is a test file, such as `spec/app_spec.rb`, or the lines near the value are test code. |
| Documentation | `medium` | The file is documentation, such as a file in a `docs/` directory or a `README.md` file. |
| Guide | `low` | The file is a prose file in a guide, manual, help, wiki, or site directory, such as `wiki/setup.md`. |
| Example file | `low` | The file contains examples or the output of a tool, such as `settings.example.yml`, a `.min.js` file, or `gitleaks.toml`. |
| Translation file | `low` | The file is a translation catalog or a file in a locale directory, such as `locales/en.yml`. |
| Default credential | `low` | The value is a known default credential of a tool or service, such as `kubeadmin`. |
| Common password | `medium` | The value is a commonly used password, such as `sunshine`. This signal applies to passwords only. |
| Local network host | `medium` | The line of the finding has a local network host, such as `localhost` or `192.168.1.10`. For a password, nearby lines also count. |
| Reserved domain | `low` | The line of the finding contains a domain that is reserved for documentation and testing, such as `example.com`. For a password, nearby lines also count. |
