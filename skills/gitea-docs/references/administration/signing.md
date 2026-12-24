---
date: "2019-08-17T10:20:00+01:00"
aliases:
  - /en-us/signing
---

# Commit Signatures

## GPG and SSH Signatures

Gitea verifies GPG signatures with registered keys, the [instance key](#signing_key) and Git's enabled global OpenPGP key.
For SSH, it checks the committer's verified keys, [`TRUSTED_SSH_KEYS`](#general-configuration) and the configured instance SSH key.

Gitea skips expiration and revocation checks.

| Commit | Badge |
| --- | --- |
| Unsigned | None |
| Signed with no matching key | Unlocked icon on the commit page only |
| Signature fails verification with a known GPG key | Red unlocked icon |

> **note**: The signer can differ from the author and committer.

## X.509 (S/MIME) Signatures

Gitea verifies commits signed with X.509 (S/MIME) certificates, for example by `gpgsm` or `smimesign`,
when `TRUSTED_X509_CA` points to a PEM file of trusted CAs. Restart Gitea after changing the file.

```ini
[repository.signing]
TRUSTED_X509_CA = trusted-x509-ca.pem
```

A commit is verified when its certificate chains to a trusted CA, can sign email, was valid at the signing time,
which must not be earlier than the committer date, and lists the committer's email as subject alternative name.
That email must be an activated email of a Gitea account, which then counts as the signer.

CRLs in the PEM file revoke the certificates they list. Gitea does not fetch CRLs itself.

## Trust models

A repository's trust model decides which verified signatures are trusted.
Change it in the repository settings, or set the default with `DEFAULT_TRUST_MODEL`.

| Model | Trusted signer |
| --- | --- |
| Collaborator | A collaborator, including the owner and members of teams with code access |
| Committer | The committer |
| Collaborator+Committer | A collaborator who is also the committer |

Other verified signatures are marked untrusted if the signer is the committer, otherwise unmatched.

With Committer and Collaborator+Committer, Gitea sets itself as the committer of commits it signs.

Collaborator trusts the [instance key](#signing_key) if no user has added it to their account.
The other models trust it if its signing email belongs to no user, or to a user who added and verified the key.
Collaborator+Committer also requires that user to be a collaborator.

## Automatic Signing

Install a server key to sign commits Gitea creates.

### GPG key

Use `gpg` to install only the signing subkey. Keep the primary secret key off the server.

### Installing and generating a SSH key for Gitea

1. Run `ssh-keygen -t ed25519 -f gitea-signing-key` and leave the passphrase empty.
2. Keep `gitea-signing-key` beside `gitea-signing-key.pub`.

## General Configuration

These `app.ini` defaults use Git's global settings.

```ini
[repository.signing]
SIGNING_KEY = default
SIGNING_NAME =
SIGNING_EMAIL =
INITIAL_COMMIT = always
CRUD_ACTIONS = pubkey, twofa, parentsigned
WIKI = never
MERGES = pubkey, twofa, basesigned, commitssigned
```

For [SSH signing](#installing-and-generating-a-ssh-key-for-gitea), set `SIGNING_FORMAT = ssh` and point `SIGNING_KEY` to the `.pub` file.

```ini
[repository.signing]
SIGNING_KEY = /path/to/gitea-signing-key.pub
SIGNING_NAME = Gitea
SIGNING_EMAIL = gitea@example.com
SIGNING_FORMAT = ssh
INITIAL_COMMIT = always
CRUD_ACTIONS = pubkey, twofa, parentsigned
WIKI = never
MERGES = pubkey, twofa, basesigned, commitssigned
```

Keep old public keys in `TRUSTED_SSH_KEYS` to verify earlier signatures.
Use `TRUSTED_SSH_KEYS = ssh-<algorithm> <key>` or `TRUSTED_SSH_KEYS = ssh-<algorithm> <key1>, ssh-<algorithm> <key2>`.

### `SIGNING_KEY`

| Value | Signing behavior |
| --- | --- |
| `none` | Disable signing |
| `default` | Use Git's global `user.signingkey` if set and `commit.gpgsign = true` |
| `KEYID` | Use this GPG key (`SIGNING_FORMAT = openpgp` by default) |
| `/path/to/gitea-signing-key.pub` | Use `/path/to/gitea-signing-key` with `SIGNING_FORMAT = ssh` |

For explicit keys, set `SIGNING_NAME` and `SIGNING_EMAIL`.

> **warning**: Gitea reads `.gitconfig` from `[git].HOME_PATH` (default `%(APP_DATA_PATH)/home`) and ignores `/etc/gitconfig`.
Keep `.gnupg` there or set `GNUPGHOME`.

> **warning**: With `SIGNING_KEY = default`, add Git's SSH public key to `TRUSTED_SSH_KEYS` for instance verification.

### Signing rules

Each setting accepts `never`, `always`, `pubkey` and `twofa`.
Use `never` or `always` alone. Separate other conditions with commas to require them all.

| Setting | Commits | Additional conditions |
| --- | --- | --- |
| `INITIAL_COMMIT` | First commit | None |
| `WIKI` | Wiki changes | `parentsigned` |
| `CRUD_ACTIONS` | File changes via the web editor or API | `parentsigned` |
| `MERGES` | Pull request merges | `basesigned`, `headsigned`, `commitssigned`, `approved` |

| Value | Meaning |
| --- | --- |
| `never` | Never sign |
| `always` | Always sign |
| `pubkey` | User has a GPG or SSH public key in Gitea |
| `twofa` | User has set up TOTP |
| `parentsigned` | Parent commit has a verified signature |
| `basesigned` | Base branch tip has a verified signature |
| `headsigned` | Head branch tip has a verified signature |
| `commitssigned` | All commits the merge adds have verified signatures |
| `approved` | Approved pull request targets a protected branch |

## Download the public key

Use `/api/v1/signing-key.gpg` for GPG or `/api/v1/signing-key.pub` for SSH.
