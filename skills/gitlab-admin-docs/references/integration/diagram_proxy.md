# Diagram proxy

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/223314) in GitLab 18.10.

Use the diagram proxy to prevent browsers from sending diagram content to external services
like Kroki or PlantUML. GitLab fetches diagrams on the user's behalf and serves
them through a one-time URL that expires after use.

## Turn on the diagram proxy

Turn on the diagram proxy separately for the [Kroki](kroki.md) and
[PlantUML](plantuml.md) integrations. You can turn on the diagram proxy for Kroki, PlantUML, or both.

Prerequisites:

- Administrator access.

To turn on the diagram proxy:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand  or .
1. Select the  or
    checkbox.
1. Select .

## Redirects

The diagram proxy does not follow HTTP redirects from the diagram service.
If the service returns a redirect, the diagram does not load.

Set the Kroki or PlantUML URL to the address that serves the diagrams directly.
For example, if the service redirects `http://` to `https://`, use `https://` in the URL.
