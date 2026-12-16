# Install OpenBao for a Linux package deployment of GitLab

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed
- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/omnibus-gitlab/-/work_items/9669) as a beta feature in GitLab 19.0.
- Helm values generation [added](https://gitlab.com/gitlab-org/omnibus-gitlab/-/merge_requests/9290) in GitLab 19.2.
- Colocated cluster setup, Helm values generation, and `oak` settings [deprecated](https://gitlab.com/gitlab-org/omnibus-gitlab/-/work_items/10150) in GitLab 19.7.

Use a Kubernetes cluster to run OpenBao alongside a GitLab instance installed
with the Linux package. OpenBao runs in a Kubernetes cluster outside your GitLab hosts
and connects to an external PostgreSQL database. GitLab Rails and Sidekiq connect to OpenBao over HTTPS.

> [!note]
> This information applies to GitLab 19.2 and later.
> For GitLab 19.0 and 19.1, see the version of this page for your GitLab version in the
> [documentation archives](https://archives.docs.gitlab.com).

You decide how the cluster exposes OpenBao and terminates TLS. This setup works with single-node
and multi-node Linux package deployments, and with managed Kubernetes services from your cloud
provider.

> [!warning]
> Running the Kubernetes cluster on the same host as your Linux package instance (a colocated
> cluster) is deprecated in GitLab 19.7 and is planned for removal in GitLab 19.11, together with
> the `oak` settings in `/etc/gitlab/gitlab.rb`. After removal, the Linux package stops generating
> the OpenBao Helm values file and configuring NGINX for OpenBao through the `oak` settings.
> This change is a breaking change.
> If you use a colocated cluster, see
> [Migrate from a colocated cluster](#migrate-from-a-colocated-cluster). For the colocated
> cluster setup, see the GitLab 19.6 version of this page in the
> [documentation archives](https://archives.docs.gitlab.com).

## Prerequisites

- A GitLab instance installed with the Linux package, with administrator access.
- A Kubernetes cluster that runs outside your GitLab hosts and is accessible from your Linux
  package instance nodes.
- `helm` and `kubectl` configured to access the cluster.
- A PostgreSQL instance for OpenBao. GitLab recommends an instance that is not part of your Linux
  package deployment. For more information, see [PostgreSQL database](#postgresql-database).
- A DNS record for the OpenBao domain. It points to the cluster address that exposes OpenBao, or
  to your GitLab host if you [route OpenBao through the GitLab host](#route-openbao-through-the-gitlab-host).

## Requirements

Before you install OpenBao, verify your setup meets these requirements:

- [OpenBao sizing recommendations](_index.md#sizing-recommendations) must be satisfied by your
  Kubernetes cluster.
- Network connectivity must exist between OpenBao pods in the cluster and your Linux package
  instance nodes. How you establish this connectivity depends on your infrastructure. For example,
  you might use VPC peering, shared VPC, or firewall rules. GitLab Rails and Sidekiq must be able
  to reach the OpenBao URL you expose from the cluster.
- Your PostgreSQL instance must accept TCP connections from the cluster. Configure firewall or
  security group rules to allow this traffic on the database port.

Before going to production, review [Security hardening](#security-hardening) for additional
recommendations.

### PostgreSQL database

OpenBao stores its data in its own PostgreSQL database. Use an external PostgreSQL instance
that is not part of your Linux package deployment, such as a managed cloud database service or a
dedicated PostgreSQL server, sized and operated for OpenBao.

The Linux package does not provision or configure databases for OpenBao. You create the database,
manage its backups and upgrades, and encrypt traffic between OpenBao and the database.

Hosting the OpenBao database on the PostgreSQL instance managed by the Linux package is possible,
but not recommended. GitLab does not test or document this setup, and support for it is best
effort. OpenBao then shares availability, upgrades, backups, and capacity with your GitLab
database, and the database must accept connections from the cluster network.

If your OpenBao database is on the Linux package PostgreSQL, GitLab recommends that you move it to
an external PostgreSQL instance:

- If your cluster runs on your GitLab host, follow
  [Migrate from a colocated cluster](#migrate-from-a-colocated-cluster), which also moves the
  database.
- If your cluster already runs outside your GitLab hosts, follow only the database steps of
  [Migrate from a colocated cluster](#migrate-from-a-colocated-cluster):
  1. Create the OpenBao database and role on the external instance.
  1. Stop OpenBao, then move the database.
  1. Set the PostgreSQL host in your Helm values to the external instance.
  1. Upgrade the release, then start OpenBao again. `helm upgrade` doesn't start a deployment
     that you scaled to zero replicas.
  1. Run a CI/CD job that reads a secret that existed before the move.
  1. Drop the old database.

## Before you begin

Before you begin:

1. Collect the addresses that cluster traffic to PostgreSQL comes from. You need them later to
   configure PostgreSQL authentication. Use the CIDR of your Kubernetes pod network, or the node
   addresses if your CNI masquerades pod traffic.
1. Collect the address of the PostgreSQL instance that OpenBao uses
   (`<POSTGRES_ADDRESS>`).
1. Confirm that your Kubernetes cluster is fully running before you attempt to install OpenBao.
1. Confirm that your `kubectl` context is set to this cluster (`KUBECONFIG` is configured correctly).

## Provision the OpenBao PostgreSQL database

OpenBao requires its own PostgreSQL database. Provision this database on your external PostgreSQL
instance before you configure GitLab.

To provision the OpenBao PostgreSQL database:

1. Choose a strong password for the OpenBao database user.
   You use this same password in the Kubernetes secret in the last step of this section.

1. Create the OpenBao database user:

   ```shell
   psql -h <POSTGRES_ADDRESS> -U <admin_user> \
     -c "CREATE USER openbao WITH PASSWORD '<strong-password>';"
   ```

1. Create the OpenBao database:

   ```shell
   psql -h <POSTGRES_ADDRESS> -U <admin_user> \
     -c "CREATE DATABASE openbao OWNER openbao;"
   ```

1. Create the Kubernetes namespace and the secret that passes the database password to the Helm
   chart. The secret name and key must match your Helm values file:

   ```shell
   kubectl create namespace openbao

   kubectl create secret generic openbao-db-password \
     --namespace openbao \
     --from-literal=password='<strong-password>'
   ```

## Configure GitLab

Add the following to `/etc/gitlab/gitlab.rb` on each GitLab application node, replacing the
placeholder values with your actual addresses and domain:

```ruby
gitlab_rails['openbao'] = {
  # The OpenBao URL for clients outside GitLab, such as runners.
  'url' => 'https://openbao.example.com',
  # Optional. The OpenBao URL that GitLab Rails and Sidekiq connect to.
  # If not set, GitLab Rails and Sidekiq connect to 'url'.
  'internal_url' => 'https://openbao.internal.example.com'
}
```

- `url` is the public OpenBao URL. Runners use it to fetch secrets, and GitLab uses it as the
  default JWT audience. It must match `boundAudiences` in your
  [Helm values](#install-openbao-by-using-helm). If you set
  `gitlab_rails['openbao']['jwt_audience']`, that value must match `boundAudiences` instead.
- `internal_url` is optional. Set it when GitLab Rails and Sidekiq reach OpenBao on a different
  address than runners, such as an internal load balancer in the cluster. GitLab must trust the
  certificate that OpenBao serves on this address.

If you have separate Sidekiq nodes, add the same `gitlab_rails['openbao']` setting to
`/etc/gitlab/gitlab.rb` on each Sidekiq node. Sidekiq workers that provision secrets also
require access to OpenBao.

You already created the OpenBao database and role on your external PostgreSQL instance, as
described in
[Provision the OpenBao PostgreSQL database](#provision-the-openbao-postgresql-database).
Configure that instance to accept TCP connections from the cluster addresses you collected in
[Before you begin](#before-you-begin).

## Apply configuration changes

Apply configuration changes on each Rails and Sidekiq node where you updated `gitlab.rb`:

```shell
sudo gitlab-ctl reconfigure
```

This applies the OpenBao URL configuration.

## Install OpenBao by using Helm

To install OpenBao by using Helm:

1. Add the GitLab Helm repository:

   ```shell
   helm repo add gitlab https://charts.gitlab.io
   helm repo update
   ```

1. Create an `openbao-values.yaml` file with the following content, replacing the
   placeholder values with your actual domains and PostgreSQL address. The password comes from the
   `openbao-db-password` secret:

   ```yaml
   config:
     ui: false
     storage:
       postgresql:
         haEnabled: true
         connection:
           host: "<POSTGRES_ADDRESS>"
           port: 5432
           database: openbao
           username: openbao
           password:
             secret: openbao-db-password
             key: password
     initialize:
       enabled: true
       oidcDiscoveryUrl: "https://<GITLAB_DOMAIN>"
       boundIssuer: "https://<GITLAB_DOMAIN>"
       boundAudiences: '"https://<OPENBAO_DOMAIN>"'

   # How the cluster exposes OpenBao. The chart deploys a Kubernetes Ingress resource by default.
   # You can deploy an HTTPRoute resource for a Gateway API controller instead. To route OpenBao
   # through the GitLab host, use the values in "Route OpenBao through the GitLab host" instead.
   #
   # For available network ingress and TLS configuration options, see:
   # https://docs.gitlab.com/charts/charts/openbao/#ingress-and-tls-configuration-options
   ingress:
     enabled: true
     hostname: "<OPENBAO_DOMAIN>"
   ```

1. Install OpenBao:

   ```shell
   helm upgrade --install openbao gitlab/openbao \
     --namespace openbao \
     --values openbao-values.yaml
   ```

For all available chart options, see the
[OpenBao Helm chart documentation](https://docs.gitlab.com/charts/charts/openbao/).

## Wait for OpenBao to become ready

Wait for the rollout to complete:

```shell
kubectl -n openbao rollout status deployment openbao
```

## Expose OpenBao

GitLab Rails, Sidekiq, and clients outside GitLab, such as runners, must reach OpenBao at the URLs
you set in [Configure GitLab](#configure-gitlab). You can:

- [Expose OpenBao from the cluster](#expose-openbao-from-the-cluster).
- [Route OpenBao through the GitLab host](#route-openbao-through-the-gitlab-host), when your
  GitLab host is the only entry point that clients outside GitLab can reach.

### Expose OpenBao from the cluster

Expose the OpenBao service from the cluster with an Ingress, a Gateway API `HTTPRoute`, a
LoadBalancer, or a NodePort service, as configured in your Helm values.
Point the DNS record for the OpenBao domain to that address, and serve a TLS certificate that
GitLab and your runners trust.

For the available options, see the
[OpenBao Helm chart documentation](https://docs.gitlab.com/charts/charts/openbao/#ingress-and-tls-configuration-options).

### Route OpenBao through the GitLab host

- [Introduced](https://gitlab.com/gitlab-org/omnibus-gitlab/-/work_items/10258) in GitLab 19.7.

You can route the OpenBao domain through the NGINX instance managed by
the Linux package. NGINX terminates TLS for the OpenBao domain, and forwards requests to OpenBao in
the cluster over HTTPS. NGINX verifies the certificate of OpenBao by default. The cluster does not
need an Ingress or Gateway API controller.

Prerequisites:

- A TLS certificate for the OpenBao listener, valid for the OpenBao domain, and the CA certificate
  that signed it.
- The DNS record for the OpenBao domain points to your GitLab host.

To route OpenBao through the GitLab host:

1. Configure OpenBao to serve TLS and expose it outside the cluster. The OpenBao listener serves
   plain HTTP by default.
   1. Create a Kubernetes TLS secret with the listener certificate and key:

      ```shell
      kubectl create secret tls openbao-tls \
        --namespace openbao \
        --cert=<path-to-certificate> \
        --key=<path-to-key>
      ```

   1. In your Helm values file, set `tlsDisable` to `false` under the existing `config` section,
      and replace the `ingress` section with:

      ```yaml
      tlsSecretName: openbao-tls
      serviceActive:
        type: NodePort
      ingress:
        enabled: false
      ```

      To expose OpenBao on a load balancer instead, set `serviceActive.type` to `LoadBalancer`.

   1. Upgrade the release, as described in [Install OpenBao by using Helm](#install-openbao-by-using-helm).
   1. Get the port or address that the cluster exposes OpenBao on:

      ```shell
      kubectl --namespace openbao get service
      ```

1. Copy the CA certificate of the OpenBao listener to the GitLab host, for example to
   `/etc/gitlab/trusted-certs/cluster-ca.crt`.
1. Edit `/etc/gitlab/gitlab.rb` and add an entry for OpenBao. Replace the upstreams with the
   addresses that the cluster exposes OpenBao on:

   ```ruby
   nginx['component_proxy']['openbao'] = {
     'external_url' => 'https://openbao.example.com',
     'upstreams' => ['10.0.1.10:30200', '10.0.1.11:30200'],
     'upstream_ca_file' => '/etc/gitlab/trusted-certs/cluster-ca.crt'
   }
   ```

   If you use the [Let's Encrypt integration](https://docs.gitlab.com/omnibus/settings/ssl/#enable-the-lets-encrypt-integration),
   the OpenBao domain is added to the certificate. Otherwise, set `ssl_certificate` and
   `ssl_certificate_key` in the entry to the certificate files for the OpenBao domain.

1. Set `gitlab_rails['openbao']['url']` to the same URL as `external_url`, as described in
   [Configure GitLab](#configure-gitlab).
1. Reconfigure GitLab:

   ```shell
   sudo gitlab-ctl reconfigure
   ```

The entry accepts only the keys listed in
[Proxy traffic to advanced components](https://docs.gitlab.com/omnibus/settings/nginx/#proxy-traffic-to-advanced-components),
and `gitlab-ctl reconfigure` fails if the entry contains any other key. That page also explains
how to use host names for the upstreams, and how to terminate TLS at a load balancer in front of
the GitLab host.

To set values that apply to every component entry, use `nginx['component_proxy_defaults']`.
It accepts the same keys, except `external_url` and `upstreams`:

```ruby
nginx['component_proxy_defaults'] = {
  'protocol' => 'https',
  'upstream_ca_file' => '/etc/gitlab/trusted-certs/cluster-ca.crt'
}
```

For more information about NGINX and TLS in the Linux package, see
[NGINX settings](https://docs.gitlab.com/omnibus/settings/nginx/) and
[SSL configuration](https://docs.gitlab.com/omnibus/settings/ssl/).

## Verify the installation

To verify the installation:

1. Verify that OpenBao is reachable:

   ```shell
   curl "https://openbao.example.com/v1/sys/health"
   ```

   A successful response looks like:

   ```json
   {
     "initialized": true,
     "sealed": false,
     "standby": false,
     "version": "2.0.0"
   }
   ```

1. [Enable the GitLab Secrets Manager](../../ci/secrets/secrets_manager/_index.md#enable-gitlab-secrets-manager).

## Migrate from a colocated cluster

Plan for downtime of the GitLab Secrets Manager while you move the database.

Prerequisites:

- A Linux package instance that runs OpenBao in a Kubernetes cluster on the same host
  and uses the `oak` settings.

To migrate from a colocated cluster:

1. Set up a Kubernetes cluster outside your GitLab hosts that meets the
   [requirements](#requirements).
1. Create the OpenBao database, role, namespace, and database password secret, as described in
   [Provision the OpenBao PostgreSQL database](#provision-the-openbao-postgresql-database).
   Create the namespace and secret in the new cluster.
1. Stop OpenBao in the old cluster, then move the OpenBao database from the Linux package
   PostgreSQL to the external PostgreSQL instance. For example:

   ```shell
   # With kubectl configured for the old cluster
   kubectl --namespace openbao scale deployment openbao --replicas=0

   # On the GitLab host
   sudo -u gitlab-psql /opt/gitlab/embedded/bin/pg_dump -h /var/opt/gitlab/postgresql \
     -Fc -d openbao -f /tmp/openbao.dump
   /opt/gitlab/embedded/bin/pg_restore -h <POSTGRES_ADDRESS> -U openbao \
     -d openbao --no-owner /tmp/openbao.dump
   ```

   Keep the dump until you verify the new setup. The Linux package ships recent PostgreSQL tools.
   If the external instance runs an older major version, `pg_restore` can report errors for
   unknown configuration parameters, such as `transaction_timeout`. The data is still restored.
   To confirm, compare the row count of the `openbao_kv_store` table in both databases.
1. Copy the `openbao-static-unseal` secret from the `openbao` namespace of the old cluster to the
   `openbao` namespace of the new cluster. Without the same unseal key, OpenBao cannot decrypt the
   data in the database.

   ```shell
   # With kubectl configured for the old cluster
   kubectl --namespace openbao get secret openbao-static-unseal --output yaml \
     | kubectl label --local --filename - helm.sh/chart- app.kubernetes.io/version- --output yaml \
     > openbao-static-unseal.yaml

   # With kubectl configured for the new cluster
   kubectl create --filename openbao-static-unseal.yaml
   ```

   The copy keeps the Helm ownership labels and annotations of the secret, so the Helm chart
   adopts it when you install OpenBao. If you create the secret another way, `helm install` fails
   with `invalid ownership metadata`. The first command removes the chart version labels, which
   the chart sets when you install it. If they remain and the new cluster installs a different
   chart version, Helm 4 fails with a conflict on those labels. In the new cluster, install the
   release with the name `openbao` in the `openbao` namespace, as in the old cluster. Otherwise,
   the chart creates a new unseal key.

   The file contains the unseal key. Store it securely, and delete it after you verify the new setup.
1. Write your own Helm values file and install OpenBao in the new cluster, as described in
   [Install OpenBao by using Helm](#install-openbao-by-using-helm). You can use
   a copy of `/etc/gitlab/openbao-helm-values.yaml` as a starting point. Only `root` can read
   the file, so copy it with `sudo`. Replace the PostgreSQL host with the address of the external
   instance. Before the first install, add the settings for how the new cluster exposes OpenBao.
   The generated file has no `ingress` section, so the chart creates an Ingress for
   `openbao.example.com` by default. To route OpenBao through the GitLab host, use the values in
   [Route OpenBao through the GitLab host](#route-openbao-through-the-gitlab-host).

   > [!warning]
   > Copy `/etc/gitlab/openbao-helm-values.yaml` to another location before you change the `oak`
   > settings. When `oak['components']['openbao']` is removed, `gitlab-ctl reconfigure` deletes
   > this file.
1. In `/etc/gitlab/gitlab.rb`, remove the `oak['components']['openbao']` settings and add
   `gitlab_rails['openbao']`, as described in [Configure GitLab](#configure-gitlab):
   - Set `url` to the value of `oak['components']['openbao']['external_url']`. Keep the same URL.
     CI/CD jobs authenticate to OpenBao with a JWT whose audience is this URL, and the OpenBao
     authentication roles in the database you moved expect it. If the OpenBao URL must change, set
     `gitlab_rails['openbao']['jwt_audience']` to the previous URL.
   - Set `internal_url` to an OpenBao address in the new cluster that GitLab Rails and Sidekiq
     can reach, or leave it unset.
   - If you set `ssl_certificate` and `ssl_certificate_key` under
     `oak['components']['openbao']`, note the file paths. You use them in the next step.

   Remove the `oak['components']['openbao']` settings in this step. While they remain,
   `gitlab-ctl reconfigure` fails if `nginx['component_proxy']['openbao']` uses the same host.
1. [Expose OpenBao](#expose-openbao) from the new cluster, or route it through the GitLab host
   with `nginx['component_proxy']['openbao']`. In the component proxy entry, set
   `ssl_certificate` and `ssl_certificate_key` to the certificate files you noted in the previous
   step, if any. When you reconfigure GitLab at the end of that section, the `oak` OpenBao server
   block is removed. The remaining `oak` settings are removed in the next steps.

   If you set `nginx['custom_gitlab_server_config']`, the `oak` OpenBao server block also included
   that setting. The component proxy doesn't accept custom NGINX settings, so after you migrate,
   the setting applies only to the GitLab server block. If OpenBao requires those settings, expose
   OpenBao through the Ingress of the new cluster instead.
1. Remove every `oak[...]` setting from `/etc/gitlab/gitlab.rb`, including `oak['enable']` and
   `oak['network_address']`.
1. Remove the PostgreSQL and NGINX settings that you added only for the colocated cluster, such as
   the shared network IP in `postgresql['listen_address']`,
   `postgresql['trust_auth_cidr_addresses']`, `postgresql['md5_auth_cidr_addresses']`, and
   `nginx['listen_addresses']`.
1. [Apply configuration changes](#apply-configuration-changes), then restart PostgreSQL so that
   it stops listening on the shared network address. The restart briefly interrupts GitLab:

   ```shell
   sudo gitlab-ctl restart postgresql
   ```

1. [Verify the installation](#verify-the-installation).
1. Run a CI/CD job that reads a secret that existed before the migration. The health check alone
   doesn't prove that the data moved: with `initialize.enabled: true`, the Helm chart initializes
   an empty database, and OpenBao then reports as initialized and unsealed too.
1. Uninstall the Kubernetes distribution from your GitLab host.

   > [!warning]
   > After you uninstall the old cluster, you cannot roll back to it. Before you uninstall it,
   > keep a copy of the `openbao-static-unseal` secret and a backup of the OpenBao database
   > until you verify the new setup.

1. After you confirm that OpenBao works with the external database, drop the OpenBao database and
   role from the Linux package PostgreSQL.

## Security hardening

The following recommendations help you reduce risk when running OpenBao with the Linux package in production.
Most of the underlying controls depend on choices in your Kubernetes distribution and the
surrounding infrastructure, which GitLab does not manage.

For general GitLab hardening recommendations, see
[GitLab hardening recommendations](../../security/hardening.md).

### Encrypt traffic between components

Traffic between Rails, Sidekiq, OpenBao, and PostgreSQL travels between hosts. Unencrypted
traffic is exposed to anyone with access to the network.

Encrypt traffic between components, including the OpenBao connection to PostgreSQL, using either:

- Application-layer mTLS.
- TLS with load balancer offloading.
- A dedicated network-layer.

Encryption applies to traffic between Kubernetes pods, nodes, Linux package nodes, and the
PostgreSQL instance. Refer to your Kubernetes distribution, CNI, and database documentation for
the configuration steps that apply to your environment.

### Encrypt the Kubernetes datastore

The Kubernetes datastore (`etcd` for most distributions) stores Kubernetes `Secret` objects
without encryption by default. The OpenBao Helm chart stores the unseal key as a Kubernetes
`Secret`, so a compromise of the datastore exposes the key that grants access to the entire
OpenBao vault.

Enable encryption at rest for Kubernetes Secrets in your distribution. Alternatively,
configure OpenBao auto-unseal with a key management service (KMS) so that the unseal key
is not stored in a Kubernetes Secret. For chart options, see the
[OpenBao Helm chart documentation](https://docs.gitlab.com/charts/charts/openbao/).

### Restrict pod network access to PostgreSQL

The OpenBao PostgreSQL instance accepts TCP connections from the Kubernetes pod CIDR. Any pod
scheduled in that cluster, including workloads unrelated to OpenBao, can reach it. Only
application-layer controls, such as the PostgreSQL password, protect it from access by other pods.

To limit this exposure:

- If the cluster is shared with other workloads, use a CNI that enforces Kubernetes
  `NetworkPolicy`. Some distributions do not enforce `NetworkPolicy` by default, including k3s
  with its default CNI.
- Allow the smallest CIDR that covers OpenBao pods in your PostgreSQL and firewall configuration.

### Limit Kubernetes API server exposure

Several Kubernetes distributions bind the API server to `0.0.0.0` by default.
An exposed API server provides a direct path into the cluster and, by extension, to OpenBao.
Bind the API server to a private interface, and restrict reachability with firewall or
security group rules.
