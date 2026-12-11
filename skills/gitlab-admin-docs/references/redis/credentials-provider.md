# Authenticate to Redis with a rotating token

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed
- Status: Experiment

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/479281) as an [experiment](../../policy/development_stages_support.md#experiment) in GitLab 19.7.

You can authenticate to a managed Redis with a short-lived, rotating token
instead of a static password. GitLab fetches the token, uses it as the Redis
`AUTH` password, and refreshes it automatically on long-lived connections before
it expires.

## Supported configurations

The credentials provider supports:

- Linux package and Helm chart installations.
- Azure Managed Redis, with the `azure` provider (Microsoft Entra).
- The `NoCluster` clustering policy for every Redis instance, and the `EnterpriseCluster`
  policy for the `cache` instance. For details, see
  [Azure Managed Redis clustering policies](#azure-managed-redis-clustering-policies).

The credentials provider doesn't support:

- [Redis Sentinel](replication_and_failover.md). Entra-capable Azure Redis is
  reached through a single endpoint, so point the Redis URL at the managed
  endpoint instead of configuring Sentinel.
- The `OSSCluster` clustering policy.

## Prerequisites

- The connection must use TLS (`rediss://`). The token is a bearer credential, so
  it must not be sent over a plaintext connection. GitLab rejects a credentials
  provider that is configured without TLS.
- An [identity](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview)
  that GitLab can get tokens for. The identity is supplied by the environment, not
  by GitLab configuration:
  - On an Azure virtual machine with a system-assigned managed identity, no
    additional configuration is needed. GitLab requests tokens from the instance
    metadata service (IMDS), which returns the system-assigned identity's token.
  - To use a user-assigned managed identity instead, or to pick one when the
    host has several, see [Select an identity](#select-an-identity).
  - On Kubernetes with [Azure Workload Identity](https://azure.github.io/azure-workload-identity/docs/),
    the pod signs in as a managed identity through a federated credential on its
    service account. The Workload Identity webhook injects the `AZURE_CLIENT_ID`,
    `AZURE_TENANT_ID`, and `AZURE_FEDERATED_TOKEN_FILE` environment variables into
    the pod. The Helm chart steps are in
    [Configure the credentials provider](#configure-the-credentials-provider).
- The identity must be granted access to the Redis instance. For
  Azure Managed Redis, assign it a [data access policy](https://learn.microsoft.com/en-us/azure/redis/entra-for-authentication).
- The Redis `AUTH` username must be the identity's object (principal) ID. The object
  ID is different from the client ID used in `AZURE_CLIENT_ID`.

## Configure the credentials provider

The credentials provider applies to the Rails services (Puma and Sidekiq),
`mail_room`, GitLab Exporter, Workhorse, and KAS. `mail_room` uses the settings of
the `queues` Redis instance when it is configured.

To authenticate every GitLab Redis connection with a rotating token:

### Linux package (Omnibus)

1. Edit `/etc/gitlab/gitlab.rb`:

   ```ruby
   # Use an external managed Redis
   redis['enable'] = false
   gitlab_rails['redis_host'] = '<cluster>.<region>.redis.azure.net'
   gitlab_rails['redis_port'] = 10000
   gitlab_rails['redis_ssl'] = true

   # Authenticate with a rotating Microsoft Entra token
   gitlab_rails['redis_username'] = '<identity-object-id>'
   gitlab_rails['redis_credentials_provider'] = {
     'provider' => 'azure',
     'resource' => 'https://redis.azure.com',         # used by Rails, mail_room, and GitLab Exporter
     'scope' => 'https://redis.azure.com/.default'     # used by Workhorse and KAS
   }
   ```

   `resource` and `scope` are optional and default to the values shown. The
   `redis_username` value (the identity object ID) is used as the `AUTH` username
   and is kept out of the Redis URL.

1. Reconfigure GitLab:

   ```shell
   sudo gitlab-ctl reconfigure
   ```

### Helm chart (Kubernetes)

1. Federate the identity to the Kubernetes service account that the GitLab pods
   use, and annotate the service account with
   `azure.workload.identity/client-id: <identity-client-id>`.
1. Edit your values file:

   ```yaml
   global:
     pod:
       labels:
         azure.workload.identity/use: "true"
     redis:
       host: <cluster>.<region>.redis.azure.net
       port: 10000
       scheme: rediss
       user: <identity-object-id>
       credentialsProvider:
         enabled: true
         provider: azure
         resource: https://redis.azure.com
         scope: https://redis.azure.com/.default
   ```

   The `azure.workload.identity/use` label lets the Workload Identity webhook
   inject the identity into every Redis-connected pod. The chart doesn't render
   or mount a static Redis password for an instance that uses the provider.

1. Upgrade the release:

   ```shell
   helm upgrade <release> gitlab/gitlab -f values.yaml
   ```

For all options, see
[Redis credentials provider](https://docs.gitlab.com/charts/charts/globals/#redis-credentials-provider).

If you also set a static password for an instance that uses the credentials provider,
GitLab ignores the password and authenticates with the token.

### Select an identity

By default, GitLab uses the identity that the environment provides, which is
also what object storage uses. To use a different identity for Redis, for
example one for object storage and one for Redis:

### Linux package (Omnibus)

On an Azure virtual machine with more than one managed identity, set `object_id`
or `client_id` to the identity to use for Redis:

```ruby
gitlab_rails['redis_credentials_provider'] = {
  'provider' => 'azure',
  'resource' => 'https://redis.azure.com',
  'scope' => 'https://redis.azure.com/.default',
  'object_id' => '<identity-object-id>'
}
```

Set only one of `object_id` and `client_id`. How each component picks the
identity:

- Rails, `mail_room`, and GitLab Exporter use `object_id` or `client_id` from the
  provider settings. Without either, they use the `AZURE_CLIENT_ID` environment
  variable.
- Workhorse and KAS use `client_id` or `object_id` from the provider settings. If
  neither is set, they use `redis_username` as the object ID.

To set `AZURE_CLIENT_ID` for the Rails services and `mail_room`, use `gitlab_rails['env']`.
GitLab Exporter inherits any `AZURE_*` variables from `gitlab_rails['env']`. To
use a different value for GitLab Exporter, set it in `gitlab_exporter['env']`.

### Helm chart (Kubernetes)

1. Federate both identities to the service account that the GitLab pods use.
1. Annotate the service account with the object storage identity's client ID.
   Pods get it as `AZURE_CLIENT_ID`.
1. Set `clientId` to the Redis identity's client ID:

   ```yaml
   global:
     redis:
       credentialsProvider:
         enabled: true
         clientId: <redis-identity-client-id>
   ```

Every component, including Workhorse and KAS, then uses the Redis identity for
Redis.

Don't use `objectId` or `azure.authType: managed_identity` on Kubernetes. Both get
tokens from the node's instance metadata service, which returns the node's
identity, not the pod's.

### Configure a single instance

You can authenticate [a specific Redis instance](replication_and_failover.md#running-multiple-redis-clusters)
with a token while leaving the others on a static password. For example, when only some
instances run on Azure Managed Redis, or when you move instances to token authentication
one at a time.

### Linux package (Omnibus)

Set the provider on that instance only and leave the global setting unset:

```ruby
gitlab_rails['redis_cache_instance'] = 'rediss://<cache-host>.<region>.redis.azure.net:10000'
gitlab_rails['redis_cache_username'] = '<identity-object-id>'
gitlab_rails['redis_cache_ssl'] = true
gitlab_rails['redis_cache_credentials_provider'] = {
  'provider' => 'azure',
  'resource' => 'https://redis.azure.com'
}
```

When a global `redis_credentials_provider` is set, it applies to every instance.
To turn it off for one instance, set that instance's provider to `false`:

```ruby
gitlab_rails['redis_queues_credentials_provider'] = false
```

Workhorse connects to the `workhorse` instance, or to the `shared_state` instance if
no `workhorse` instance is configured. It uses that instance's provider setting.
KAS and GitLab Exporter connect to the default instance and use the global setting.

### Helm chart (Kubernetes)

Set `credentialsProvider` on that instance only and leave the global setting unset:

```yaml
global:
  redis:
    cache:
      host: <cache-host>.<region>.redis.azure.net
      port: 10000
      scheme: rediss
      user: <identity-object-id>
      credentialsProvider:
        enabled: true
```

When a global `credentialsProvider` is set, it applies to every instance. To turn
it off for one instance, set `credentialsProvider.enabled: false` on that instance.

Workhorse uses `global.redis.workhorse` if it is set. KAS uses `global.redis.kas`,
or `global.redis.sharedState` if `kas` isn't set. `mail_room` and GitLab Exporter
use `global.redis.queues` if it is set.

### Override the settings for Workhorse or KAS

Workhorse and KAS inherit the credentials provider settings. You can give one of them
different settings, for example to use another identity or another way to get the token.

Workhorse and KAS also accept an auth type, which sets how they get the token:

- `managed_identity`: Use the managed identity from IMDS. The default for the Linux package.
- `default`: Use the Azure default credential chain, which tries environment
  variables, Azure Workload Identity, and then managed identity. The default for the
  Helm chart.

### Linux package (Omnibus)

Set `gitlab_workhorse['redis_credentials_provider']` or
`gitlab_kas['redis_credentials_provider']`. To turn the provider off for that
component, set it to `false`.

If KAS uses its own Redis, set with `gitlab_kas['redis_host']` or
`gitlab_kas['redis_socket']`, it doesn't inherit any Redis settings. Set
`gitlab_kas['redis_credentials_provider']`, `gitlab_kas['redis_username']`, and
`gitlab_kas['redis_ssl']` for it too.

For example, to have Workhorse get its token through the Azure default credential chain:

```ruby
gitlab_workhorse['redis_credentials_provider'] = {
  'provider' => 'azure',
  'auth_type' => 'default',
  'scope' => 'https://redis.azure.com/.default'
}
```

### Helm chart (Kubernetes)

Configure a separate `global.redis.workhorse` or `global.redis.kas` instance with its
own `credentialsProvider`. The instance's block replaces the global one, so repeat
every setting it needs. For example:

```yaml
global:
  redis:
    kas:
      host: <kas-host>.<region>.redis.azure.net
      port: 10000
      scheme: rediss
      user: <identity-object-id>
      credentialsProvider:
        enabled: true
        provider: azure
        clientId: <identity-client-id>
```

The auth type is set with `credentialsProvider.azure.authType`. On Kubernetes, leave it
empty, because `managed_identity` returns the node's identity, not the pod's.

## Azure Managed Redis clustering policies

Azure Managed Redis databases have a clustering policy that determines how
GitLab connects. Set it when you create the database (it cannot be changed
later).

| Policy             | Supported | How GitLab connects |
|--------------------|-----------|---------------------|
| `NoCluster`        | Yes       | A single, non-sharded endpoint. Use this policy for every instance other than `cache`. |
| `EnterpriseCluster`| `cache` only | A single proxied endpoint. Azure routes across shards, so GitLab connects as an ordinary client and no Redis Cluster configuration is required. The proxy rejects cross-slot `MULTI` transactions, which other instances use. |
| `OSSCluster`       | No        | The client-side Redis Cluster protocol. Not supported with the credentials provider yet. See [issue 638297](https://gitlab.com/gitlab-org/gitlab/-/work_items/638297). |

> [!warning]
> Azure Managed Redis can default a new database to the `OSSCluster` policy. Create
> each database with an explicit policy. Use `--clustering-policy NoCluster` for
> every instance except `cache`. For example, Sidekiq uses cross-slot `MULTI`
> transactions on the `queues` instance, so with `EnterpriseCluster` Sidekiq
> can't register and no CI/CD pipelines run.
> To use a sharded `cache` instance, create its database with
> `--clustering-policy EnterpriseCluster`.

## Verify

Run the `gitlab:app:check` Rake task and find the `Redis instances` section. It
checks every Redis instance that Rails uses, once for each unique connection. Each
line shows the Redis version and the user that authenticated. For an instance that
uses the credentials provider, the user is the identity's object ID:

```plaintext
Redis instances ...
All instances ... OK (Redis <version>, as <identity-object-id>)
```

An instance that fails to authenticate shows `FAIL` with an error such as
`WRONGPASS` instead.

Workhorse, KAS, `mail_room`, and GitLab Exporter connect to Redis separately, so
also check their logs for `WRONGPASS` or `NOAUTH`. A match means a component failed
to authenticate. No match doesn't prove success, because a component can also fail
to get a token or skip Redis entirely. Check the same logs for token and Redis
connection errors too.

### Linux package (Omnibus)

1. Check the Rails instances:

   ```shell
   sudo gitlab-rake gitlab:app:check
   ```

1. Check the Workhorse, KAS, `mail_room`, and GitLab Exporter logs:

   ```shell
   sudo grep -E "WRONGPASS|NOAUTH" /var/log/gitlab/gitlab-workhorse/current \
     /var/log/gitlab/gitlab-kas/current /var/log/gitlab/mailroom/current \
     /var/log/gitlab/gitlab-exporter/current
   ```

### Helm chart (Kubernetes)

1. Check the Rails instances from the Toolbox pod:

   ```shell
   kubectl exec <toolbox-pod> -it -c toolbox -- gitlab-rake gitlab:app:check
   ```

1. Check the Workhorse, KAS, `mail_room`, and GitLab Exporter logs in every pod:

   ```shell
   kubectl logs -l app=webservice -c gitlab-workhorse --tail=-1 --prefix | grep -E "WRONGPASS|NOAUTH"
   kubectl logs -l app=kas --tail=-1 --prefix | grep -E "WRONGPASS|NOAUTH"
   kubectl logs -l app=mailroom --tail=-1 --prefix | grep -E "WRONGPASS|NOAUTH"
   kubectl logs -l app=gitlab-exporter --tail=-1 --prefix | grep -E "WRONGPASS|NOAUTH"
   ```
