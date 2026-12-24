# Gitaly TLS support

Gitaly supports TLS encryption. To communicate with a Gitaly instance that listens for secure
connections, use the `tls://` URL scheme in the `gitaly_address` of the corresponding
storage entry in the GitLab configuration.

In TLS connections to GitLab, Gitaly provides its server certificate as the client certificate.
You can use this as part of a mutual TLS authentication strategy
when combined with reverse proxies (for example, NGINX) that validate client certificates
to grant access to GitLab.

By default, when a client connects to Gitaly over TLS, only the server is authenticated.
Gitaly does not request or verify a client certificate unless you configure its TLS listener to do so.
If the listener verifies client certificates, you can
[configure GitLab to present one](#present-a-client-certificate-from-gitlab).
To make the listener verify them, see
[Verify client certificates on the Gitaly listener](#verify-client-certificates-on-the-gitaly-listener).

The [Gitaly token](configure_gitaly.md#about-the-gitaly-token) is the only client authentication,
unless the listener requires client certificates.
If no Gitaly token is configured, or
[auth transitioning mode](configure_gitaly.md#enable-auth-transitioning-mode) is enabled,
Gitaly accepts requests without a valid token.

You must supply your own certificates as these aren't provided automatically. The certificate
corresponding to each Gitaly server must be installed on that Gitaly server.

Additionally, the certificate (or its certificate authority) must be installed on all:

- Gitaly servers.
- Gitaly clients that communicate with it.

If you use a load balancer, it must be able to negotiate HTTP/2 using the ALPN TLS extension.

## Certificate requirements

- The certificate must specify the address you use to access the Gitaly server. You must add the hostname or IP address as a Subject Alternative Name to the certificate.
- You can configure Gitaly servers with both an unencrypted listening address `listen_addr` and an
  encrypted listening address `tls_listen_addr` at the same time. This allows you to gradually
  transition from unencrypted to encrypted traffic if necessary.
- The certificate's Common Name field is ignored.

## Configure Gitaly with TLS

- Minimum TLS version configuration option [introduced](https://gitlab.com/gitlab-org/gitaly/-/merge_requests/7755) in GitLab 17.11.

[Configure Gitaly](configure_gitaly.md) before configuring TLS support.

The process for configuring TLS support depends on your installation type.

### Linux package (Omnibus)

1. Create certificates for Gitaly servers.
1. On the Gitaly clients, copy the certificates (or their certificate authority) into
   `/etc/gitlab/trusted-certs`:

   ```shell
   sudo cp cert.pem /etc/gitlab/trusted-certs/
   ```

1. On the Gitaly clients, edit `gitlab_rails['repositories_storages']` in `/etc/gitlab/gitlab.rb` as follows:

   ```ruby
   gitlab_rails['repositories_storages'] = {
     'default' => { 'gitaly_address' => 'tls://gitaly1.internal:9999' },
     'storage1' => { 'gitaly_address' => 'tls://gitaly1.internal:9999' },
     'storage2' => { 'gitaly_address' => 'tls://gitaly2.internal:9999' },
   }
   ```

1. Save the file and [reconfigure GitLab](../restart_gitlab.md#reconfigure-a-linux-package-installation).
1. On the Gitaly servers, create the `/etc/gitlab/ssl` directory and copy your key and certificate
   there:

   ```shell
   sudo mkdir -p /etc/gitlab/ssl
   sudo chmod 755 /etc/gitlab/ssl
   sudo cp key.pem cert.pem /etc/gitlab/ssl/
   sudo chmod 644 /etc/gitlab/ssl/cert.pem
   sudo chmod 600 /etc/gitlab/ssl/key.pem
   # For Linux package installations, 'git' is the default username. Modify the following command if it was changed from the default
   sudo chown -R git /etc/gitlab/ssl
   ```

1. Copy all Gitaly server certificates (or their certificate authority) to
   `/etc/gitlab/trusted-certs` on all Gitaly servers and clients
   so that Gitaly servers and clients trust the certificate when calling into themselves
   or other Gitaly servers:

   ```shell
   sudo cp cert1.pem cert2.pem /etc/gitlab/trusted-certs/
   ```

1. Edit `/etc/gitlab/gitlab.rb` and add:



   ```ruby
   gitaly['configuration'] = {
      # ...
      tls_listen_addr: '0.0.0.0:9999',
      tls: {
        certificate_path: '/etc/gitlab/ssl/cert.pem',
        key_path: '/etc/gitlab/ssl/key.pem',
        ## Optionally configure the minimum TLS version Gitaly offers to clients.
        ##
        ## Default: "TLS 1.2"
        ## Options: ["TLS 1.2", "TLS 1.3"].
        #
        # min_version: "TLS 1.2"
      },
   }
   ```

1. Save the file and [reconfigure GitLab](../restart_gitlab.md#reconfigure-a-linux-package-installation).
1. Run `sudo gitlab-rake gitlab:gitaly:check` on the Gitaly client (for example, the
   Rails application) to confirm it can connect to Gitaly servers.
1. Verify Gitaly traffic is being served over TLS by
   [observing the types of Gitaly connections](#observe-type-of-gitaly-connections).
1. Optional. Improve security by:
   1. Disabling non-TLS connections by commenting out or deleting `gitaly['configuration'][:listen_addr]` in
      `/etc/gitlab/gitlab.rb`.
   1. Saving the file.
   1. [Reconfiguring GitLab](../restart_gitlab.md#reconfigure-a-linux-package-installation).

### Self-compiled (source)

1. Create certificates for Gitaly servers.
1. On the Gitaly clients, copy the certificates into the system trusted certificates:

   ```shell
   sudo cp cert.pem /usr/local/share/ca-certificates/gitaly.crt
   sudo update-ca-certificates
   ```

1. On the Gitaly clients, edit `storages` in `/home/git/gitlab/config/gitlab.yml` to change `gitaly_address` to use
   a TLS address. For example:

   ```yaml
   gitlab:
     repositories:
       storages:
         default:
           gitaly_address: tls://gitaly1.internal:9999
           gitaly_token: AUTH_TOKEN_1
         storage1:
           gitaly_address: tls://gitaly1.internal:9999
           gitaly_token: AUTH_TOKEN_1
         storage2:
           gitaly_address: tls://gitaly2.internal:9999
           gitaly_token: AUTH_TOKEN_2
   ```

1. Save the file and [restart GitLab](../restart_gitlab.md#self-compiled-installations).
1. On the Gitaly servers, create or edit `/etc/default/gitlab` and add:

   ```shell
   export SSL_CERT_DIR=/etc/gitlab/ssl
   ```

1. On the Gitaly servers, create the `/etc/gitlab/ssl` directory and copy your key and certificate there:

   ```shell
   sudo mkdir -p /etc/gitlab/ssl
   sudo chmod 755 /etc/gitlab/ssl
   sudo cp key.pem cert.pem /etc/gitlab/ssl/
   sudo chmod 644 /etc/gitlab/ssl/cert.pem
   sudo chmod 600 /etc/gitlab/ssl/key.pem
   # Set ownership to the same user that runs Gitaly
   sudo chown -R git /etc/gitlab/ssl
   ```

1. Copy all Gitaly server certificates (or their certificate authority) to the system trusted
   certificates folder so Gitaly server trusts the certificate when calling into itself or other Gitaly
   servers.

   ```shell
   sudo cp cert.pem /usr/local/share/ca-certificates/gitaly.crt
   sudo update-ca-certificates
   ```

1. Edit `/home/git/gitaly/config.toml` and add:

   ```toml
   tls_listen_addr = '0.0.0.0:9999'

   [tls]
   certificate_path = '/etc/gitlab/ssl/cert.pem'
   key_path = '/etc/gitlab/ssl/key.pem'
   ```

1. Save the file and [restart GitLab](../restart_gitlab.md#self-compiled-installations).
1. Verify Gitaly traffic is being served over TLS by
   [observing the types of Gitaly connections](#observe-type-of-gitaly-connections).
1. Optional. Improve security by:
   1. Disabling non-TLS connections by commenting out or deleting `listen_addr` in
      `/home/git/gitaly/config.toml`.
   1. Saving the file.
   1. [Restarting GitLab](../restart_gitlab.md#self-compiled-installations).

### Update the certificates

To update the Gitaly certificates after initial configuration:

### Linux package (Omnibus)

If the content of your SSL certificates under the `/etc/gitlab/ssl` directory has been updated, but no configuration changes have been made to
`/etc/gitlab/gitlab.rb`, then reconfiguring GitLab doesn't affect Gitaly. Instead, you must restart Gitaly manually for the certificates to be loaded
by the Gitaly process:

```shell
sudo gitlab-ctl restart gitaly
```

If you change or update the certificates in `/etc/gitlab/trusted-certs` without making changes to the `/etc/gitlab/gitlab.rb` file, you must:

1. [Reconfigure GitLab](../restart_gitlab.md#reconfigure-a-linux-package-installation) so the symlinks for the trusted certificates are updated.
1. Restart Gitaly manually for the certificates to be loaded by the Gitaly process:

   ```shell
   sudo gitlab-ctl restart gitaly
   ```

### Self-compiled (source)

If the content of your SSL certificates under the `/etc/gitlab/ssl` directory has been updated, you must
[restart GitLab](../restart_gitlab.md#self-compiled-installations) for the certificates to be loaded by the Gitaly process.

If you change or update the certificates in `/usr/local/share/ca-certificates`, you must:

1. Run `sudo update-ca-certificates` to update the system's trusted store.
1. [Restart GitLab](../restart_gitlab.md#self-compiled-installations) for the certificates to be loaded by the Gitaly process.

### Verify client certificates on the Gitaly listener

- [Introduced](https://gitlab.com/gitlab-org/gitaly/-/merge_requests/9554) in GitLab 19.7.

By default, Gitaly does not request a client certificate.
To make the Gitaly TLS listener verify client certificates, set these options in the `[tls]` section
of the Gitaly configuration:

- `client_ca_path`: the path to a PEM file with the certificate authorities that are trusted
  to sign client certificates.
  Required when `client_auth_mode` is `verify_if_given` or `require`.
- `client_auth_mode`: whether clients must present a certificate signed by one of those certificate authorities.
  The options are:
  - `none` (default): Gitaly does not request a client certificate.
  - `verify_if_given`: Gitaly verifies a certificate that a client presents, but does not
    require one.
  - `require`: Gitaly rejects clients that do not present a valid certificate.

Consider the following when you set these options:

- The options apply to `tls_listen_addr` only, so `tls_listen_addr` must be set.
- You cannot combine `require` with `listen_addr`, because `listen_addr` accepts connections
  without a client certificate. To use `require`, remove `listen_addr`.
- If a setting is invalid or the CA file cannot be read, Gitaly fails at startup.
- Gitaly does not fail on an unknown key. A misspelled key, such as `client_auth_modes`,
  leaves `client_auth_mode` at `none`. Gitaly logs a warning that names the key, and
  `gitaly configuration validate` prints the same warning.
  To confirm the mode, run
  `openssl s_client -connect <tls_listen_addr> -cert <cert> -key <key>`
  with a certificate that a different certificate authority signed. Leave its input open,
  because `s_client` can exit with success before it reads the alert. With `verify_if_given` or
  `require`, Gitaly sends a certificate alert, such as `unknown ca`. With `none`, the session stays open.
  To tell `verify_if_given` from `require`, run it again without `-cert` and `-key`:
  only `require` sends an alert.
- The Gitaly token still applies.

> [!warning]
>
> `require` refuses every client that presents no certificate.
> Set it only after every client of that Gitaly presents one.

To verify client certificates on the Gitaly listener:

### Linux package (Omnibus)

1. Copy the PEM file with your client certificate authorities to the Gitaly server, for example to
   `/etc/gitlab/ssl/client-ca.pem`.
1. Edit `/etc/gitlab/gitlab.rb` and add the options to the `tls` setting:

   ```ruby
   gitaly['configuration'] = {
      # ...
      tls_listen_addr: '0.0.0.0:9999',
      tls: {
        certificate_path: '/etc/gitlab/ssl/cert.pem',
        key_path: '/etc/gitlab/ssl/key.pem',
        client_ca_path: '/etc/gitlab/ssl/client-ca.pem',
        client_auth_mode: 'verify_if_given',
      },
   }
   ```

1. Save the file and [reconfigure GitLab](../restart_gitlab.md#reconfigure-a-linux-package-installation).

### Self-compiled (source)

1. Copy the PEM file with your client certificate authorities to the Gitaly server, for example to
   `/home/git/client-ca.pem`.
1. Edit `/home/git/gitaly/config.toml` and add the options to the `[tls]` section:

   ```toml
   tls_listen_addr = '0.0.0.0:9999'

   [tls]
   certificate_path = '/etc/gitlab/ssl/cert.pem'
   key_path = '/etc/gitlab/ssl/key.pem'
   client_ca_path = '/home/git/client-ca.pem'
   client_auth_mode = 'verify_if_given'
   ```

1. Save the file and [restart GitLab](../restart_gitlab.md#self-compiled-installations).

## Present a client certificate from GitLab

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270763) in GitLab 19.8.

Configure GitLab to present a client certificate to Gitaly.

Consider the following when you configure a client certificate:

- Set both settings or neither.
  If only one is set, or a file cannot be read, GitLab fails at startup with an error that names
  the setting.
  Relative paths are resolved against the GitLab installation directory.
- Both files must be PEM-encoded.
  The private key must be unencrypted and must match the certificate.
  If either is not PEM, or the key does not match, GitLab fails at startup.
- The certificate must chain to a certificate authority that Gitaly trusts for client
  certificates.
  If an intermediate authority issued the certificate, the certificate file must also contain the
  intermediate certificates, with the certificate that matches the private key first.
  If Gitaly verifies client certificates, it rejects a certificate from any other authority, even
  when it does not require one.
  GitLab cannot check this at startup.
- GitLab Rails (Puma, Sidekiq, and Rake tasks) presents the certificate on every TLS connection it
  makes to Gitaly, for all storages.
  This includes a TLS `gitway_address`.
  You cannot set a different certificate for each storage.
- Other components that connect to Gitaly, for example Workhorse and GitLab Shell, do not present
  this certificate.
  If Gitaly requires client certificates, their connections fail.
- GitLab does not present the certificate on connections that do not use TLS, such as `tcp://`
  and `unix:`.
- `gitaly-backup`, which `gitlab-backup` runs on the GitLab host, presents the same certificate
  and key.

Prerequisites:

- A self-compiled installation. The Linux package and the Helm chart have
  no settings for a client certificate.
- A Gitaly TLS listener that
  [verifies client certificates](#verify-client-certificates-on-the-gitaly-listener).

To configure GitLab to present a client certificate to Gitaly:

1. Edit `/home/git/gitlab/config/gitlab.yml` and add the paths to the PEM-encoded certificate and
   private key under `gitaly`:

   ```yaml
   production: &base
     gitaly:
       client_certificate_file: /home/git/gitlab/config/gitaly-client.crt
       client_private_key_file: /home/git/gitlab/config/gitaly-client.key
   ```

1. Make both files readable by the user that runs GitLab, on every node that boots GitLab:
   Puma, Sidekiq, Rake tasks, and the Rails console.
1. Save the file and [restart GitLab](../restart_gitlab.md#self-compiled-installations).
   GitLab reads the files only at startup, so restart again after you replace either file.

## Observe type of Gitaly connections

For information on observing the type of Gitaly connections being served, see the
[relevant documentation](monitoring.md#queries).
