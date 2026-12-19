# Fast lookup of SSH keys

Configure a faster SSH authorization method for GitLab instances with many users.

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed

When the number of users grows, SSH operations become slow because OpenSSH performs a
linear search through the `authorized_keys` file to authenticate users.
This process requires significant time and disk I/O, which delays users attempting to
push or pull to a repository.
If users add or remove keys frequently, the operating system may not cache the
`authorized_keys` file, which causes repeated disk reads.

Instead of using the `authorized_keys` file, you can configure GitLab Shell to look up
SSH keys. It is faster because the lookup is indexed in the GitLab database.

> [!note]
> For standard (non-deploy key) users, consider using [SSH certificates](ssh_certificates.md).
> They are faster than database lookups, but are not a drop-in replacement for the `authorized_keys` file.

## Fast lookup is required for Geo

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Unlike [Cloud Native GitLab](https://docs.gitlab.com/charts/), by default Linux package installations
manage an `authorized_keys` file that is located in the `git` user's home directory. For most installations,
this file is located under `/var/opt/gitlab/.ssh/authorized_keys`. Use this command to locate the
`authorized_keys` on your system:

```shell
getent passwd git | cut -d: -f6 | awk '{print $1"/.ssh/authorized_keys"}'
```

The `authorized_keys` file contains all the public SSH keys for users allowed to access GitLab. However, to maintain a
single source of truth, [Geo](../geo/_index.md) must be configured to perform SSH fingerprint
lookups with database lookup.

When you [set up Geo](../geo/setup/_index.md), you must follow the steps below
for both the primary and secondary nodes. Do not select **Write to `authorized keys` file** on the
primary node, because it is reflected automatically on the secondary if database replication is working.

## Set up fast lookup

GitLab Shell provides a way to authorize SSH users with a fast, indexed lookup
to the GitLab database. GitLab Shell uses the fingerprint of the SSH key to
check whether the user is authorized to access GitLab.

Fast lookup can be enabled with the following SSH servers:

- [`gitlab-sshd`](gitlab_sshd.md)
- OpenSSH

You can run both services simultaneously by using separate ports for each service.

### With `gitlab-sshd`

For setup information, see [`gitlab-sshd`](gitlab_sshd.md).
After `gitlab-sshd` is enabled, GitLab Shell and `gitlab-sshd` are configured
to use fast lookup automatically.

### With OpenSSH

Prerequisites:

- OpenSSH 6.9 or later, because `AuthorizedKeysCommand` must
  accept a fingerprint. To check your version, run `sshd -V`.
- Administrator access.

To set up fast lookup with OpenSSH:

1. Add the following to your `sshd_config` file:

   ```plaintext
   Match User git    # Apply the AuthorizedKeysCommands to the git user only
     AuthorizedKeysCommand /opt/gitlab/embedded/service/gitlab-shell/bin/gitlab-shell-authorized-keys-check git %u %k
     AuthorizedKeysCommandUser git
   Match all    # End match, settings apply to all users again
   ```

   This file is usually located in:

   - Linux package installations: `/etc/ssh/sshd_config`
   - Docker installations: `/assets/sshd_config`
   - Self-compiled installations: If you followed the instructions for
     [installing GitLab Shell from source](../../install/self_compiled/_index.md#install-gitlab-shell), the command should be
     located at `/home/git/gitlab-shell/bin/gitlab-shell-authorized-keys-check`.
     Consider creating a wrapper script somewhere else because this command must be owned by `root`,
     and not be writable by a group or others.
     Also consider changing the ownership of this command as needed, but this might require temporary
     ownership changes during `gitlab-shell` upgrades.

1. Reload OpenSSH:

   ```shell
   # Debian or Ubuntu
   sudo systemctl reload ssh

   # AlmaLinux, RHEL, Oracle Linux, Amazon Linux 2023, or SUSE
   sudo systemctl reload sshd
   ```

1. Verify fast lookup with a temporary SSH key:

   1. Generate an SSH key pair and add the public key to your GitLab account for authentication.
      Save the private key under a new filename, for example, `~/.ssh/gitlab_test`.
      For instructions, see [SSH keys](../../user/ssh.md).
   1. Skip this step on a Geo secondary site or if writes to `authorized_keys` are disabled.
      Otherwise, wait for the temporary public key to appear in the `git` user's
      `authorized_keys` file on the server.
      Comment out the line for the temporary key by adding `#` at the start of the line.
   1. From your local machine, connect with only the temporary key.
      Use the path to your temporary private key and the hostname of your GitLab instance.
      If OpenSSH uses a custom port, add `-p <port>` before the hostname.

      ```shell
      ssh -T -F /dev/null -o IdentitiesOnly=yes -o IdentityFile=~/.ssh/gitlab_test git@gitlab.example.com
      ```

      A welcome message with your username confirms that fast lookup works.
   1. If you commented out the line for the temporary key, uncomment it.
   1. Delete the temporary key from your GitLab account.
      If the key was in the `authorized_keys` file, wait for GitLab to remove it from the file.
   1. Delete the temporary key pair from your local machine.

If there are lookup failures, the `authorized_keys` file is still scanned.
Git SSH performance might still be slow for many users, as long as the large file exists.

To resolve this, you can disable writes to the `authorized_keys` file:

1. Confirm SSH works. This step is important because otherwise the file quickly becomes out-of-date.
1. Disable writes to the `authorized_keys` file:

   1. In the upper-right corner, select **Admin**.
   1. Select **Settings** > **Network**.
   1. Expand **Performance optimization**.
   1. Clear the **Use `authorized_keys` file to authenticate SSH keys** checkbox.
   1. Select **Save changes**.
   1. Wait for the application settings cache to expire (60 seconds by default).

1. Verify that GitLab no longer writes to the `authorized_keys` file:

   1. Generate a new temporary SSH key pair and add the public key to your GitLab account
      for authentication.
      Save the private key as `~/.ssh/gitlab_test`.
   1. On the server, confirm that the new public key is absent from the `git` user's
      `authorized_keys` file.
   1. Run the previous `ssh` command with the new private key.
      Confirm that the welcome message includes your username.
   1. Delete the temporary key from your GitLab account.
      Delete the temporary key pair from your local machine.

1. Back up and delete your `authorized_keys` file.
   The current users' keys are already present in the database, so there is no need for migration
   or for users to re-add their keys.

### How to go back to using the `authorized_keys` file

This overview is brief. Refer to the previous instructions for more context.

1. Enable writes to the `authorized_keys` file.
   1. In the upper-right corner, select **Admin**.
   1. In the left sidebar, select **Settings** > **Network**.
   1. Expand **Performance optimization**.
   1. Select the **Use `authorized_keys` file to authenticate SSH keys** checkbox.
1. [Rebuild the `authorized_keys` file](../raketasks/maintenance.md#rebuild-authorized_keys-file).
1. Remove the `AuthorizedKeysCommand` lines from `/etc/ssh/sshd_config` or from `/assets/sshd_config` if you are using Docker
   from a Linux package installation.
1. Reload OpenSSH:

   ```shell
   # Debian or Ubuntu
   sudo systemctl reload ssh

   # AlmaLinux, RHEL, Oracle Linux, Amazon Linux 2023, or SUSE
   sudo systemctl reload sshd
   ```

## SELinux support

GitLab supports `authorized_keys` database lookups with [SELinux](https://en.wikipedia.org/wiki/Security-Enhanced_Linux).

Because the SELinux policy is static, GitLab doesn't support changing
internal web server ports. Administrators would have to create a special `.te`
file for the environment because it isn't generated dynamically.

### Additional documentation

Additional technical documentation for `gitlab-sshd` may be found in the
GitLab Shell documentation.

## Troubleshooting

### SSH traffic slow or high CPU load

If your SSH traffic is [slow](https://github.com/linux-pam/linux-pam/issues/270)
or causing high CPU load:

- Check the size of `/var/log/btmp`.
- Ensure it is rotated on a regular basis, or after reaching a certain size.

If this file is very large, GitLab SSH fast lookup can cause the bottleneck to be hit more frequently,
thus decreasing performance even further. Consider disabling
[`UsePAM` in your `sshd_config`](https://linux.die.net/man/5/sshd_config) to avoid reading `/var/log/btmp` altogether.

Running `strace` and `lsof` on the `git@notty` SSH process of a connection returns debugging information.
To debug an in-progress Git over SSH connection from IP address `<client_ip_address>`:

1. Find the process IDs for the connection:

   ```shell
   sudo ss -tpn dst <client_ip_address>
   ```

   The `Process` column lists two process IDs, for example
   `users:(("sshd",pid=2828,fd=4),("sshd",pid=2809,fd=4))`.

   In OpenSSH 9.8 and later, the process name is `sshd-session` instead of `sshd`.

1. Find the process ID of the `git` user's session:

   ```shell
   ps -o pid,user,args -p <pid>,<pid>
   ```

   Use the process with `git@notty` in the `COMMAND` column, for example `sshd: git@notty` or
   `sshd-session: git@notty`.

   The other process is the `[priv]` process, owned by `root`.

1. If the `strace` command is not installed, install it:

   ```shell
   # Debian or Ubuntu
   sudo apt-get install strace

   # AlmaLinux, RHEL, Oracle Linux, or Amazon Linux 2023
   sudo dnf install strace

   # SUSE
   sudo zypper install strace
   ```

1. Run `strace` or `lsof` on that process ID:

   ```shell
   sudo strace -s 10000 -p <pid>
   sudo lsof -p <pid>
   ```
