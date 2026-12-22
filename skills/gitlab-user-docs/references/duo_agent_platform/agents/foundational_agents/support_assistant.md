# Support Assistant

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated, GitLab Dedicated for Government

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/237380) as a [beta](../../../../policy/development_stages_support.md#beta) in GitLab 19.2.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279807) in GitLab 19.8.
- [Changed](https://gitlab.com/gitlab-org/customers-gitlab-com/-/work_items/20090) to usage-based billing in GitLab 19.8.

The Support Assistant is a specialized agent that helps you:

- Diagnose a GitLab product problem when you are not sure where to start.
- Find the troubleshooting documentation for a specific feature area.
- Check whether the problem is a known issue.
- Prepare a support ticket with the relevant diagnostic information when you need to escalate to a human.

The Support Assistant helps diagnose GitLab problems. For other issues,
the Support Assistant tries to point you to the correct team.

For more information on the Support Assistant, see the [agent configuration files](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/tree/main/duo_workflow_service/agent_platform/v1/flows/configs/support_assistant).

## Use the Support Assistant

Prerequisites:

- [Turn on foundational agents](_index.md#turn-foundational-agents-on-or-off).

To use the Support Assistant:

1. In the top bar, select **Search or go to** and find your project.
1. In the GitLab Duo sidebar, select **New GitLab Duo Chat**
   ().
1. From the dropdown list, select **Support Assistant**.

   A Chat conversation opens in the GitLab Duo sidebar on the right side of your screen.
1. Describe your GitLab problem in your own words, then answer the follow-up
   questions as the agent diagnoses the cause. To get the best results from
   your request:

   - Lead with the symptom and the impact. For example:

     > Builds have been failing since this morning and are blocking all merges

     This request gives more to work with than:

     > CI is broken

   - Include the exact error message (with any secrets redacted) and the error
     code, if there is one.
   - Say what you have already tried, so the agent does not suggest the same
     thing again.
   - Mention your environment early: GitLab.com SaaS, GitLab Self-Managed (and
     the install type, such as Linux package or Helm chart), or GitLab
     Dedicated, plus the version.
   - Flag urgency. If it is a production outage, say so, and the agent moves
     straight to preparing an urgent ticket.
   - Keep to one problem per conversation, so the diagnosis stays focused.

### Example prompts

- > My pipeline keeps failing intermittently with no clear error. Where do I start?
- > Dependency scanning isn't reporting any vulnerabilities for my project.
- > I'm getting 403 errors when calling the API with a personal access token.
- > Our Geo secondary is way behind the primary. Is this a known issue?
- > I need to open a support ticket for slow Gitaly performance. What should I include?
- > Which diagnostic archive should I collect for a Helm-based GitLab Self-Managed install?

## GitLab Support knowledge base search

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268540) in GitLab 19.7.

The Support Assistant can search the [GitLab Support knowledge base](https://support.gitlab.com)
for known issues and workarounds.

For each search, the GitLab Duo Agent Platform service sends only the search terms to `support.gitlab.com`.
The agent writes the search terms from your conversation, so the terms can include details you shared.
The service does not send your conversation, your user account, or details about your GitLab instance.

If you use the GitLab-hosted AI Gateway, the GitLab Support knowledge base search is on.
To turn off the search, [turn off the Support Assistant](_index.md#turn-foundational-agents-on-or-off).

You cannot create [tool governance](../../../ai-governance/tool-governance.md) rules for the GitLab Support knowledge base search.

### Turn knowledge base search on or off for a self-hosted AI Gateway

If you [self-host the AI Gateway](../../../../install/install_ai_gateway.md),
the GitLab Support knowledge base search is off by default.

Prerequisites:

- AI Gateway 19.7 or later.
- Outbound HTTPS access from the GitLab Duo Agent Platform service to `support.gitlab.com`.

To turn on GitLab Support knowledge base search:

1. For the GitLab Duo Agent Platform service, set the environment variable
   `AIGW_SUPPORT_KB_SEARCH__ENABLED` to `true`.
1. Restart the GitLab Duo Agent Platform service.

To turn off GitLab Support knowledge base search:

1. Remove the `AIGW_SUPPORT_KB_SEARCH__ENABLED` variable or set it to `false`.
1. Restart the GitLab Duo Agent Platform service.
