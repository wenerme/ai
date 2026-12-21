---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review the account-scoped, domain-scoped, and resource-scoped roles available for Cloudflare account members.
title: Roles
image: https://developers.cloudflare.com/fundamentals/manage-members/roles/og.png?v=adf9a7f8fdfd1e4a
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/fundamentals/llms.txt
> Use this file to discover all available pages before exploring further.

# Roles

Whenever you [add a new member](https://developers.cloudflare.com/fundamentals/manage-members/manage/) to your account, you can assign policies to those users and make use of the available roles. Roles can only ever be assigned to their given scope and multiple roles can be assigned to a given policy.

## Organization-scoped roles

Organization-scoped roles apply to resources that are part of an Organization, and they do not delegate access to resources within child accounts.

| Role | Description |
| --- | --- |
| Organization Super Administrator | Can edit any setting and manage memberships on Organizations and sub-organizations. Super Administrators can revoke the access of other Super Administrators. |
| Organization Administrator | Can create and edit sub-organizations, edit any setting, and view memberships. |
| Organization Administrator Read Only | Read-only access to Organizations and memberships. |
| Organization Audit Logs | View Organization details and audit logs. |
| Organization Resource Sharing | Manage shares, recipients, and shared resources. |

### Account-scoped roles you can assign at Organization scope

These account-scoped roles can be assigned to Organization administrators to confer account-scoped permission to one or more accounts within an Organization at once.

| Role | Description |
| --- | --- |
| Super Administrator | Can edit any Cloudflare setting, make purchases, update billing, and manage memberships. Super Administrators can revoke the access of other Super Administrators. |
| Administrator | Can access the full account and edit subscriptions. Cannot manage memberships nor billing profile. |
| Administrator Read Only | Can access the full account in read only mode |
| Analytics | Can read Analytics. |
| Billing | Can edit the account's billing profile and subscriptions. |
| Billing Read | Can view billing profiles, subscriptions, usage data, invoices, entitlements, and rate plans. |
| Domain Administrator | Grants full access to zones in an account, as well as account-wide Firewall, Access, and Worker resources. Does not include domain registration. |
| Domain Administrator Read Only | Grants read-only access to zones in an account, and read-only access to account-wide Firewall, Access, and Worker resources. |
| Log Share | Can edit Log Share configuration. |
| Log Share Reader | Can read Enterprise Log Share. |
| Cloudflare Zero Trust | Can edit Cloudflare Zero Trust. |
| Cloudflare Zero Trust Read Only | Can access Cloudflare for Zero Trust read only mode. |
| Firewall | Can edit WAF, IP Firewall, and Zone Lockdown settings. |
| Workers Platform Admin | Can create, read, update, and delete all resources in the Workers Platform. |
| Workers Platform (Read-only) | Can read all resources in the Workers Platform. |

## Account-scoped roles

Account-scoped roles apply across an entire Cloudflare account, and through all domains in that account.

| Role | Description |
| --- | --- |
| Administrator | Can access the full account and edit subscriptions. Cannot manage members nor billing profile. |
| Super Administrator - All Privileges | Can edit any Cloudflare setting, make purchases, update billing, manage members, create account-owned API tokens, and manage all account-owned API tokens. Super Administrators can revoke the access of other Super Administrators. |
| Administrator Read Only | Can access the full account in read-only mode. |
| Analytics | Can read Analytics. |
| API Gateway | Grants full access to [API Gateway (including API Shield)](https://developers.cloudflare.com/api-shield/) for all domains in an account. |
| API Gateway Read | Grants read access to [API Gateway (including API Shield)](https://developers.cloudflare.com/api-shield/) for all domains in an account. |
| API Token Provisioning | Can create [account API tokens](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/). |
| Application Security Reports Read | Can read Application Security Reports. |
| Audit Logs Viewer | Can view [Audit Logs](https://developers.cloudflare.com/fundamentals/account/account-security/review-audit-logs/). |
| Bot Management (Account-Wide) | Can edit [Bot Management](https://developers.cloudflare.com/bots/plans/bm-subscription/) (including [Super Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/super-bot-fight-mode/)) configurations for all domains in account. |
| Billing | Can edit the account's [billing profile](https://developers.cloudflare.com/billing/get-started/create-billing-profile/) and subscriptions |
| Cache Purge | Can purge the edge cache and allows the reading of zone settings. |
| Cloudflare Access | Can edit [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/) and [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/). |
| Cloudflare CASB | Can edit [Cloudflare CASB](https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/). |
| Cloudflare CASB Read | Can read [Cloudflare CASB](https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/). |
| Cloudchamber Admin | Can manage Cloudchamber deployments. |
| Cloudchamber Admin Read Only | Can manage Cloudchamber deployments in read-only mode. |
| Cloudflare DEX | Can edit [Cloudflare DEX](https://developers.cloudflare.com/cloudflare-one/insights/dex/). |
| Cloudflare Gateway | Can edit [Cloudflare Gateway](https://developers.cloudflare.com/cloudflare-one/traffic-controls/) and read [Access](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/). |
| Cloudflare Images | Can access [Cloudflare Images](https://developers.cloudflare.com/images/) data. |
| Cloudflare R2 Admin | Can edit Cloudflare [R2](https://developers.cloudflare.com/r2/) buckets, objects, and associated configurations. |
| Cloudflare R2 Read | Can read Cloudflare [R2](https://developers.cloudflare.com/r2/) buckets, objects, and associated configurations. |
| Cloudflare Stream | Can edit [Cloudflare Stream](https://developers.cloudflare.com/stream/) media. |
| Cloudflare Zero Trust | Can edit [Cloudflare Zero Trust](https://developers.cloudflare.com/cloudflare-one/). Grants administrator access to all Zero Trust products including Access, Gateway, the Cloudflare One Client, Tunnel, Browser Isolation, CASB, DLP, DEX, and Email security. |
| Cloudflare Zero Trust Secure DNS Locations Write | Can view [Gateway DNS locations](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-endpoints/#secure-dns-locations) and create and edit [secure DNS locations](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-endpoints/#secure-dns-locations). |
| Cloudflare Zero Trust PII | Can access [Cloudflare Zero Trust](https://developers.cloudflare.com/cloudflare-one/) PII. |
| Cloudflare Zero Trust Read Only | Can access [Cloudflare Zero Trust](https://developers.cloudflare.com/cloudflare-one/) read only mode. |
| Cloudflare Zero Trust Reporting | Can access [Cloudflare Zero Trust](https://developers.cloudflare.com/cloudflare-one/) reporting data. |
| Zero Trust Account Lists Admin | Can create, edit, and delete all Gateway and Access [lists](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) in an account. |
| Zero Trust Account Lists Read | Can view all Gateway and Access [lists](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) in an account. |
| Zero Trust DNS Location Admin | Can create, edit, and delete all Gateway [DNS locations](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-endpoints/) in an account. |
| Zero Trust DNS Policies Admin | Can create, edit, delete, and reorder all Gateway [DNS policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/dns-policies/) in an account. |
| Zero Trust Egress Policies Admin | Can create, edit, delete, and reorder all Gateway [egress policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/egress-policies/) in an account. |
| Zero Trust Gateway Firewall Policies Admin | Can create, edit, delete, and reorder all Gateway firewall policies in an account, including [DNS](https://developers.cloudflare.com/cloudflare-one/traffic-controls/dns-policies/), [HTTP](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/), and [network](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) policies. |
| Zero Trust Gateway Policies Admin | Can create, edit, delete, and reorder all Gateway [traffic policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/) in an account. |
| Zero Trust Gateway Policies Read | Can view all Gateway [traffic policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/) in an account. |
| Zero Trust Gateway Read Only | Can view all Gateway resources in an account in read-only mode, including [traffic policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/), [lists](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/), and [DNS locations](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-endpoints/). |
| Zero Trust HTTP Policies Admin | Can create, edit, delete, and reorder all Gateway [HTTP policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/) in an account, including [isolation policies](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/). |
| Zero Trust Network Policies Admin | Can create, edit, delete, and reorder all Gateway [network policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) in an account. |
| Zero Trust Proxy Endpoints Admin | Can create, edit, and delete all Gateway [proxy endpoints](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy-endpoints/) in an account. |
| Zero Trust Resolver Policies Admin | Can create, edit, delete, and reorder all Gateway [resolver policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-policies/) in an account. |
| Connectivity Directory Admin | Can view, edit, create, and delete [Workers VPC Services](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/). Can also use [VPC Network bindings](https://developers.cloudflare.com/workers-vpc/configuration/vpc-networks/), including bindings to Cloudflare Tunnel and virtual networks. |
| Connectivity Directory Bind | Can read, list, and bind to [Workers VPC Services](https://developers.cloudflare.com/workers-vpc/), as well as read and list [Cloudflare Tunnels](https://developers.cloudflare.com/workers-vpc/configuration/tunnel/). |
| Connectivity Directory Read | Can view [Workers VPC Services](https://developers.cloudflare.com/workers-vpc/) and [Cloudflare Tunnels](https://developers.cloudflare.com/workers-vpc/configuration/tunnel/). |
| DNS | Can edit [DNS records](https://developers.cloudflare.com/dns/manage-dns-records/). |
| Email Configuration Admin | Grants administrator access to Email security. Cannot take actions on emails, or read emails. |
| Email Integration Admin | Grants read and write access to integrations only. |
| Email Security Analyst | Grants analyst access. Can take action on emails and read emails. |
| Email Security Read only | Grants read only access to all of Email security. |
| Email Security Reporting | Grants read access to Email security metrics. |
| Email Security Policy Admin | Grants read access to all settings, and write access to [allow policies](https://developers.cloudflare.com/cloudflare-one/email-security/policies/inbound/allow-policies/), [trusted domains](https://developers.cloudflare.com/cloudflare-one/email-security/policies/inbound/trusted-domains/), and [blocked senders](https://developers.cloudflare.com/cloudflare-one/email-security/policies/inbound/blocked-senders/) |
| Firewall | Can edit [WAF](https://developers.cloudflare.com/waf/), [IP Access rules](https://developers.cloudflare.com/waf/tools/ip-access-rules/), [Zone Lockdown](https://developers.cloudflare.com/waf/tools/zone-lockdown/) settings, [Cache Rules](https://developers.cloudflare.com/cache/how-to/cache-rules/), and [Cache Response Rules](https://developers.cloudflare.com/cache/how-to/cache-response-rules/). |
| HTTP Applications | Grants full access to HTTP Applications. |
| HTTP Applications Read | Grants read-only access to HTTP Applications. |
| Load Balancer | Can edit [Load Balancers](https://developers.cloudflare.com/load-balancing/), Pools, Origins, and Health Checks. |
| Load Balancing Account Read | Can read [Load Balancing](https://developers.cloudflare.com/load-balancing/) resources such as Load Balancers, Monitors, Monitor Groups, Pools, and Health Checks. |
| Log Share | Can edit [Log Share](https://developers.cloudflare.com/logs/) configuration. |
| Log Share Reader | Can read Enterprise [Log Share](https://developers.cloudflare.com/logs/). |
| Magic Network Monitoring | Can view and edit [Network Flow configuration](https://developers.cloudflare.com/network-flow/). |
| Magic Network Monitoring Admin | Can view, edit, create, and delete [Network Flow configuration](https://developers.cloudflare.com/network-flow/). |
| Magic Network Monitoring Read-Only | Can view [Network Flow configuration](https://developers.cloudflare.com/network-flow/). |
| Network Services Write (Magic) | Grants write access to network configurations for Magic services. Magic Tunnel health checks require the Analytics role for non-admin users. |
| Network Services Read (Magic) | Grants read access to network configurations for Magic services. Magic Tunnel health checks require the Analytics role for non-admin users. |
| Minimal Account Access | Can view account, and nothing else. |
| Page Shield | Grants write access to [client-side security](https://developers.cloudflare.com/client-side-security/) (formerly Page Shield) across the whole account. |
| Page Shield Read | Grants read access to [client-side security](https://developers.cloudflare.com/client-side-security/) (formerly Page Shield) across the whole account. |
| Realtime | Grants access to Realtime configuration excluding sensitive data. |
| Realtime Admin | Grants administrator access to Realtime configuration. |
| Hyperdrive Read only | Grants read access to [Hyperdrive](https://developers.cloudflare.com/hyperdrive/) database configuration. |
| Hyperdrive Admin | Grants write access to [Hyperdrive](https://developers.cloudflare.com/hyperdrive/) database configuration. |
| SSL/TLS, Caching, Performance, Page Rules, and Customization | Can edit most Cloudflare settings except for [DNS](https://developers.cloudflare.com/dns/) and [Firewall](https://developers.cloudflare.com/waf/). |
| Security Center Admin | Can view and manage [Security Insights](https://developers.cloudflare.com/security/security-insights/roles-and-permissions/), start on-demand scans, and turn automatic scans on or off. Does not grant permission to edit the underlying product configuration. |
| Security Center Read | Can view [Security Insights](https://developers.cloudflare.com/security/security-insights/roles-and-permissions/) and scan settings without changing findings or scans. |
| Secrets Store Admin | Can create, edit, duplicate, delete, and view secrets metadata. Can also [add a Secrets Store binding to a Worker](https://developers.cloudflare.com/secrets-store/integrations/workers/). |
| Secrets Store Deployer | Can view secrets metadata but cannot create, edit, duplicate, nor delete secrets. Can also [add a Secrets Store binding to a Worker](https://developers.cloudflare.com/secrets-store/integrations/workers/). |
| Secrets Store Reporter | Can view secrets metadata. Cannot perform any actions (create, edit, duplicate, delete secrets), nor add a Secrets Store binding to a Worker. |
| Brand Protection | Can access the Brand Protection feature on the API and Cloudflare dashboard. Brand Protection role also gives you access to the Investigate platform. |
| Cloudforce One Admin | Grants write access to [Cloudforce One](https://developers.cloudflare.com/security-center/cloudforce-one/). |
| Cloudforce One Read | Grants read access to [Cloudforce One](https://developers.cloudflare.com/security-center/cloudforce-one/), and cannot create and/or edit RFIs or PIRs. |
| Trust and Safety | Can access trust and safety related services. |
| Turnstile | Grants full access to [Turnstile](https://developers.cloudflare.com/turnstile/). |
| Turnstile Read | Grants read access to [Turnstile](https://developers.cloudflare.com/turnstile/). |
| Vectorize Admin | Can edit [Vectorize](https://developers.cloudflare.com/vectorize/) configurations. |
| Vectorize Read only | Can read [Vectorize](https://developers.cloudflare.com/vectorize/) configurations. |
| Waiting Room Admin | Can edit [Waiting Room](https://developers.cloudflare.com/waiting-room/) configuration. |
| Waiting Room Read | Can read [Waiting Room](https://developers.cloudflare.com/waiting-room/) configuration. |
| Workers Editor | Can use the [Workers Playground](https://developers.cloudflare.com/workers/playground/). |
| Workers Platform Admin | Grants edit and read access to all products typically used as part of Cloudflare's Developer Platform, including [Workers](https://developers.cloudflare.com/workers/), [Pages](https://developers.cloudflare.com/pages/), [Durable Objects](https://developers.cloudflare.com/durable-objects/), [KV](https://developers.cloudflare.com/kv/), [R2](https://developers.cloudflare.com/r2/), Zones, [Zone Analytics](https://developers.cloudflare.com/analytics/account-and-zone-analytics/zone-analytics/) and [Page Rules](https://developers.cloudflare.com/rules/). Cloudflare may add additional read-only permissions to this role as new products are introduced. |
| Workers Platform (Read-only) | Grants read-only access to all products typically used as part of Cloudflare's Developer Platform, including [Workers](https://developers.cloudflare.com/workers/), [Pages](https://developers.cloudflare.com/pages/), [Durable Objects](https://developers.cloudflare.com/durable-objects/), [KV](https://developers.cloudflare.com/kv/), [R2](https://developers.cloudflare.com/r2/), Zones, [Zone Analytics](https://developers.cloudflare.com/analytics/account-and-zone-analytics/zone-analytics/) and [Page Rules](https://developers.cloudflare.com/rules/). Cloudflare may add additional read-only permissions to this role as new products are introduced. |
| Connectivity Directory Read | Can view [Workers VPC Services](https://developers.cloudflare.com/workers-vpc/) and [Cloudflare Tunnels](https://developers.cloudflare.com/workers-vpc/configuration/tunnel/). |
| Connectivity Directory Bind | Can read, list, and bind to [Workers VPC Services](https://developers.cloudflare.com/workers-vpc/), as well as read and list [Cloudflare Tunnels](https://developers.cloudflare.com/workers-vpc/configuration/tunnel/). |
| Connectivity Directory Admin | Can view, edit, create, and delete [Workers VPC Services](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/). Can also use [VPC Network bindings](https://developers.cloudflare.com/workers-vpc/configuration/vpc-networks/), including bindings to Cloudflare Tunnel and virtual networks. |
| Zaraz Admin | Can edit and publish [Zaraz](https://developers.cloudflare.com/zaraz/) configuration. |
| Zaraz Edit | Can edit [Zaraz](https://developers.cloudflare.com/zaraz/) configuration. |
| Zaraz Read only | Can read [Zaraz](https://developers.cloudflare.com/zaraz/) configuration. |
| Zone Versioning (Account-Wide) | Can view and edit [Zone Versioning](https://developers.cloudflare.com/version-management/) for all domains in account. |
| Zone Versioning Read (Account-Wide) | Can view [Zone Versioning](https://developers.cloudflare.com/version-management/) for all domains in account. |

## Domain-scoped roles

Domain-scoped roles apply for a given domain within an account.

| Role | Description |
| --- | --- |
| AI Crawl Control Read Only | Can read [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/) and metrics. This role also grants read access to the underlying products AI Crawl Control depends on (analytics, DNS, firewall, and bot management), which makes additional zone pages visible in the dashboard, including the zone Overview, Analytics, and Security Analytics. |
| Bot Management | Can edit [Bot Management](https://developers.cloudflare.com/bots/plans/bm-subscription/) (including [Super Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/super-bot-fight-mode/)) configurations. |
| Cache Domain Purge | Grants access to [purge the edge cache](https://developers.cloudflare.com/cache/how-to/purge-cache/) for a specific domain and allows the reading of zone settings. |
| Domain Administrator | Grants full access to domains in an account (including [Regional Services](https://developers.cloudflare.com/data-localization/regional-services/) configurations), and read-only access to account-wide [Firewall](https://developers.cloudflare.com/waf/account/managed-rulesets/deploy-dashboard/), [Access](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/), and [Worker](https://developers.cloudflare.com/workers/) resources. |
| Domain Administrator Read Only | Grants read-only access to domains in an account, as well as account-wide [Firewall](https://developers.cloudflare.com/waf/account/managed-rulesets/deploy-dashboard/), [Access](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/), and [Worker](https://developers.cloudflare.com/workers/) resources. This role does not currently include read access to [Regional Services](https://developers.cloudflare.com/data-localization/regional-services/) configurations. |
| Domain API Gateway | Grants full access to API Gateway (including [API Shield](https://developers.cloudflare.com/api-shield/)). |
| Domain API Gateway Read | Grants read access to API Gateway (including [API Shield](https://developers.cloudflare.com/api-shield/)). |
| Domain DNS | Grants access to edit [DNS settings](https://developers.cloudflare.com/dns/) for domains in an account. |
| Domain Page Shield | Grants write access to [client-side security](https://developers.cloudflare.com/client-side-security/) for domains in an account. |
| Domain Page Shield Read | Grants read access to [client-side security](https://developers.cloudflare.com/client-side-security/) for domains in an account. |
| Domain Waiting Room Admin | Can edit [waiting rooms](https://developers.cloudflare.com/waiting-room/) configuration. |
| Domain Waiting Room Read | Can read [waiting rooms](https://developers.cloudflare.com/waiting-room/) configuration. |
| Zone Versioning | Grants full access to [Zone Versioning](https://developers.cloudflare.com/version-management/). |
| Zone Versioning Read | Grants read-only access to [Zone Versioning](https://developers.cloudflare.com/version-management/). |

## Resource-scoped roles

Resource-scoped roles apply for a specific resource within an account.

Note

Resource-scoped roles are currently in Beta.

| Role | Description |
| --- | --- |
| Cloudflare Access App Admin | Can edit a specific [Access application](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/) in an account. |
| Cloudflare Access Identity Provider Admin | Can edit a specific [Cloudflare One identity provider (IdP)](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/) in an account. |
| Cloudflare Access Policy Admin | Can edit a specific [Access policy](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/) in an account. |
| Cloudflare Access Service Token Admin | Can edit a specific [Access service token](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/) in an account. |
| Access for Infrastructure Target Admin | Can edit a specific [Access for Infrastructure target](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/) in an account. |
| Individual Gateway lists | Scopes permissions to a specific Gateway [list](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/). Refer to [Granular permissions for Gateway](https://developers.cloudflare.com/cloudflare-one/traffic-controls/granular-permissions/) for details. |
| Individual Gateway policies | Scopes permissions to a specific Gateway [traffic policy](https://developers.cloudflare.com/cloudflare-one/traffic-controls/) (DNS, HTTP, network, resolver, or egress). Refer to [Granular permissions for Gateway](https://developers.cloudflare.com/cloudflare-one/traffic-controls/granular-permissions/) for details. |
| Individual Cloudflare Tunnel instances | Scopes permissions to a specific [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/) instance. Refer to [Granular permissions for Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/granular-permissions/) for details. |
| Individual Cloudflare Mesh nodes | Scopes permissions to a specific [Cloudflare Mesh](https://developers.cloudflare.com/mesh/) node. Refer to [Granular permissions for Cloudflare Tunnel and Cloudflare Mesh](https://developers.cloudflare.com/cloudflare-one/networks/connectors/granular-permissions/) for details. |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/fundamentals/manage-members/roles/#page","headline":"Roles","description":"Review the account-scoped, domain-scoped, and resource-scoped roles available for Cloudflare account members.","url":"https://developers.cloudflare.com/fundamentals/manage-members/roles/","inLanguage":"en","image":"https://developers.cloudflare.com/fundamentals/manage-members/roles/og.png?v=adf9a7f8fdfd1e4a","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
