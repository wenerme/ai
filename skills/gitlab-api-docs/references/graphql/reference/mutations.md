# GraphQL API Mutations

Operations that create, update, or delete data through the GitLab GraphQL API.

Mutations are the top-level entry points for creating, updating, and deleting data in the
[GitLab GraphQL API](../_index.md). For an introduction, see
[Mutations](../getting_started.md#mutations).

> [!warning]
> Deprecated items are planned to be removed in a
> future release. For more information, see the GitLab
> [deprecation process](../_index.md#deprecation-and-removal-process).

## Calling a mutation

You call a mutation with one argument, `input`. You put the mutation's arguments inside `input`,
and then request the fields you want returned:

```graphql
mutation($id: NoteableID!, $body: String!) {
  # Arguments go inside `input`.
  createNote(input: { noteableId: $id, body: $body }) {
    # Request the fields you want returned.
    note {
      id
      body
    }
    errors
  }
}
```

Each mutation lists:

- **Input type**: The type of `input`. You need it when you pass all of the arguments as one
  variable, for example `mutation($input: CreateNoteInput!) { createNote(input: $input) { errors } }`.
- **Arguments**: What you can put inside `input`. An argument whose type ends in `!` is required,
  unless it has a default value.
- **Fields**: What you can request in the result. Every mutation returns `errors`, a list of
  error messages. Always request `errors` so you can see why a mutation failed.

### `clientMutationId` {.no_toc}

Every mutation also accepts an optional `clientMutationId` argument of type `String`, and returns
the same value in its result. Use it to match each response to its request. It works the same way
for every mutation, so it is not listed with each mutation's arguments and fields.

## `achievementsAward`

**Input type:** `AchievementsAwardInput`

### `achievementsAward` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `achievementId` | [`AchievementsAchievementID!`](scalars.md#achievementsachievementid) | Global ID of the achievement being awarded. |
| `awardMessage` | [`String`](scalars.md#string) | Message to associate with the awarded achievement. |
| `userId` | [`UserID!`](scalars.md#userid) | Global ID of the user being awarded the achievement. |

### `achievementsAward` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userAchievement` | [`UserAchievement`](objects.md#userachievement) | Achievement award. |

## `achievementsCreate`

**Input type:** `AchievementsCreateInput`

### `achievementsCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `avatar` | [`Upload`](scalars.md#upload) | Avatar for the achievement. |
| `description` | [`String`](scalars.md#string) | Description of or notes for the achievement. |
| `name` | [`String!`](scalars.md#string) | Name for the achievement. |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | Namespace for the achievement. |

### `achievementsCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `achievement` | [`Achievement`](objects.md#achievement) | Achievement created. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `achievementsDelete`

**Input type:** `AchievementsDeleteInput`

### `achievementsDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `achievementId` | [`AchievementsAchievementID!`](scalars.md#achievementsachievementid) | Global ID of the achievement being deleted. |

### `achievementsDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `achievement` | [`Achievement`](objects.md#achievement) | Achievement. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `achievementsRevoke`

**Input type:** `AchievementsRevokeInput`

### `achievementsRevoke` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `userAchievementId` | [`AchievementsUserAchievementID!`](scalars.md#achievementsuserachievementid) | Global ID of the user achievement being revoked. |

### `achievementsRevoke` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userAchievement` | [`UserAchievement`](objects.md#userachievement) | Achievement award. |

## `achievementsUpdate`

**Input type:** `AchievementsUpdateInput`

### `achievementsUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `achievementId` | [`AchievementsAchievementID!`](scalars.md#achievementsachievementid) | Global ID of the achievement being updated. |
| `avatar` | [`Upload`](scalars.md#upload) | Avatar for the achievement. |
| `description` | [`String`](scalars.md#string) | Description of or notes for the achievement. |
| `name` | [`String`](scalars.md#string) | Name for the achievement. |

### `achievementsUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `achievement` | [`Achievement`](objects.md#achievement) | Achievement. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `addProjectToSecurityDashboard`

**Input type:** `AddProjectToSecurityDashboardInput`

### `addProjectToSecurityDashboard` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ProjectID!`](scalars.md#projectid) | ID of the project to be added to Instance Security Dashboard. |

### `addProjectToSecurityDashboard` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `project` | [`Project`](objects.md#project) | Project that was added to the Instance Security Dashboard. |

## `adminClearDuoAvailability`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Clears an admin-locked GitLab Duo availability override from a group.

**Input type:** `AdminClearDuoAvailabilityInput`

### `adminClearDuoAvailability` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupId` | [`GroupID!`](scalars.md#groupid) | Group to clear the GitLab Duo availability override from. |

### `adminClearDuoAvailability` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `adminLocked` | [`Boolean`](scalars.md#boolean) | Whether the group has an admin-locked GitLab Duo availability override. |
| `availability` | [`DuoAvailability`](enums.md#duoavailability) | Resolved GitLab Duo availability for the group after the override is cleared. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `adminRolesLdapSync`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.0.

**Input type:** `AdminRolesLdapSyncInput`

### `adminRolesLdapSync` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]`](scalars.md#string) | Errors encountered during operation. |
| `success` | [`Boolean`](scalars.md#boolean) | Whether the sync was successfully enqueued. |

## `adminSetDuoAvailability`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Sets an admin-locked GitLab Duo availability override on a group.

**Input type:** `AdminSetDuoAvailabilityInput`

### `adminSetDuoAvailability` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `availability` | [`DuoAvailability!`](enums.md#duoavailability) | GitLab Duo availability state to lock on the group. |  |
| `clearDescendants` | [`Boolean`](scalars.md#boolean) | Clear conflicting admin-locked overrides on descendant groups instead of rejecting. | `false` |
| `groupId` | [`GroupID!`](scalars.md#groupid) | Group to set the GitLab Duo availability override on. |  |

### `adminSetDuoAvailability` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `adminLocked` | [`Boolean`](scalars.md#boolean) | Whether the group has an admin-locked GitLab Duo availability override. |
| `affectedAdminLockedDescendants` | [`AdminDuoAvailabilityLockedAncestorConnection`](objects.md#adminduoavailabilitylockedancestorconnection) | Descendant groups with admin-locked overrides that must be cleared before this override can be applied. Present only when `clearDescendants` was false; the override was not applied. This field is a [connection](objects.md#connections-and-pagination) and accepts the four standard pagination arguments: `before`, `after`, `first`, `last`. |
| `availability` | [`DuoAvailability`](enums.md#duoavailability) | Resolved GitLab Duo availability for the group after the mutation. |
| `conflictingAncestor` | [`AdminDuoAvailabilityLockedAncestor`](objects.md#adminduoavailabilitylockedancestor) | Ancestor group whose admin lock blocked the mutation, if any. When present, the override was not applied. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `adminSidekiqQueuesDeleteJobs`

**Input type:** `AdminSidekiqQueuesDeleteJobsInput`

### `adminSidekiqQueuesDeleteJobs` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiResource` | [`String`](scalars.md#string) | Delete jobs matching ai_resource in the context metadata. |
| `artifactSize` | [`String`](scalars.md#string) | Delete jobs matching artifact_size in the context metadata. |
| `artifactUsedCdn` | [`String`](scalars.md#string) | Delete jobs matching artifact_used_cdn in the context metadata. |
| `artifactsDependenciesCount` | [`String`](scalars.md#string) | Delete jobs matching artifacts_dependencies_count in the context metadata. |
| `artifactsDependenciesSize` | [`String`](scalars.md#string) | Delete jobs matching artifacts_dependencies_size in the context metadata. |
| `bulkImportEntityId` | [`String`](scalars.md#string) | Delete jobs matching bulk_import_entity_id in the context metadata. |
| `callerId` | [`String`](scalars.md#string) | Delete jobs matching caller_id in the context metadata. |
| `clientId` | [`String`](scalars.md#string) | Delete jobs matching client_id in the context metadata. |
| `clientName` | [`String`](scalars.md#string) | Delete jobs matching client_name in the context metadata. |
| `clientType` | [`String`](scalars.md#string) | Delete jobs matching client_type in the context metadata. |
| `clientVersion` | [`String`](scalars.md#string) | Delete jobs matching client_version in the context metadata. |
| `featureCategory` | [`String`](scalars.md#string) | Delete jobs matching feature_category in the context metadata. |
| `glRootNamespaceId` | [`String`](scalars.md#string) | Delete jobs matching gl_root_namespace_id in the context metadata. |
| `glUserId` | [`String`](scalars.md#string) | Delete jobs matching gl_user_id in the context metadata. |
| `jobId` | [`String`](scalars.md#string) | Delete jobs matching job_id in the context metadata. |
| `kubernetesAgentId` | [`String`](scalars.md#string) | Delete jobs matching kubernetes_agent_id in the context metadata. |
| `mergeActionStatus` | [`String`](scalars.md#string) | Delete jobs matching merge_action_status in the context metadata. |
| `mvccManifest` | [`String`](scalars.md#string) | Delete jobs matching mvcc_manifest in the context metadata. |
| `organizationId` | [`String`](scalars.md#string) | Delete jobs matching organization_id in the context metadata. |
| `pipelineId` | [`String`](scalars.md#string) | Delete jobs matching pipeline_id in the context metadata. |
| `project` | [`String`](scalars.md#string) | Delete jobs matching project in the context metadata. |
| `queueName` | [`String!`](scalars.md#string) | Name of the queue to delete jobs from. |
| `relatedClass` | [`String`](scalars.md#string) | Delete jobs matching related_class in the context metadata. |
| `remoteIp` | [`String`](scalars.md#string) | Delete jobs matching remote_ip in the context metadata. |
| `rootCallerId` | [`String`](scalars.md#string) | Delete jobs matching root_caller_id in the context metadata. |
| `rootNamespace` | [`String`](scalars.md#string) | Delete jobs matching root_namespace in the context metadata. |
| `scopedUser` | [`String`](scalars.md#string) | Delete jobs matching scoped_user in the context metadata. |
| `scopedUserId` | [`String`](scalars.md#string) | Delete jobs matching scoped_user_id in the context metadata. |
| `sidekiqDestinationShardRedis` | [`String`](scalars.md#string) | Delete jobs matching sidekiq_destination_shard_redis in the context metadata. |
| `subscriptionPlan` | [`String`](scalars.md#string) | Delete jobs matching subscription_plan in the context metadata. |
| `user` | [`String`](scalars.md#string) | Delete jobs matching user in the context metadata. |
| `userId` | [`String`](scalars.md#string) | Delete jobs matching user_id in the context metadata. |
| `workerClass` | [`String`](scalars.md#string) | Delete jobs with the given worker class. |

### `adminSidekiqQueuesDeleteJobs` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `result` | [`DeleteJobsResponse`](objects.md#deletejobsresponse) | Information about the status of the deletion request. |

## `aiAction`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.11.

**Input type:** `AiActionInput`

### `aiAction` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `agenticChat` | [`AiAgenticChatInput`](input_objects.md#aiagenticchatinput) | Input for agentic_chat AI action. |
| `chat` | [`AiChatInput`](input_objects.md#aichatinput) | Input for chat AI action. |
| `clientSubscriptionId` | [`String`](scalars.md#string) | Client generated ID that can be subscribed to, to receive a response for the mutation. |
| `conversationType` | [`AiConversationsThreadsConversationType`](enums.md#aiconversationsthreadsconversationtype) | Conversation type of the thread. |
| `explainVulnerability` | [`AiExplainVulnerabilityInput`](input_objects.md#aiexplainvulnerabilityinput) | Input for explain_vulnerability AI action. |
| `generateCommitMessage` | [`AiGenerateCommitMessageInput`](input_objects.md#aigeneratecommitmessageinput) | Input for generate_commit_message AI action. |
| `generateDescription` | [`AiGenerateDescriptionInput`](input_objects.md#aigeneratedescriptioninput) | Input for generate_description AI action. |
| `platformOrigin` | [`String`](scalars.md#string) | Specifies the origin platform of the request. |
| `projectId` | [`ProjectID`](scalars.md#projectid) | Global ID of the project the user is acting on. |
| `resolveVulnerability` | [`AiResolveVulnerabilityInput`](input_objects.md#airesolvevulnerabilityinput) | Input for resolve_vulnerability AI action. |
| `rootNamespaceId` | [`NamespaceID`](scalars.md#namespaceid) | Global ID of the top-level namespace the user is acting on. |
| `summarizeNewMergeRequest` | [`AiSummarizeNewMergeRequestInput`](input_objects.md#aisummarizenewmergerequestinput) | Input for summarize_new_merge_request AI action. |
| `summarizeReview` | [`AiSummarizeReviewInput`](input_objects.md#aisummarizereviewinput) | Input for summarize_review AI action. |
| `threadId` | [`AiConversationThreadID`](scalars.md#aiconversationthreadid) | Global Id of the existing thread to continue the conversation. If it is not specified, a new thread will be created for the specified conversation_type. |

### `aiAction` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `requestId` | [`String`](scalars.md#string) | ID of the request. |
| `threadId` | [`AiConversationThreadID`](scalars.md#aiconversationthreadid) | Global Id of the thread. |

## `aiCatalogAgentCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.

**Input type:** `AiCatalogAgentCreateInput`

### `aiCatalogAgentCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String!`](scalars.md#string) | Description for the agent. |
| `mcpServers` | [`[AiCatalogMcpServerID!]`](scalars.md#aicatalogmcpserverid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.MCP servers to associate with the agent. At most 20. |
| `mcpTools` | [`[String!]`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.List of MCP tools enabled for the agent. |
| `name` | [`String!`](scalars.md#string) | Name for the agent. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Project for the agent. |
| `public` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 19.2. Use `visibility`. |
| `release` | [`Boolean`](scalars.md#boolean) | Whether to release the latest version of the agent. |
| `systemPrompt` | [`String!`](scalars.md#string) | System prompt for the agent. |
| `tools` | [`[AiCatalogBuiltInToolID!]`](scalars.md#aicatalogbuiltintoolid) | List of GitLab built-in tools enabled for the agent. |
| `userPrompt` | [`String`](scalars.md#string) | User prompt for the agent. |
| `visibility` | [`AiCatalogItemVisibility`](enums.md#aicatalogitemvisibility) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Visibility of the agent in the catalog. |

### `aiCatalogAgentCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `item` | [`AiCatalogAgent`](objects.md#aicatalogagent) | Item created. |

## `aiCatalogAgentDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.

**Input type:** `AiCatalogAgentDeleteInput`

### `aiCatalogAgentDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `forceHardDelete` | [`Boolean`](scalars.md#boolean) | When true, the flow will always be hard deleted and never soft deleted. Can only be used by instance admins. |
| `id` | [`AiCatalogItemID!`](scalars.md#aicatalogitemid) | Global ID of the catalog Agent to delete. |

### `aiCatalogAgentDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `success` | [`Boolean!`](scalars.md#boolean) | Returns true if catalog Agent was successfully deleted. |

## `aiCatalogAgentUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

**Input type:** `AiCatalogAgentUpdateInput`

### `aiCatalogAgentUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description for the agent. |
| `id` | [`AiCatalogItemID!`](scalars.md#aicatalogitemid) | Global ID of the catalog Agent to update. |
| `mcpServers` | [`[AiCatalogMcpServerID!]`](scalars.md#aicatalogmcpserverid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.MCP servers to associate with the agent. At most 20. |
| `mcpTools` | [`[String!]`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.List of MCP tools enabled for the agent. |
| `name` | [`String`](scalars.md#string) | Name for the agent. |
| `public` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 19.2. Use `visibility`. |
| `release` | [`Boolean`](scalars.md#boolean) | Whether to release the latest version of the agent. |
| `systemPrompt` | [`String`](scalars.md#string) | System prompt for the agent. |
| `tools` | [`[AiCatalogBuiltInToolID!]`](scalars.md#aicatalogbuiltintoolid) | List of GitLab built-in tools enabled for the agent. |
| `userPrompt` | [`String`](scalars.md#string) | User prompt for the agent. |
| `versionBump` | [`AiCatalogVersionBump`](enums.md#aicatalogversionbump) | Bump version, calculated from the last released version name. |
| `visibility` | [`AiCatalogItemVisibility`](enums.md#aicatalogitemvisibility) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Visibility of the agent in the catalog. |

### `aiCatalogAgentUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `item` | [`AiCatalogAgent`](objects.md#aicatalogagent) | Agent that was updated. |

## `aiCatalogFlowCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

**Input type:** `AiCatalogFlowCreateInput`

### `aiCatalogFlowCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `definition` | [`String`](scalars.md#string) | YAML definition for the flow. |
| `description` | [`String!`](scalars.md#string) | Description for the flow. |
| `name` | [`String!`](scalars.md#string) | Name for the flow. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Project for the flow. |
| `public` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 19.2. Use `visibility`. |
| `release` | [`Boolean`](scalars.md#boolean) | Whether to release the latest version of the flow. |
| `visibility` | [`AiCatalogItemVisibility`](enums.md#aicatalogitemvisibility) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Visibility of the flow in the catalog. |

### `aiCatalogFlowCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `item` | [`AiCatalogFlow`](objects.md#aicatalogflow) | Item created. |

## `aiCatalogFlowDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

**Input type:** `AiCatalogFlowDeleteInput`

### `aiCatalogFlowDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `forceHardDelete` | [`Boolean`](scalars.md#boolean) | When true, the flow will always be hard deleted and never soft deleted. Can only be used by instance admins. |
| `id` | [`AiCatalogItemID!`](scalars.md#aicatalogitemid) | Global ID of the catalog flow to delete. |

### `aiCatalogFlowDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `success` | [`Boolean!`](scalars.md#boolean) | Returns true if catalog flow was successfully deleted. |

## `aiCatalogFlowUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

**Input type:** `AiCatalogFlowUpdateInput`

### `aiCatalogFlowUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `definition` | [`String`](scalars.md#string) | YAML definition for the Flow. |
| `description` | [`String`](scalars.md#string) | Description for the flow. |
| `id` | [`AiCatalogItemID!`](scalars.md#aicatalogitemid) | Global ID of the catalog flow to update. |
| `name` | [`String`](scalars.md#string) | Name for the flow. |
| `public` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 19.2. Use `visibility`. |
| `release` | [`Boolean`](scalars.md#boolean) | Whether to release the latest version of the flow. |
| `versionBump` | [`AiCatalogVersionBump`](enums.md#aicatalogversionbump) | Bump version, calculated from the last released version name. |
| `visibility` | [`AiCatalogItemVisibility`](enums.md#aicatalogitemvisibility) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Visibility of the flow in the catalog. |

### `aiCatalogFlowUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `item` | [`AiCatalogFlow`](objects.md#aicatalogflow) | Flow that was updated. |

## `aiCatalogItemConsumerBulkCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

Enables a catalog item in multiple projects in the background.
Rate limited to 10 requests per minute per user.

**Input type:** `AiCatalogItemConsumerBulkCreateInput`

### `aiCatalogItemConsumerBulkCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `itemId` | [`AiCatalogItemID!`](scalars.md#aicatalogitemid) | Global ID of the catalog item to enable. |
| `pinnedVersion` | [`AiCatalogPinnedVersion`](scalars.md#aicatalogpinnedversion) | Version to pin the item to, in the format `n.n.n`. Must be a released version. Defaults to the latest released version. Ignored when enabling within the item's managing project, which always tracks the latest released version. |
| `projectIds` | [`[ProjectID!]!`](scalars.md#projectid) | Global IDs of the projects to enable the catalog item in (maximum 100). |
| `triggerConditions` | [`AiCatalogTriggerConditionsInput`](input_objects.md#aicatalogtriggerconditionsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.Filter conditions for the auto-created AI Catalog triggers, keyed by event type. |
| `triggerFilter` | [`JSON`](scalars.md#json) | Deprecated in GitLab 19.3. Use `triggerConditions`. |
| `triggerGoals` | [`JSON`](scalars.md#json) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Goals for the auto-created AI Catalog triggers, keyed by event type. |
| `triggerTypes` | [`[String!]`](scalars.md#string) | List of event types to create AI Catalog triggers for. |

### `aiCatalogItemConsumerBulkCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiCatalogItemConsumerCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

Enables a catalog item in a project or top-level group.
Rate limited to 30 requests per minute per user.

**Input type:** `AiCatalogItemConsumerCreateInput`

### `aiCatalogItemConsumerCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `consumerKind` | [`AiCatalogItemConsumerKind`](enums.md#aicatalogitemconsumerkind) | Type of item configuration. `INHERITANCE` is only valid for a top-level group target. | `DIRECT` |
| `itemId` | [`AiCatalogItemID!`](scalars.md#aicatalogitemid) | Item to configure. |  |
| `parentItemConsumerId` | [`AiCatalogItemConsumerID`](scalars.md#aicatalogitemconsumerid) | Parent item consumer belonging to the top-level group. |  |
| `pinnedVersion` | [`AiCatalogPinnedVersion`](scalars.md#aicatalogpinnedversion) | Version to pin the item to, in the format `n.n.n`. Must be a released version. Defaults to the latest released version. Ignored when enabling within the item's managing project, which always tracks the latest released version. |  |
| `replaceExistingDirectConfigurations` | [`Boolean`](scalars.md#boolean) | Confirm replacement of a group configuration, and any project configurations, for this item when inheritance is turned on. Required when the item is already configured for the group. |  |
| `target` | [`ItemConsumerTargetInput!`](input_objects.md#itemconsumertargetinput) | Target project or top-level group in which the catalog item is configured. |  |
| `triggerConditions` | [`AiCatalogTriggerConditionsInput`](input_objects.md#aicatalogtriggerconditionsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.Filter conditions for the auto-created AI Catalog triggers, keyed by event type. |  |
| `triggerFilter` | [`JSON`](scalars.md#json) | Deprecated in GitLab 19.3. Use `triggerConditions`. |  |
| `triggerGoals` | [`JSON`](scalars.md#json) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Goals for the auto-created AI Catalog triggers, keyed by event type. |  |
| `triggerTypes` | [`[String!]`](scalars.md#string) | List of event types to create AI Catalog triggers for (values can be mention, assign or assign_reviewer). |  |

### `aiCatalogItemConsumerCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `itemConsumer` | [`AiCatalogItemConsumer`](objects.md#aicatalogitemconsumer) | Item configuration created. |
| `warnings` | [`[String!]!`](scalars.md#string) | Non-fatal problems encountered while configuring the item. The configuration was still created. |

## `aiCatalogItemConsumerDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

Disables a catalog item in a project or top-level group.
Rate limited to 30 requests per minute per user.

**Input type:** `AiCatalogItemConsumerDeleteInput`

### `aiCatalogItemConsumerDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AiCatalogItemConsumerID!`](scalars.md#aicatalogitemconsumerid) | Global ID of the catalog item consumer to delete. |

### `aiCatalogItemConsumerDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `success` | [`Boolean!`](scalars.md#boolean) | Returns true if catalog item consumer was successfully deleted. |

## `aiCatalogItemConsumerUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

**Input type:** `AiCatalogItemConsumerUpdateInput`

### `aiCatalogItemConsumerUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AiCatalogItemConsumerID!`](scalars.md#aicatalogitemconsumerid) | Global ID of the catalog item consumer to update. |
| `pinnedVersion` | [`AiCatalogPinnedVersion`](scalars.md#aicatalogpinnedversion) | Version the item is pinned to, in the format `n.n.n`. |
| `pinnedVersionPrefix` | [`AiCatalogPinnedVersion`](scalars.md#aicatalogpinnedversion) | Deprecated in GitLab 19.0. Use `pinnedVersion` instead. |
| `serviceAccountId` | [`UserID`](scalars.md#userid) | Service account to associate with the item consumer. |
| `triggerTypes` | [`[String!]`](scalars.md#string) | List of event types to create flow triggers for (values can be mention, assign or assign_reviewer). |
| `variables` | [`[AiCatalogItemConsumerVariableInput!]`](input_objects.md#aicatalogitemconsumervariableinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Variables to create, update, or delete on the flow configuration (maximum is 20). Returns an error when the `ai_catalog_flow_variables` feature flag is disabled. |

### `aiCatalogItemConsumerUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `itemConsumer` | [`AiCatalogItemConsumer`](objects.md#aicatalogitemconsumer) | Item consumer that was updated. |
| `warnings` | [`[String!]!`](scalars.md#string) | Non-fatal problems encountered while updating the item consumer. The item consumer was still updated. |

## `aiCatalogItemReport`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

**Input type:** `AiCatalogItemReportInput`

### `aiCatalogItemReport` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `body` | [`String`](scalars.md#string) | Additional details about the report. Limited to 1000 characters. |
| `id` | [`AiCatalogItemID!`](scalars.md#aicatalogitemid) | Global ID of the catalog item to report. |
| `reason` | [`AiCatalogItemReportReason!`](enums.md#aicatalogitemreportreason) | Reason for reporting the catalog item. |

### `aiCatalogItemReport` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiCatalogItemStar`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.

**Input type:** `AiCatalogItemStarInput`

### `aiCatalogItemStar` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AiCatalogItemID!`](scalars.md#aicatalogitemid) | Global ID of the catalog item to star or unstar. |
| `starred` | [`Boolean!`](scalars.md#boolean) | Indicates whether to star or unstar the catalog item. |

### `aiCatalogItemStar` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `starCount` | [`Int!`](scalars.md#int) | Number of stars for the catalog item. |

## `aiCatalogItemVersionRestore`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

**Input type:** `AiCatalogItemVersionRestoreInput`

### `aiCatalogItemVersionRestore` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `deprecateCurrent` | [`Boolean`](scalars.md#boolean) | Whether to mark the current latest version as deprecated. | `false` |
| `id` | [`AiCatalogItemVersionID!`](scalars.md#aicatalogitemversionid) | Global ID of the item version to restore from. |  |

### `aiCatalogItemVersionRestore` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `itemVersion` | [`AiCatalogItemVersion`](interfaces.md#aicatalogitemversion) | Newly created item version restored from the source version. |

## `aiCatalogMcpServerCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `AiCatalogMcpServerCreateInput`

### `aiCatalogMcpServerCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `authType` | [`AiCatalogMcpServerAuthType!`](enums.md#aicatalogmcpserverauthtype) | Authentication type for the MCP server. |
| `description` | [`String`](scalars.md#string) | Description for the MCP server. |
| `homepageUrl` | [`String`](scalars.md#string) | Homepage URL for the MCP server. |
| `name` | [`String!`](scalars.md#string) | Name for the MCP server. |
| `oauthClientId` | [`String`](scalars.md#string) | OAuth client ID for the MCP server. |
| `oauthClientSecret` | [`String`](scalars.md#string) | OAuth client secret for the MCP server. |
| `transport` | [`AiCatalogMcpServerTransport!`](enums.md#aicatalogmcpservertransport) | Transport type for the MCP server. |
| `url` | [`String!`](scalars.md#string) | URL for the MCP server. |

### `aiCatalogMcpServerCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mcpServer` | [`AiCatalogMcpServer`](objects.md#aicatalogmcpserver) | MCP server created. |

## `aiCatalogMcpServerSetBlock`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Blocks or allows an external MCP server for a group or project (kill-switch).

**Input type:** `AiCatalogMcpServerSetBlockInput`

### `aiCatalogMcpServerSetBlock` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `blocked` | [`Boolean!`](scalars.md#boolean) | Set to true to block the MCP server, false to allow it. |
| `groupFullPath` | [`ID`](scalars.md#id) | Full path of the group to block or allow the MCP server for. Provide exactly one of `groupFullPath` or `projectFullPath`. |
| `id` | [`AiCatalogMcpServerID!`](scalars.md#aicatalogmcpserverid) | Global ID of the MCP server. |
| `projectFullPath` | [`ID`](scalars.md#id) | Full path of the project to block or allow the MCP server for. Provide exactly one of `groupFullPath` or `projectFullPath`. |

### `aiCatalogMcpServerSetBlock` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mcpServer` | [`AiCatalogMcpServer`](objects.md#aicatalogmcpserver) | MCP server with its updated block status. |

## `aiCatalogMcpServerUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `AiCatalogMcpServerUpdateInput`

### `aiCatalogMcpServerUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `authType` | [`AiCatalogMcpServerAuthType`](enums.md#aicatalogmcpserverauthtype) | Authentication type for the MCP server. |
| `description` | [`String`](scalars.md#string) | Description for the MCP server. |
| `homepageUrl` | [`String`](scalars.md#string) | Homepage URL for the MCP server. |
| `id` | [`AiCatalogMcpServerID!`](scalars.md#aicatalogmcpserverid) | Global ID of the MCP server to update. |
| `name` | [`String`](scalars.md#string) | Name for the MCP server. |
| `oauthClientId` | [`String`](scalars.md#string) | OAuth client ID for the MCP server. |
| `oauthClientSecret` | [`String`](scalars.md#string) | OAuth client secret for the MCP server. |
| `transport` | [`AiCatalogMcpServerTransport`](enums.md#aicatalogmcpservertransport) | Transport type for the MCP server. |
| `url` | [`String`](scalars.md#string) | URL for the MCP server. |

### `aiCatalogMcpServerUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mcpServer` | [`AiCatalogMcpServer`](objects.md#aicatalogmcpserver) | MCP server that was updated. |

## `aiCatalogThirdPartyFlowCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.5.

**Input type:** `AiCatalogThirdPartyFlowCreateInput`

### `aiCatalogThirdPartyFlowCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `definition` | [`String!`](scalars.md#string) | YAML definition for the Flow. |
| `description` | [`String!`](scalars.md#string) | Description for the Flow. |
| `name` | [`String!`](scalars.md#string) | Name for the Flow. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Project for the Flow. |
| `public` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 19.2. Use `visibility`. |
| `release` | [`Boolean`](scalars.md#boolean) | Whether to release the latest version of the Flow. |
| `visibility` | [`AiCatalogItemVisibility`](enums.md#aicatalogitemvisibility) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Visibility of the Flow in the catalog. |

### `aiCatalogThirdPartyFlowCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `item` | [`AiCatalogThirdPartyFlow`](objects.md#aicatalogthirdpartyflow) | Item created. |

## `aiCatalogThirdPartyFlowDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.5.

**Input type:** `AiCatalogThirdPartyFlowDeleteInput`

### `aiCatalogThirdPartyFlowDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `forceHardDelete` | [`Boolean`](scalars.md#boolean) | When true, the Third Party Flow will always be hard deleted and never soft deleted. Can only be used by instance admins. |
| `id` | [`AiCatalogItemID!`](scalars.md#aicatalogitemid) | Global ID of the catalog Third Party Flow to delete. |

### `aiCatalogThirdPartyFlowDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `success` | [`Boolean!`](scalars.md#boolean) | Returns true if catalog Third Party Flow was successfully deleted. |

## `aiCatalogThirdPartyFlowUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.5.

**Input type:** `AiCatalogThirdPartyFlowUpdateInput`

### `aiCatalogThirdPartyFlowUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `definition` | [`String`](scalars.md#string) | YAML definition for the Flow. |
| `description` | [`String`](scalars.md#string) | Description for the Flow. |
| `id` | [`AiCatalogItemID!`](scalars.md#aicatalogitemid) | Global ID of the catalog Flow to update. |
| `name` | [`String`](scalars.md#string) | Name for the Flow. |
| `public` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 19.2. Use `visibility`. |
| `release` | [`Boolean`](scalars.md#boolean) | Whether to release the latest version of the Flow. |
| `versionBump` | [`AiCatalogVersionBump`](enums.md#aicatalogversionbump) | Bump version, calculated from the last released version name. |
| `visibility` | [`AiCatalogItemVisibility`](enums.md#aicatalogitemvisibility) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Visibility of the Flow in the catalog. |

### `aiCatalogThirdPartyFlowUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `item` | [`AiCatalogThirdPartyFlow`](objects.md#aicatalogthirdpartyflow) | Flow that was updated. |

## `aiDomainSettingsInstanceUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.

Adds or removes domains from an AI domain list: the network access allowlist or denylist for flows running in a sandboxed environment, or the GitLab Duo web search denylist.

**Input type:** `AiDomainSettingsInstanceUpdateInput`

### `aiDomainSettingsInstanceUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `action` | [`AiDomainSettingAction!`](enums.md#aidomainsettingaction) | Action to perform on the domain list. |
| `domainSettingType` | [`AiDomainSettingType!`](enums.md#aidomainsettingtype) | Type of domain setting to update. |
| `domains` | [`[String!]!`](scalars.md#string) | List of domains to add or remove. |

### `aiDomainSettingsInstanceUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addedDomains` | [`[String!]`](scalars.md#string) | Domains that were added in the operation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `removedDomains` | [`[String!]`](scalars.md#string) | Domains that were removed in the operation. |

## `aiDomainSettingsNamespaceUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.

Adds or removes domains from an AI domain list: the network access allowlist or denylist for flows running in a sandboxed environment, or the GitLab Duo web search denylist.

**Input type:** `AiDomainSettingsNamespaceUpdateInput`

### `aiDomainSettingsNamespaceUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `action` | [`AiDomainSettingAction!`](enums.md#aidomainsettingaction) | Action to perform on the domain list. |
| `domainSettingType` | [`AiDomainSettingType!`](enums.md#aidomainsettingtype) | Type of domain setting to update. |
| `domains` | [`[String!]!`](scalars.md#string) | List of domains to add or remove. |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | Global ID of the root namespace to update. |

### `aiDomainSettingsNamespaceUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addedDomains` | [`[String!]`](scalars.md#string) | Domains that were added in the operation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `removedDomains` | [`[String!]`](scalars.md#string) | Domains that were removed in the operation. |

## `aiDuoWorkflowCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.1.

**Input type:** `AiDuoWorkflowCreateInput`

### `aiDuoWorkflowCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `agentPrivileges` | [`[Int!]`](scalars.md#int) | Actions the agent is allowed to perform. |
| `aiCatalogItemVersionId` | [`AiCatalogItemVersionID`](scalars.md#aicatalogitemversionid) | ID of the catalog item the workflow is triggered from. |
| `allowAgentToRequestUser` | [`Boolean`](scalars.md#boolean) | When enabled, Duo Agent Platform may stop to ask the user questions before proceeding. |
| `environment` | [`WorkflowEnvironment`](enums.md#workflowenvironment) | Environment for the workflow. |
| `goal` | [`String`](scalars.md#string) | Goal of the workflow. |
| `issueId` | [`BigInt`](scalars.md#bigint) | IID of the noteable (Issue) that the workflow is associated with. With `namespaceId` of a group, the IID of a work item of that group, such as an epic. |
| `mergeRequestId` | [`BigInt`](scalars.md#bigint) | IID of the noteable (MergeRequest) that the workflow is associated with. |
| `namespaceId` | [`NamespaceID`](scalars.md#namespaceid) | Global ID of the namespace the user is acting on. |
| `preApprovedAgentPrivileges` | [`[Int!]`](scalars.md#int) | Actions the agent can perform without asking for approval. |
| `projectId` | [`ProjectID`](scalars.md#projectid) | Global ID of the project the user is acting on. |
| `source` | [`DuoWorkflowSourceType`](enums.md#duoworkflowsourcetype) | Where the session was triggered from. Only client-surface values are accepted. |
| `webSearchEnabled` | [`Boolean`](scalars.md#boolean) | Enable web search for the session. |
| `workflowDefinition` | [`String`](scalars.md#string) | Workflow type based on its capability. |

### `aiDuoWorkflowCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the creation process. |
| `workflow` | [`DuoWorkflow`](objects.md#duoworkflow) | Created workflow. |

## `aiFeatureSettingModelAllowlistUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

Updates the instance-level model selection allowlist for an AI feature.

**Input type:** `AiFeatureSettingModelAllowlistUpdateInput`

### `aiFeatureSettingModelAllowlistUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `allowlistEnabled` | [`Boolean!`](scalars.md#boolean) | Whether the model selection allowlist is enabled for the feature. |
| `allowlistModelRefs` | [`[String!]!`](scalars.md#string) | Identifiers of the GitLab-managed models allowed for the feature. Ignored when `allowlistEnabled` is false. |
| `feature` | [`AiFeatures!`](enums.md#aifeatures) | AI feature whose model allowlist is being configured. |

### `aiFeatureSettingModelAllowlistUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `allowList` | [`AiModelSelectionAllowList`](objects.md#aimodelselectionallowlist) | Model selection allowlist for the feature after the update. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiFeatureSettingUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.4.

Updates or creates settings for AI features.

**Input type:** `AiFeatureSettingUpdateInput`

### `aiFeatureSettingUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiSelfHostedModelId` | [`AiSelfHostedModelID`](scalars.md#aiselfhostedmodelid) | Global ID of the self-hosted model providing the AI setting. |
| `features` | [`[AiFeatures!]!`](enums.md#aifeatures) | Array of AI features being configured (for single or batch update). |
| `offeredModelRef` | [`String`](scalars.md#string) | Identifier of the selected model for the feature. |
| `provider` | [`AiFeatureProviders!`](enums.md#aifeatureproviders) | Provider for AI setting. |

### `aiFeatureSettingUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiFeatureSettings` | [`[AiFeatureSetting!]!`](objects.md#aifeaturesetting) | List of AI feature settings after mutation. |
| `errorCodes` | [`[AiModelSelectionErrorCode!]!`](enums.md#aimodelselectionerrorcode) | Machine-readable codes for errors along with error messages. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiFlowScheduleCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

**Input type:** `AiFlowScheduleCreateInput`

### `aiFlowScheduleCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `active` | [`Boolean`](scalars.md#boolean) | Indicates whether the schedule should be active. | `true` |
| `cron` | [`String!`](scalars.md#string) | Cron expression defining the schedule frequency. |  |
| `cronTimezone` | [`String!`](scalars.md#string) | IANA timezone for the cron expression. |  |
| `description` | [`String!`](scalars.md#string) | Description of the schedule. |  |
| `flowTriggerId` | [`AiFlowTriggerID!`](scalars.md#aiflowtriggerid) | Global ID of the flow trigger to schedule. |  |

### `aiFlowScheduleCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiFlowSchedule` | [`AiFlowScheduleType`](objects.md#aiflowscheduletype) | Created flow schedule. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiFlowScheduleDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

**Input type:** `AiFlowScheduleDeleteInput`

### `aiFlowScheduleDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AiFlowScheduleID!`](scalars.md#aiflowscheduleid) | Global ID of the flow schedule to delete. |

### `aiFlowScheduleDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiFlowSchedule` | [`AiFlowScheduleType`](objects.md#aiflowscheduletype) | Deleted flow schedule. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiFlowScheduleUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

**Input type:** `AiFlowScheduleUpdateInput`

### `aiFlowScheduleUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Indicates whether the schedule should be active. |
| `cron` | [`String`](scalars.md#string) | Cron expression defining the schedule frequency. |
| `cronTimezone` | [`String`](scalars.md#string) | IANA timezone for the cron expression. |
| `description` | [`String`](scalars.md#string) | Description of the schedule. |
| `id` | [`AiFlowScheduleID!`](scalars.md#aiflowscheduleid) | Global ID of the flow schedule to update. |

### `aiFlowScheduleUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiFlowSchedule` | [`AiFlowScheduleType`](objects.md#aiflowscheduletype) | Updated flow schedule. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiFlowTriggerCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

**Input type:** `AiFlowTriggerCreateInput`

### `aiFlowTriggerCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.Indicates whether the AI flow trigger is active. Defaults to true. |
| `aiCatalogItemConsumerId` | [`AiCatalogItemConsumerID`](scalars.md#aicatalogitemconsumerid) | AI catalog item consumer to use instead of config_path. |
| `configPath` | [`String`](scalars.md#string) | Path to the configuration file for the AI flow trigger. |
| `description` | [`String!`](scalars.md#string) | Description of the AI flow trigger. |
| `eventTypes` | [`[Int!]`](scalars.md#int) | Event types that triggers the AI flow. |
| `filter` | [`JSON`](scalars.md#json) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.Filter conditions for the AI flow trigger. |
| `goals` | [`JSON`](scalars.md#json) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Goals for the AI flow trigger, keyed by event type. |
| `groupPath` | [`ID`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Full path of the group the AI flow trigger is associated with. `aiCatalogItemConsumerId` must be the group's `INHERITANCE` item configuration. Exactly one of `projectPath` or `groupPath` is required. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project the AI flow trigger is associated with. Exactly one of `projectPath` or `groupPath` is required. |
| `readyMergeRequestsOnFinish` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Indicates whether merge requests created by a session that a work item event of the AI flow trigger started are marked as ready when the session finishes. Applies only when the DAP Software Factory is available for the project (the `dap_software_factory` feature flag is enabled for the project or its top-level group, GitLab Duo features are turned on, and the AI Catalog is available), the `ai_flow_trigger_chaining` feature flag is enabled, and only to work items in a project. Requires the `work_item` event type. The work item filter must match all its rules, and have one top-level `action` rule `in` `["status_changed"]` and one top-level `status.name` rule `in` a list of status names. |
| `statusOnFinish` | [`String`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Name of the work item status to set when a session that a work item event of the AI flow trigger started finishes. Applies only when the DAP Software Factory is available for the project (the `dap_software_factory` feature flag is enabled for the project or its top-level group, GitLab Duo features are turned on, and the AI Catalog is available), the `ai_flow_trigger_chaining` feature flag is enabled, and only to work items in a project. Requires the `work_item` event type. The work item filter must match all its rules, and have one top-level `action` rule `in` `["status_changed"]` and one top-level `status.name` rule `in` a list of status names. |
| `userId` | [`UserID`](scalars.md#userid) | Service account for the AI flow trigger. |

### `aiFlowTriggerCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiFlowTrigger` | [`AiFlowTriggerType`](objects.md#aiflowtriggertype) | Created AI flow trigger. |
| `errorReason` | [`AiFlowTriggerErrorReason`](enums.md#aiflowtriggererrorreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Machine-readable reason for the mutation error. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiFlowTriggerDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

**Input type:** `AiFlowTriggerDeleteInput`

### `aiFlowTriggerDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AiFlowTriggerID!`](scalars.md#aiflowtriggerid) | ID of the flow trigger to delete. |

### `aiFlowTriggerDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiFlowTriggerUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

**Input type:** `AiFlowTriggerUpdateInput`

### `aiFlowTriggerUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.Indicates whether the AI flow trigger is active. Inactive triggers do not run automatically. |
| `aiCatalogItemConsumerId` | [`AiCatalogItemConsumerID`](scalars.md#aicatalogitemconsumerid) | AI catalog item consumer to use instead of config_path. |
| `configPath` | [`String`](scalars.md#string) | Path to the configuration file for the AI flow trigger. |
| `description` | [`String`](scalars.md#string) | Description of the AI flow trigger. |
| `eventTypes` | [`[Int!]`](scalars.md#int) | Event types that triggers the AI flow. |
| `filter` | [`JSON`](scalars.md#json) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.Filter conditions for the AI flow trigger. |
| `goals` | [`JSON`](scalars.md#json) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Goals for the AI flow trigger, keyed by event type. |
| `id` | [`AiFlowTriggerID!`](scalars.md#aiflowtriggerid) | ID of the flow trigger to update. |
| `readyMergeRequestsOnFinish` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Indicates whether merge requests created by a session that a work item event of the AI flow trigger started are marked as ready when the session finishes. Applies only when the DAP Software Factory is available for the project (the `dap_software_factory` feature flag is enabled for the project or its top-level group, GitLab Duo features are turned on, and the AI Catalog is available), the `ai_flow_trigger_chaining` feature flag is enabled, and only to work items in a project. Requires the `work_item` event type. The work item filter must match all its rules, and have one top-level `action` rule `in` `["status_changed"]` and one top-level `status.name` rule `in` a list of status names. |
| `statusOnFinish` | [`String`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Name of the work item status to set when a session that a work item event of the AI flow trigger started finishes. Applies only when the DAP Software Factory is available for the project (the `dap_software_factory` feature flag is enabled for the project or its top-level group, GitLab Duo features are turned on, and the AI Catalog is available), the `ai_flow_trigger_chaining` feature flag is enabled, and only to work items in a project. Requires the `work_item` event type. The work item filter must match all its rules, and have one top-level `action` rule `in` `["status_changed"]` and one top-level `status.name` rule `in` a list of status names. |
| `userId` | [`UserID`](scalars.md#userid) | Service account for the AI flow trigger. |

### `aiFlowTriggerUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiFlowTrigger` | [`AiFlowTriggerType`](objects.md#aiflowtriggertype) | Updated AI flow trigger. |
| `errorReason` | [`AiFlowTriggerErrorReason`](enums.md#aiflowtriggererrorreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Machine-readable reason for the mutation error. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiModelBoundaryUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.8.

Replaces the model boundary of a group, a project or the instance. Returns a resource-not-available error and saves nothing if the `model_boundary` feature flag is disabled for the top-level group, or for the instance when `instance` is `true`.

**Input type:** `AiModelBoundaryUpdateInput`

### `aiModelBoundaryUpdate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `blockedFamilies` | [`[String!]`](scalars.md#string) | Model families to block, as exact, case-sensitive catalog names (maximum is 100). | `[]` |
| `blockedModels` | [`[AiModelBoundaryBlockedModelInput!]`](input_objects.md#aimodelboundaryblockedmodelinput) | Base models to block, as exact, case-sensitive catalog names, with the reason for each (maximum is 100). | `[]` |
| `blockedProviders` | [`[String!]`](scalars.md#string) | Providers to block, as exact, case-sensitive catalog names (maximum is 100). | `[]` |
| `excludedDeveloperCountries` | [`[String!]`](scalars.md#string) | ISO 3166-1 alpha-2 codes of the developer countries to exclude (maximum is 100). | `[]` |
| `fullPath` | [`ID`](scalars.md#id) | Full path of the group or project. Required unless `instance` is true. |  |
| `instance` | [`Boolean`](scalars.md#boolean) | Whether to update the boundary of the instance. Not available on GitLab.com. |  |

### `aiModelBoundaryUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `boundary` | [`AiModelBoundary`](objects.md#aimodelboundary) | Boundary after the update. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiModelSelectionNamespaceModelAllowlistUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

Updates the namespace-level model selection allowlist for an AI feature.

**Input type:** `AiModelSelectionNamespaceModelAllowlistUpdateInput`

### `aiModelSelectionNamespaceModelAllowlistUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `allowlistEnabled` | [`Boolean!`](scalars.md#boolean) | Whether the model selection allowlist is enabled for the feature. |
| `allowlistModelRefs` | [`[String!]!`](scalars.md#string) | Identifiers of the GitLab-managed models allowed for the feature. Ignored when `allowlistEnabled` is false. |
| `feature` | [`AiFeatures!`](enums.md#aifeatures) | AI feature whose model allowlist is being configured. |
| `groupId` | [`GroupID!`](scalars.md#groupid) | Group whose model allowlist is being configured. |

### `aiModelSelectionNamespaceModelAllowlistUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `allowList` | [`AiModelSelectionAllowList`](objects.md#aimodelselectionallowlist) | Model selection allowlist for the feature after the update. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiModelSelectionNamespaceUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.1.

Updates or creates settings for AI features for a namespace.

**Input type:** `AiModelSelectionNamespaceUpdateInput`

### `aiModelSelectionNamespaceUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `features` | [`[AiModelSelectionFeatures!]!`](enums.md#aimodelselectionfeatures) | Array of AI features being configured (for single or batch update). |
| `groupId` | [`GroupID!`](scalars.md#groupid) | Group for the model selection. |
| `offeredModelRef` | [`String!`](scalars.md#string) | Identifier of the selected model for the feature. |

### `aiModelSelectionNamespaceUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiFeatureSettings` | [`[AiModelSelectionNamespaceFeatureSetting!]!`](objects.md#aimodelselectionnamespacefeaturesetting) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.1.List of AI feature settings after mutation. |
| `errorCodes` | [`[AiModelSelectionErrorCode!]!`](enums.md#aimodelselectionerrorcode) | Machine-readable codes for errors along with error messages. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiProjectMemoryDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.8.

Deletes a project-level AI memory entry of the current user.

**Input type:** `AiProjectMemoryDeleteInput`

### `aiProjectMemoryDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`String!`](scalars.md#string) | Opaque ID of the entry to delete. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the entry belongs to. |

### `aiProjectMemoryDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiProjectMemorySave`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.8.

Saves a project-level AI memory entry for the current user.

**Input type:** `AiProjectMemorySaveInput`

### `aiProjectMemorySave` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `content` | [`String!`](scalars.md#string) | Content of the entry, at most 2048 characters. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the entry belongs to. |
| `replaces` | [`[String!]`](scalars.md#string) | Opaque IDs of the entries this entry replaces. They are deleted in the same transaction. Interactive sessions only, at most 50 IDs. |
| `summary` | [`String!`](scalars.md#string) | Summary of the entry, at most 200 characters. |

### `aiProjectMemorySave` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `memory` | [`AiProjectMemory`](objects.md#aiprojectmemory) | Saved entry. |

## `aiSelfHostedModelConnectionCheck`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.7.

Checks if the AI Gateway can establish a connection with the given model configuration.

**Input type:** `AiSelfHostedModelConnectionCheckInput`

### `aiSelfHostedModelConnectionCheck` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `apiToken` | [`String`](scalars.md#string) | API token to access the self-hosted model, if any. |
| `endpoint` | [`String`](scalars.md#string) | Endpoint of the self-hosted model. |
| `iamRole` | [`String`](scalars.md#string) | IAM role ARN that the AI Gateway assumes through STS AssumeRole when calling Amazon Bedrock. Only used by the Amazon Bedrock provider. |
| `identifier` | [`String`](scalars.md#string) | Identifier for 3rd party model provider. |
| `model` | [`AiAcceptedSelfHostedModels!`](enums.md#aiacceptedselfhostedmodels) | AI model deployed. |
| `name` | [`String!`](scalars.md#string) | Deployment name of the self-hosted model. |
| `provider` | [`AiSelfHostedModelProvider!`](enums.md#aiselfhostedmodelprovider) | Provider for the self-hosted model. |

### `aiSelfHostedModelConnectionCheck` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `result` | [`CloudConnectorProbeResult`](objects.md#cloudconnectorproberesult) | Self-hosted hosted connection check result. |

## `aiSelfHostedModelCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.1.

**Input type:** `AiSelfHostedModelCreateInput`

### `aiSelfHostedModelCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `apiToken` | [`String`](scalars.md#string) | API token to access the self-hosted model, if any. |
| `endpoint` | [`String`](scalars.md#string) | Endpoint of the self-hosted model. |
| `iamRole` | [`String`](scalars.md#string) | IAM role ARN that the AI Gateway assumes through STS AssumeRole when calling Amazon Bedrock. Only used by the Amazon Bedrock provider. |
| `identifier` | [`String`](scalars.md#string) | Identifier for 3rd party model provider. |
| `model` | [`AiAcceptedSelfHostedModels!`](enums.md#aiacceptedselfhostedmodels) | AI model deployed. |
| `name` | [`String!`](scalars.md#string) | Deployment name of the self-hosted model. |
| `provider` | [`AiSelfHostedModelProvider!`](enums.md#aiselfhostedmodelprovider) | Provider for the self-hosted model. |

### `aiSelfHostedModelCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `selfHostedModel` | [`AiSelfHostedModel`](objects.md#aiselfhostedmodel) | Self-hosted model after mutation. |

## `aiSelfHostedModelDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.

Deletes a self-hosted model.

**Input type:** `AiSelfHostedModelDeleteInput`

### `aiSelfHostedModelDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AiSelfHostedModelID!`](scalars.md#aiselfhostedmodelid) | Global ID of the self-hosted model to delete. |

### `aiSelfHostedModelDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `aiSelfHostedModelUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.

Updates a self-hosted model.

**Input type:** `AiSelfHostedModelUpdateInput`

### `aiSelfHostedModelUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `apiToken` | [`String`](scalars.md#string) | API token to access the self-hosted model, if any. |
| `endpoint` | [`String`](scalars.md#string) | Endpoint of the self-hosted model. |
| `iamRole` | [`String`](scalars.md#string) | IAM role ARN that the AI Gateway assumes through STS AssumeRole when calling Amazon Bedrock. Only used by the Amazon Bedrock provider. |
| `id` | [`AiSelfHostedModelID!`](scalars.md#aiselfhostedmodelid) | Global ID of the self-hosted model to update. |
| `identifier` | [`String`](scalars.md#string) | Identifier for 3rd party model provider. |
| `model` | [`AiAcceptedSelfHostedModels!`](enums.md#aiacceptedselfhostedmodels) | AI model deployed. |
| `name` | [`String!`](scalars.md#string) | Deployment name of the self-hosted model. |
| `provider` | [`AiSelfHostedModelProvider!`](enums.md#aiselfhostedmodelprovider) | Provider for the self-hosted model. |

### `aiSelfHostedModelUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `selfHostedModel` | [`AiSelfHostedModel`](objects.md#aiselfhostedmodel) | Self-hosted model after mutation. |

## `aiUserMemoryUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Updates the current user's AI memory for a given namespace or organization scope.

**Input type:** `AiUserMemoryUpdateInput`

### `aiUserMemoryUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `content` | [`String`](scalars.md#string) | New memory content. Pass null to clear the memory. |
| `namespaceId` | [`NamespaceID`](scalars.md#namespaceid) | Global ID of the root namespace (top-level group) to scope the memory. On self-managed, the namespace's organization is used as the actual container. Exactly one of `namespaceId` or `organizationId` is required. |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Global ID of the organization to scope the memory. Self-managed only. Exactly one of `namespaceId` or `organizationId` is required. |
| `version` | [`String`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.8.Version of the memory the update is based on, from `AiUserMemory.version`. Pass null if no memory was loaded. The update is refused if the memory changed since. |

### `aiUserMemoryUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `conflict` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.8.Indicates the update was refused because the memory changed since the given `version`. `userMemory` then holds the current memory, or null if none is stored. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userMemory` | [`AiUserMemory`](objects.md#aiusermemory) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Updated user memory record. Null when memory is cleared. |

## `alertSetAssignees`

**Input type:** `AlertSetAssigneesInput`

### `alertSetAssignees` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeUsernames` | [`[String!]!`](scalars.md#string) | Usernames to assign to the alert. Replaces existing assignees by default. |
| `iid` | [`String!`](scalars.md#string) | IID of the alert to mutate. |
| `operationMode` | [`MutationOperationMode`](enums.md#mutationoperationmode) | Operation to perform. Defaults to REPLACE. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the alert to mutate is in. |

### `alertSetAssignees` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `alert` | [`AlertManagementAlert`](objects.md#alertmanagementalert) | Alert after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue created after mutation. |
| `todo` | [`Todo`](objects.md#todo) | To-do item after mutation. |

## `alertTodoCreate`

**Input type:** `AlertTodoCreateInput`

### `alertTodoCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the alert to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the alert to mutate is in. |

### `alertTodoCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `alert` | [`AlertManagementAlert`](objects.md#alertmanagementalert) | Alert after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue created after mutation. |
| `todo` | [`Todo`](objects.md#todo) | To-do item after mutation. |

## `anthropicComplianceIntegrationCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Verifies a Compliance Access Key with Anthropic, then stores it as the Anthropic Compliance integration of a top-level group.

**Input type:** `AnthropicComplianceIntegrationCreateInput`

### `anthropicComplianceIntegrationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `apiKey` | [`String!`](scalars.md#string) | Anthropic Compliance Access Key with the `read:compliance_user_data` scope. Write-only: GitLab never returns it. |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group. |

### `anthropicComplianceIntegrationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `anthropicComplianceIntegration` | [`AnthropicComplianceIntegration`](objects.md#anthropiccomplianceintegration) | Integration after the mutation. |
| `errorReason` | [`AnthropicComplianceIntegrationErrorReason`](enums.md#anthropiccomplianceintegrationerrorreason) | Machine-readable reason for the mutation error. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `anthropicComplianceIntegrationDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Deletes the Anthropic Compliance integration of a top-level group, including its Compliance Access Key. Claude Code sessions already ingested are kept.

**Input type:** `AnthropicComplianceIntegrationDeleteInput`

### `anthropicComplianceIntegrationDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group. |

### `anthropicComplianceIntegrationDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errorReason` | [`AnthropicComplianceIntegrationErrorReason`](enums.md#anthropiccomplianceintegrationerrorreason) | Machine-readable reason for the mutation error. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `anthropicComplianceIntegrationUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Replaces the Compliance Access Key of the Anthropic Compliance integration of a top-level group, or turns the integration on or off. Anthropic verifies a new key, or the stored key when turning the integration on, before GitLab saves the change.

**Input type:** `AnthropicComplianceIntegrationUpdateInput`

### `anthropicComplianceIntegrationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `apiKey` | [`String`](scalars.md#string) | New Anthropic Compliance Access Key with the `read:compliance_user_data` scope. Write-only: GitLab never returns it. Does not turn on an integration an owner turned off. Cannot be used with `enabled`. |
| `enabled` | [`Boolean`](scalars.md#boolean) | Turns ingestion on or off. Cannot be used with `apiKey`. |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group. |

### `anthropicComplianceIntegrationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `anthropicComplianceIntegration` | [`AnthropicComplianceIntegration`](objects.md#anthropiccomplianceintegration) | Integration after the mutation. |
| `errorReason` | [`AnthropicComplianceIntegrationErrorReason`](enums.md#anthropiccomplianceintegrationerrorreason) | Machine-readable reason for the mutation error. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `approvalProjectRuleDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.10.

**Input type:** `approvalProjectRuleDeleteInput`

### `approvalProjectRuleDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ApprovalProjectRuleID!`](scalars.md#approvalprojectruleid) | Global ID of the approval project rule to delete. |

### `approvalProjectRuleDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `approvalRule` | [`ApprovalProjectRule`](objects.md#approvalprojectrule) | Deleted approval rule. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `approvalProjectRuleUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.10.

**Input type:** `approvalProjectRuleUpdateInput`

### `approvalProjectRuleUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `approvalsRequired` | [`Int!`](scalars.md#int) | How many approvals are required to satisfy rule. |
| `coverageMinimumThreshold` | [`Float`](scalars.md#float) | Minimum code coverage threshold (0-100). Approval is required if coverage falls below the specified threshold. |
| `groupIds` | [`[ID!]`](scalars.md#id) | List of IDs of Groups that can approval rule. |
| `id` | [`ApprovalProjectRuleID!`](scalars.md#approvalprojectruleid) | Global ID of the approval rule to destroy. |
| `name` | [`String!`](scalars.md#string) | Name of the approval rule. |
| `userIds` | [`[ID!]`](scalars.md#id) | List of IDs of Users that can approval rule. |

### `approvalProjectRuleUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `approvalRule` | [`ApprovalProjectRule`](objects.md#approvalprojectrule) | Approval rule after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `approveDeployment`

**Input type:** `ApproveDeploymentInput`

### `approveDeployment` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String`](scalars.md#string) | Comment to go with the approval. |
| `id` | [`DeploymentID!`](scalars.md#deploymentid) | ID of the deployment. |
| `representedAs` | [`String`](scalars.md#string) | Name of the User/Group/Role to use for the approval, when the user belongs to multiple approval rules. |
| `status` | [`DeploymentsApprovalStatus!`](enums.md#deploymentsapprovalstatus) | Status of the approval (either `APPROVED` or `REJECTED`). |

### `approveDeployment` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deploymentApproval` | [`DeploymentApproval`](objects.md#deploymentapproval) | DeploymentApproval after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactCentralActivate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Activates Artifact Central for an organization by claiming a slug. Does not activate Artifact Central if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralActivateInput`

### `artifactCentralActivate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `slug` | [`String!`](scalars.md#string) | Slug to claim, Artifact Central's immutable identifier for the namespace. |

### `artifactCentralActivate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`ArtifactCentral`](objects.md#artifactcentral) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.The organization's registry: the one just provisioned, or the existing one when the organization is already activated. Null on every other refusal. |

## `artifactCentralArtifactDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes one artifact of an Artifact Central repository. Permanently deletes a published artifact on a hosted repository and evicts a cached artifact on a remote repository, following the kind of the repository addressed. On a hosted repository, the delete cannot be undone. Artifact Central accepts the request rather than completing it, so the mutation reports acceptance rather than completion. Re-read the artifact list to see the result. Does not delete the artifact if the `artifact_registry_ui` feature flag is disabled, or on a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralArtifactDeleteInput`

### `artifactCentralArtifactDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the artifact in Artifact Central, as returned by the `id` field on a package or image. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the artifact, unique within the organization. |

### `artifactCentralArtifactDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted artifact. Counters were read before the deletion applied, so they can lag its result. Null when the deletion was not applied. |

## `artifactCentralContainerTagDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes a container tag, identified by its name. Applies only to container repositories in Docker or OCI format. This mutation never reads the repository kind. Artifact Central decides the outcome from its own records. On a hosted repository, deletion permanently removes the tag and cannot be undone. On a remote repository, it evicts the cached tag reference. On a virtual repository, the request is passed through for Artifact Central to decide. Deleting a tag never removes the manifest it pointed at. Artifact Central accepts the request rather than completing it, so this mutation reports acceptance, not completion. Does not delete the tag if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralContainerTagDeleteInput`

### `artifactCentralContainerTagDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `imageId` | [`ID!`](scalars.md#id) | ID of the image holding the tag in Artifact Central, as returned by the `id` field on an image. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the tag, unique within the organization. |
| `tagName` | [`String!`](scalars.md#string) | Name of the tag to delete. Limited to 1024 characters. |

### `artifactCentralContainerTagDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted tag. A tag delete moves no repository counter. Null when the deletion was not accepted. |

## `artifactCentralDebianSigningKeyCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Generates a Debian signing key in the Artifact Registry namespace of the organization. The first key of the namespace becomes its default. Returns a top-level error with `retry_after` in its extensions when Artifact Registry is busy generating other keys. A namespace lookup that fails because Artifact Registry is unavailable returns the same error without `retry_after`. Not available if the `artifact_registry_ui` or `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralDebianSigningKeyCreateInput`

### `artifactCentralDebianSigningKeyCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `algorithm` | [`ArtifactCentralDebianSigningKeyAlgorithm`](enums.md#artifactcentraldebiansigningkeyalgorithm) | Algorithm of the key. Defaults to `RSA3072` in Artifact Registry. |
| `name` | [`String!`](scalars.md#string) | Name of the key, 1 to 64 characters from `a-z`, `0-9`, `-` and `_`, unique among the Debian keys of the namespace. Cannot be changed after creation. |

### `artifactCentralDebianSigningKeyCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `signingKey` | [`ArtifactCentralDebianSigningKey`](objects.md#artifactcentraldebiansigningkey) | Signing key created. Null when the creation was not applied. |

## `artifactCentralDebianSigningKeyDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Permanently deletes a Debian signing key of the Artifact Registry namespace of the organization. Refused while a repository selects the key, including a deleted repository not yet purged, and while the key is the default and other keys exist. Deleting an already-absent key still succeeds, with `deleted` false. Not available if the `artifact_registry_ui` or `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralDebianSigningKeyDeleteInput`

### `artifactCentralDebianSigningKeyDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the signing key in Artifact Registry. Not a GitLab global ID. |

### `artifactCentralDebianSigningKeyDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deleted` | [`Boolean`](scalars.md#boolean) | Whether Artifact Registry deleted a key. Only meaningful when `errors` is empty. False when Artifact Registry answered not found: the key was already absent, or Artifact Registry did not resolve the namespace or the caller cannot read it. False does not mean the key is gone. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactCentralDebianSigningKeySetDefault`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Makes a Debian signing key the default of the Artifact Registry namespace of the organization. The previous default stops being the default. Repositories keep the keys they selected. Not available if the `artifact_registry_ui` or `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralDebianSigningKeySetDefaultInput`

### `artifactCentralDebianSigningKeySetDefault` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the signing key in Artifact Registry. Not a GitLab global ID. |

### `artifactCentralDebianSigningKeySetDefault` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `signingKey` | [`ArtifactCentralDebianSigningKey`](objects.md#artifactcentraldebiansigningkey) | Signing key, now the default. Null when the change was not applied. |

## `artifactCentralDisable`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Disables Artifact Central for the organization resolved from the request context (the X-GitLab-Organization-ID header, or the user default organization). Does not disable Artifact Central if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralDisableInput`

### `artifactCentralDisable` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`ArtifactCentral`](objects.md#artifactcentral) | Registry after the transition. Null when the transition was rejected, for example an unknown namespace. |

## `artifactCentralEnable`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Enables Artifact Central for the organization resolved from the request context (the X-GitLab-Organization-ID header, or the user default organization). Does not enable Artifact Central if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralEnableInput`

### `artifactCentralEnable` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`ArtifactCentral`](objects.md#artifactcentral) | Registry after the transition. Null when the transition was rejected, for example an unknown namespace. |

## `artifactCentralManifestDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes a manifest, identified by its digest. Applies only to Docker or OCI container repositories, whose kind this mutation never reads. Artifact Central decides the outcome from its records, permanently removing the manifest on a hosted repository, evicting the cached copy on a remote one, or passing the request through on a virtual one. On a hosted repository, the delete cannot be undone. Deleting a manifest removes tags pointing at it and index entries where it is the parent, though a manifest it indexed survives untagged. Artifact Central accepts rather than completes the request, so this reports acceptance. Re-read the image's manifests afterward for the result. Does not delete the manifest if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralManifestDeleteInput`

### `artifactCentralManifestDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `digest` | [`String!`](scalars.md#string) | Content-addressable digest of the manifest, as returned by the `digest` field on a manifest. Limited to 512 characters. Deletion is refused if another manifest indexes this one as a child, and the error lists at most 10 blocking digests plus the total count. |
| `imageId` | [`ID!`](scalars.md#id) | ID of the image holding the manifest in Artifact Central, as returned by the `id` field on an image. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the manifest, unique within the organization. |

### `artifactCentralManifestDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted manifest. Counters were read before the deletion applied, so they can lag its result. Null when the deletion was not accepted. |

## `artifactCentralManifestsBulkDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Deletes up to 1000 manifests of one image, by digest. Applies to Docker and OCI repositories only. On a hosted repository, the delete is permanent and cannot be undone. On a remote repository, it evicts cached copies. A virtual repository holds no manifests, so the mutation returns not found in `errors`. Deleting a manifest removes its tags. The batch applies before the mutation returns. Only the named manifests are deleted: deleting an index leaves the manifests it indexes. A manifest that an index outside the batch references is skipped and not reported. Does not delete manifests if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralManifestsBulkDeleteInput`

### `artifactCentralManifestsBulkDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[String!]!`](scalars.md#string) | Content-addressable digests of the manifests to delete, as returned by the `digest` field on a manifest: `sha256:` followed by 64 lowercase hexadecimal characters. Takes 1 to 1000 entries, and a repeated digest counts toward the limit. A digest that names no manifest is ignored. Pass the list as a variable: the query text is limited to 10,000 characters. |
| `imageId` | [`ID!`](scalars.md#id) | ID of the image holding the manifests in Artifact Central, as returned by the `id` field on an image. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the image, unique within the organization. |

### `artifactCentralManifestsBulkDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deletedCount` | [`Int`](scalars.md#int) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Number of distinct manifests the batch deleted, as Artifact Registry reports it. Null when the batch was refused or not accepted, or Artifact Registry returns no count. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted manifests. Counters were read before the deletion applied, so they can lag its result. Null when the batch was refused or not accepted. |

## `artifactCentralNpmDistTagDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Permanently deletes one dist-tag of an npm package in an Artifact Central repository, addressed by its Artifact Central ID. Applies to npm repositories only. A non-npm repository is refused before any request reaches Artifact Central, and the refusal appears in the payload errors. A remote repository is refused the same way, because Artifact Central holds the dist-tags of a remote repository as a rewritten document rather than as individually addressable rows, so there is no dist-tag row to delete. Removes the dist-tag alone, never the version it named. The delete cannot be undone. The mutation reports acceptance rather than completion. Does not delete the dist-tag if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralNpmDistTagDeleteInput`

### `artifactCentralNpmDistTagDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the dist-tag in Artifact Central. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the dist-tag, unique within the organization. |

### `artifactCentralNpmDistTagDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted dist-tag. A dist-tag delete moves no repository counter. Null when the deletion was not accepted. |

## `artifactCentralRepositoryArtifactsDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes every artifact of an Artifact Central repository. Permanently deletes published artifacts on a hosted repository and evicts cached artifacts on a remote repository, following the kind of the repository addressed. On a hosted repository, the delete cannot be undone. Artifact Central accepts the request rather than completing it, so the mutation reports acceptance rather than completion. Re-read the artifact list to see the result. Does not delete the artifacts if the `artifact_registry_ui` feature flag is disabled, or on a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralRepositoryArtifactsDeleteInput`

### `artifactCentralRepositoryArtifactsDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the repository whose artifacts are deleted, unique within the organization. |

### `artifactCentralRepositoryArtifactsDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository the deletion targeted. Counters were read before the deletion applied, so they can lag its result. Null when the deletion was not applied. |

## `artifactCentralRepositoryCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Creates a repository in Artifact Central. Does not create the repository if the `artifact_registry_ui` feature flag is disabled, or for a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralRepositoryCreateInput`

### `artifactCentralRepositoryCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `debianSettings` | [`ArtifactCentralDebianSettingsInput`](input_objects.md#artifactcentraldebiansettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Signing keys of a hosted Debian repository. Cannot be combined with another settings argument. Not available if the `artifact_registry_go_debian_rpm` feature flag is disabled. |
| `description` | [`String`](scalars.md#string) | Human-readable description of the repository. |
| `format` | [`ArtifactCentralRepositoryFormat!`](enums.md#artifactcentralrepositoryformat) | Package format the repository holds. Cannot be changed after creation. |
| `kind` | [`ArtifactCentralRepositoryKind`](enums.md#artifactcentralrepositorykind) | How the repository sources its artifacts. Defaults to hosted in Artifact Central. |
| `name` | [`String!`](scalars.md#string) | Name of the repository, unique within the organization. |
| `rpmSettings` | [`ArtifactCentralRpmSettingsInput`](input_objects.md#artifactcentralrpmsettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Signing keys of an RPM repository. Cannot be combined with another settings argument. Not available if the `artifact_registry_go_debian_rpm` feature flag is disabled. |
| `settings` | [`ArtifactCentralRemoteSettingsInput`](input_objects.md#artifactcentralremotesettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.Upstream configuration. Required on a remote repository create, rejected on any other kind. |
| `upstreamRepositoryIds` | [`[ID!]`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Upstream repositories of a virtual repository, as Artifact Central repository IDs in resolution order. On update, replaces the whole upstream list, and an empty list removes every upstream. Rejected on any other kind. Maximum is 1000 IDs per request. Artifact Central sets a lower limit on how many upstreams a repository can have. |
| `visibility` | [`ArtifactCentralRepositoryVisibility`](enums.md#artifactcentralrepositoryvisibility) | Who can read the repository. |

### `artifactCentralRepositoryCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `refusedUpstreamRepositoryId` | [`ID`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Artifact Central ID of the first upstream list entry that Artifact Central refused. Null unless an entry was refused. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository created. Null when the creation was not applied. |

## `artifactCentralRepositoryDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Permanently deletes a repository in Artifact Central and every artifact it holds. The delete cannot be undone. Deleting an already-absent repository still succeeds. Does not delete the repository if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralRepositoryDeleteInput`

### `artifactCentralRepositoryDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the repository to delete, unique within the organization. |

### `artifactCentralRepositoryDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactCentralRepositoryTestConnection`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Tests the upstream connection of a remote repository in Artifact Central. Does not test the connection if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralRepositoryTestConnectionInput`

### `artifactCentralRepositoryTestConnection` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the repository to test, unique within the organization. |

### `artifactCentralRepositoryTestConnection` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `httpStatus` | [`Int`](scalars.md#int) | Status the upstream answered the probe with. Null when the probe failed in transport and no response arrived, and when no probe ran. |
| `lastHealthCheckedAt` | [`Time`](scalars.md#time) | Timestamp of the most recent health probe of the upstream, as it reads after this probe. Null when no verdict is recorded, including when this probe's own write did not land. |
| `lastHealthStatus` | [`ArtifactCentralHealthStatus`](enums.md#artifactcentralhealthstatus) | Stored health verdict as it reads after the probe. Can differ from `passed`, because Artifact Central moves it to `UNHEALTHY` only once consecutive failures reach its threshold. `UNKNOWN` when no verdict is recorded, including when this probe's own write did not land, and for a status this schema does not recognize. Null when no probe ran. |
| `passed` | [`Boolean`](scalars.md#boolean) | Indicates the upstream answered the probe with a status below 500. Reports reachability rather than credential validity, so an upstream 401 or 404 passes. Null when no probe ran. |

## `artifactCentralRepositoryUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Updates a repository in Artifact Central. Artifact Central writes the metadata fields and the settings in one transaction, so a failed update applies none of the changes. Does not update the repository if the `artifact_registry_ui` feature flag is disabled, or if `rpmSettings` or `debianSettings` is supplied and the `artifact_registry_go_debian_rpm` feature flag is disabled or the repository has another format.

**Input type:** `ArtifactCentralRepositoryUpdateInput`

### `artifactCentralRepositoryUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `debianSettings` | [`ArtifactCentralDebianSettingsInput`](input_objects.md#artifactcentraldebiansettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Signing keys of a hosted Debian repository. Cannot be combined with another settings argument. Not available if the `artifact_registry_go_debian_rpm` feature flag is disabled. |
| `description` | [`String`](scalars.md#string) | Human-readable description of the repository. |
| `name` | [`String!`](scalars.md#string) | Name of the repository to update, unique within the organization. Cannot be changed. |
| `rpmSettings` | [`ArtifactCentralRpmSettingsInput`](input_objects.md#artifactcentralrpmsettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Signing keys of an RPM repository. Cannot be combined with another settings argument. Not available if the `artifact_registry_go_debian_rpm` feature flag is disabled. |
| `settings` | [`ArtifactCentralRemoteSettingsInput`](input_objects.md#artifactcentralremotesettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.Upstream configuration. Required on a remote repository create, rejected on any other kind. |
| `upstreamRepositoryIds` | [`[ID!]`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Upstream repositories of a virtual repository, as Artifact Central repository IDs in resolution order. On update, replaces the whole upstream list, and an empty list removes every upstream. Rejected on any other kind. Maximum is 1000 IDs per request. Artifact Central sets a lower limit on how many upstreams a repository can have. |
| `visibility` | [`ArtifactCentralRepositoryVisibility`](enums.md#artifactcentralrepositoryvisibility) | Who can read the repository. |

### `artifactCentralRepositoryUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `refusedUpstreamRepositoryId` | [`ID`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Artifact Central ID of the first upstream list entry that Artifact Central refused. Null unless an entry was refused. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository updated. Null when the update was not applied. |

## `artifactCentralRoleBulkGrant`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Grants Artifact Central roles to users on resources in a single all-or-nothing operation. Replaces any role a user already holds on that resource. Does not grant roles if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralRoleBulkGrantInput`

### `artifactCentralRoleBulkGrant` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assignments` | [`[ArtifactCentralRoleAssignmentInput!]!`](input_objects.md#artifactcentralroleassignmentinput) | Role assignments to grant. All succeed or none are written. A maximum of 1000 assignments is allowed per request. |

### `artifactCentralRoleBulkGrant` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `grantedRoleCount` | [`Int`](scalars.md#int) | Number of role assignments granted. Present only on success. |

## `artifactCentralRoleBulkRevoke`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Revokes Artifact Central roles from users on resources in a single all-or-nothing operation. Users can revoke their own role. Does not revoke roles if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralRoleBulkRevokeInput`

### `artifactCentralRoleBulkRevoke` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `revocations` | [`[ArtifactCentralRoleRevocationInput!]!`](input_objects.md#artifactcentralrolerevocationinput) | Role revocations to apply. All succeed or none are applied. A maximum of 1000 revocations is allowed per request. |

### `artifactCentralRoleBulkRevoke` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `revokedRoleCount` | [`Int`](scalars.md#int) | Number of role assignments revoked. Present only on success. |

## `artifactCentralRoleGrant`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Grants an Artifact Central role to a user on a resource. Replaces any role the user already holds on that resource. Does not grant the role if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralRoleGrantInput`

### `artifactCentralRoleGrant` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeId` | [`UserID!`](scalars.md#userid) | Global ID of the user to grant the role to. |
| `resourceId` | [`String!`](scalars.md#string) | UUID of the Artifact Central resource (repository or namespace) the role applies to. |
| `role` | [`ArtifactCentralRole!`](enums.md#artifactcentralrole) | Artifact Central role to grant. |

### `artifactCentralRoleGrant` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactCentralRoleRevoke`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Revokes a user's Artifact Central role on a resource. Names no role: a user holds one role per resource, and revoking removes it. Users can revoke their own role. Does not revoke the role if the `artifact_registry_ui` feature flag is disabled.

**Input type:** `ArtifactCentralRoleRevokeInput`

### `artifactCentralRoleRevoke` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeId` | [`UserID!`](scalars.md#userid) | Global ID of the user to revoke the role from. |
| `resourceId` | [`String!`](scalars.md#string) | UUID of the Artifact Central resource (repository or namespace) the role is assigned on. |

### `artifactCentralRoleRevoke` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactCentralRpmSigningKeyCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Generates an RPM signing key in the Artifact Registry namespace of the organization. The first key of the namespace becomes its default. Returns a top-level error with `retry_after` in its extensions when Artifact Registry is busy generating other keys. A namespace lookup that fails because Artifact Registry is unavailable returns the same error without `retry_after`. Not available if the `artifact_registry_ui` or `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralRpmSigningKeyCreateInput`

### `artifactCentralRpmSigningKeyCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `algorithm` | [`ArtifactCentralRpmSigningKeyAlgorithm`](enums.md#artifactcentralrpmsigningkeyalgorithm) | Algorithm of the key. Defaults to `RSA3072` in Artifact Registry. |
| `name` | [`String!`](scalars.md#string) | Name of the key, 1 to 64 characters from `a-z`, `0-9`, `-` and `_`, unique among the RPM keys of the namespace. Cannot be changed after creation. |

### `artifactCentralRpmSigningKeyCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `signingKey` | [`ArtifactCentralRpmSigningKey`](objects.md#artifactcentralrpmsigningkey) | Signing key created. Null when the creation was not applied. |

## `artifactCentralRpmSigningKeyDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Permanently deletes an RPM signing key of the Artifact Registry namespace of the organization. Refused while a repository selects the key, including a deleted repository not yet purged, and while the key is the default and other keys exist. Deleting an already-absent key still succeeds, with `deleted` false. Not available if the `artifact_registry_ui` or `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralRpmSigningKeyDeleteInput`

### `artifactCentralRpmSigningKeyDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the signing key in Artifact Registry. Not a GitLab global ID. |

### `artifactCentralRpmSigningKeyDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deleted` | [`Boolean`](scalars.md#boolean) | Whether Artifact Registry deleted a key. Only meaningful when `errors` is empty. False when Artifact Registry answered not found: the key was already absent, or Artifact Registry did not resolve the namespace or the caller cannot read it. False does not mean the key is gone. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactCentralRpmSigningKeySetDefault`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Makes an RPM signing key the default of the Artifact Registry namespace of the organization. The previous default stops being the default. Repositories keep the keys they selected. Not available if the `artifact_registry_ui` or `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralRpmSigningKeySetDefaultInput`

### `artifactCentralRpmSigningKeySetDefault` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the signing key in Artifact Registry. Not a GitLab global ID. |

### `artifactCentralRpmSigningKeySetDefault` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `signingKey` | [`ArtifactCentralRpmSigningKey`](objects.md#artifactcentralrpmsigningkey) | Signing key, now the default. Null when the change was not applied. |

## `artifactCentralStartTrial`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Starts the Artifact Central trial of the current organization. Requires an organization owner. On GitLab Self-Managed and GitLab Dedicated, starts the trial of the whole instance and requires an administrator. On GitLab.com, the organization must have exactly one top-level group. Returns a resource-not-available error if the `artifact_registry_ui` or `artifact_registry_trial` feature flag is disabled.

**Input type:** `ArtifactCentralStartTrialInput`

### `artifactCentralStartTrial` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `trial` | [`ArtifactCentralTrial`](objects.md#artifactcentraltrial) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Trial after it started. Null when the trial did not start, or when it started but CustomersDot does not report it yet. Read `organization.artifactCentralTrial` again in that case. |

## `artifactCentralUpstreamRepositoryDissociate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

Removes an upstream repository association from a virtual repository in Artifact Central. The upstream repository and its artifacts remain unchanged, and Artifact Central compacts the remaining upstream positions. Succeeds even when the association is already gone, or the repository is missing, inaccessible, not virtual, or not of the given format. Does not remove the association if the `artifact_registry_ui` feature flag is disabled, or for a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralUpstreamRepositoryDissociateInput`

### `artifactCentralUpstreamRepositoryDissociate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `associationId` | [`ID!`](scalars.md#id) | ID of the upstream repository association to remove, as returned by the `id` field on an upstream repository association. Not a GitLab global ID. |
| `format` | [`ArtifactCentralRepositoryFormat!`](enums.md#artifactcentralrepositoryformat) | Package format of the virtual repository. |
| `name` | [`String!`](scalars.md#string) | Name of the virtual repository holding the upstream repository, unique within the organization. |

### `artifactCentralUpstreamRepositoryDissociate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactCentralUpstreamTestConnection`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Tests a supplied upstream connection for the remote repository create form in Artifact Central, before any repository exists to hold it. Does not test the connection if the `artifact_registry_ui` feature flag is disabled, or for a Go, RPM, or Debian upstream if the `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralUpstreamTestConnectionInput`

### `artifactCentralUpstreamTestConnection` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `credentials` | [`ArtifactCentralRemoteCredentialsInput`](input_objects.md#artifactcentralremotecredentialsinput) | Upstream credentials to probe with. Omit or pass null to probe unauthenticated. Accepted for every format, but ignored when probing a container upstream (docker or oci), whose probe is always unauthenticated. |
| `format` | [`ArtifactCentralRepositoryFormat!`](enums.md#artifactcentralrepositoryformat) | Package format of the upstream to probe. Decides the credential shape and the probe auth. |
| `url` | [`String!`](scalars.md#string) | Base URL of the upstream to probe. |

### `artifactCentralUpstreamTestConnection` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `httpStatus` | [`Int`](scalars.md#int) | Status the upstream answered the probe with. Null when the probe failed in transport and no response arrived, and when no probe ran. |
| `passed` | [`Boolean`](scalars.md#boolean) | Indicates the upstream answered the probe with a status below 500. Reports reachability rather than credential validity, so an upstream 401 or 404 passes. Null when no probe ran. |

## `artifactCentralVersionDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes one version of a package in an Artifact Central repository. Permanently deletes a published version on a hosted repository and evicts a cached version on a remote repository, following the kind of the repository addressed. On a hosted repository, the delete cannot be undone. Artifact Central accepts the request rather than completing it, so the mutation reports acceptance rather than completion. Re-read the version list to see the result. Does not delete the version if the `artifact_registry_ui` feature flag is disabled, or on a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralVersionDeleteInput`

### `artifactCentralVersionDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the version in Artifact Central, as returned by the `id` field on a version. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the version, unique within the organization. |

### `artifactCentralVersionDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted version. Counters were read before the deletion applied, so they can lag its result. Null when the deletion was not applied. |

## `artifactCentralVersionsBulkDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Deletes up to 1000 versions of one package in an Artifact Central repository, each with its files. On a hosted repository, the delete is permanent. On a remote repository, it evicts cached versions. A Maven or npm batch applies before the mutation returns. A Go batch runs in the background, so re-read the version list. A virtual repository holds no versions, and Artifact Registry does not bulk delete RPM or Debian versions, so both return not found in `errors`. On a hosted npm repository, deleting a version also removes its dist-tags, and deleting a package's last version removes the package. Does not delete versions if the `artifact_registry_ui` feature flag is disabled, or on a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

**Input type:** `ArtifactCentralVersionsBulkDeleteInput`

### `artifactCentralVersionsBulkDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[ID!]!`](scalars.md#id) | IDs of the versions to delete in Artifact Central, as returned by the `id` field on a version. Not GitLab global IDs. Takes 1 to 1000 entries, and a repeated ID counts toward the limit. IDs that name no version of the package are ignored. Pass the list as a variable: the query text is limited to 10,000 characters. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the package, unique within the organization. |
| `packageId` | [`ID!`](scalars.md#id) | ID of the package holding the versions in Artifact Central, as returned by the `id` field on a package. Not a GitLab global ID. |

### `artifactCentralVersionsBulkDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deletedCount` | [`Int`](scalars.md#int) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Number of distinct versions the batch deleted, as Artifact Registry reports it. Null when the batch was refused or not accepted, or Artifact Registry returns no count. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted versions. Counters were read before the deletion applied, so they can lag its result. Null when the batch was refused or not accepted. |

## `artifactDestroy`

**Input type:** `ArtifactDestroyInput`

### `artifactDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiJobArtifactID!`](scalars.md#cijobartifactid) | ID of the artifact to delete. |

### `artifactDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `artifact` | [`CiJobArtifact`](objects.md#cijobartifact) | Deleted artifact. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactRegistryActivate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Activates Artifact Central for an organization by claiming a slug. Does not activate Artifact Central if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralActivate` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryActivateInput`

### `artifactRegistryActivate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `slug` | [`String!`](scalars.md#string) | Slug to claim, Artifact Central's immutable identifier for the namespace. |

### `artifactRegistryActivate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`ArtifactCentral`](objects.md#artifactcentral) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.The organization's registry: the one just provisioned, or the existing one when the organization is already activated. Null on every other refusal. |

## `artifactRegistryArtifactDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes one artifact of an Artifact Central repository. Permanently deletes a published artifact on a hosted repository and evicts a cached artifact on a remote repository, following the kind of the repository addressed. On a hosted repository, the delete cannot be undone. Artifact Central accepts the request rather than completing it, so the mutation reports acceptance rather than completion. Re-read the artifact list to see the result. Does not delete the artifact if the `artifact_registry_ui` feature flag is disabled, or on a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralArtifactDelete` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryArtifactDeleteInput`

### `artifactRegistryArtifactDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the artifact in Artifact Central, as returned by the `id` field on a package or image. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the artifact, unique within the organization. |

### `artifactRegistryArtifactDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted artifact. Counters were read before the deletion applied, so they can lag its result. Null when the deletion was not applied. |

## `artifactRegistryContainerTagDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes a container tag, identified by its name. Applies only to container repositories in Docker or OCI format. This mutation never reads the repository kind. Artifact Central decides the outcome from its own records. On a hosted repository, deletion permanently removes the tag and cannot be undone. On a remote repository, it evicts the cached tag reference. On a virtual repository, the request is passed through for Artifact Central to decide. Deleting a tag never removes the manifest it pointed at. Artifact Central accepts the request rather than completing it, so this mutation reports acceptance, not completion. Does not delete the tag if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralContainerTagDelete` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryContainerTagDeleteInput`

### `artifactRegistryContainerTagDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `imageId` | [`ID!`](scalars.md#id) | ID of the image holding the tag in Artifact Central, as returned by the `id` field on an image. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the tag, unique within the organization. |
| `tagName` | [`String!`](scalars.md#string) | Name of the tag to delete. Limited to 1024 characters. |

### `artifactRegistryContainerTagDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted tag. A tag delete moves no repository counter. Null when the deletion was not accepted. |

## `artifactRegistryDebianSigningKeyCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Generates a Debian signing key in the Artifact Registry namespace of the organization. The first key of the namespace becomes its default. Returns a top-level error with `retry_after` in its extensions when Artifact Registry is busy generating other keys. A namespace lookup that fails because Artifact Registry is unavailable returns the same error without `retry_after`. Not available if the `artifact_registry_ui` or `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralDebianSigningKeyCreate` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryDebianSigningKeyCreateInput`

### `artifactRegistryDebianSigningKeyCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `algorithm` | [`ArtifactCentralDebianSigningKeyAlgorithm`](enums.md#artifactcentraldebiansigningkeyalgorithm) | Algorithm of the key. Defaults to `RSA3072` in Artifact Registry. |
| `name` | [`String!`](scalars.md#string) | Name of the key, 1 to 64 characters from `a-z`, `0-9`, `-` and `_`, unique among the Debian keys of the namespace. Cannot be changed after creation. |

### `artifactRegistryDebianSigningKeyCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `signingKey` | [`ArtifactCentralDebianSigningKey`](objects.md#artifactcentraldebiansigningkey) | Signing key created. Null when the creation was not applied. |

## `artifactRegistryDisable`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Disables Artifact Central for the organization resolved from the request context (the X-GitLab-Organization-ID header, or the user default organization). Does not disable Artifact Central if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralDisable` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryDisableInput`

### `artifactRegistryDisable` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`ArtifactCentral`](objects.md#artifactcentral) | Registry after the transition. Null when the transition was rejected, for example an unknown namespace. |

## `artifactRegistryEnable`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Enables Artifact Central for the organization resolved from the request context (the X-GitLab-Organization-ID header, or the user default organization). Does not enable Artifact Central if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralEnable` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryEnableInput`

### `artifactRegistryEnable` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`ArtifactCentral`](objects.md#artifactcentral) | Registry after the transition. Null when the transition was rejected, for example an unknown namespace. |

## `artifactRegistryManifestDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes a manifest, identified by its digest. Applies only to Docker or OCI container repositories, whose kind this mutation never reads. Artifact Central decides the outcome from its records, permanently removing the manifest on a hosted repository, evicting the cached copy on a remote one, or passing the request through on a virtual one. On a hosted repository, the delete cannot be undone. Deleting a manifest removes tags pointing at it and index entries where it is the parent, though a manifest it indexed survives untagged. Artifact Central accepts rather than completes the request, so this reports acceptance. Re-read the image's manifests afterward for the result. Does not delete the manifest if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralManifestDelete` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryManifestDeleteInput`

### `artifactRegistryManifestDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `digest` | [`String!`](scalars.md#string) | Content-addressable digest of the manifest, as returned by the `digest` field on a manifest. Limited to 512 characters. Deletion is refused if another manifest indexes this one as a child, and the error lists at most 10 blocking digests plus the total count. |
| `imageId` | [`ID!`](scalars.md#id) | ID of the image holding the manifest in Artifact Central, as returned by the `id` field on an image. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the manifest, unique within the organization. |

### `artifactRegistryManifestDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted manifest. Counters were read before the deletion applied, so they can lag its result. Null when the deletion was not accepted. |

## `artifactRegistryManifestsBulkDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Deletes up to 1000 manifests of one image, by digest. Applies to Docker and OCI repositories only. On a hosted repository, the delete is permanent and cannot be undone. On a remote repository, it evicts cached copies. A virtual repository holds no manifests, so the mutation returns not found in `errors`. Deleting a manifest removes its tags. The batch applies before the mutation returns. Only the named manifests are deleted: deleting an index leaves the manifests it indexes. A manifest that an index outside the batch references is skipped and not reported. Does not delete manifests if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralManifestsBulkDelete` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryManifestsBulkDeleteInput`

### `artifactRegistryManifestsBulkDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[String!]!`](scalars.md#string) | Content-addressable digests of the manifests to delete, as returned by the `digest` field on a manifest: `sha256:` followed by 64 lowercase hexadecimal characters. Takes 1 to 1000 entries, and a repeated digest counts toward the limit. A digest that names no manifest is ignored. Pass the list as a variable: the query text is limited to 10,000 characters. |
| `imageId` | [`ID!`](scalars.md#id) | ID of the image holding the manifests in Artifact Central, as returned by the `id` field on an image. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the image, unique within the organization. |

### `artifactRegistryManifestsBulkDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deletedCount` | [`Int`](scalars.md#int) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Number of distinct manifests the batch deleted, as Artifact Registry reports it. Null when the batch was refused or not accepted, or Artifact Registry returns no count. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted manifests. Counters were read before the deletion applied, so they can lag its result. Null when the batch was refused or not accepted. |

## `artifactRegistryNpmDistTagDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Permanently deletes one dist-tag of an npm package in an Artifact Central repository, addressed by its Artifact Central ID. Applies to npm repositories only. A non-npm repository is refused before any request reaches Artifact Central, and the refusal appears in the payload errors. A remote repository is refused the same way, because Artifact Central holds the dist-tags of a remote repository as a rewritten document rather than as individually addressable rows, so there is no dist-tag row to delete. Removes the dist-tag alone, never the version it named. The delete cannot be undone. The mutation reports acceptance rather than completion. Does not delete the dist-tag if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralNpmDistTagDelete` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryNpmDistTagDeleteInput`

### `artifactRegistryNpmDistTagDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the dist-tag in Artifact Central. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the dist-tag, unique within the organization. |

### `artifactRegistryNpmDistTagDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted dist-tag. A dist-tag delete moves no repository counter. Null when the deletion was not accepted. |

## `artifactRegistryRepositoryArtifactsDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes every artifact of an Artifact Central repository. Permanently deletes published artifacts on a hosted repository and evicts cached artifacts on a remote repository, following the kind of the repository addressed. On a hosted repository, the delete cannot be undone. Artifact Central accepts the request rather than completing it, so the mutation reports acceptance rather than completion. Re-read the artifact list to see the result. Does not delete the artifacts if the `artifact_registry_ui` feature flag is disabled, or on a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralRepositoryArtifactsDelete` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRepositoryArtifactsDeleteInput`

### `artifactRegistryRepositoryArtifactsDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the repository whose artifacts are deleted, unique within the organization. |

### `artifactRegistryRepositoryArtifactsDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository the deletion targeted. Counters were read before the deletion applied, so they can lag its result. Null when the deletion was not applied. |

## `artifactRegistryRepositoryCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Creates a repository in Artifact Central. Does not create the repository if the `artifact_registry_ui` feature flag is disabled, or for a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralRepositoryCreate` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRepositoryCreateInput`

### `artifactRegistryRepositoryCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `debianSettings` | [`ArtifactCentralDebianSettingsInput`](input_objects.md#artifactcentraldebiansettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Signing keys of a hosted Debian repository. Cannot be combined with another settings argument. Not available if the `artifact_registry_go_debian_rpm` feature flag is disabled. |
| `description` | [`String`](scalars.md#string) | Human-readable description of the repository. |
| `format` | [`ArtifactCentralRepositoryFormat!`](enums.md#artifactcentralrepositoryformat) | Package format the repository holds. Cannot be changed after creation. |
| `kind` | [`ArtifactCentralRepositoryKind`](enums.md#artifactcentralrepositorykind) | How the repository sources its artifacts. Defaults to hosted in Artifact Central. |
| `name` | [`String!`](scalars.md#string) | Name of the repository, unique within the organization. |
| `rpmSettings` | [`ArtifactCentralRpmSettingsInput`](input_objects.md#artifactcentralrpmsettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Signing keys of an RPM repository. Cannot be combined with another settings argument. Not available if the `artifact_registry_go_debian_rpm` feature flag is disabled. |
| `settings` | [`ArtifactCentralRemoteSettingsInput`](input_objects.md#artifactcentralremotesettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.Upstream configuration. Required on a remote repository create, rejected on any other kind. |
| `upstreamRepositoryIds` | [`[ID!]`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Upstream repositories of a virtual repository, as Artifact Central repository IDs in resolution order. On update, replaces the whole upstream list, and an empty list removes every upstream. Rejected on any other kind. Maximum is 1000 IDs per request. Artifact Central sets a lower limit on how many upstreams a repository can have. |
| `visibility` | [`ArtifactCentralRepositoryVisibility`](enums.md#artifactcentralrepositoryvisibility) | Who can read the repository. |

### `artifactRegistryRepositoryCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `refusedUpstreamRepositoryId` | [`ID`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Artifact Central ID of the first upstream list entry that Artifact Central refused. Null unless an entry was refused. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository created. Null when the creation was not applied. |

## `artifactRegistryRepositoryDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Permanently deletes a repository in Artifact Central and every artifact it holds. The delete cannot be undone. Deleting an already-absent repository still succeeds. Does not delete the repository if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralRepositoryDelete` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRepositoryDeleteInput`

### `artifactRegistryRepositoryDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the repository to delete, unique within the organization. |

### `artifactRegistryRepositoryDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactRegistryRepositoryTestConnection`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Tests the upstream connection of a remote repository in Artifact Central. Does not test the connection if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralRepositoryTestConnection` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRepositoryTestConnectionInput`

### `artifactRegistryRepositoryTestConnection` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the repository to test, unique within the organization. |

### `artifactRegistryRepositoryTestConnection` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `httpStatus` | [`Int`](scalars.md#int) | Status the upstream answered the probe with. Null when the probe failed in transport and no response arrived, and when no probe ran. |
| `lastHealthCheckedAt` | [`Time`](scalars.md#time) | Timestamp of the most recent health probe of the upstream, as it reads after this probe. Null when no verdict is recorded, including when this probe's own write did not land. |
| `lastHealthStatus` | [`ArtifactCentralHealthStatus`](enums.md#artifactcentralhealthstatus) | Stored health verdict as it reads after the probe. Can differ from `passed`, because Artifact Central moves it to `UNHEALTHY` only once consecutive failures reach its threshold. `UNKNOWN` when no verdict is recorded, including when this probe's own write did not land, and for a status this schema does not recognize. Null when no probe ran. |
| `passed` | [`Boolean`](scalars.md#boolean) | Indicates the upstream answered the probe with a status below 500. Reports reachability rather than credential validity, so an upstream 401 or 404 passes. Null when no probe ran. |

## `artifactRegistryRepositoryUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Updates a repository in Artifact Central. Artifact Central writes the metadata fields and the settings in one transaction, so a failed update applies none of the changes. Does not update the repository if the `artifact_registry_ui` feature flag is disabled, or if `rpmSettings` or `debianSettings` is supplied and the `artifact_registry_go_debian_rpm` feature flag is disabled or the repository has another format.

Alias of `artifactCentralRepositoryUpdate` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRepositoryUpdateInput`

### `artifactRegistryRepositoryUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `debianSettings` | [`ArtifactCentralDebianSettingsInput`](input_objects.md#artifactcentraldebiansettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Signing keys of a hosted Debian repository. Cannot be combined with another settings argument. Not available if the `artifact_registry_go_debian_rpm` feature flag is disabled. |
| `description` | [`String`](scalars.md#string) | Human-readable description of the repository. |
| `name` | [`String!`](scalars.md#string) | Name of the repository to update, unique within the organization. Cannot be changed. |
| `rpmSettings` | [`ArtifactCentralRpmSettingsInput`](input_objects.md#artifactcentralrpmsettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Signing keys of an RPM repository. Cannot be combined with another settings argument. Not available if the `artifact_registry_go_debian_rpm` feature flag is disabled. |
| `settings` | [`ArtifactCentralRemoteSettingsInput`](input_objects.md#artifactcentralremotesettingsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.Upstream configuration. Required on a remote repository create, rejected on any other kind. |
| `upstreamRepositoryIds` | [`[ID!]`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Upstream repositories of a virtual repository, as Artifact Central repository IDs in resolution order. On update, replaces the whole upstream list, and an empty list removes every upstream. Rejected on any other kind. Maximum is 1000 IDs per request. Artifact Central sets a lower limit on how many upstreams a repository can have. |
| `visibility` | [`ArtifactCentralRepositoryVisibility`](enums.md#artifactcentralrepositoryvisibility) | Who can read the repository. |

### `artifactRegistryRepositoryUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `refusedUpstreamRepositoryId` | [`ID`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Artifact Central ID of the first upstream list entry that Artifact Central refused. Null unless an entry was refused. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository updated. Null when the update was not applied. |

## `artifactRegistryRoleBulkGrant`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Grants Artifact Central roles to users on resources in a single all-or-nothing operation. Replaces any role a user already holds on that resource. Does not grant roles if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralRoleBulkGrant` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRoleBulkGrantInput`

### `artifactRegistryRoleBulkGrant` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assignments` | [`[ArtifactCentralRoleAssignmentInput!]!`](input_objects.md#artifactcentralroleassignmentinput) | Role assignments to grant. All succeed or none are written. A maximum of 1000 assignments is allowed per request. |

### `artifactRegistryRoleBulkGrant` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `grantedRoleCount` | [`Int`](scalars.md#int) | Number of role assignments granted. Present only on success. |

## `artifactRegistryRoleBulkRevoke`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Revokes Artifact Central roles from users on resources in a single all-or-nothing operation. Users can revoke their own role. Does not revoke roles if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralRoleBulkRevoke` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRoleBulkRevokeInput`

### `artifactRegistryRoleBulkRevoke` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `revocations` | [`[ArtifactCentralRoleRevocationInput!]!`](input_objects.md#artifactcentralrolerevocationinput) | Role revocations to apply. All succeed or none are applied. A maximum of 1000 revocations is allowed per request. |

### `artifactRegistryRoleBulkRevoke` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `revokedRoleCount` | [`Int`](scalars.md#int) | Number of role assignments revoked. Present only on success. |

## `artifactRegistryRoleGrant`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Grants an Artifact Central role to a user on a resource. Replaces any role the user already holds on that resource. Does not grant the role if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralRoleGrant` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRoleGrantInput`

### `artifactRegistryRoleGrant` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeId` | [`UserID!`](scalars.md#userid) | Global ID of the user to grant the role to. |
| `resourceId` | [`String!`](scalars.md#string) | UUID of the Artifact Central resource (repository or namespace) the role applies to. |
| `role` | [`ArtifactCentralRole!`](enums.md#artifactcentralrole) | Artifact Central role to grant. |

### `artifactRegistryRoleGrant` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactRegistryRoleRevoke`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Revokes a user's Artifact Central role on a resource. Names no role: a user holds one role per resource, and revoking removes it. Users can revoke their own role. Does not revoke the role if the `artifact_registry_ui` feature flag is disabled.

Alias of `artifactCentralRoleRevoke` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRoleRevokeInput`

### `artifactRegistryRoleRevoke` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeId` | [`UserID!`](scalars.md#userid) | Global ID of the user to revoke the role from. |
| `resourceId` | [`String!`](scalars.md#string) | UUID of the Artifact Central resource (repository or namespace) the role is assigned on. |

### `artifactRegistryRoleRevoke` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactRegistryRpmSigningKeyCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Generates an RPM signing key in the Artifact Registry namespace of the organization. The first key of the namespace becomes its default. Returns a top-level error with `retry_after` in its extensions when Artifact Registry is busy generating other keys. A namespace lookup that fails because Artifact Registry is unavailable returns the same error without `retry_after`. Not available if the `artifact_registry_ui` or `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralRpmSigningKeyCreate` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRpmSigningKeyCreateInput`

### `artifactRegistryRpmSigningKeyCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `algorithm` | [`ArtifactCentralRpmSigningKeyAlgorithm`](enums.md#artifactcentralrpmsigningkeyalgorithm) | Algorithm of the key. Defaults to `RSA3072` in Artifact Registry. |
| `name` | [`String!`](scalars.md#string) | Name of the key, 1 to 64 characters from `a-z`, `0-9`, `-` and `_`, unique among the RPM keys of the namespace. Cannot be changed after creation. |

### `artifactRegistryRpmSigningKeyCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `signingKey` | [`ArtifactCentralRpmSigningKey`](objects.md#artifactcentralrpmsigningkey) | Signing key created. Null when the creation was not applied. |

## `artifactRegistryRpmSigningKeyDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Permanently deletes an RPM signing key of the Artifact Registry namespace of the organization. Refused while a repository selects the key, including a deleted repository not yet purged, and while the key is the default and other keys exist. Deleting an already-absent key still succeeds, with `deleted` false. Not available if the `artifact_registry_ui` or `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralRpmSigningKeyDelete` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRpmSigningKeyDeleteInput`

### `artifactRegistryRpmSigningKeyDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the signing key in Artifact Registry. Not a GitLab global ID. |

### `artifactRegistryRpmSigningKeyDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deleted` | [`Boolean`](scalars.md#boolean) | Whether Artifact Registry deleted a key. Only meaningful when `errors` is empty. False when Artifact Registry answered not found: the key was already absent, or Artifact Registry did not resolve the namespace or the caller cannot read it. False does not mean the key is gone. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactRegistryRpmSigningKeySetDefault`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Makes an RPM signing key the default of the Artifact Registry namespace of the organization. The previous default stops being the default. Repositories keep the keys they selected. Not available if the `artifact_registry_ui` or `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralRpmSigningKeySetDefault` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryRpmSigningKeySetDefaultInput`

### `artifactRegistryRpmSigningKeySetDefault` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the signing key in Artifact Registry. Not a GitLab global ID. |

### `artifactRegistryRpmSigningKeySetDefault` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `signingKey` | [`ArtifactCentralRpmSigningKey`](objects.md#artifactcentralrpmsigningkey) | Signing key, now the default. Null when the change was not applied. |

## `artifactRegistryStartTrial`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Starts the Artifact Central trial of the current organization. Requires an organization owner. On GitLab Self-Managed and GitLab Dedicated, starts the trial of the whole instance and requires an administrator. On GitLab.com, the organization must have exactly one top-level group. Returns a resource-not-available error if the `artifact_registry_ui` or `artifact_registry_trial` feature flag is disabled.

Alias of `artifactCentralStartTrial` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryStartTrialInput`

### `artifactRegistryStartTrial` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `trial` | [`ArtifactCentralTrial`](objects.md#artifactcentraltrial) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Trial after it started. Null when the trial did not start, or when it started but CustomersDot does not report it yet. Read `organization.artifactCentralTrial` again in that case. |

## `artifactRegistryUpstreamRepositoryDissociate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

Removes an upstream repository association from a virtual repository in Artifact Central. The upstream repository and its artifacts remain unchanged, and Artifact Central compacts the remaining upstream positions. Succeeds even when the association is already gone, or the repository is missing, inaccessible, not virtual, or not of the given format. Does not remove the association if the `artifact_registry_ui` feature flag is disabled, or for a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralUpstreamRepositoryDissociate` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryUpstreamRepositoryDissociateInput`

### `artifactRegistryUpstreamRepositoryDissociate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `associationId` | [`ID!`](scalars.md#id) | ID of the upstream repository association to remove, as returned by the `id` field on an upstream repository association. Not a GitLab global ID. |
| `format` | [`ArtifactCentralRepositoryFormat!`](enums.md#artifactcentralrepositoryformat) | Package format of the virtual repository. |
| `name` | [`String!`](scalars.md#string) | Name of the virtual repository holding the upstream repository, unique within the organization. |

### `artifactRegistryUpstreamRepositoryDissociate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `artifactRegistryUpstreamTestConnection`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Tests a supplied upstream connection for the remote repository create form in Artifact Central, before any repository exists to hold it. Does not test the connection if the `artifact_registry_ui` feature flag is disabled, or for a Go, RPM, or Debian upstream if the `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralUpstreamTestConnection` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryUpstreamTestConnectionInput`

### `artifactRegistryUpstreamTestConnection` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `credentials` | [`ArtifactCentralRemoteCredentialsInput`](input_objects.md#artifactcentralremotecredentialsinput) | Upstream credentials to probe with. Omit or pass null to probe unauthenticated. Accepted for every format, but ignored when probing a container upstream (docker or oci), whose probe is always unauthenticated. |
| `format` | [`ArtifactCentralRepositoryFormat!`](enums.md#artifactcentralrepositoryformat) | Package format of the upstream to probe. Decides the credential shape and the probe auth. |
| `url` | [`String!`](scalars.md#string) | Base URL of the upstream to probe. |

### `artifactRegistryUpstreamTestConnection` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `httpStatus` | [`Int`](scalars.md#int) | Status the upstream answered the probe with. Null when the probe failed in transport and no response arrived, and when no probe ran. |
| `passed` | [`Boolean`](scalars.md#boolean) | Indicates the upstream answered the probe with a status below 500. Reports reachability rather than credential validity, so an upstream 401 or 404 passes. Null when no probe ran. |

## `artifactRegistryVersionDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes one version of a package in an Artifact Central repository. Permanently deletes a published version on a hosted repository and evicts a cached version on a remote repository, following the kind of the repository addressed. On a hosted repository, the delete cannot be undone. Artifact Central accepts the request rather than completing it, so the mutation reports acceptance rather than completion. Re-read the version list to see the result. Does not delete the version if the `artifact_registry_ui` feature flag is disabled, or on a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralVersionDelete` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryVersionDeleteInput`

### `artifactRegistryVersionDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID!`](scalars.md#id) | ID of the version in Artifact Central, as returned by the `id` field on a version. Not a GitLab global ID. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the version, unique within the organization. |

### `artifactRegistryVersionDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted version. Counters were read before the deletion applied, so they can lag its result. Null when the deletion was not applied. |

## `artifactRegistryVersionsBulkDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Deletes up to 1000 versions of one package in an Artifact Central repository, each with its files. On a hosted repository, the delete is permanent. On a remote repository, it evicts cached versions. A Maven or npm batch applies before the mutation returns. A Go batch runs in the background, so re-read the version list. A virtual repository holds no versions, and Artifact Registry does not bulk delete RPM or Debian versions, so both return not found in `errors`. On a hosted npm repository, deleting a version also removes its dist-tags, and deleting a package's last version removes the package. Does not delete versions if the `artifact_registry_ui` feature flag is disabled, or on a Go, RPM, or Debian repository if the `artifact_registry_go_debian_rpm` feature flag is disabled.

Alias of `artifactCentralVersionsBulkDelete` kept for one milestone during the Artifact Central rename. Will be removed in 19.8.

**Input type:** `ArtifactRegistryVersionsBulkDeleteInput`

### `artifactRegistryVersionsBulkDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[ID!]!`](scalars.md#id) | IDs of the versions to delete in Artifact Central, as returned by the `id` field on a version. Not GitLab global IDs. Takes 1 to 1000 entries, and a repeated ID counts toward the limit. IDs that name no version of the package are ignored. Pass the list as a variable: the query text is limited to 10,000 characters. |
| `name` | [`String!`](scalars.md#string) | Name of the repository holding the package, unique within the organization. |
| `packageId` | [`ID!`](scalars.md#id) | ID of the package holding the versions in Artifact Central, as returned by the `id` field on a package. Not a GitLab global ID. |

### `artifactRegistryVersionsBulkDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deletedCount` | [`Int`](scalars.md#int) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Number of distinct versions the batch deleted, as Artifact Registry reports it. Null when the batch was refused or not accepted, or Artifact Registry returns no count. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `repository` | [`ArtifactCentralRepository`](objects.md#artifactcentralrepository) | Repository holding the deleted versions. Counters were read before the deletion applied, so they can lag its result. Null when the batch was refused or not accepted. |

## `ascpComponentCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.

**Input type:** `AscpComponentCreateInput`

### `ascpComponentCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Component description. |
| `expectedUserBehavior` | [`String`](scalars.md#string) | Expected user behavior for the component. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |
| `scanId` | [`SecurityAscpScanID!`](scalars.md#securityascpscanid) | ID of the scan when the component was discovered. |
| `subDirectory` | [`String!`](scalars.md#string) | Sub-directory path containing the component. |
| `title` | [`String!`](scalars.md#string) | Component title. |

### `ascpComponentCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `component` | [`AscpComponent`](objects.md#ascpcomponent) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.Created component. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `ascpScanCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `AscpScanCreateInput`

### `ascpScanCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `baseCommitSha` | [`String`](scalars.md#string) | Base commit SHA for incremental scans. |  |
| `baseScanId` | [`SecurityAscpScanID`](scalars.md#securityascpscanid) | ID of the base scan for incremental scans. |  |
| `commitSha` | [`String!`](scalars.md#string) | Git commit SHA that was scanned. |  |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |  |
| `scanType` | [`AscpScanType`](enums.md#ascpscantype) | Type of scan (default: full). | `FULL` |

### `ascpScanCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `scan` | [`AscpScan`](objects.md#ascpscan) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.Created scan. |

## `ascpSecurityContextCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.

**Input type:** `AscpSecurityContextCreateInput`

### `ascpSecurityContextCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `authenticationModel` | [`String`](scalars.md#string) | How users authenticate to the component. |
| `authorizationModel` | [`String`](scalars.md#string) | How access is controlled. |
| `componentId` | [`SecurityAscpComponentID!`](scalars.md#securityascpcomponentid) | ID of the component. |
| `dataSensitivity` | [`String`](scalars.md#string) | Whether the component handles sensitive data: `true` or `false`. GitLab saves other values, but the `sensitiveData` vulnerability filter treats them as unknown. |
| `guidelines` | [`[AscpSecurityGuidelineInput!]!`](input_objects.md#ascpsecurityguidelineinput) | List of security guidelines. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |
| `scanId` | [`SecurityAscpScanID!`](scalars.md#securityascpscanid) | ID of the scan when the security context was created. |
| `securityBoundary` | [`[AscpSecurityBoundary!]`](enums.md#ascpsecurityboundary) | Security boundaries the component sits on. |
| `summary` | [`String`](scalars.md#string) | High-level threat model summary. |

### `ascpSecurityContextCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityContext` | [`AscpSecurityContext`](objects.md#ascpsecuritycontext) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.Created security context. |

## `auditEventsAmazonS3ConfigurationCreate`

Deprecated in GitLab 18.10. Use `groupAuditEventStreamingDestinationsCreate` with `amazonS3` category instead.

**Input type:** `AuditEventsAmazonS3ConfigurationCreateInput`

### `auditEventsAmazonS3ConfigurationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `accessKeyXid` | [`String!`](scalars.md#string) | Access key ID of the Amazon S3 account. |
| `awsRegion` | [`String!`](scalars.md#string) | AWS region where the bucket is created. |
| `bucketName` | [`String!`](scalars.md#string) | Name of the bucket where the audit events would be logged. |
| `groupPath` | [`ID!`](scalars.md#id) | Group path. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `secretAccessKey` | [`String!`](scalars.md#string) | Secret access key of the Amazon S3 account. |

### `auditEventsAmazonS3ConfigurationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `amazonS3Configuration` | [`AmazonS3ConfigurationType`](objects.md#amazons3configurationtype) | configuration created. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsAmazonS3ConfigurationDelete`

Deprecated in GitLab 18.10. Use `groupAuditEventStreamingDestinationsDelete` instead.

**Input type:** `AuditEventsAmazonS3ConfigurationDeleteInput`

### `auditEventsAmazonS3ConfigurationDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AuditEventsAmazonS3ConfigurationID!`](scalars.md#auditeventsamazons3configurationid) | ID of the Amazon S3 configuration to destroy. |

### `auditEventsAmazonS3ConfigurationDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsAmazonS3ConfigurationUpdate`

Deprecated in GitLab 18.10. Use `groupAuditEventStreamingDestinationsUpdate` instead.

**Input type:** `AuditEventsAmazonS3ConfigurationUpdateInput`

### `auditEventsAmazonS3ConfigurationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `accessKeyXid` | [`String`](scalars.md#string) | Access key ID of the Amazon S3 account. |
| `active` | [`Boolean`](scalars.md#boolean) | Active status of the destination. |
| `awsRegion` | [`String`](scalars.md#string) | AWS region where the bucket is created. |
| `bucketName` | [`String`](scalars.md#string) | Name of the bucket where the audit events would be logged. |
| `id` | [`AuditEventsAmazonS3ConfigurationID!`](scalars.md#auditeventsamazons3configurationid) | ID of the Amazon S3 configuration to update. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `secretAccessKey` | [`String`](scalars.md#string) | Secret access key of the Amazon S3 account. |

### `auditEventsAmazonS3ConfigurationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `amazonS3Configuration` | [`AmazonS3ConfigurationType`](objects.md#amazons3configurationtype) | Updated Amazon S3 configuration. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsGroupDestinationDenylistEventsAdd`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

**Input type:** `AuditEventsGroupDestinationDenylistEventsAddInput`

### `auditEventsGroupDestinationDenylistEventsAdd` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsGroupExternalStreamingDestinationID!`](scalars.md#auditeventsgroupexternalstreamingdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to add to the denylist. |

### `auditEventsGroupDestinationDenylistEventsAdd` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `eventTypeFilters` | [`[String!]`](scalars.md#string) | List of denylisted event type filters for the audit event external destination. |

## `auditEventsGroupDestinationDenylistEventsDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

**Input type:** `AuditEventsGroupDestinationDenylistEventsDeleteInput`

### `auditEventsGroupDestinationDenylistEventsDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsGroupExternalStreamingDestinationID!`](scalars.md#auditeventsgroupexternalstreamingdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to remove from the denylist. |

### `auditEventsGroupDestinationDenylistEventsDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsGroupDestinationEventsAdd`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

**Input type:** `AuditEventsGroupDestinationEventsAddInput`

### `auditEventsGroupDestinationEventsAdd` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsGroupExternalStreamingDestinationID!`](scalars.md#auditeventsgroupexternalstreamingdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to add for streaming. |

### `auditEventsGroupDestinationEventsAdd` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `eventTypeFilters` | [`[String!]`](scalars.md#string) | List of event type filters for the audit event external destination. |

## `auditEventsGroupDestinationEventsDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

**Input type:** `AuditEventsGroupDestinationEventsDeleteInput`

### `auditEventsGroupDestinationEventsDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsGroupExternalStreamingDestinationID!`](scalars.md#auditeventsgroupexternalstreamingdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to remove from streaming. |

### `auditEventsGroupDestinationEventsDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsGroupDestinationNamespaceFilterCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

**Input type:** `AuditEventsGroupDestinationNamespaceFilterCreateInput`

### `auditEventsGroupDestinationNamespaceFilterCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsGroupExternalStreamingDestinationID!`](scalars.md#auditeventsgroupexternalstreamingdestinationid) | Destination ID. |
| `namespacePath` | [`String`](scalars.md#string) | Full path of the namespace(only project or group). |

### `auditEventsGroupDestinationNamespaceFilterCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `namespaceFilter` | [`GroupAuditEventNamespaceFilter`](objects.md#groupauditeventnamespacefilter) | Namespace filter created. |

## `auditEventsGroupDestinationNamespaceFilterDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

**Input type:** `AuditEventsGroupDestinationNamespaceFilterDeleteInput`

### `auditEventsGroupDestinationNamespaceFilterDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespaceFilterId` | [`AuditEventsGroupNamespaceFilterID!`](scalars.md#auditeventsgroupnamespacefilterid) | Namespace filter ID. |

### `auditEventsGroupDestinationNamespaceFilterDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsInstanceAmazonS3ConfigurationCreate`

Deprecated in GitLab 18.10. Use `instanceAuditEventStreamingDestinationsCreate` with `amazonS3` category instead.

**Input type:** `AuditEventsInstanceAmazonS3ConfigurationCreateInput`

### `auditEventsInstanceAmazonS3ConfigurationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `accessKeyXid` | [`String!`](scalars.md#string) | Access key ID of the Amazon S3 account. |
| `awsRegion` | [`String!`](scalars.md#string) | AWS region where the bucket is created. |
| `bucketName` | [`String!`](scalars.md#string) | Name of the bucket where the audit events would be logged. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `secretAccessKey` | [`String!`](scalars.md#string) | Secret access key of the Amazon S3 account. |

### `auditEventsInstanceAmazonS3ConfigurationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `instanceAmazonS3Configuration` | [`InstanceAmazonS3ConfigurationType`](objects.md#instanceamazons3configurationtype) | Created instance Amazon S3 configuration. |

## `auditEventsInstanceAmazonS3ConfigurationDelete`

Deprecated in GitLab 18.10. Use `instanceAuditEventStreamingDestinationsDelete` instead.

**Input type:** `AuditEventsInstanceAmazonS3ConfigurationDeleteInput`

### `auditEventsInstanceAmazonS3ConfigurationDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AuditEventsInstanceAmazonS3ConfigurationID!`](scalars.md#auditeventsinstanceamazons3configurationid) | ID of the instance-level Amazon S3 configuration to delete. |

### `auditEventsInstanceAmazonS3ConfigurationDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsInstanceAmazonS3ConfigurationUpdate`

Deprecated in GitLab 18.10. Use `instanceAuditEventStreamingDestinationsUpdate` instead.

**Input type:** `AuditEventsInstanceAmazonS3ConfigurationUpdateInput`

### `auditEventsInstanceAmazonS3ConfigurationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `accessKeyXid` | [`String`](scalars.md#string) | Access key ID of the Amazon S3 account. |
| `active` | [`Boolean`](scalars.md#boolean) | Active status of the destination. |
| `awsRegion` | [`String`](scalars.md#string) | AWS region where the bucket is created. |
| `bucketName` | [`String`](scalars.md#string) | Name of the bucket where the audit events would be logged. |
| `id` | [`AuditEventsInstanceAmazonS3ConfigurationID!`](scalars.md#auditeventsinstanceamazons3configurationid) | ID of the instance-level Amazon S3 configuration to update. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `secretAccessKey` | [`String`](scalars.md#string) | Secret access key of the Amazon S3 account. |

### `auditEventsInstanceAmazonS3ConfigurationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `instanceAmazonS3Configuration` | [`InstanceAmazonS3ConfigurationType`](objects.md#instanceamazons3configurationtype) | Updated instance-level Amazon S3 configuration. |

## `auditEventsInstanceDestinationDenylistEventsAdd`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

**Input type:** `AuditEventsInstanceDestinationDenylistEventsAddInput`

### `auditEventsInstanceDestinationDenylistEventsAdd` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsInstanceExternalStreamingDestinationID!`](scalars.md#auditeventsinstanceexternalstreamingdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to add to the denylist (maximum is 1000). |

### `auditEventsInstanceDestinationDenylistEventsAdd` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `eventTypeFilters` | [`[String!]`](scalars.md#string) | List of denylisted event type filters for the audit event external destination. |

## `auditEventsInstanceDestinationDenylistEventsDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

**Input type:** `AuditEventsInstanceDestinationDenylistEventsDeleteInput`

### `auditEventsInstanceDestinationDenylistEventsDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsInstanceExternalStreamingDestinationID!`](scalars.md#auditeventsinstanceexternalstreamingdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to remove from the denylist (maximum is 1000). |

### `auditEventsInstanceDestinationDenylistEventsDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsInstanceDestinationEventsAdd`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

**Input type:** `AuditEventsInstanceDestinationEventsAddInput`

### `auditEventsInstanceDestinationEventsAdd` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsInstanceExternalStreamingDestinationID!`](scalars.md#auditeventsinstanceexternalstreamingdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to add for streaming. |

### `auditEventsInstanceDestinationEventsAdd` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `eventTypeFilters` | [`[String!]`](scalars.md#string) | List of event type filters for the audit event external destination. |

## `auditEventsInstanceDestinationEventsDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

**Input type:** `AuditEventsInstanceDestinationEventsDeleteInput`

### `auditEventsInstanceDestinationEventsDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsInstanceExternalStreamingDestinationID!`](scalars.md#auditeventsinstanceexternalstreamingdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to remove from streaming. |

### `auditEventsInstanceDestinationEventsDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsInstanceDestinationNamespaceFilterCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.

**Input type:** `AuditEventsInstanceDestinationNamespaceFilterCreateInput`

### `auditEventsInstanceDestinationNamespaceFilterCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsInstanceExternalStreamingDestinationID!`](scalars.md#auditeventsinstanceexternalstreamingdestinationid) | Destination ID. |
| `namespacePath` | [`String`](scalars.md#string) | Full path of the namespace. Project or group namespaces only. |

### `auditEventsInstanceDestinationNamespaceFilterCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `namespaceFilter` | [`InstanceAuditEventNamespaceFilter`](objects.md#instanceauditeventnamespacefilter) | Namespace filter to be created. |

## `auditEventsInstanceDestinationNamespaceFilterDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.

**Input type:** `AuditEventsInstanceDestinationNamespaceFilterDeleteInput`

### `auditEventsInstanceDestinationNamespaceFilterDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespaceFilterId` | [`AuditEventsInstanceNamespaceFilterID!`](scalars.md#auditeventsinstancenamespacefilterid) | Namespace filter ID. |

### `auditEventsInstanceDestinationNamespaceFilterDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsStreamingDestinationEventsAdd`

Deprecated in GitLab 18.10. Use `auditEventsGroupDestinationEventsAdd` instead.

**Input type:** `AuditEventsStreamingDestinationEventsAddInput`

### `auditEventsStreamingDestinationEventsAdd` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsExternalAuditEventDestinationID!`](scalars.md#auditeventsexternalauditeventdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to add for streaming. |

### `auditEventsStreamingDestinationEventsAdd` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `eventTypeFilters` | [`[String!]`](scalars.md#string) | List of event type filters for the audit event external destination. |

## `auditEventsStreamingDestinationEventsRemove`

Deprecated in GitLab 18.10. Use `auditEventsGroupDestinationEventsRemove` instead.

**Input type:** `AuditEventsStreamingDestinationEventsRemoveInput`

### `auditEventsStreamingDestinationEventsRemove` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsExternalAuditEventDestinationID!`](scalars.md#auditeventsexternalauditeventdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to remove from streaming. |

### `auditEventsStreamingDestinationEventsRemove` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsStreamingDestinationInstanceEventsAdd`

Deprecated in GitLab 18.10. Use `auditEventsInstanceDestinationEventsAdd` instead.

**Input type:** `AuditEventsStreamingDestinationInstanceEventsAddInput`

### `auditEventsStreamingDestinationInstanceEventsAdd` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsInstanceExternalAuditEventDestinationID!`](scalars.md#auditeventsinstanceexternalauditeventdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to add for streaming. |

### `auditEventsStreamingDestinationInstanceEventsAdd` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `eventTypeFilters` | [`[String!]`](scalars.md#string) | List of event type filters for the audit event external destination. |

## `auditEventsStreamingDestinationInstanceEventsRemove`

Deprecated in GitLab 18.10. Use `auditEventsInstanceDestinationEventsRemove` instead.

**Input type:** `AuditEventsStreamingDestinationInstanceEventsRemoveInput`

### `auditEventsStreamingDestinationInstanceEventsRemove` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsInstanceExternalAuditEventDestinationID!`](scalars.md#auditeventsinstanceexternalauditeventdestinationid) | Destination id. |
| `eventTypeFilters` | [`[String!]!`](scalars.md#string) | List of event type filters to remove from streaming. |

### `auditEventsStreamingDestinationInstanceEventsRemove` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsStreamingHeadersCreate`

Deprecated in GitLab 18.10. Configure headers by using the streaming destination configuration. Use `groupAuditEventStreamingDestinationsUpdate`.

**Input type:** `AuditEventsStreamingHeadersCreateInput`

### `auditEventsStreamingHeadersCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `active` | [`Boolean`](scalars.md#boolean) | Boolean option determining whether header is active or not. | `true` |
| `destinationId` | [`AuditEventsExternalAuditEventDestinationID!`](scalars.md#auditeventsexternalauditeventdestinationid) | Destination to associate header with. |  |
| `key` | [`String!`](scalars.md#string) | Header key. |  |
| `value` | [`String!`](scalars.md#string) | Header value. |  |

### `auditEventsStreamingHeadersCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `header` | [`AuditEventStreamingHeader`](objects.md#auditeventstreamingheader) | Created header. |

## `auditEventsStreamingHeadersDestroy`

Deprecated in GitLab 18.10. Configure headers by using the streaming destination configuration. Use `groupAuditEventStreamingDestinationsUpdate`.

**Input type:** `AuditEventsStreamingHeadersDestroyInput`

### `auditEventsStreamingHeadersDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `headerId` | [`AuditEventsStreamingHeaderID!`](scalars.md#auditeventsstreamingheaderid) | Header to delete. |

### `auditEventsStreamingHeadersDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsStreamingHeadersUpdate`

Deprecated in GitLab 18.10. Configure headers by using the streaming destination configuration. Use `groupAuditEventStreamingDestinationsUpdate`.

**Input type:** `AuditEventsStreamingHeadersUpdateInput`

### `auditEventsStreamingHeadersUpdate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `active` | [`Boolean`](scalars.md#boolean) | Boolean option determining whether header is active or not. | `null` |
| `headerId` | [`AuditEventsStreamingHeaderID!`](scalars.md#auditeventsstreamingheaderid) | Header to update. |  |
| `key` | [`String`](scalars.md#string) | Header key. | `null` |
| `value` | [`String`](scalars.md#string) | Header value. | `null` |

### `auditEventsStreamingHeadersUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `header` | [`AuditEventStreamingHeader`](objects.md#auditeventstreamingheader) | Updates header. |

## `auditEventsStreamingHttpNamespaceFiltersAdd`

Deprecated in GitLab 18.10. Use `auditEventsGroupDestinationNamespaceFilterCreate` instead.

**Input type:** `AuditEventsStreamingHTTPNamespaceFiltersAddInput`

### `auditEventsStreamingHttpNamespaceFiltersAdd` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationId` | [`AuditEventsExternalAuditEventDestinationID!`](scalars.md#auditeventsexternalauditeventdestinationid) | Destination ID. |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project. |

### `auditEventsStreamingHttpNamespaceFiltersAdd` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `namespaceFilter` | [`AuditEventStreamingHTTPNamespaceFilter`](objects.md#auditeventstreaminghttpnamespacefilter) | Namespace filter created. |

## `auditEventsStreamingHttpNamespaceFiltersDelete`

Deprecated in GitLab 18.10. Use `auditEventsGroupDestinationNamespaceFilterDelete` instead.

**Input type:** `AuditEventsStreamingHTTPNamespaceFiltersDeleteInput`

### `auditEventsStreamingHttpNamespaceFiltersDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespaceFilterId` | [`AuditEventsStreamingHTTPNamespaceFilterID!`](scalars.md#auditeventsstreaminghttpnamespacefilterid) | Namespace filter ID. |

### `auditEventsStreamingHttpNamespaceFiltersDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsStreamingInstanceHeadersCreate`

Deprecated in GitLab 18.10. Configure headers by using the streaming destination configuration. Use `instanceAuditEventStreamingDestinationsUpdate`.

**Input type:** `AuditEventsStreamingInstanceHeadersCreateInput`

### `auditEventsStreamingInstanceHeadersCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `active` | [`Boolean`](scalars.md#boolean) | Boolean option determining whether header is active or not. | `true` |
| `destinationId` | [`AuditEventsInstanceExternalAuditEventDestinationID!`](scalars.md#auditeventsinstanceexternalauditeventdestinationid) | Instance level external destination to associate header with. |  |
| `key` | [`String!`](scalars.md#string) | Header key. |  |
| `value` | [`String!`](scalars.md#string) | Header value. |  |

### `auditEventsStreamingInstanceHeadersCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `header` | [`AuditEventsStreamingInstanceHeader`](objects.md#auditeventsstreaminginstanceheader) | Created header. |

## `auditEventsStreamingInstanceHeadersDestroy`

Deprecated in GitLab 18.10. Configure headers by using the streaming destination configuration. Use `instanceAuditEventStreamingDestinationsUpdate`.

**Input type:** `AuditEventsStreamingInstanceHeadersDestroyInput`

### `auditEventsStreamingInstanceHeadersDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `headerId` | [`AuditEventsStreamingInstanceHeaderID!`](scalars.md#auditeventsstreaminginstanceheaderid) | Header to delete. |

### `auditEventsStreamingInstanceHeadersDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `auditEventsStreamingInstanceHeadersUpdate`

Deprecated in GitLab 18.10. Configure headers by using the streaming destination configuration. Use `instanceAuditEventStreamingDestinationsUpdate`.

**Input type:** `AuditEventsStreamingInstanceHeadersUpdateInput`

### `auditEventsStreamingInstanceHeadersUpdate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `active` | [`Boolean`](scalars.md#boolean) | Boolean option determining whether header is active or not. | `null` |
| `headerId` | [`AuditEventsStreamingInstanceHeaderID!`](scalars.md#auditeventsstreaminginstanceheaderid) | Header to update. |  |
| `key` | [`String`](scalars.md#string) | Header key. | `null` |
| `value` | [`String`](scalars.md#string) | Header value. | `null` |

### `auditEventsStreamingInstanceHeadersUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `header` | [`AuditEventsStreamingInstanceHeader`](objects.md#auditeventsstreaminginstanceheader) | Updates header. |

## `awardEmojiAdd`

**Input type:** `AwardEmojiAddInput`

### `awardEmojiAdd` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `awardableId` | [`AwardableID!`](scalars.md#awardableid) | Global ID of the awardable resource. |
| `name` | [`String!`](scalars.md#string) | Emoji name. |

### `awardEmojiAdd` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `awardEmoji` | [`AwardEmoji`](objects.md#awardemoji) | Emoji reactions after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `awardEmojiRemove`

**Input type:** `AwardEmojiRemoveInput`

### `awardEmojiRemove` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `awardableId` | [`AwardableID!`](scalars.md#awardableid) | Global ID of the awardable resource. |
| `name` | [`String!`](scalars.md#string) | Emoji name. |

### `awardEmojiRemove` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `awardEmoji` | [`AwardEmoji`](objects.md#awardemoji) | Emoji reactions after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `awardEmojiToggle`

**Input type:** `AwardEmojiToggleInput`

### `awardEmojiToggle` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `awardableId` | [`AwardableID!`](scalars.md#awardableid) | Global ID of the awardable resource. |
| `name` | [`String!`](scalars.md#string) | Emoji name. |

### `awardEmojiToggle` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `awardEmoji` | [`AwardEmoji`](objects.md#awardemoji) | Emoji reactions after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `toggledOn` | [`Boolean!`](scalars.md#boolean) | Indicates the status of the emoji. True if the toggle awarded the emoji, and false if the toggle removed the emoji. |

## `boardEpicCreate`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `BoardEpicCreateInput`

### `boardEpicCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `boardId` | [`BoardsEpicBoardID!`](scalars.md#boardsepicboardid) | Global ID of the board that the epic is in. |
| `groupPath` | [`ID!`](scalars.md#id) | Group the epic to create is in. |
| `listId` | [`BoardsEpicListID!`](scalars.md#boardsepiclistid) | Global ID of the epic board list in which epic will be created. |
| `title` | [`String!`](scalars.md#string) | Title of the epic. |

### `boardEpicCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epic` | [`Epic`](objects.md#epic) | Epic after creation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `boardListCreate`

**Input type:** `BoardListCreateInput`

### `boardListCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeId` | [`UserID`](scalars.md#userid) | Global ID of an existing user. |
| `backlog` | [`Boolean`](scalars.md#boolean) | Create the backlog list. |
| `boardId` | [`BoardID!`](scalars.md#boardid) | Global ID of the issue board to mutate. |
| `iterationId` | [`IterationID`](scalars.md#iterationid) | Global ID of an existing iteration. |
| `labelId` | [`LabelID`](scalars.md#labelid) | Global ID of an existing label. |
| `milestoneId` | [`MilestoneID`](scalars.md#milestoneid) | Global ID of an existing milestone. |
| `position` | [`Int`](scalars.md#int) | Position of the list. |
| `statusId` | [`WorkItemsStatusesStatusID`](scalars.md#workitemsstatusesstatusid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.0.Global ID of an existing status. |

### `boardListCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `list` | [`BoardList`](objects.md#boardlist) | Issue list in the issue board. |

## `boardListUpdateLimitMetrics`

**Input type:** `BoardListUpdateLimitMetricsInput`

### `boardListUpdateLimitMetrics` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `limitMetric` | [`ListLimitMetric`](enums.md#listlimitmetric) | New limit metric type for the list. |
| `listId` | [`ListID!`](scalars.md#listid) | Global ID of the list. |
| `maxIssueCount` | [`Int`](scalars.md#int) | New maximum issue count limit. |
| `maxIssueWeight` | [`Int`](scalars.md#int) | New maximum issue weight limit. |

### `boardListUpdateLimitMetrics` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `list` | [`BoardList`](objects.md#boardlist) | Updated list. |

## `branchDelete`

**Input type:** `BranchDeleteInput`

### `branchDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the branch. |
| `projectPath` | [`ID!`](scalars.md#id) | Project full path the branch is associated with. |

### `branchDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branch` | [`Branch`](objects.md#branch) | Branch after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `branchRuleApprovalProjectRuleCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.10.

**Input type:** `branchRuleApprovalProjectRuleCreateInput`

### `branchRuleApprovalProjectRuleCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `approvalsRequired` | [`Int!`](scalars.md#int) | How many approvals are required to satisfy rule. |
| `branchRuleId` | [`ProjectsBranchRuleID!`](scalars.md#projectsbranchruleid) | Global ID of the branch rule to destroy. |
| `coverageMinimumThreshold` | [`Float`](scalars.md#float) | Minimum code coverage threshold (0-100). Approval is required if coverage falls below the specified threshold. |
| `groupIds` | [`[ID!]`](scalars.md#id) | List of IDs of Groups that can approval rule. |
| `name` | [`String!`](scalars.md#string) | Name of the approval rule. |
| `userIds` | [`[ID!]`](scalars.md#id) | List of IDs of Users that can approval rule. |

### `branchRuleApprovalProjectRuleCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `approvalRule` | [`ApprovalProjectRule`](objects.md#approvalprojectrule) | Approval rule after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `branchRuleCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.7.

**Input type:** `BranchRuleCreateInput`

### `branchRuleCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Branch name, with wildcards, for the branch rules. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path to the project that the branch is associated with. |

### `branchRuleCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branchRule` | [`BranchRule`](objects.md#branchrule) | Branch rule after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `branchRuleDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.9.

**Input type:** `BranchRuleDeleteInput`

### `branchRuleDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ProjectsBranchRuleID!`](scalars.md#projectsbranchruleid) | Global ID of the branch rule to destroy. |

### `branchRuleDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branchRule` | [`BranchRule`](objects.md#branchrule) | Branch rule after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `branchRuleExternalStatusCheckCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.11.

Create a new external status check from a branch rule.

**Input type:** `BranchRuleExternalStatusCheckCreateInput`

### `branchRuleExternalStatusCheckCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branchRuleId` | [`ProjectsBranchRuleID!`](scalars.md#projectsbranchruleid) | Global ID of the branch rule to update. |
| `externalUrl` | [`String!`](scalars.md#string) | URL of external status check resource. |
| `name` | [`String!`](scalars.md#string) | Name of the external status check. |
| `sharedSecret` | [`String`](scalars.md#string) | HMAC shared secret for authenticating external status check requests. |

### `branchRuleExternalStatusCheckCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `externalStatusCheck` | [`ExternalStatusCheck`](objects.md#externalstatuscheck) | New status check after mutation. |

## `branchRuleExternalStatusCheckDestroy`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

Destroy an external status check from a branch rule.

**Input type:** `BranchRuleExternalStatusCheckDestroyInput`

### `branchRuleExternalStatusCheckDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branchRuleId` | [`ProjectsBranchRuleID!`](scalars.md#projectsbranchruleid) | Global ID of the branch rule. |
| `id` | [`MergeRequestsExternalStatusCheckID!`](scalars.md#mergerequestsexternalstatuscheckid) | Global ID of the external status check to destroy. |

### `branchRuleExternalStatusCheckDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `branchRuleExternalStatusCheckUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

Update an external status check from a branch rule.

**Input type:** `BranchRuleExternalStatusCheckUpdateInput`

### `branchRuleExternalStatusCheckUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branchRuleId` | [`ProjectsBranchRuleID!`](scalars.md#projectsbranchruleid) | Global ID of the branch rule. |
| `externalUrl` | [`String!`](scalars.md#string) | External URL of the external status check. |
| `id` | [`MergeRequestsExternalStatusCheckID!`](scalars.md#mergerequestsexternalstatuscheckid) | Global ID of the external status check to update. |
| `name` | [`String!`](scalars.md#string) | Name of the external status check. |
| `sharedSecret` | [`String`](scalars.md#string) | HMAC shared secret for authenticating external status check requests. |

### `branchRuleExternalStatusCheckUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `externalStatusCheck` | [`ExternalStatusCheck`](objects.md#externalstatuscheck) | Updated external status check after mutation. |

## `branchRuleSquashOptionCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Create a squash option for a branch rule.

**Input type:** `BranchRuleSquashOptionCreateInput`

### `branchRuleSquashOptionCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branchRuleId` | [`ProjectsBranchRuleID!`](scalars.md#projectsbranchruleid) | Global ID of the branch rule. |
| `squashOption` | [`SquashOptionSetting!`](enums.md#squashoptionsetting) | Squash option to set for the branch rule. |

### `branchRuleSquashOptionCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `squashOption` | [`SquashOption`](objects.md#squashoption) | Created squash option after mutation. |

## `branchRuleSquashOptionDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

Delete a squash option for a branch rule.

**Input type:** `BranchRuleSquashOptionDeleteInput`

### `branchRuleSquashOptionDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branchRuleId` | [`ProjectsBranchRuleID!`](scalars.md#projectsbranchruleid) | Global ID of the branch rule. |

### `branchRuleSquashOptionDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `branchRuleSquashOptionUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

Update a squash option for a branch rule.

**Input type:** `BranchRuleSquashOptionUpdateInput`

### `branchRuleSquashOptionUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branchRuleId` | [`ProjectsBranchRuleID!`](scalars.md#projectsbranchruleid) | Global ID of the branch rule. |
| `squashOption` | [`SquashOptionSetting!`](enums.md#squashoptionsetting) | Squash option after mutation. |

### `branchRuleSquashOptionUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `squashOption` | [`SquashOption`](objects.md#squashoption) | Updated squash option after mutation. |

## `branchRuleUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.7.

**Input type:** `BranchRuleUpdateInput`

### `branchRuleUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branchProtection` | [`BranchProtectionInput`](input_objects.md#branchprotectioninput) | Branch protections configured for the branch rule. |
| `id` | [`ProjectsBranchRuleID!`](scalars.md#projectsbranchruleid) | Global ID of the branch rule to update. |
| `name` | [`String!`](scalars.md#string) | Branch name, with wildcards, for the branch rules. |

### `branchRuleUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branchRule` | [`BranchRule`](objects.md#branchrule) | Branch rule after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `bulkDestroyJobArtifacts`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.10.

**Input type:** `BulkDestroyJobArtifactsInput`

### `bulkDestroyJobArtifacts` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[CiJobArtifactID!]!`](scalars.md#cijobartifactid) | Global IDs of the job artifacts to destroy. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Global Project ID of the job artifacts to destroy. Incompatible with projectPath. |

### `bulkDestroyJobArtifacts` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destroyedCount` | [`Int`](scalars.md#int) | Number of job artifacts deleted. |
| `destroyedIds` | [`[CiJobArtifactID!]`](scalars.md#cijobartifactid) | IDs of job artifacts that were deleted. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `bulkEnableDevopsAdoptionNamespaces`

**Status**: Beta.

**Input type:** `BulkEnableDevopsAdoptionNamespacesInput`

### `bulkEnableDevopsAdoptionNamespaces` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `displayNamespaceId` | [`NamespaceID`](scalars.md#namespaceid) | Display namespace ID. |
| `namespaceIds` | [`[NamespaceID!]!`](scalars.md#namespaceid) | List of Namespace IDs. |

### `bulkEnableDevopsAdoptionNamespaces` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enabledNamespaces` | [`[DevopsAdoptionEnabledNamespace!]`](objects.md#devopsadoptionenablednamespace) | Enabled namespaces after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `bulkRunnerDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.3.

**Input type:** `BulkRunnerDeleteInput`

### `bulkRunnerDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[CiRunnerID!]`](scalars.md#cirunnerid) | IDs of the runners to delete. |

### `bulkRunnerDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deletedCount` | [`Int`](scalars.md#int) | Number of records effectively deleted. Only present if operation was performed synchronously. |
| `deletedIds` | [`[CiRunnerID!]`](scalars.md#cirunnerid) | IDs of records effectively deleted. Only present if operation was performed synchronously. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `bulkSetVulnerabilityFindingsCustomRiskScores`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Bulk set custom risk scores for vulnerability findings using individual UUID entries.
This operation is best-effort: valid updates are applied even if some fail.

**Input type:** `BulkSetVulnerabilityFindingsCustomRiskScoresInput`

### `bulkSetVulnerabilityFindingsCustomRiskScores` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |
| `updates` | [`[FindingCustomRiskScoresSetInput!]!`](input_objects.md#findingcustomriskscoressetinput) | List of finding UUIDs with custom risk scores. A maximum of 1000 updates is allowed per request. |

### `bulkSetVulnerabilityFindingsCustomRiskScores` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigned` | [`Int`](scalars.md#int) | Number of findings for which a custom risk score was successfully assigned. |
| `errors` | [`[FindingCustomRiskScoresSetError!]!`](objects.md#findingcustomriskscoresseterror) | Errors encountered during the mutation. |
| `removed` | [`Int`](scalars.md#int) | Number of findings for which a custom risk score was successfully removed. |
| `skipped` | [`Int`](scalars.md#int) | Number of findings that were skipped due to errors or not found. |

## `bulkSetVulnerabilityFindingsDueDates`

Bulk set due dates for vulnerability findings using individual UUID entries.
This operation is best-effort: valid updates are applied even if some fail.

**Input type:** `BulkSetVulnerabilityFindingsDueDatesInput`

### `bulkSetVulnerabilityFindingsDueDates` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectFullPath` | [`String!`](scalars.md#string) | Full path of the project. |
| `updates` | [`[FindingDueDatesSetInput!]!`](input_objects.md#findingduedatessetinput) | List of finding UUIDs with due dates. A maximum of 1000 updates is allowed per request. |

### `bulkSetVulnerabilityFindingsDueDates` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigned` | [`Int`](scalars.md#int) | Number of findings for which a due date was successfully assigned. |
| `errors` | [`[FindingDueDatesSetError!]!`](objects.md#findingduedatesseterror) | Errors encountered during the mutation. A maximum of 1000 errors are returned per request. |
| `removed` | [`Int`](scalars.md#int) | Number of findings for which a due date was successfully removed. |
| `skipped` | [`Int`](scalars.md#int) | Number of findings that were skipped due to errors or not found. |

## `bulkUpdateAiToolRules`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

Bulk updates permission settings for multiple AI tool rules.

**Input type:** `BulkUpdateAiToolRulesInput`

### `bulkUpdateAiToolRules` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID!`](scalars.md#id) | Full path of the root namespace to update tool rules for. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project to update tool rules for. When provided, rules can only be stricter than the namespace rule. |
| `toolRules` | [`[BulkToolRuleInput!]!`](input_objects.md#bulktoolruleinput) | Tool rules to update (maximum 100 entries). Each entry replaces the whole rule, so a partial entry clears the access types it omits. |

### `bulkUpdateAiToolRules` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `results` | [`[BulkToolRuleResult!]!`](objects.md#bulktoolruleresult) | Results for each tool rule update, including any per-item errors. |

## `bulkUpdateSecurityAttributes`

**Input type:** `BulkUpdateSecurityAttributesInput`

### `bulkUpdateSecurityAttributes` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `attributes` | [`[SecurityAttributeID!]!`](scalars.md#securityattributeid) | Global IDs of security attributes to apply. |
| `items` | [`[ID!]!`](scalars.md#id) | Global IDs of groups and projects to update. |
| `mode` | [`SecurityAttributeBulkUpdateMode!`](enums.md#securityattributebulkupdatemode) | Update mode: add, remove, or replace attributes. |

### `bulkUpdateSecurityAttributes` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered while initiating the bulk update operation. |

## `cancelVulnerabilityWorkflow`

Cancels a vulnerability workflow execution.

**Input type:** `CancelVulnerabilityWorkflowInput`

### `cancelVulnerabilityWorkflow` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Global ID of the project. |
| `workflow` | [`VulnerabilityDuoWorkflow!`](enums.md#vulnerabilityduoworkflow) | Workflow to cancel. |

### `cancelVulnerabilityWorkflow` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errorReason` | [`VulnerabilityWorkflowErrorReason`](enums.md#vulnerabilityworkflowerrorreason) | Machine-readable reason for the mutation error. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `execution` | [`VulnerabilityWorkflowExecution`](objects.md#vulnerabilityworkflowexecution) | Workflow execution. |

## `catalogResourcesCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.11.

**Input type:** `CatalogResourcesCreateInput`

### `catalogResourcesCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Project path belonging to the catalog resource. |

### `catalogResourcesCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `catalogResourcesDestroy`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.6.

**Input type:** `CatalogResourcesDestroyInput`

### `catalogResourcesDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Project path belonging to the catalog resource. |

### `catalogResourcesDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdApplicationCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

Creates a continuous deployment application in an organization.

**Input type:** `CdApplicationCreateInput`

### `cdApplicationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the application. |
| `name` | [`String!`](scalars.md#string) | Name of the application. |
| `organizationId` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | Global ID of the organization to create the application in. |
| `services` | [`[CdServiceInput!]`](input_objects.md#cdserviceinput) | Services to create in the application, up to 1000. |

### `cdApplicationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `application` | [`CdApplication`](objects.md#cdapplication) | Application created by the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdApplicationFlowDefinitionCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Creates a new pipeline version of a continuous deployment application flow definition.

**Input type:** `CdApplicationFlowDefinitionCreateInput`

### `cdApplicationFlowDefinitionCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `applicationId` | [`CdApplicationID!`](scalars.md#cdapplicationid) | Global ID of the application to create the flow definition for. |
| `definition` | [`String!`](scalars.md#string) | Body of the flow definition. |

### `cdApplicationFlowDefinitionCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `applicationFlowDefinition` | [`CdApplicationFlowDefinition`](objects.md#cdapplicationflowdefinition) | Application flow definition created by the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdApplicationLinkCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Creates a link on a continuous deployment application.

**Input type:** `CdApplicationLinkCreateInput`

### `cdApplicationLinkCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `applicationId` | [`CdApplicationID!`](scalars.md#cdapplicationid) | Global ID of the application to create the link in. |
| `linkType` | [`CdApplicationLinkType!`](enums.md#cdapplicationlinktype) | Type of the link. |
| `name` | [`String!`](scalars.md#string) | Name of the link. |
| `url` | [`String!`](scalars.md#string) | URL of the link. |

### `cdApplicationLinkCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `applicationLink` | [`CdApplicationLink`](objects.md#cdapplicationlink) | Link created by the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdApplicationLinkDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Deletes a link on a continuous deployment application.

**Input type:** `CdApplicationLinkDeleteInput`

### `cdApplicationLinkDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CdApplicationLinkID!`](scalars.md#cdapplicationlinkid) | Global ID of the link to delete. |

### `cdApplicationLinkDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdApplicationLinkUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Updates a link on a continuous deployment application.

**Input type:** `CdApplicationLinkUpdateInput`

### `cdApplicationLinkUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CdApplicationLinkID!`](scalars.md#cdapplicationlinkid) | Global ID of the link to update. |
| `linkType` | [`CdApplicationLinkType`](enums.md#cdapplicationlinktype) | Type of the link. |
| `name` | [`String`](scalars.md#string) | Name of the link. |
| `url` | [`String`](scalars.md#string) | URL of the link. |

### `cdApplicationLinkUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `applicationLink` | [`CdApplicationLink`](objects.md#cdapplicationlink) | Link updated by the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdApplicationUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Updates a continuous deployment application.

**Input type:** `CdApplicationUpdateInput`

### `cdApplicationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the application. |
| `id` | [`CdApplicationID!`](scalars.md#cdapplicationid) | Global ID of the application to update. |
| `name` | [`String`](scalars.md#string) | Name of the application. |

### `cdApplicationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `application` | [`CdApplication`](objects.md#cdapplication) | Application updated by the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdArtifactSourceCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Creates a continuous deployment artifact source for a service.

**Input type:** `CdArtifactSourceCreateInput`

### `cdArtifactSourceCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the artifact source. |
| `serviceId` | [`CdServiceID!`](scalars.md#cdserviceid) | Global ID of the service to create the artifact source for. |
| `sourceConfig` | [`JSON`](scalars.md#json) | Configuration of the artifact source, defined by the consuming driver. |
| `sourceRef` | [`String!`](scalars.md#string) | Reference of the artifact source. |

### `cdArtifactSourceCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `artifactSource` | [`CdArtifactSource`](objects.md#cdartifactsource) | Artifact source created by the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdEnvironmentCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

Creates a continuous deployment environment in an organization.

**Input type:** `CdEnvironmentCreateInput`

### `cdEnvironmentCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the environment. |
| `environmentDriverBinding` | [`CdEnvironmentDriverBindingInput!`](input_objects.md#cdenvironmentdriverbindinginput) | Driver binding to create for the environment. |
| `name` | [`String!`](scalars.md#string) | Name of the environment. |
| `organizationId` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | Global ID of the organization to create the environment in. |
| `tier` | [`CdEnvironmentTier!`](enums.md#cdenvironmenttier) | Tier of the environment. |

### `cdEnvironmentCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `environment` | [`CdEnvironment`](objects.md#cdenvironment) | Environment created by the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdEnvironmentDriverBindingCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Creates a new versioned driver binding for a continuous deployment environment.

**Input type:** `CdEnvironmentDriverBindingCreateInput`

### `cdEnvironmentDriverBindingCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `environmentDriverBinding` | [`CdEnvironmentDriverBindingInput!`](input_objects.md#cdenvironmentdriverbindinginput) | Driver binding to create for the environment. |
| `environmentId` | [`CdEnvironmentID!`](scalars.md#cdenvironmentid) | Global ID of the environment to bind the driver to. |

### `cdEnvironmentDriverBindingCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `environmentDriverBinding` | [`CdEnvironmentDriverBinding`](objects.md#cdenvironmentdriverbinding) | Environment driver binding created by the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdEnvironmentUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Updates a continuous deployment environment.

**Input type:** `CdEnvironmentUpdateInput`

### `cdEnvironmentUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the environment. |
| `id` | [`CdEnvironmentID!`](scalars.md#cdenvironmentid) | Global ID of the environment to update. |
| `name` | [`String`](scalars.md#string) | Name of the environment. |
| `tier` | [`CdEnvironmentTier`](enums.md#cdenvironmenttier) | Tier of the environment. |

### `cdEnvironmentUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `environment` | [`CdEnvironment`](objects.md#cdenvironment) | Environment updated by the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `cdRolloutCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Creates a continuous deployment rollout in an organization.

**Input type:** `CdRolloutCreateInput`

### `cdRolloutCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `organizationId` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | Global ID of the organization to create the rollout in. |
| `versionSetId` | [`CdVersionSetID!`](scalars.md#cdversionsetid) | Global ID of the version set the rollout deploys. |

### `cdRolloutCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `rollout` | [`CdRollout`](objects.md#cdrollout) | Rollout created by the mutation. |

## `cdRolloutGateResolve`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Resolves an open approval gate on a continuous deployment rollout by recording the decision in the rollout transition journal.

**Input type:** `CdRolloutGateResolveInput`

### `cdRolloutGateResolve` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CdRolloutID!`](scalars.md#cdrolloutid) | Global ID of the rollout whose approval gate is being resolved. |
| `resolutionReason` | [`String`](scalars.md#string) | Reason for the decision. |
| `status` | [`CdRolloutGateStatus!`](enums.md#cdrolloutgatestatus) | Decision to record for the approval gate. |

### `cdRolloutGateResolve` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `rolloutTransition` | [`CdRolloutTransition`](objects.md#cdrollouttransition) | Rollout transition journal entry created by the mutation. |

## `cdServiceCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Creates a continuous deployment service in an application.

**Input type:** `CdServiceCreateInput`

### `cdServiceCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `applicationId` | [`CdApplicationID!`](scalars.md#cdapplicationid) | Global ID of the application to create the service in. |
| `description` | [`String`](scalars.md#string) | Description of the service. |
| `name` | [`String!`](scalars.md#string) | Name of the service. |

### `cdServiceCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `service` | [`CdService`](objects.md#cdservice) | Service created by the mutation. |

## `cdServiceUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Updates a continuous deployment service.

**Input type:** `CdServiceUpdateInput`

### `cdServiceUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the service. |
| `id` | [`CdServiceID!`](scalars.md#cdserviceid) | Global ID of the service to update. |
| `name` | [`String`](scalars.md#string) | Name of the service. |

### `cdServiceUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `service` | [`CdService`](objects.md#cdservice) | Service updated by the mutation. |

## `cdVersionCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Creates a continuous deployment version from a free-text name, for artifacts GitLab did not observe being pushed.

**Input type:** `CdVersionCreateInput`

### `cdVersionCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `artifactSourceId` | [`CdArtifactSourceID!`](scalars.md#cdartifactsourceid) | Global ID of the artifact source to create the version for. |
| `name` | [`String!`](scalars.md#string) | Name of the version. |

### `cdVersionCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `version` | [`CdVersion`](objects.md#cdversion) | Version created by the mutation. |

## `cdVersionSetCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Creates a continuous deployment version set in an application.

**Input type:** `CdVersionSetCreateInput`

### `cdVersionSetCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `applicationId` | [`CdApplicationID!`](scalars.md#cdapplicationid) | Global ID of the application to create the version set in. |
| `description` | [`String`](scalars.md#string) | Description of the version set. |
| `name` | [`String!`](scalars.md#string) | Name of the version set. |
| `versionIds` | [`[CdVersionID!]!`](scalars.md#cdversionid) | Global IDs of the versions that make up the version set, one per service. A version set must contain at least one version. |

### `cdVersionSetCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `versionSet` | [`CdVersionSet`](objects.md#cdversionset) | Version set created by the mutation. |

## `ciJobTokenScopeAddGroupOrProject`

**Input type:** `CiJobTokenScopeAddGroupOrProjectInput`

### `ciJobTokenScopeAddGroupOrProject` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `defaultPermissions` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.8.Indicates whether default permissions are enabled (true) or fine-grained permissions are enabled (false). | `true` |
| `jobTokenPolicies` | [`[CiJobTokenScopePolicies!]`](enums.md#cijobtokenscopepolicies) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.5.List of policies added to the CI job token scope. Is ignored if job token policies are disabled. | `[]` |
| `projectPath` | [`ID!`](scalars.md#id) | Project that the CI job token scope belongs to. |  |
| `targetPath` | [`ID!`](scalars.md#id) | Group or project to be added to the CI job token scope. |  |

### `ciJobTokenScopeAddGroupOrProject` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ciJobTokenScope` | [`CiJobTokenScopeType`](objects.md#cijobtokenscopetype) | CI job token's access scope. |
| `ciJobTokenScopeAllowlistEntry` | [`CiJobTokenScopeAllowlistEntry`](objects.md#cijobtokenscopeallowlistentry) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.6.Allowlist entry for the CI job token's access scope. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `ciJobTokenScopeAddProject`

**Input type:** `CiJobTokenScopeAddProjectInput`

### `ciJobTokenScopeAddProject` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `direction` | [`CiJobTokenScopeDirection`](enums.md#cijobtokenscopedirection) | Deprecated in GitLab 16.0. Outbound job token scope is being removed. This field can now only be set to INBOUND. |
| `projectPath` | [`ID!`](scalars.md#id) | Project that the CI job token scope belongs to. |
| `targetProjectPath` | [`ID!`](scalars.md#id) | Project to be added to the CI job token scope. |

### `ciJobTokenScopeAddProject` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ciJobTokenScope` | [`CiJobTokenScopeType`](objects.md#cijobtokenscopetype) | CI job token's access scope. |
| `ciJobTokenScopeAllowlistEntry` | [`CiJobTokenScopeAllowlistEntry`](objects.md#cijobtokenscopeallowlistentry) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.6.Allowlist entry for the CI job token's access scope. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `ciJobTokenScopeRemoveGroup`

**Input type:** `CiJobTokenScopeRemoveGroupInput`

### `ciJobTokenScopeRemoveGroup` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Project that the CI job token scope belongs to. |
| `targetGroupPath` | [`ID!`](scalars.md#id) | Group to be removed from the CI job token scope. |

### `ciJobTokenScopeRemoveGroup` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ciJobTokenScope` | [`CiJobTokenScopeType`](objects.md#cijobtokenscopetype) | CI job token's access scope. |
| `ciJobTokenScopeAllowlistEntry` | [`CiJobTokenScopeAllowlistEntry`](objects.md#cijobtokenscopeallowlistentry) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.6.Allowlist entry for the CI job token's access scope. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `ciJobTokenScopeRemoveProject`

**Input type:** `CiJobTokenScopeRemoveProjectInput`

### `ciJobTokenScopeRemoveProject` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `direction` | [`CiJobTokenScopeDirection`](enums.md#cijobtokenscopedirection) | Deprecated in GitLab 16.9. Outbound job token scope is being removed. This field can now only be set to INBOUND. |
| `projectPath` | [`ID!`](scalars.md#id) | Project that the CI job token scope belongs to. |
| `targetProjectPath` | [`ID!`](scalars.md#id) | Project to be removed from the CI job token scope. |

### `ciJobTokenScopeRemoveProject` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ciJobTokenScope` | [`CiJobTokenScopeType`](objects.md#cijobtokenscopetype) | CI job token's access scope. |
| `ciJobTokenScopeAllowlistEntry` | [`CiJobTokenScopeAllowlistEntry`](objects.md#cijobtokenscopeallowlistentry) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.6.Allowlist entry for the CI job token's access scope. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `ciJobTokenScopeUpdatePolicies`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.6.

**Input type:** `CiJobTokenScopeUpdatePoliciesInput`

### `ciJobTokenScopeUpdatePolicies` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `defaultPermissions` | [`Boolean!`](scalars.md#boolean) | Indicates whether default permissions are enabled (true) or fine-grained permissions are enabled (false). |
| `jobTokenPolicies` | [`[CiJobTokenScopePolicies!]!`](enums.md#cijobtokenscopepolicies) | List of policies added to the CI job token scope. |
| `projectPath` | [`ID!`](scalars.md#id) | Project that the CI job token scope belongs to. |
| `targetPath` | [`ID!`](scalars.md#id) | Group or project that the CI job token targets. |

### `ciJobTokenScopeUpdatePolicies` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ciJobTokenScopeAllowlistEntry` | [`CiJobTokenScopeAllowlistEntry`](objects.md#cijobtokenscopeallowlistentry) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.6.Allowlist entry for the CI job token's access scope. Null when resetting to default permissions removes the current project's entry. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `ciLint`

Linted and processed contents of a CI config.
Should not be requested more than once per request.

**Input type:** `CiLintInput`

### `ciLint` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `content` | [`String!`](scalars.md#string) | Contents of `.gitlab-ci.yml`. |
| `dryRun` | [`Boolean`](scalars.md#boolean) | Run pipeline creation simulation, or only do static check. |
| `projectPath` | [`ID!`](scalars.md#id) | Project of the CI config. |
| `ref` | [`String`](scalars.md#string) | Ref to use when linting. Default is the project default branch. |

### `ciLint` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `config` | [`CiConfigV2`](objects.md#ciconfigv2) | Linted CI config and metadata. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `ciVariablesSecretsMigrationRetryDuoSession`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Starts a GitLab Duo session of the current CI/CD variable migration again, for the same secrets. Use it when the session did not start or failed.

**Input type:** `CiVariablesSecretsMigrationRetryDuoSessionInput`

### `ciVariablesSecretsMigrationRetryDuoSession` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Project of the migration. |
| `sessionId` | [`String!`](scalars.md#string) | ID of the session to start again. |

### `ciVariablesSecretsMigrationRetryDuoSession` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `duoSession` | [`CiVariablesSecretsMigrationDuoSession`](objects.md#civariablessecretsmigrationduosession) | Session that started again. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |

## `ciVariablesSecretsMigrationStart`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Starts copying CI/CD variables of a project to secrets in its secrets manager, in the background. The variables are not changed. Replaces the previous migration of the project.

**Input type:** `CiVariablesSecretsMigrationStartInput`

### `ciVariablesSecretsMigrationStart` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `projectPath` | [`ID!`](scalars.md#id) | Project of the CI/CD variables. |  |
| `retryItemIds` | [`[SecretsManagementCiVariablesMigrationItemID!]`](scalars.md#secretsmanagementcivariablesmigrationitemid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Failed items of the current migration to create again (maximum is 1000). Keeps the migration and its other items instead of replacing it. Use with an empty `variables`. | `[]` |
| `variables` | [`[CiVariablesSecretsMigrationVariableInput!]!`](input_objects.md#civariablessecretsmigrationvariableinput) | CI/CD variables to migrate (maximum is 1000). |  |

### `ciVariablesSecretsMigrationStart` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errorReason` | [`CiVariablesSecretsMigrationStartErrorReason`](enums.md#civariablessecretsmigrationstarterrorreason) | Reason the migration did not start. Null when it started. A denial by the subscription sets `reason` instead. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |
| `run` | [`CiVariablesSecretsMigrationRun`](objects.md#civariablessecretsmigrationrun) | Migration that started. |

## `ciVariablesSecretsMigrationStartWithDuo`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Starts a migration like `ciVariablesSecretsMigrationStart`. Once it finishes, GitLab Duo opens a draft merge request that updates the jobs to use the secrets.

**Input type:** `CiVariablesSecretsMigrationStartWithDuoInput`

### `ciVariablesSecretsMigrationStartWithDuo` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `projectPath` | [`ID!`](scalars.md#id) | Project of the CI/CD variables. |  |
| `retryItemIds` | [`[SecretsManagementCiVariablesMigrationItemID!]`](scalars.md#secretsmanagementcivariablesmigrationitemid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Failed items of the current migration to create again (maximum is 1000). Keeps the migration and its other items instead of replacing it. Use with an empty `variables`. | `[]` |
| `variables` | [`[CiVariablesSecretsMigrationVariableInput!]!`](input_objects.md#civariablessecretsmigrationvariableinput) | CI/CD variables to migrate (maximum is 1000). |  |

### `ciVariablesSecretsMigrationStartWithDuo` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errorReason` | [`CiVariablesSecretsMigrationStartErrorReason`](enums.md#civariablessecretsmigrationstarterrorreason) | Reason the migration did not start. Null when it started. A denial by the subscription sets `reason` instead. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |
| `run` | [`CiVariablesSecretsMigrationRun`](objects.md#civariablessecretsmigrationrun) | Migration that started. |

## `clusterAgentDelete`

**Input type:** `ClusterAgentDeleteInput`

### `clusterAgentDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ClustersAgentID!`](scalars.md#clustersagentid) | Global ID of the cluster agent that will be deleted. |

### `clusterAgentDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `clusterAgentTokenCreate`

**Input type:** `ClusterAgentTokenCreateInput`

### `clusterAgentTokenCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `clusterAgentId` | [`ClustersAgentID!`](scalars.md#clustersagentid) | Global ID of the cluster agent that will be associated with the new token. |
| `description` | [`String`](scalars.md#string) | Description of the token. |
| `name` | [`String!`](scalars.md#string) | Name of the token. |

### `clusterAgentTokenCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `secret` | [`String`](scalars.md#string) | Token secret value. Make sure you save it - you won't be able to access it again. |
| `token` | [`ClusterAgentToken`](objects.md#clusteragenttoken) | Token created after mutation. |

## `clusterAgentTokenRevoke`

**Input type:** `ClusterAgentTokenRevokeInput`

### `clusterAgentTokenRevoke` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ClustersAgentTokenID!`](scalars.md#clustersagenttokenid) | Global ID of the agent token that will be revoked. |

### `clusterAgentTokenRevoke` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `clusterAgentUrlConfigurationCreate`

**Input type:** `ClusterAgentUrlConfigurationCreateInput`

### `clusterAgentUrlConfigurationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `caCert` | [`String`](scalars.md#string) | Base64-encoded CA certificate in PEM format to verify the agent endpoint. |
| `clientCert` | [`String`](scalars.md#string) | Base64-encoded client certificate in PEM format if mTLS authentication should be used. Must be provided with `client_key`. |
| `clientKey` | [`String`](scalars.md#string) | Base64-encoded client key in PEM format if mTLS authentication should be used. Must be provided with `client_cert`. |
| `clusterAgentId` | [`ClustersAgentID!`](scalars.md#clustersagentid) | Global ID of the cluster agent that will be associated with the new URL configuration. |
| `tlsHost` | [`String`](scalars.md#string) | TLS host name to verify the server name in agent endpoint certificate. |
| `url` | [`String!`](scalars.md#string) | URL for the new URL configuration. |

### `clusterAgentUrlConfigurationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `urlConfiguration` | [`ClusterAgentUrlConfiguration`](objects.md#clusteragenturlconfiguration) | URL configuration created after mutation. |

## `clusterAgentUrlConfigurationDelete`

**Input type:** `ClusterAgentUrlConfigurationDeleteInput`

### `clusterAgentUrlConfigurationDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ClustersAgentsUrlConfigurationID!`](scalars.md#clustersagentsurlconfigurationid) | Global ID of the agent URL configuration that will be deleted. |

### `clusterAgentUrlConfigurationDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `commitCreate`

**Input type:** `CommitCreateInput`

### `commitCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `actions` | [`[CommitAction!]`](input_objects.md#commitaction) | Array of action hashes to commit as a batch. | `[]` |
| `allowEmpty` | [`Boolean`](scalars.md#boolean) | Indicates whether an empty commit can be created. Defaults to `false`. | `false` |
| `branch` | [`String!`](scalars.md#string) | Name of the branch to commit into, it can be a new branch. |  |
| `message` | [`String!`](scalars.md#string) | Raw commit message. |  |
| `projectPath` | [`ID!`](scalars.md#id) | Project full path the branch is associated with. |  |
| `startBranch` | [`String`](scalars.md#string) | If on a new branch, name of the original branch. |  |
| `startProjectPath` | [`ID`](scalars.md#id) | Full path of the project to start the commit from. Must be the project itself or a project it was forked from. |  |
| `startSha` | [`String`](scalars.md#string) | SHA of the commit to start the new branch from. Mutually exclusive with startBranch. |  |

### `commitCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `commit` | [`Commit`](objects.md#commit) | Commit after mutation. |
| `commitPipelinePath` | [`String`](scalars.md#string) | ETag path for the commit's pipeline. |
| `content` | [`[String!]`](scalars.md#string) | Deprecated in GitLab 19.7. Not returned when any action uses `contentFile`. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `configureContainerScanning`

Configure container scanning for a project by adding it to a new or modified
`.gitlab-ci.yml` file in a new branch. The new branch and a URL to
create a merge request are part of the response.

**Input type:** `ConfigureContainerScanningInput`

### `configureContainerScanning` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `configureContainerScanning` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branch` | [`String`](scalars.md#string) | Branch that has the new/modified `.gitlab-ci.yml` file. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `successPath` | [`String`](scalars.md#string) | Redirect path to use when the response is successful. |

## `configureDependencyScanning`

Enable dependency scanning `.gitlab-ci.yml` file in a new branch.
The new branch and a URL to create a merge request are a part of
the response.

**Input type:** `ConfigureDependencyScanningInput`

### `configureDependencyScanning` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `configureDependencyScanning` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branch` | [`String`](scalars.md#string) | Branch that has the new/modified `.gitlab-ci.yml` file. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `successPath` | [`String`](scalars.md#string) | Redirect path to use when the response is successful. |

## `configureSast`

Configure SAST for a project by enabling SAST in a new or modified
`.gitlab-ci.yml` file in a new branch. The new branch and a URL to
create a Merge Request are a part of the response.

**Input type:** `ConfigureSastInput`

### `configureSast` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `configuration` | [`SastCiConfigurationInput!`](input_objects.md#sastciconfigurationinput) | SAST CI configuration for the project. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `configureSast` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branch` | [`String`](scalars.md#string) | Branch that has the new/modified `.gitlab-ci.yml` file. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `successPath` | [`String`](scalars.md#string) | Redirect path to use when the response is successful. |

## `configureSastIac`

Enable SAST IaC for a project in a new or
modified `.gitlab-ci.yml` file in a new branch. The new
branch and a URL to create a merge request are a part of the
response.

**Input type:** `ConfigureSastIacInput`

### `configureSastIac` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `configureSastIac` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branch` | [`String`](scalars.md#string) | Branch that has the new/modified `.gitlab-ci.yml` file. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `successPath` | [`String`](scalars.md#string) | Redirect path to use when the response is successful. |

## `configureSecretDetection`

Configure secret detection for a project by enabling secret detection
in a new or modified `.gitlab-ci.yml` file in a new branch. The new
branch and a URL to create a merge request are a part of the
response.

**Input type:** `ConfigureSecretDetectionInput`

### `configureSecretDetection` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `configureSecretDetection` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branch` | [`String`](scalars.md#string) | Branch that has the new/modified `.gitlab-ci.yml` file. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `successPath` | [`String`](scalars.md#string) | Redirect path to use when the response is successful. |

## `containerCacheEntryDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `ContainerCacheEntryDeleteInput`

### `containerCacheEntryDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`String!`](scalars.md#string) | ID of the cache entry. |

### `containerCacheEntryDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `cacheEntry` | [`ContainerUpstreamCacheEntry`](objects.md#containerupstreamcacheentry) | Deleted container cache entry. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `containerUpstreamCacheDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

**Input type:** `ContainerUpstreamCacheDeleteInput`

### `containerUpstreamCacheDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VirtualRegistriesContainerUpstreamID!`](scalars.md#virtualregistriescontainerupstreamid) | ID of the container virtual registry upstream. |

### `containerUpstreamCacheDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `upstream` | [`ContainerUpstream`](objects.md#containerupstream) | Container virtual registry upstream. |

## `containerUpstreamCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.8.

**Input type:** `ContainerUpstreamCreateInput`

### `containerUpstreamCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `cacheValidityHours` | [`Int`](scalars.md#int) | Cache validity period. Defaults to 24 hours. | `24` |
| `description` | [`String`](scalars.md#string) | Description of the upstream registry. |  |
| `id` | [`VirtualRegistriesContainerRegistryID!`](scalars.md#virtualregistriescontainerregistryid) | ID of the upstream registry. |  |
| `name` | [`String!`](scalars.md#string) | Name of upstream registry. |  |
| `password` | [`String`](scalars.md#string) | Password of the upstream registry. |  |
| `url` | [`String!`](scalars.md#string) | URL of the upstream registry. |  |
| `username` | [`String`](scalars.md#string) | Username of the upstream registry. |  |

### `containerUpstreamCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `upstream` | [`ContainerUpstreamDetails`](objects.md#containerupstreamdetails) | Container upstream after the mutation. |

## `containerUpstreamDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

**Input type:** `ContainerUpstreamDeleteInput`

### `containerUpstreamDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VirtualRegistriesContainerUpstreamID!`](scalars.md#virtualregistriescontainerupstreamid) | ID of the upstream to be deleted. |

### `containerUpstreamDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `upstream` | [`ContainerUpstreamDetails`](objects.md#containerupstreamdetails) | Destroyed upstream. |

## `containerUpstreamTest`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `ContainerUpstreamTestInput`

### `containerUpstreamTest` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group to test the upstream registry against. Required when `id` is not provided. |
| `id` | [`VirtualRegistriesContainerUpstreamID`](scalars.md#virtualregistriescontainerupstreamid) | ID of the upstream registry to test. When provided, `groupPath`, `url`, `username`, and `password` are ignored. |
| `password` | [`String`](scalars.md#string) | Password for authenticating with the upstream registry. Used when `id` is not provided. |
| `url` | [`String`](scalars.md#string) | URL of the upstream registry to test. Required when `GraphqlExplorerControllerid` is not provided. |
| `username` | [`String`](scalars.md#string) | Username for authenticating with the upstream registry. Used when `id` is not provided. |

### `containerUpstreamTest` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `success` | [`Boolean!`](scalars.md#boolean) | Whether the upstream connectivity test was successful. |

## `containerUpstreamUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.8.

**Input type:** `ContainerUpstreamUpdateInput`

### `containerUpstreamUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `cacheValidityHours` | [`Int`](scalars.md#int) | Cache validity period. |
| `description` | [`String`](scalars.md#string) | Description of the upstream registry. |
| `id` | [`VirtualRegistriesContainerUpstreamID!`](scalars.md#virtualregistriescontainerupstreamid) | ID of the container virtual registry upstream. |
| `name` | [`String`](scalars.md#string) | Name of upstream registry. |
| `password` | [`String`](scalars.md#string) | Password of the upstream registry. |
| `url` | [`String`](scalars.md#string) | URL of the upstream registry. |
| `username` | [`String`](scalars.md#string) | Username of the upstream registry. |

### `containerUpstreamUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `upstream` | [`ContainerUpstreamDetails`](objects.md#containerupstreamdetails) | Container upstream after the mutation. |

## `containerVirtualRegistryCacheDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

**Input type:** `ContainerVirtualRegistryCacheDeleteInput`

### `containerVirtualRegistryCacheDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VirtualRegistriesContainerRegistryID!`](scalars.md#virtualregistriescontainerregistryid) | ID of the container virtual registry. |

### `containerVirtualRegistryCacheDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`ContainerRegistry`](objects.md#containerregistry) | Container virtual registry. |

## `containerVirtualRegistryCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

**Input type:** `ContainerVirtualRegistryCreateInput`

### `containerVirtualRegistryCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the virtual registry. |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the group with which the resource is associated. |
| `name` | [`String!`](scalars.md#string) | Name of virtual registry. |

### `containerVirtualRegistryCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`ContainerRegistry`](objects.md#containerregistry) | Container virtual registry after the mutation. |

## `containerVirtualRegistryDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

**Input type:** `ContainerVirtualRegistryDeleteInput`

### `containerVirtualRegistryDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VirtualRegistriesContainerRegistryID!`](scalars.md#virtualregistriescontainerregistryid) | ID of the container virtual registry to be deleted. |

### `containerVirtualRegistryDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`ContainerRegistry`](objects.md#containerregistry) | Deleted container virtual registry. |

## `containerVirtualRegistryUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

**Input type:** `ContainerVirtualRegistryUpdateInput`

### `containerVirtualRegistryUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the virtual registry. |
| `id` | [`VirtualRegistriesContainerRegistryID!`](scalars.md#virtualregistriescontainerregistryid) | ID of the container virtual registry to be updated. |
| `name` | [`String`](scalars.md#string) | Name of virtual registry. |

### `containerVirtualRegistryUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`ContainerRegistry`](objects.md#containerregistry) | Container virtual registry after the mutation. |

## `containerVirtualRegistryUpstreamCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `ContainerVirtualRegistryUpstreamCreateInput`

### `containerVirtualRegistryUpstreamCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `registryId` | [`VirtualRegistriesContainerRegistryID!`](scalars.md#virtualregistriescontainerregistryid) | ID of the container virtual registry. |
| `upstreamId` | [`VirtualRegistriesContainerUpstreamID!`](scalars.md#virtualregistriescontainerupstreamid) | ID of the upstream. |

### `containerVirtualRegistryUpstreamCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registryUpstream` | [`ContainerRegistryUpstreamWithRegistry`](objects.md#containerregistryupstreamwithregistry) | Container registry upstream after association. |

## `containerVirtualRegistryUpstreamDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `ContainerVirtualRegistryUpstreamDeleteInput`

### `containerVirtualRegistryUpstreamDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `upstreamId` | [`VirtualRegistriesContainerRegistryUpstreamID!`](scalars.md#virtualregistriescontainerregistryupstreamid) | ID of the container virtual registry upstream. |

### `containerVirtualRegistryUpstreamDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registryUpstream` | [`ContainerRegistryUpstreamWithRegistry`](objects.md#containerregistryupstreamwithregistry) | Deleted container registry upstream. |

## `containerVirtualRegistryUpstreamUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `ContainerVirtualRegistryUpstreamUpdateInput`

### `containerVirtualRegistryUpstreamUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VirtualRegistriesContainerRegistryUpstreamID!`](scalars.md#virtualregistriescontainerregistryupstreamid) | ID of the container virtual registry upstream. |
| `position` | [`Int!`](scalars.md#int) | Priority order of an upstream within a virtual registry. |

### `containerVirtualRegistryUpstreamUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registryUpstream` | [`ContainerRegistryUpstreamWithRegistry`](objects.md#containerregistryupstreamwithregistry) | Container registry upstream after update. |

## `corpusCreate`

**Input type:** `CorpusCreateInput`

### `corpusCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID!`](scalars.md#id) | Project the corpus belongs to. |
| `packageId` | [`PackagesPackageID!`](scalars.md#packagespackageid) | ID of the corpus package. |

### `corpusCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `createAlertIssue`

**Input type:** `CreateAlertIssueInput`

### `createAlertIssue` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the alert to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the alert to mutate is in. |

### `createAlertIssue` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `alert` | [`AlertManagementAlert`](objects.md#alertmanagementalert) | Alert after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue created after mutation. |
| `todo` | [`Todo`](objects.md#todo) | To-do item after mutation. |

## `createAnnotation`

Deprecated in GitLab 16.0. Underlying feature was removed in 16.0.

**Input type:** `CreateAnnotationInput`

### `createAnnotation` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `clusterId` | [`ClustersClusterID`](scalars.md#clustersclusterid) | Global ID of the cluster to add an annotation to. |
| `dashboardPath` | [`String!`](scalars.md#string) | Path to a file defining the dashboard on which the annotation should be added. |
| `description` | [`String!`](scalars.md#string) | Description of the annotation. |
| `endingAt` | [`Time`](scalars.md#time) | Timestamp indicating ending moment to which the annotation relates. |
| `environmentId` | [`EnvironmentID`](scalars.md#environmentid) | Global ID of the environment to add an annotation to. |
| `startingAt` | [`Time!`](scalars.md#time) | Timestamp indicating starting moment to which the annotation relates. |

### `createAnnotation` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `annotation` | [`MetricsDashboardAnnotation`](objects.md#metricsdashboardannotation) | Created annotation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `createBoard`

**Input type:** `CreateBoardInput`

### `createBoard` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeId` | [`UserID`](scalars.md#userid) | ID of user to be assigned to the board. |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group with which the resource is associated. |
| `hideBacklogList` | [`Boolean`](scalars.md#boolean) | Whether or not backlog list is hidden. |
| `hideClosedList` | [`Boolean`](scalars.md#boolean) | Whether or not closed list is hidden. |
| `iterationCadenceId` | [`IterationsCadenceID`](scalars.md#iterationscadenceid) | ID of iteration cadence to be assigned to the board. |
| `iterationId` | [`IterationID`](scalars.md#iterationid) | ID of iteration to be assigned to the board. |
| `labelIds` | [`[LabelID!]`](scalars.md#labelid) | IDs of labels to be added to the board. |
| `labels` | [`[String!]`](scalars.md#string) | Labels of the issue. |
| `milestoneId` | [`MilestoneID`](scalars.md#milestoneid) | ID of milestone to be assigned to the board. |
| `name` | [`String`](scalars.md#string) | Board name. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project with which the resource is associated. |
| `weight` | [`Int`](scalars.md#int) | Weight value to be assigned to the board. |

### `createBoard` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `board` | [`Board`](objects.md#board) | Board after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `createBranch`

**Input type:** `CreateBranchInput`

### `createBranch` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the branch. |
| `projectPath` | [`ID!`](scalars.md#id) | Project full path the branch is associated with. |
| `ref` | [`String!`](scalars.md#string) | Branch name or commit SHA to create branch from. |

### `createBranch` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branch` | [`Branch`](objects.md#branch) | Branch after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `createClusterAgent`

**Input type:** `CreateClusterAgentInput`

### `createClusterAgent` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the cluster agent. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the associated project for the cluster agent. |

### `createClusterAgent` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `clusterAgent` | [`ClusterAgent`](objects.md#clusteragent) | Cluster agent created after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `createComplianceFramework`

**Input type:** `CreateComplianceFrameworkInput`

### `createComplianceFramework` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace to add the compliance framework to. |
| `params` | [`ComplianceFrameworkInput!`](input_objects.md#complianceframeworkinput) | Parameters to update the compliance framework with. |

### `createComplianceFramework` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `framework` | [`ComplianceFramework`](objects.md#complianceframework) | Created compliance framework. |

## `createComplianceFrameworkFromTemplate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.

**Input type:** `CreateComplianceFrameworkFromTemplateInput`

### `createComplianceFrameworkFromTemplate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `color` | [`String`](scalars.md#string) | Override the color of the compliance framework in hex format. e.g. #FCA121. |
| `default` | [`Boolean`](scalars.md#boolean) | Set the compliance framework as the default framework for the group. |
| `description` | [`String`](scalars.md#string) | Override the description of the compliance framework. |
| `name` | [`String`](scalars.md#string) | Override the name of the compliance framework. |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace to add the compliance framework to. |
| `templateId` | [`ComplianceManagementFrameworksTemplateRegistryTemplateID!`](scalars.md#compliancemanagementframeworkstemplateregistrytemplateid) | Unique identifier of the template to create the framework from. |

### `createComplianceFrameworkFromTemplate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `framework` | [`ComplianceFramework`](objects.md#complianceframework) | Created compliance framework. |

## `createComplianceRequirement`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.6.

**Input type:** `CreateComplianceRequirementInput`

### `createComplianceRequirement` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `complianceFrameworkId` | [`ComplianceManagementFrameworkID!`](scalars.md#compliancemanagementframeworkid) | Global ID of the compliance framework of the new requirement. |
| `controls` | [`[ComplianceRequirementsControlInput!]`](input_objects.md#compliancerequirementscontrolinput) | Controls to add to the compliance requirement. |
| `params` | [`ComplianceRequirementInput!`](input_objects.md#compliancerequirementinput) | Parameters to update the compliance requirement with. |

### `createComplianceRequirement` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `requirement` | [`ComplianceRequirement`](objects.md#compliancerequirement) | Created compliance requirement. |

## `createComplianceRequirementsControl`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `CreateComplianceRequirementsControlInput`

### `createComplianceRequirementsControl` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `complianceRequirementId` | [`ComplianceManagementComplianceFrameworkComplianceRequirementID!`](scalars.md#compliancemanagementcomplianceframeworkcompliancerequirementid) | Global ID of the compliance requirement of the new control. |
| `params` | [`ComplianceRequirementsControlInput!`](input_objects.md#compliancerequirementscontrolinput) | Parameters to create the compliance requirement control. |

### `createComplianceRequirementsControl` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `requirementsControl` | [`ComplianceRequirementsControl`](objects.md#compliancerequirementscontrol) | Created compliance requirements control. |

## `createContainerProtectionRepositoryRule`

Creates a repository protection rule to restrict access to a project's container registry.

**Input type:** `CreateContainerProtectionRepositoryRuleInput`

### `createContainerProtectionRepositoryRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `minimumAccessLevelForDelete` | [`ContainerProtectionRepositoryRuleAccessLevel`](enums.md#containerprotectionrepositoryruleaccesslevel) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.Minimum GitLab access level required to delete container images from the container repository. Valid values include `MAINTAINER`, `OWNER`, or `ADMIN`. If the value is `nil`, the default minimum access level is `DEVELOPER`. Valid only when feature flag `container_registry_protected_containers_delete` is enabled. |
| `minimumAccessLevelForPush` | [`ContainerProtectionRepositoryRuleAccessLevel`](enums.md#containerprotectionrepositoryruleaccesslevel) | Minimum GitLab access level required to push container images to the container repository. Valid values include `MAINTAINER`, `OWNER`, or `ADMIN`. If the value is `nil`, the default minimum access level is `DEVELOPER`. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project where a protection rule is located. |
| `repositoryPathPattern` | [`String!`](scalars.md#string) | Container repository path pattern protected by the protection rule. Must start with the project's full path. For example: `my-project/*-prod-*`. Wildcard character `*` is allowed anywhere after the project's full path. |

### `createContainerProtectionRepositoryRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `containerProtectionRepositoryRule` | [`ContainerProtectionRepositoryRule`](objects.md#containerprotectionrepositoryrule) | Container repository protection rule after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `createContainerProtectionTagRule`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.8.

Creates a protection rule to control which user roles can modify container image tags matching a specified pattern.

**Input type:** `createContainerProtectionTagRuleInput`

### `createContainerProtectionTagRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `minimumAccessLevelForDelete` | [`ContainerProtectionTagRuleAccessLevel`](enums.md#containerprotectiontagruleaccesslevel) | Minimum GitLab access level required to delete container image tags from the container repository. Valid values include `MAINTAINER`, `OWNER`, or `ADMIN`. If the value is `nil`, no access level can delete tags. |
| `minimumAccessLevelForPush` | [`ContainerProtectionTagRuleAccessLevel`](enums.md#containerprotectiontagruleaccesslevel) | Minimum GitLab access level required to push container image tags to the container repository. Valid values include `MAINTAINER`, `OWNER`, or `ADMIN`. If the value is `nil`, no access level can push tags. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project containing the container image tags. |
| `tagNamePattern` | [`String!`](scalars.md#string) | The pattern that matches container image tags to protect. For example, `v1.*`. Wildcard character `*` allowed. |

### `createContainerProtectionTagRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `containerProtectionTagRule` | [`ContainerProtectionTagRule`](objects.md#containerprotectiontagrule) | Protection rule for container image tags after creation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `createCustomDashboard`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

Creates a custom dashboard in an organization.

**Input type:** `CreateCustomDashboardInput`

### `createCustomDashboard` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `config` | [`JSON!`](scalars.md#json) | Dashboard config, validated against the analytics dashboard JSON schema. |
| `description` | [`String`](scalars.md#string) | Deprecated in GitLab 19.6. Use `config.description`. |
| `name` | [`String`](scalars.md#string) | Deprecated in GitLab 19.6. Use `config.title`. |
| `namespaceId` | [`NamespaceID`](scalars.md#namespaceid) | Namespace to scope the dashboard to. |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Organization the dashboard belongs to. Must be the current organization, which is used when not provided. |

### `createCustomDashboard` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dashboard` | [`CustomDashboard`](objects.md#customdashboard) | Newly created dashboard. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during creation. |

## `createCustomEmoji`

**Input type:** `CreateCustomEmojiInput`

### `createCustomEmoji` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Namespace full path the emoji is associated with. |
| `name` | [`String!`](scalars.md#string) | Name of the emoji. |
| `url` | [`String!`](scalars.md#string) | Location of the emoji file. |

### `createCustomEmoji` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customEmoji` | [`CustomEmoji`](objects.md#customemoji) | New custom emoji. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `createDiffNote`

**Input type:** `CreateDiffNoteInput`

### `createDiffNote` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `body` | [`String!`](scalars.md#string) | Content of the note. |
| `internal` | [`Boolean`](scalars.md#boolean) | Not supported for diff notes. Returns an error when true. |
| `noteableId` | [`NoteableID!`](scalars.md#noteableid) | Global ID of the resource to add a note to. |
| `position` | [`DiffPositionInput!`](input_objects.md#diffpositioninput) | Position of the note on a diff. |

### `createDiffNote` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `note` | [`Note`](objects.md#note) | Note after mutation. |
| `quickActionsStatus` | [`QuickActionsStatus`](objects.md#quickactionsstatus) | Status of quick actions after mutation. |

## `createDiscussion`

**Input type:** `CreateDiscussionInput`

### `createDiscussion` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `body` | [`String!`](scalars.md#string) | Content of the note. |
| `internal` | [`Boolean`](scalars.md#boolean) | Internal flag for a note. Default is false. |
| `noteableId` | [`NoteableID!`](scalars.md#noteableid) | Global ID of the resource to add a note to. |

### `createDiscussion` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `note` | [`Note`](objects.md#note) | Note after mutation. |
| `quickActionsStatus` | [`QuickActionsStatus`](objects.md#quickactionsstatus) | Status of quick actions after mutation. |

## `createEpic`

Deprecated in GitLab 17.5. Replaced by `WorkItem` type. For more information, see [migration guide](https://docs.gitlab.com/api/graphql/epic_work_items_api_migration_guide/).

**Input type:** `CreateEpicInput`

### `createEpic` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addLabelIds` | [`[ID!]`](scalars.md#id) | IDs of labels to be added to the epic. |
| `addLabels` | [`[String!]`](scalars.md#string) | Array of labels to be added to the epic. |
| `color` | [`Color`](scalars.md#color) | Color of the epic. |
| `confidential` | [`Boolean`](scalars.md#boolean) | Indicates if the epic is confidential. |
| `description` | [`String`](scalars.md#string) | Description of the epic. |
| `dueDateFixed` | [`String`](scalars.md#string) | End date of the epic. |
| `dueDateIsFixed` | [`Boolean`](scalars.md#boolean) | Indicates end date should be sourced from due_date_fixed field not the issue milestones. |
| `groupPath` | [`ID!`](scalars.md#id) | Group the epic to mutate is in. |
| `removeLabelIds` | [`[ID!]`](scalars.md#id) | IDs of labels to be removed from the epic. |
| `startDateFixed` | [`String`](scalars.md#string) | Start date of the epic. |
| `startDateIsFixed` | [`Boolean`](scalars.md#boolean) | Indicates start date should be sourced from start_date_fixed field not the issue milestones. |
| `title` | [`String`](scalars.md#string) | Title of the epic. |

### `createEpic` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epic` | [`Epic`](objects.md#epic) | Created epic. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `createFunctionalVerificationWorkflow`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

**Input type:** `CreateFunctionalVerificationWorkflowInput`

### `createFunctionalVerificationWorkflow` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `checkType` | [`FunctionalVerificationCheckType!`](enums.md#functionalverificationchecktype) | Type of functional verification check to run. |
| `fullPath` | [`ID!`](scalars.md#id) | Full path of the namespace to run the verification check against. |

### `createFunctionalVerificationWorkflow` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workflowId` | [`AiDuoWorkflowsWorkflowID`](scalars.md#aiduoworkflowsworkflowid) | Global ID of the workflow created for the run. |

## `createImageDiffNote`

**Input type:** `CreateImageDiffNoteInput`

### `createImageDiffNote` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `body` | [`String!`](scalars.md#string) | Content of the note. |
| `internal` | [`Boolean`](scalars.md#boolean) | Not supported for diff notes. Returns an error when true. |
| `noteableId` | [`NoteableID!`](scalars.md#noteableid) | Global ID of the resource to add a note to. |
| `position` | [`DiffImagePositionInput!`](input_objects.md#diffimagepositioninput) | Position of the note on a diff. |

### `createImageDiffNote` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `note` | [`Note`](objects.md#note) | Note after mutation. |
| `quickActionsStatus` | [`QuickActionsStatus`](objects.md#quickactionsstatus) | Status of quick actions after mutation. |

## `createIssue`

**Input type:** `CreateIssueInput`

### `createIssue` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeIds` | [`[UserID!]`](scalars.md#userid) | Array of user IDs to assign to the issue. |
| `confidential` | [`Boolean`](scalars.md#boolean) | Indicates the issue is confidential. |
| `createdAt` | [`Time`](scalars.md#time) | Timestamp when the issue was created. Available only for admins and project owners. |
| `description` | [`String`](scalars.md#string) | Description of the issue. |
| `discussionToResolve` | [`String`](scalars.md#string) | ID of a discussion to resolve. Also pass `merge_request_to_resolve_discussions_of`. |
| `dueDate` | [`ISO8601Date`](scalars.md#iso8601date) | Due date of the issue. |
| `epicId` | [`EpicID`](scalars.md#epicid) | Deprecated in GitLab 17.5. This will be replaced by WorkItem hierarchyWidget. |
| `healthStatus` | [`HealthStatus`](enums.md#healthstatus) | Desired health status. |
| `iid` | [`Int`](scalars.md#int) | IID (internal ID) of a project issue. Only admins and project owners can modify. |
| `iterationCadenceId` | [`IterationsCadenceID`](scalars.md#iterationscadenceid) | Global iteration cadence ID. Required when `iterationWildcardId` is provided. |
| `iterationId` | [`IterationID`](scalars.md#iterationid) | Global iteration ID. Mutually exclusive argument with `iterationWildcardId`. |
| `iterationWildcardId` | [`IssueCreationIterationWildcardId`](enums.md#issuecreationiterationwildcardid) | Iteration wildcard ID. Supported values are: `CURRENT`. Mutually exclusive argument with `iterationId`. iterationCadenceId also required when this argument is provided. |
| `labelIds` | [`[LabelID!]`](scalars.md#labelid) | IDs of labels to be added to the issue. |
| `labels` | [`[String!]`](scalars.md#string) | Labels of the issue. |
| `locked` | [`Boolean`](scalars.md#boolean) | Indicates discussion is locked on the issue. |
| `mergeRequestToResolveDiscussionsOf` | [`MergeRequestID`](scalars.md#mergerequestid) | IID of a merge request for which to resolve discussions. |
| `milestoneId` | [`MilestoneID`](scalars.md#milestoneid) | ID of the milestone to assign to the issue. On update milestone will be removed if set to null. |
| `moveAfterId` | [`IssueID`](scalars.md#issueid) | Global ID of issue that should be placed after the current issue. |
| `moveBeforeId` | [`IssueID`](scalars.md#issueid) | Global ID of issue that should be placed before the current issue. |
| `projectPath` | [`ID!`](scalars.md#id) | Project full path the issue is associated with. |
| `statusId` | [`WorkItemsStatusesStatusID`](scalars.md#workitemsstatusesstatusid) | Global ID of the status. |
| `title` | [`String!`](scalars.md#string) | Title of the issue. |
| `type` | [`IssueType`](enums.md#issuetype) | Type of the issue. |
| `weight` | [`Int`](scalars.md#int) | Weight of the issue. |

### `createIssue` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `createIteration`

Deprecated in GitLab 14.0. Use iterationCreate.

**Input type:** `CreateIterationInput`

### `createIteration` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the iteration. |
| `dueDate` | [`String`](scalars.md#string) | End date of the iteration. |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group with which the resource is associated. |
| `iterationsCadenceId` | [`IterationsCadenceID`](scalars.md#iterationscadenceid) | Global ID of the iteration cadence to be assigned to the new iteration. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project with which the resource is associated. |
| `startDate` | [`String`](scalars.md#string) | Start date of the iteration. |
| `title` | [`String`](scalars.md#string) | Title of the iteration. |

### `createIteration` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `iteration` | [`Iteration`](objects.md#iteration) | Created iteration. |

## `createLatestDiffNote`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

Creates a diff note on a merge request using minimal parameters. SHAs, file paths, and position type are resolved automatically from the latest merge request diff.

**Input type:** `CreateLatestDiffNoteInput`

### `createLatestDiffNote` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `body` | [`String!`](scalars.md#string) | Content of the note. |
| `endNewLine` | [`Int`](scalars.md#int) | End line number on the new version of the file for a multiline note. When provided, newLine is required and marks the start of the comment range. |
| `endOldLine` | [`Int`](scalars.md#int) | End line number on the old version of the file for a multiline note. When provided, oldLine is required and marks the start of the comment range. |
| `filePath` | [`String!`](scalars.md#string) | Path of the file to comment on. For renamed files, either the old or new path can be used. |
| `headSha` | [`String!`](scalars.md#string) | HEAD SHA of the merge request diff. The request fails if it does not match the current diff, guarding against commenting on a stale diff. |
| `internal` | [`Boolean`](scalars.md#boolean) | Not supported for diff notes. Returns an error when true. |
| `newLine` | [`Int`](scalars.md#int) | Line number on the new version of the file. Use alone for added lines, with oldLine for unchanged context lines. At least one of newLine or oldLine is required. |
| `noteableId` | [`MergeRequestID!`](scalars.md#mergerequestid) | Global ID of the merge request to add a diff note to. |
| `oldLine` | [`Int`](scalars.md#int) | Line number on the old version of the file. Use alone for removed lines, with newLine for unchanged context lines. At least one of newLine or oldLine is required. |

### `createLatestDiffNote` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `note` | [`Note`](objects.md#note) | Note after mutation. |
| `quickActionsStatus` | [`QuickActionsStatus`](objects.md#quickactionsstatus) | Status of quick actions after mutation. |

## `createNote`

Creates a Note.
If the body of the Note contains only quick actions,
the Note will be destroyed during an update, and no Note will be
returned.

**Input type:** `CreateNoteInput`

### `createNote` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `body` | [`String!`](scalars.md#string) | Content of the note. |
| `discussionId` | [`DiscussionID`](scalars.md#discussionid) | Global ID of the discussion the note is in reply to. |
| `internal` | [`Boolean`](scalars.md#boolean) | Internal flag for a note. Default is false. |
| `mergeRequestDiffHeadSha` | [`String`](scalars.md#string) | SHA of the head commit which is used to ensure that the merge request has not been updated since the request was sent. |
| `noteableId` | [`NoteableID!`](scalars.md#noteableid) | Global ID of the resource to add a note to. |

### `createNote` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `note` | [`Note`](objects.md#note) | Note after mutation. |
| `quickActionsStatus` | [`QuickActionsStatus`](objects.md#quickactionsstatus) | Status of quick actions after mutation. |

## `createPackagesProtectionRule`

Creates a protection rule to restrict access to project packages.

**Input type:** `CreatePackagesProtectionRuleInput`

### `createPackagesProtectionRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `minimumAccessLevelForDelete` | [`PackagesProtectionRuleAccessLevelForDelete`](enums.md#packagesprotectionruleaccesslevelfordelete) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.Minimum GitLab access required to delete packages from the package registry. Valid values include `OWNER` or `ADMIN`. If the value is `nil`, the default minimum access level is `MAINTAINER`. Available only when feature flag `packages_protected_packages_delete` is enabled. |
| `minimumAccessLevelForPush` | [`PackagesProtectionRuleAccessLevel`](enums.md#packagesprotectionruleaccesslevel) | Minimum GitLab access required to push packages to the package registry. Valid values include `MAINTAINER`, `OWNER`, or `ADMIN`. If the value is `nil`, the default minimum access level is `DEVELOPER`. |
| `packageNamePattern` | [`String!`](scalars.md#string) | Package name protected by the protection rule. For example, `@my-scope/my-package-*`. Wildcard character `*` allowed. |
| `packageType` | [`PackagesProtectionRulePackageType!`](enums.md#packagesprotectionrulepackagetype) | Package type protected by the protection rule. For example, `NPM`, `PYPI`. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project where a protection rule is located. |

### `createPackagesProtectionRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `packageProtectionRule` | [`PackagesProtectionRule`](objects.md#packagesprotectionrule) | Packages protection rule after mutation. |

## `createRequirement`

**Input type:** `CreateRequirementInput`

### `createRequirement` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the requirement. |
| `projectPath` | [`ID!`](scalars.md#id) | Full project path the requirement is associated with. |
| `title` | [`String`](scalars.md#string) | Title of the requirement. |

### `createRequirement` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `requirement` | [`Requirement`](objects.md#requirement) | Requirement after mutation. |

## `createSnippet`

**Input type:** `CreateSnippetInput`

### `createSnippet` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `blobActions` | [`[SnippetBlobActionInputType!]`](input_objects.md#snippetblobactioninputtype) | Actions to perform over the snippet repository and blobs. |
| `description` | [`String`](scalars.md#string) | Description of the snippet. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project the snippet is associated with. |
| `title` | [`String!`](scalars.md#string) | Title of the snippet. |
| `uploadedFiles` | [`[String!]`](scalars.md#string) | Paths to files uploaded in the snippet description. |
| `visibilityLevel` | [`VisibilityLevelsEnum!`](enums.md#visibilitylevelsenum) | Visibility level of the snippet. |

### `createSnippet` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `snippet` | [`Snippet`](objects.md#snippet) | Snippet after mutation. |

## `createTerraformStateProtectionRule`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

Creates a protection rule for a Terraform state backend.

**Input type:** `CreateTerraformStateProtectionRuleInput`

### `createTerraformStateProtectionRule` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `allowedFrom` | [`TerraformStateProtectionRuleAllowedFrom`](enums.md#terraformstateprotectionruleallowedfrom) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.Restriction on the source of write requests. `ANYWHERE` allows all sources, `CI_ONLY` requires a CI job token, `CI_ON_PROTECTED_BRANCH_ONLY` requires a CI job on a protected branch. | `ANYWHERE` |
| `minimumAccessLevelForWrite` | [`TerraformStateProtectionRuleAccessLevel!`](enums.md#terraformstateprotectionruleaccesslevel) | Minimum GitLab access level required to perform write operations on the Terraform state. Valid values include `DEVELOPER`, `MAINTAINER`, `OWNER`, or `ADMIN`. |  |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project where the protection rule is located. |  |
| `stateName` | [`String!`](scalars.md#string) | Terraform state name protected by the rule. |  |

### `createTerraformStateProtectionRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `terraformStateProtectionRule` | [`TerraformStateProtectionRule`](objects.md#terraformstateprotectionrule) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.Terraform state protection rule after mutation. |

## `createTestCase`

**Input type:** `CreateTestCaseInput`

### `createTestCase` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `confidential` | [`Boolean`](scalars.md#boolean) | Sets the test case confidentiality. |
| `description` | [`String`](scalars.md#string) | Test case description. |
| `labelIds` | [`[ID!]`](scalars.md#id) | IDs of labels to be added to the test case. |
| `projectPath` | [`ID!`](scalars.md#id) | Project full path to create the test case in. |
| `title` | [`String!`](scalars.md#string) | Test case title. |

### `createTestCase` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `testCase` | [`Issue`](objects.md#issue) | Test case created. |

## `customFieldArchive`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `CustomFieldArchiveInput`

### `customFieldArchive` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IssuablesCustomFieldID!`](scalars.md#issuablescustomfieldid) | Global ID of the custom field. |

### `customFieldArchive` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customField` | [`CustomField`](objects.md#customfield) | Archived custom field. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `customFieldCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.6.

**Input type:** `CustomFieldCreateInput`

### `customFieldCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fieldType` | [`CustomFieldType!`](enums.md#customfieldtype) | Type of custom field. |
| `groupPath` | [`ID!`](scalars.md#id) | Group path where the custom field is created. |
| `name` | [`String!`](scalars.md#string) | Name of the custom field. |
| `selectOptions` | [`[CustomFieldSelectOptionInput!]`](input_objects.md#customfieldselectoptioninput) | Available options for a select field. |
| `workItemTypeIds` | [`[WorkItemsTypeID!]`](scalars.md#workitemstypeid) | Work item type global IDs associated to the custom field. |

### `customFieldCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customField` | [`CustomField`](objects.md#customfield) | Created custom field. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `customFieldUnarchive`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `CustomFieldUnarchiveInput`

### `customFieldUnarchive` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IssuablesCustomFieldID!`](scalars.md#issuablescustomfieldid) | Global ID of the custom field. |

### `customFieldUnarchive` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customField` | [`CustomField`](objects.md#customfield) | Unarchived custom field. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `customFieldUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.6.

**Input type:** `CustomFieldUpdateInput`

### `customFieldUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IssuablesCustomFieldID!`](scalars.md#issuablescustomfieldid) | Global ID of the custom field. |
| `name` | [`String`](scalars.md#string) | Name of the custom field. |
| `selectOptions` | [`[CustomFieldSelectOptionInput!]`](input_objects.md#customfieldselectoptioninput) | Available options for a select field. |
| `workItemTypeIds` | [`[WorkItemsTypeID!]`](scalars.md#workitemstypeid) | Work item type global IDs associated to the custom field. |

### `customFieldUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customField` | [`CustomField`](objects.md#customfield) | Updated custom field. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `customerRelationsContactCreate`

**Input type:** `CustomerRelationsContactCreateInput`

### `customerRelationsContactCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of or notes for the contact. |
| `email` | [`String`](scalars.md#string) | Email address of the contact. |
| `firstName` | [`String!`](scalars.md#string) | First name of the contact. |
| `groupId` | [`GroupID!`](scalars.md#groupid) | Group for the contact. |
| `lastName` | [`String!`](scalars.md#string) | Last name of the contact. |
| `organizationId` | [`CustomerRelationsOrganizationID`](scalars.md#customerrelationsorganizationid) | Organization for the contact. |
| `phone` | [`String`](scalars.md#string) | Phone number of the contact. |

### `customerRelationsContactCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `contact` | [`CustomerRelationsContact`](objects.md#customerrelationscontact) | Contact after the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `customerRelationsContactUpdate`

**Input type:** `CustomerRelationsContactUpdateInput`

### `customerRelationsContactUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | State of the contact. |
| `description` | [`String`](scalars.md#string) | Description of or notes for the contact. |
| `email` | [`String`](scalars.md#string) | Email address of the contact. |
| `firstName` | [`String`](scalars.md#string) | First name of the contact. |
| `id` | [`CustomerRelationsContactID!`](scalars.md#customerrelationscontactid) | Global ID of the contact. |
| `lastName` | [`String`](scalars.md#string) | Last name of the contact. |
| `organizationId` | [`CustomerRelationsOrganizationID`](scalars.md#customerrelationsorganizationid) | Organization of the contact. |
| `phone` | [`String`](scalars.md#string) | Phone number of the contact. |

### `customerRelationsContactUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `contact` | [`CustomerRelationsContact`](objects.md#customerrelationscontact) | Contact after the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `customerRelationsOrganizationCreate`

**Input type:** `CustomerRelationsOrganizationCreateInput`

### `customerRelationsOrganizationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `defaultRate` | [`Float`](scalars.md#float) | Standard billing rate for the organization. |
| `description` | [`String`](scalars.md#string) | Description of or notes for the organization. |
| `groupId` | [`GroupID!`](scalars.md#groupid) | Group for the organization. |
| `name` | [`String!`](scalars.md#string) | Name of the organization. |

### `customerRelationsOrganizationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `organization` | [`CustomerRelationsOrganization`](objects.md#customerrelationsorganization) | Organization after the mutation. |

## `customerRelationsOrganizationUpdate`

**Input type:** `CustomerRelationsOrganizationUpdateInput`

### `customerRelationsOrganizationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | State of the organization. |
| `defaultRate` | [`Float`](scalars.md#float) | Standard billing rate for the organization. |
| `description` | [`String`](scalars.md#string) | Description of or notes for the organization. |
| `id` | [`CustomerRelationsOrganizationID!`](scalars.md#customerrelationsorganizationid) | Global ID of the organization. |
| `name` | [`String`](scalars.md#string) | Name of the organization. |

### `customerRelationsOrganizationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `organization` | [`CustomerRelationsOrganization!`](objects.md#customerrelationsorganization) | Organization after the mutation. |

## `dastOnDemandScanCreate`

**Input type:** `DastOnDemandScanCreateInput`

### `dastOnDemandScanCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dastScannerProfileId` | [`DastScannerProfileID`](scalars.md#dastscannerprofileid) | ID of the scanner profile to be used for the scan. |
| `dastSiteProfileId` | [`DastSiteProfileID!`](scalars.md#dastsiteprofileid) | ID of the site profile to be used for the scan. |
| `fullPath` | [`ID!`](scalars.md#id) | Project the site profile belongs to. |

### `dastOnDemandScanCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipelineUrl` | [`String`](scalars.md#string) | URL of the pipeline that was created. |

## `dastProfileCreate`

**Input type:** `DastProfileCreateInput`

### `dastProfileCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `branchName` | [`String`](scalars.md#string) | Associated branch. |  |
| `dastProfileSchedule` | [`DastProfileScheduleInput`](input_objects.md#dastprofilescheduleinput) | Represents a DAST Profile Schedule. |  |
| `dastScannerProfileId` | [`DastScannerProfileID!`](scalars.md#dastscannerprofileid) | ID of the scanner profile to be associated. |  |
| `dastSiteProfileId` | [`DastSiteProfileID!`](scalars.md#dastsiteprofileid) | ID of the site profile to be associated. |  |
| `description` | [`String`](scalars.md#string) | Description of the profile. Defaults to an empty string. | `""` |
| `fullPath` | [`ID!`](scalars.md#id) | Project the profile belongs to. |  |
| `name` | [`String!`](scalars.md#string) | Name of the profile. |  |
| `runAfterCreate` | [`Boolean`](scalars.md#boolean) | Run scan using profile after creation. Defaults to false. | `false` |
| `tagList` | [`[String!]`](scalars.md#string) | Indicates the runner tags associated with the profile. |  |

### `dastProfileCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dastProfile` | [`DastProfile`](objects.md#dastprofile) | Created profile. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipelineUrl` | [`String`](scalars.md#string) | URL of the pipeline that was created. Requires `runAfterCreate` to be set to `true`. |

## `dastProfileDelete`

**Input type:** `DastProfileDeleteInput`

### `dastProfileDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`DastProfileID!`](scalars.md#dastprofileid) | ID of the profile to be deleted. |

### `dastProfileDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `dastProfileRun`

**Input type:** `DastProfileRunInput`

### `dastProfileRun` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 14.5. Full path not required to qualify Global ID. |
| `id` | [`DastProfileID!`](scalars.md#dastprofileid) | ID of the profile to be used for the scan. |

### `dastProfileRun` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipelineUrl` | [`String`](scalars.md#string) | URL of the pipeline that was created. |

## `dastProfileUpdate`

**Input type:** `DastProfileUpdateInput`

### `dastProfileUpdate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `branchName` | [`String`](scalars.md#string) | Associated branch. |  |
| `dastProfileSchedule` | [`DastProfileScheduleInput`](input_objects.md#dastprofilescheduleinput) | Represents a DAST profile schedule. |  |
| `dastScannerProfileId` | [`DastScannerProfileID`](scalars.md#dastscannerprofileid) | ID of the scanner profile to be associated. |  |
| `dastSiteProfileId` | [`DastSiteProfileID`](scalars.md#dastsiteprofileid) | ID of the site profile to be associated. |  |
| `description` | [`String`](scalars.md#string) | Description of the profile. Defaults to an empty string. | `""` |
| `fullPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 14.5. Full path not required to qualify Global ID. |  |
| `id` | [`DastProfileID!`](scalars.md#dastprofileid) | ID of the profile to be deleted. |  |
| `name` | [`String`](scalars.md#string) | Name of the profile. |  |
| `runAfterUpdate` | [`Boolean`](scalars.md#boolean) | Run scan using profile after update. Defaults to false. | `false` |
| `tagList` | [`[String!]`](scalars.md#string) | Indicates the runner tags associated with the profile. |  |

### `dastProfileUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dastProfile` | [`DastProfile`](objects.md#dastprofile) | Updated profile. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipelineUrl` | [`String`](scalars.md#string) | The URL of the pipeline that was created. Requires the input argument `runAfterUpdate` to be set to `true` when calling the mutation, otherwise no pipeline will be created. |

## `dastScannerProfileCreate`

**Input type:** `DastScannerProfileCreateInput`

### `dastScannerProfileCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `fullPath` | [`ID!`](scalars.md#id) | Project the scanner profile belongs to. |  |
| `profileName` | [`String!`](scalars.md#string) | Name of the scanner profile. |  |
| `scanType` | [`DastScanTypeEnum`](enums.md#dastscantypeenum) | Indicates the type of DAST scan that will run. Either a Passive Scan or an Active Scan. | `PASSIVE` |
| `showDebugMessages` | [`Boolean`](scalars.md#boolean) | Indicates if debug messages should be included in DAST console output. True to include the debug messages. | `false` |
| `spiderTimeout` | [`Int`](scalars.md#int) | Maximum number of minutes allowed for the spider to traverse the site. |  |
| `tagList` | [`[String!]`](scalars.md#string) | Deprecated in GitLab 15.8. Moved to DastProfile. |  |
| `targetTimeout` | [`Int`](scalars.md#int) | Maximum number of seconds allowed for the site under test to respond to a request. |  |
| `useAjaxSpider` | [`Boolean`](scalars.md#boolean) | Indicates if the AJAX spider should be used to crawl the target site. True to run the AJAX spider in addition to the traditional spider, and false to run only the traditional spider. | `false` |

### `dastScannerProfileCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dastScannerProfile` | [`DastScannerProfile`](objects.md#dastscannerprofile) | Created scanner profile. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `id` | [`DastScannerProfileID`](scalars.md#dastscannerprofileid) | Deprecated in GitLab 14.10. use `dastScannerProfile` field. |

## `dastScannerProfileDelete`

**Input type:** `DastScannerProfileDeleteInput`

### `dastScannerProfileDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 14.5. Full path not required to qualify Global ID. |
| `id` | [`DastScannerProfileID!`](scalars.md#dastscannerprofileid) | ID of the scanner profile to be deleted. |

### `dastScannerProfileDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `dastScannerProfileUpdate`

**Input type:** `DastScannerProfileUpdateInput`

### `dastScannerProfileUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 14.5. Full path not required to qualify Global ID. |
| `id` | [`DastScannerProfileID!`](scalars.md#dastscannerprofileid) | ID of the scanner profile to be updated. |
| `profileName` | [`String!`](scalars.md#string) | Name of the scanner profile. |
| `scanType` | [`DastScanTypeEnum`](enums.md#dastscantypeenum) | Indicates the type of DAST scan that will run. Either a Passive Scan or an Active Scan. |
| `showDebugMessages` | [`Boolean`](scalars.md#boolean) | Indicates if debug messages should be included in DAST console output. True to include the debug messages. |
| `spiderTimeout` | [`Int!`](scalars.md#int) | Maximum number of minutes allowed for the spider to traverse the site. |
| `tagList` | [`[String!]`](scalars.md#string) | Deprecated in GitLab 15.8. Moved to DastProfile. |
| `targetTimeout` | [`Int!`](scalars.md#int) | Maximum number of seconds allowed for the site under test to respond to a request. |
| `useAjaxSpider` | [`Boolean`](scalars.md#boolean) | Indicates if the AJAX spider should be used to crawl the target site. True to run the AJAX spider in addition to the traditional spider, and false to run only the traditional spider. |

### `dastScannerProfileUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dastScannerProfile` | [`DastScannerProfile`](objects.md#dastscannerprofile) | Updated scanner profile. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `id` | [`DastScannerProfileID`](scalars.md#dastscannerprofileid) | Deprecated in GitLab 14.10. use `dastScannerProfile` field. |

## `dastSiteProfileCreate`

**Input type:** `DastSiteProfileCreateInput`

### `dastSiteProfileCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `auth` | [`DastSiteProfileAuthInput`](input_objects.md#dastsiteprofileauthinput) | Parameters for authentication. |  |
| `excludedUrls` | [`[String!]`](scalars.md#string) | URLs to skip during an authenticated scan. Defaults to `[]`. | `[]` |
| `fullPath` | [`ID!`](scalars.md#id) | Project the site profile belongs to. |  |
| `optionalVariables` | [`[JSON!]`](scalars.md#json) | Optional variables that can be configured for DAST scans. | `[]` |
| `profileName` | [`String!`](scalars.md#string) | Name of the site profile. |  |
| `requestHeaders` | [`String`](scalars.md#string) | Comma-separated list of request header names and values to be added to every request made by DAST. |  |
| `scanFilePath` | [`String`](scalars.md#string) | File Path or URL used as input for the scan method. |  |
| `scanMethod` | [`DastScanMethodType`](enums.md#dastscanmethodtype) | Scan method by the scanner. |  |
| `targetType` | [`DastTargetTypeEnum`](enums.md#dasttargettypeenum) | Type of target to be scanned. |  |
| `targetUrl` | [`String`](scalars.md#string) | URL of the target to be scanned. |  |

### `dastSiteProfileCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dastSiteProfile` | [`DastSiteProfile`](objects.md#dastsiteprofile) | Site Profile object. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `id` | [`DastSiteProfileID`](scalars.md#dastsiteprofileid) | Deprecated in GitLab 14.10. use `dastSiteProfile.id` field. |

## `dastSiteProfileDelete`

**Input type:** `DastSiteProfileDeleteInput`

### `dastSiteProfileDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 14.5. Full path not required to qualify Global ID. |
| `id` | [`DastSiteProfileID!`](scalars.md#dastsiteprofileid) | ID of the site profile to be deleted. |

### `dastSiteProfileDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `dastSiteProfileUpdate`

**Input type:** `DastSiteProfileUpdateInput`

### `dastSiteProfileUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `auth` | [`DastSiteProfileAuthInput`](input_objects.md#dastsiteprofileauthinput) | Parameters for authentication. |
| `excludedUrls` | [`[String!]`](scalars.md#string) | URLs to skip during an authenticated scan. |
| `fullPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 14.5. Full path not required to qualify Global ID. |
| `id` | [`DastSiteProfileID!`](scalars.md#dastsiteprofileid) | ID of the site profile to be updated. |
| `optionalVariables` | [`[JSON!]`](scalars.md#json) | Optional variables that can be configured for DAST scans. |
| `profileName` | [`String!`](scalars.md#string) | Name of the site profile. |
| `requestHeaders` | [`String`](scalars.md#string) | Comma-separated list of request header names and values to be added to every request made by DAST. |
| `scanFilePath` | [`String`](scalars.md#string) | File Path or URL used as input for the scan method. |
| `scanMethod` | [`DastScanMethodType`](enums.md#dastscanmethodtype) | Scan method by the scanner. |
| `targetType` | [`DastTargetTypeEnum`](enums.md#dasttargettypeenum) | Type of target to be scanned. |
| `targetUrl` | [`String`](scalars.md#string) | URL of the target to be scanned. |

### `dastSiteProfileUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dastSiteProfile` | [`DastSiteProfile`](objects.md#dastsiteprofile) | Site profile object. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `id` | [`DastSiteProfileID`](scalars.md#dastsiteprofileid) | Deprecated in GitLab 14.10. use `dastSiteProfile.id` field. |

## `dastSiteTokenCreate`

**Input type:** `DastSiteTokenCreateInput`

### `dastSiteTokenCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID!`](scalars.md#id) | Project the site token belongs to. |
| `targetUrl` | [`String`](scalars.md#string) | URL of the target to be validated. |

### `dastSiteTokenCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `id` | [`DastSiteTokenID`](scalars.md#dastsitetokenid) | ID of the site token. |
| `status` | [`DastSiteProfileValidationStatusEnum`](enums.md#dastsiteprofilevalidationstatusenum) | Current validation status of the target. |
| `token` | [`String`](scalars.md#string) | Token string. |

## `dastSiteValidationCreate`

**Input type:** `DastSiteValidationCreateInput`

### `dastSiteValidationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dastSiteTokenId` | [`DastSiteTokenID!`](scalars.md#dastsitetokenid) | ID of the site token. |
| `fullPath` | [`ID!`](scalars.md#id) | Project the site profile belongs to. |
| `strategy` | [`DastSiteValidationStrategyEnum`](enums.md#dastsitevalidationstrategyenum) | Validation strategy to be used. |
| `validationPath` | [`String!`](scalars.md#string) | Path to be requested during validation. |

### `dastSiteValidationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `id` | [`DastSiteValidationID`](scalars.md#dastsitevalidationid) | ID of the site validation. |
| `status` | [`DastSiteProfileValidationStatusEnum`](enums.md#dastsiteprofilevalidationstatusenum) | Current validation status. |

## `dastSiteValidationRevoke`

**Input type:** `DastSiteValidationRevokeInput`

### `dastSiteValidationRevoke` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID!`](scalars.md#id) | Project the site validation belongs to. |
| `normalizedTargetUrl` | [`String!`](scalars.md#string) | Normalized URL of the target to be revoked. |

### `dastSiteValidationRevoke` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `deleteAnnotation`

Deprecated in GitLab 16.0. Underlying feature was removed in 16.0.

**Input type:** `DeleteAnnotationInput`

### `deleteAnnotation` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`String!`](scalars.md#string) | Global ID of the annotation to delete. |

### `deleteAnnotation` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `deleteContainerProtectionRepositoryRule`

Deletes a container repository protection rule.

**Input type:** `DeleteContainerProtectionRepositoryRuleInput`

### `deleteContainerProtectionRepositoryRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ContainerRegistryProtectionRuleID!`](scalars.md#containerregistryprotectionruleid) | Global ID of the container repository protection rule to delete. |

### `deleteContainerProtectionRepositoryRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `containerProtectionRepositoryRule` | [`ContainerProtectionRepositoryRule`](objects.md#containerprotectionrepositoryrule) | Container repository protection rule that was deleted successfully. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `deleteContainerProtectionTagRule`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.8.

Deletes a protection rule that controls which user roles can modify container image tags matching a specified pattern.

**Input type:** `DeleteContainerProtectionTagRuleInput`

### `deleteContainerProtectionTagRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ContainerRegistryProtectionTagRuleID!`](scalars.md#containerregistryprotectiontagruleid) | Global ID of the tag protection rule to delete. |

### `deleteContainerProtectionTagRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `containerProtectionTagRule` | [`ContainerProtectionTagRule`](objects.md#containerprotectiontagrule) | Deleted protection rule for container image tags. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `deleteConversationThread`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `DeleteConversationThreadInput`

### `deleteConversationThread` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `threadId` | [`AiConversationThreadID!`](scalars.md#aiconversationthreadid) | Global ID of the thread to delete. |

### `deleteConversationThread` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | List of errors that occurred whilst trying to delete the thread. |
| `success` | [`Boolean!`](scalars.md#boolean) | Returns true if thread was successfully deleted. |

## `deleteCustomDashboard`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

Deletes a custom dashboard.

**Input type:** `DeleteCustomDashboardInput`

### `deleteCustomDashboard` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AnalyticsCustomDashboardsDashboardID!`](scalars.md#analyticscustomdashboardsdashboardid) | Global ID of the dashboard to delete. |

### `deleteCustomDashboard` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dashboard` | [`CustomDashboard`](objects.md#customdashboard) | Deleted dashboard. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during deletion. |

## `deleteDuoWorkflowsWorkflow`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.1.

**Input type:** `DeleteDuoWorkflowsWorkflowInput`

### `deleteDuoWorkflowsWorkflow` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `workflowId` | [`AiDuoWorkflowsWorkflowID!`](scalars.md#aiduoworkflowsworkflowid) | Global ID of the workflow to delete. |

### `deleteDuoWorkflowsWorkflow` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | List of errors that occurred whilst trying to delete the workflow. |
| `success` | [`Boolean!`](scalars.md#boolean) | Returns true if workflow was successfully deleted. |

## `deleteGroupCustomAttribute`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

Deletes a custom attribute from a group. Only available to admins.

**Input type:** `DeleteGroupCustomAttributeInput`

### `deleteGroupCustomAttribute` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the group. |
| `key` | [`String!`](scalars.md#string) | Key of the custom attribute to delete. |

### `deleteGroupCustomAttribute` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customAttribute` | [`CustomAttribute`](objects.md#customattribute) | Deleted custom attribute. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `deletePackagesProtectionRule`

Deletes a protection rule for packages.

**Input type:** `DeletePackagesProtectionRuleInput`

### `deletePackagesProtectionRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`PackagesProtectionRuleID!`](scalars.md#packagesprotectionruleid) | Global ID of the package protection rule to delete. |

### `deletePackagesProtectionRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `packageProtectionRule` | [`PackagesProtectionRule`](objects.md#packagesprotectionrule) | Packages protection rule that was deleted successfully. |

## `deletePagesDeployment`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.1.

Deletes a Pages deployment.

**Input type:** `DeletePagesDeploymentInput`

### `deletePagesDeployment` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`PagesDeploymentID!`](scalars.md#pagesdeploymentid) | ID of the Pages Deployment. |

### `deletePagesDeployment` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pagesDeployment` | [`PagesDeployment!`](objects.md#pagesdeployment) | Deleted Pages Deployment. |

## `deleteProjectCustomAttribute`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

Deletes a custom attribute from a project. Only available to admins.

**Input type:** `DeleteProjectCustomAttributeInput`

### `deleteProjectCustomAttribute` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `key` | [`String!`](scalars.md#string) | Key of the custom attribute to delete. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `deleteProjectCustomAttribute` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customAttribute` | [`CustomAttribute`](objects.md#customattribute) | Deleted custom attribute. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `deleteTerraformStateProtectionRule`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

Deletes a protection rule for a Terraform state backend.

**Input type:** `DeleteTerraformStateProtectionRuleInput`

### `deleteTerraformStateProtectionRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TerraformStateProtectionRuleID!`](scalars.md#terraformstateprotectionruleid) | Global ID of the Terraform state protection rule to delete. |

### `deleteTerraformStateProtectionRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `terraformStateProtectionRule` | [`TerraformStateProtectionRule`](objects.md#terraformstateprotectionrule) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.Terraform state protection rule that was deleted. |

## `deleteUserCustomAttribute`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

Deletes a custom attribute from a user. Only available to admins.

**Input type:** `DeleteUserCustomAttributeInput`

### `deleteUserCustomAttribute` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `key` | [`String!`](scalars.md#string) | Key of the custom attribute to delete. |
| `userId` | [`UserID!`](scalars.md#userid) | Global ID of the user. |

### `deleteUserCustomAttribute` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customAttribute` | [`CustomAttribute`](objects.md#customattribute) | Deleted custom attribute. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `dependencyFirewallEnable`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.8.

Turns on the dependency firewall for a top-level group. Premium and Ultimate only. Does not turn it on outside GitLab.com, or if the `dependency_firewall_access` or `dependency_firewall_plg_entry` feature flag is disabled.

**Input type:** `DependencyFirewallEnableInput`

### `dependencyFirewallEnable` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group to turn on the dependency firewall for. |

### `dependencyFirewallEnable` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dependencyFirewall` | [`DependencyFirewall`](objects.md#dependencyfirewall) | Dependency firewall of the group, also returned on error with its current status. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `designManagementDelete`

**Input type:** `DesignManagementDeleteInput`

### `designManagementDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `filenames` | [`[String!]!`](scalars.md#string) | Filenames of the designs to delete. |
| `iid` | [`ID!`](scalars.md#id) | IID of the issue to modify designs for. |
| `projectPath` | [`ID!`](scalars.md#id) | Project where the issue is to upload designs for. |

### `designManagementDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `version` | [`DesignVersion`](objects.md#designversion) | New version in which the designs are deleted. |

## `designManagementMove`

**Input type:** `DesignManagementMoveInput`

### `designManagementMove` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`DesignManagementDesignID!`](scalars.md#designmanagementdesignid) | ID of the design to move. |
| `next` | [`DesignManagementDesignID`](scalars.md#designmanagementdesignid) | ID of the immediately following design. |
| `previous` | [`DesignManagementDesignID`](scalars.md#designmanagementdesignid) | ID of the immediately preceding design. |

### `designManagementMove` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `designCollection` | [`DesignCollection`](objects.md#designcollection) | Current state of the collection. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `designManagementUpdate`

**Input type:** `DesignManagementUpdateInput`

### `designManagementUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the design. |
| `id` | [`DesignManagementDesignID!`](scalars.md#designmanagementdesignid) | ID of the design to update. |

### `designManagementUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `design` | [`Design!`](objects.md#design) | Updated design. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `designManagementUpload`

**Input type:** `DesignManagementUploadInput`

### `designManagementUpload` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `files` | [`[Upload!]!`](scalars.md#upload) | Files to upload. |
| `iid` | [`ID!`](scalars.md#id) | IID of the issue to modify designs for. |
| `projectPath` | [`ID!`](scalars.md#id) | Project where the issue is to upload designs for. |

### `designManagementUpload` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `designs` | [`[Design!]!`](objects.md#design) | Designs that were uploaded by the mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `skippedDesigns` | [`[Design!]!`](objects.md#design) | Any designs that were skipped from the upload due to there being no change to their content since their last version. |

## `destroyBoard`

**Input type:** `DestroyBoardInput`

### `destroyBoard` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`BoardID!`](scalars.md#boardid) | Global ID of the board to destroy. |

### `destroyBoard` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `board` | [`Board`](objects.md#board) | Board after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyBoardList`

**Input type:** `DestroyBoardListInput`

### `destroyBoardList` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `listId` | [`ListID!`](scalars.md#listid) | Global ID of the list to destroy. Only label lists are accepted. |

### `destroyBoardList` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `list` | [`BoardList`](objects.md#boardlist) | List after mutation. |

## `destroyComplianceFramework`

**Input type:** `DestroyComplianceFrameworkInput`

### `destroyComplianceFramework` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ComplianceManagementFrameworkID!`](scalars.md#compliancemanagementframeworkid) | Global ID of the compliance framework to destroy. |

### `destroyComplianceFramework` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyComplianceRequirement`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.7.

**Input type:** `DestroyComplianceRequirementInput`

### `destroyComplianceRequirement` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ComplianceManagementComplianceFrameworkComplianceRequirementID!`](scalars.md#compliancemanagementcomplianceframeworkcompliancerequirementid) | Global ID of the compliance requirement to destroy. |

### `destroyComplianceRequirement` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyComplianceRequirementsControl`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `DestroyComplianceRequirementsControlInput`

### `destroyComplianceRequirementsControl` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ComplianceManagementComplianceFrameworkComplianceRequirementsControlID!`](scalars.md#compliancemanagementcomplianceframeworkcompliancerequirementscontrolid) | Global ID of the compliance requirement control to destroy. |

### `destroyComplianceRequirementsControl` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyContainerRepository`

**Input type:** `DestroyContainerRepositoryInput`

### `destroyContainerRepository` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ContainerRepositoryID!`](scalars.md#containerrepositoryid) | ID of the container repository. |

### `destroyContainerRepository` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `containerRepository` | [`ContainerRepository!`](objects.md#containerrepository) | Container repository policy after scheduling the deletion. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyContainerRepositoryTags`

**Input type:** `DestroyContainerRepositoryTagsInput`

### `destroyContainerRepositoryTags` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ContainerRepositoryID!`](scalars.md#containerrepositoryid) | ID of the container repository. |
| `tagNames` | [`[String!]!`](scalars.md#string) | Container repository tag(s) to delete. Total number can't be greater than 20. |

### `destroyContainerRepositoryTags` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deletedTagNames` | [`[String!]!`](scalars.md#string) | Deleted container repository tags. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyCustomEmoji`

**Input type:** `DestroyCustomEmojiInput`

### `destroyCustomEmoji` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CustomEmojiID!`](scalars.md#customemojiid) | Global ID of the custom emoji to destroy. |

### `destroyCustomEmoji` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customEmoji` | [`CustomEmoji`](objects.md#customemoji) | Deleted custom emoji. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyEpicBoard`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `DestroyEpicBoardInput`

### `destroyEpicBoard` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`BoardsEpicBoardID!`](scalars.md#boardsepicboardid) | Global ID of the board to destroy. |

### `destroyEpicBoard` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epicBoard` | [`EpicBoard`](objects.md#epicboard) | Epic board after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyNote`

**Input type:** `DestroyNoteInput`

### `destroyNote` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`NoteID!`](scalars.md#noteid) | Global ID of the note to destroy. |

### `destroyNote` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `note` | [`Note`](objects.md#note) | Note after mutation. |
| `quickActionsStatus` | [`QuickActionsStatus`](objects.md#quickactionsstatus) | Status of quick actions after mutation. |

## `destroyPackage`

**Input type:** `DestroyPackageInput`

### `destroyPackage` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`PackagesPackageID!`](scalars.md#packagespackageid) | ID of the Package. |

### `destroyPackage` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyPackageFile`

**Input type:** `DestroyPackageFileInput`

### `destroyPackageFile` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`PackagesPackageFileID!`](scalars.md#packagespackagefileid) | ID of the Package file. |

### `destroyPackageFile` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyPackageFiles`

**Input type:** `DestroyPackageFilesInput`

### `destroyPackageFiles` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[PackagesPackageFileID!]!`](scalars.md#packagespackagefileid) | IDs of the Package file. |
| `projectPath` | [`ID!`](scalars.md#id) | Project path where the packages cleanup policy is located. |

### `destroyPackageFiles` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroyPackages`

**Input type:** `DestroyPackagesInput`

### `destroyPackages` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[PackagesPackageID!]!`](scalars.md#packagespackageid) | Global IDs of the Packages. Max 100. |

### `destroyPackages` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `destroySnippet`

**Input type:** `DestroySnippetInput`

### `destroySnippet` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`SnippetID!`](scalars.md#snippetid) | Global ID of the snippet to destroy. |

### `destroySnippet` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `snippet` | [`Snippet`](objects.md#snippet) | Snippet after mutation. |

## `devfileValidate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.4.

**Input type:** `DevfileValidateInput`

### `devfileValidate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `devfileYaml` | [`String!`](scalars.md#string) | Input devfile. |

### `devfileValidate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `valid` | [`Boolean`](scalars.md#boolean) | Status whether devfile is valid or not. |

## `disableDevopsAdoptionNamespace`

**Status**: Beta.

**Input type:** `DisableDevopsAdoptionNamespaceInput`

### `disableDevopsAdoptionNamespace` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`[AnalyticsDevopsAdoptionEnabledNamespaceID!]!`](scalars.md#analyticsdevopsadoptionenablednamespaceid) | One or many IDs of the enabled namespaces to disable. |

### `disableDevopsAdoptionNamespace` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `discussionToggleResolve`

Toggles the resolved state of a discussion.

**Input type:** `DiscussionToggleResolveInput`

### `discussionToggleResolve` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`DiscussionID!`](scalars.md#discussionid) | Global ID of the discussion. |
| `resolve` | [`Boolean!`](scalars.md#boolean) | Will resolve the discussion when true, and unresolve the discussion when false. |

### `discussionToggleResolve` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `discussion` | [`Discussion`](objects.md#discussion) | Discussion after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `dismissPolicyViolations`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.4.

Dismisses policy violations linked to a merge request.

**Input type:** `DismissPolicyViolationsInput`

### `dismissPolicyViolations` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String!`](scalars.md#string) | Comment explaining the dismissal of the policy violations. |
| `dismissalTypes` | [`[DismissalType!]!`](enums.md#dismissaltype) | Type of dismissal for the policy violations. |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |
| `securityPolicyIds` | [`[ID!]!`](scalars.md#id) | IDs of warn mode policies with violations to dismiss. |

### `dismissPolicyViolations` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `duoSettingsUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

Updates GitLab Duo settings.

**Input type:** `DuoSettingsUpdateInput`

### `duoSettingsUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiGatewayTimeoutSeconds` | [`Int`](scalars.md#int) | Timeout for the AI Gateway request. |
| `aiGatewayUrl` | [`String`](scalars.md#string) | URL for the local AI Gateway server. |
| `allowAllUnixSockets` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.Whether to allow all Unix sockets for network access. |
| `allowProjectExtension` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.Whether to allow projects to extend the network access domain allowlist. |
| `autoModelRoutingEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether Auto model routing is turned on for Duo Developer. |
| `claudeOauthApplicationId` | [`AuthnOauthApplicationID`](scalars.md#authnoauthapplicationid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.8.OAuth application that GitLab recognizes as Claude in the organization. Set to `null` to clear it. |
| `duoAgentPlatformServiceUrl` | [`String`](scalars.md#string) | URL for the local Duo Agent Platform service. |
| `duoCliEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.Indicates whether GitLab Duo CLI access is enabled. |
| `duoCoreFeaturesEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether GitLab Duo Core features are enabled. |
| `duoProjectMemoryEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.8.Indicates whether project memory is allowed for the instance. |
| `includeRecommendedAllowed` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.Whether to include recommended domains in the network access allowlist. |
| `minimumAccessLevelEnableOnProjects` | [`AccessLevelEnum`](enums.md#accesslevelenum) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.Minimum access level for enable on Duo Agent Platform. Ignored if dap_instance_customizable_permissions feature flag is disabled. |
| `minimumAccessLevelExecute` | [`AccessLevelEnum`](enums.md#accesslevelenum) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.Minimum access level for execute on Duo Agent Platform. Ignored if dap_instance_customizable_permissions feature flag is disabled. |
| `minimumAccessLevelExecuteAsync` | [`AccessLevelEnum`](enums.md#accesslevelenum) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.Minimum access level to execute Duo Agent Platform features in CI/CD. Ignored if dap_instance_customizable_permissions feature flag is disabled. |
| `minimumAccessLevelManage` | [`AccessLevelEnum`](enums.md#accesslevelenum) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.Minimum access level for manage on Duo Agent Platform. Ignored if dap_instance_customizable_permissions feature flag is disabled. |
| `requireSandbox` | [`Boolean`](scalars.md#boolean) | Indicates whether flows that run on GitLab Runner fail when the execution environment sandbox is unavailable, instead of running without it. |
| `selfHostedDuoAgentPlatformServiceSecure` | [`Boolean`](scalars.md#boolean) | Whether to use secure transport (TLS) for the local Duo Agent Platform service. |
| `webSearchEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Indicates whether web search is allowed in GitLab Duo Chat. Applies to GitLab Self-Managed and GitLab Dedicated only. |

### `duoSettingsUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `duoSettings` | [`DuoSettings!`](objects.md#duosettings) | GitLab Duo settings after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `duoUserFeedback`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.10.

**Input type:** `DuoUserFeedbackInput`

### `duoUserFeedback` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiMessageId` | [`String!`](scalars.md#string) | ID of the AI Message. |
| `trackingEvent` | [`TrackingEventInput`](input_objects.md#trackingeventinput) | Tracking event data. |

### `duoUserFeedback` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `echoCreate`

A mutation that does not perform any changes.

This is expected to be used for testing of endpoints, to verify
that a user has mutation access.

**Input type:** `EchoCreateInput`

### `echoCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]`](scalars.md#string) | Errors to return to the user. |
| `messages` | [`[String!]`](scalars.md#string) | Messages to return to the user. |

### `echoCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `echoes` | [`[String!]`](scalars.md#string) | Messages returned to the user. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `enableDevopsAdoptionNamespace`

**Status**: Beta.

**Input type:** `EnableDevopsAdoptionNamespaceInput`

### `enableDevopsAdoptionNamespace` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `displayNamespaceId` | [`NamespaceID`](scalars.md#namespaceid) | Display namespace ID. |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | Namespace ID. |

### `enableDevopsAdoptionNamespace` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enabledNamespace` | [`DevopsAdoptionEnabledNamespace`](objects.md#devopsadoptionenablednamespace) | Enabled namespace after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `environmentCreate`

Create an environment.

**Input type:** `EnvironmentCreateInput`

### `environmentCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `autoStopSetting` | [`AutoStopSetting`](enums.md#autostopsetting) | Auto stop setting of the environment. |
| `clusterAgentId` | [`ClustersAgentID`](scalars.md#clustersagentid) | Cluster agent of the environment. |
| `description` | [`String`](scalars.md#string) | Description of the environment. |
| `externalUrl` | [`String`](scalars.md#string) | External URL of the environment. |
| `fluxResourcePath` | [`String`](scalars.md#string) | Flux resource path of the environment. |
| `kubernetesNamespace` | [`String`](scalars.md#string) | Kubernetes namespace of the environment. |
| `name` | [`String!`](scalars.md#string) | Name of the environment. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |
| `tier` | [`DeploymentTier`](enums.md#deploymenttier) | Tier of the environment. |

### `environmentCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `environment` | [`Environment`](objects.md#environment) | Created environment. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `environmentDelete`

Delete an environment. When the `environment_delete_in_batches` feature flag is enabled, a large environment is deleted over several requests: each request returns an error in `errors` until the environment is gone, and the rows deleted count toward a per-user rate limit (`environment_delete_rows_limit_per_user` application setting). Until the `rate_limit_environment_delete_rows` feature flag is enabled, requests over this limit are logged but not blocked.

**Input type:** `EnvironmentDeleteInput`

### `environmentDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`EnvironmentID!`](scalars.md#environmentid) | Global ID of the environment to Delete. |

### `environmentDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `environmentStop`

Stop an environment.

**Input type:** `EnvironmentStopInput`

### `environmentStop` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `force` | [`Boolean`](scalars.md#boolean) | Force environment to stop without executing on_stop actions. |
| `id` | [`EnvironmentID!`](scalars.md#environmentid) | Global ID of the environment to stop. |

### `environmentStop` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `environment` | [`Environment`](objects.md#environment) | Environment after attempt to stop. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `environmentUpdate`

Update an environment.

**Input type:** `EnvironmentUpdateInput`

### `environmentUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `autoStopSetting` | [`AutoStopSetting`](enums.md#autostopsetting) | Auto stop setting of the environment. |
| `clusterAgentId` | [`ClustersAgentID`](scalars.md#clustersagentid) | Cluster agent of the environment. |
| `description` | [`String`](scalars.md#string) | Description of the environment. |
| `externalUrl` | [`String`](scalars.md#string) | External URL of the environment. |
| `fluxResourcePath` | [`String`](scalars.md#string) | Flux resource path of the environment. |
| `id` | [`EnvironmentID!`](scalars.md#environmentid) | Global ID of the environment to update. |
| `kubernetesNamespace` | [`String`](scalars.md#string) | Kubernetes namespace of the environment. |
| `tier` | [`DeploymentTier`](enums.md#deploymenttier) | Tier of the environment. |

### `environmentUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `environment` | [`Environment`](objects.md#environment) | Environment after attempt to update. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `environmentsCanaryIngressUpdate`

**Deprecated** This endpoint is planned to be removed along with certificate-based clusters. [See this epic](https://gitlab.com/groups/gitlab-org/configure/-/epics/8) for more information.

**Input type:** `EnvironmentsCanaryIngressUpdateInput`

### `environmentsCanaryIngressUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`EnvironmentID!`](scalars.md#environmentid) | Global ID of the environment to update. |
| `weight` | [`Int!`](scalars.md#int) | Weight of the Canary Ingress. |

### `environmentsCanaryIngressUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `epicAddIssue`

Deprecated in GitLab 17.5. Replaced by `WorkItem` type. For more information, see [migration guide](https://docs.gitlab.com/api/graphql/epic_work_items_api_migration_guide/).

**Input type:** `EpicAddIssueInput`

### `epicAddIssue` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Group the epic to mutate belongs to. |
| `iid` | [`ID!`](scalars.md#id) | IID of the epic to mutate. |
| `issueIid` | [`String!`](scalars.md#string) | IID of the issue to be added. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the issue belongs to. |

### `epicAddIssue` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epic` | [`Epic`](objects.md#epic) | Epic after mutation. |
| `epicIssue` | [`EpicIssue`](objects.md#epicissue) | Epic-issue relationship. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `epicBoardCreate`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `EpicBoardCreateInput`

### `epicBoardCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `displayColors` | [`Boolean`](scalars.md#boolean) | Whether or not display epic colors. |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group with which the resource is associated. |
| `hideBacklogList` | [`Boolean`](scalars.md#boolean) | Whether or not backlog list is hidden. |
| `hideClosedList` | [`Boolean`](scalars.md#boolean) | Whether or not closed list is hidden. |
| `labelIds` | [`[LabelID!]`](scalars.md#labelid) | IDs of labels to be added to the board. |
| `labels` | [`[String!]`](scalars.md#string) | Labels of the issue. |
| `name` | [`String`](scalars.md#string) | Board name. |

### `epicBoardCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epicBoard` | [`EpicBoard`](objects.md#epicboard) | Created epic board. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `epicBoardListCreate`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `EpicBoardListCreateInput`

### `epicBoardListCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `backlog` | [`Boolean`](scalars.md#boolean) | Create the backlog list. |
| `boardId` | [`BoardsEpicBoardID!`](scalars.md#boardsepicboardid) | Global ID of the issue board to mutate. |
| `labelId` | [`LabelID`](scalars.md#labelid) | Global ID of an existing label. |

### `epicBoardListCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `list` | [`EpicList`](objects.md#epiclist) | Epic list in the epic board. |

## `epicBoardListDestroy`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `EpicBoardListDestroyInput`

### `epicBoardListDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `listId` | [`BoardsEpicListID!`](scalars.md#boardsepiclistid) | Global ID of the epic board list to destroy. |

### `epicBoardListDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `list` | [`EpicList`](objects.md#epiclist) | Epic board list. `null` if the board was destroyed successfully. |

## `epicBoardUpdate`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `EpicBoardUpdateInput`

### `epicBoardUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `displayColors` | [`Boolean`](scalars.md#boolean) | Whether or not display epic colors. |
| `hideBacklogList` | [`Boolean`](scalars.md#boolean) | Whether or not backlog list is hidden. |
| `hideClosedList` | [`Boolean`](scalars.md#boolean) | Whether or not closed list is hidden. |
| `id` | [`BoardsEpicBoardID!`](scalars.md#boardsepicboardid) | Epic board global ID. |
| `labelIds` | [`[LabelID!]`](scalars.md#labelid) | IDs of labels to be added to the board. |
| `labels` | [`[String!]`](scalars.md#string) | Labels of the issue. |
| `name` | [`String`](scalars.md#string) | Board name. |

### `epicBoardUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epicBoard` | [`EpicBoard`](objects.md#epicboard) | Updated epic board. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `epicMoveList`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `EpicMoveListInput`

### `epicMoveList` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `boardId` | [`BoardsEpicBoardID!`](scalars.md#boardsepicboardid) | Global ID of the board that the epic is in. |
| `epicId` | [`EpicID!`](scalars.md#epicid) | ID of the epic to mutate. |
| `fromListId` | [`BoardsEpicListID`](scalars.md#boardsepiclistid) | ID of the board list that the epic will be moved from. Required if moving between lists. |
| `moveAfterId` | [`EpicID`](scalars.md#epicid) | ID of epic that should be placed after the current epic. |
| `moveBeforeId` | [`EpicID`](scalars.md#epicid) | ID of epic that should be placed before the current epic. |
| `positionInList` | [`Int`](scalars.md#int) | Position of epics within the board list. Positions start at 0. Use -1 to move to the end of the list. |
| `toListId` | [`BoardsEpicListID!`](scalars.md#boardsepiclistid) | ID of the list the epic will be in after mutation. |

### `epicMoveList` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epic` | [`Epic`](objects.md#epic) | Epic after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `epicSetSubscription`

Deprecated in GitLab 17.5. Replaced by `WorkItem` type. For more information, see [migration guide](https://docs.gitlab.com/api/graphql/epic_work_items_api_migration_guide/).

**Input type:** `EpicSetSubscriptionInput`

### `epicSetSubscription` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Group the epic to mutate belongs to. |
| `iid` | [`ID!`](scalars.md#id) | IID of the epic to mutate. |
| `subscribedState` | [`Boolean!`](scalars.md#boolean) | Desired state of the subscription. |

### `epicSetSubscription` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epic` | [`Epic`](objects.md#epic) | Epic after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `epicTreeReorder`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `EpicTreeReorderInput`

### `epicTreeReorder` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `baseEpicId` | [`EpicID!`](scalars.md#epicid) | ID of the base epic of the tree. |
| `moved` | [`EpicTreeNodeFieldsInputType!`](input_objects.md#epictreenodefieldsinputtype) | Parameters for updating the tree positions. |

### `epicTreeReorder` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `escalationPolicyCreate`

**Input type:** `EscalationPolicyCreateInput`

### `escalationPolicyCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the escalation policy. |
| `name` | [`String!`](scalars.md#string) | Name of the escalation policy. |
| `projectPath` | [`ID!`](scalars.md#id) | Project to create the escalation policy for. |
| `rules` | [`[EscalationRuleInput!]!`](input_objects.md#escalationruleinput) | Steps of the escalation policy. |

### `escalationPolicyCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `escalationPolicy` | [`EscalationPolicyType`](objects.md#escalationpolicytype) | Escalation policy. |

## `escalationPolicyDestroy`

**Input type:** `EscalationPolicyDestroyInput`

### `escalationPolicyDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IncidentManagementEscalationPolicyID!`](scalars.md#incidentmanagementescalationpolicyid) | Escalation policy internal ID to remove. |

### `escalationPolicyDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `escalationPolicy` | [`EscalationPolicyType`](objects.md#escalationpolicytype) | Escalation policy. |

## `escalationPolicyUpdate`

**Input type:** `EscalationPolicyUpdateInput`

### `escalationPolicyUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the escalation policy. |
| `id` | [`IncidentManagementEscalationPolicyID!`](scalars.md#incidentmanagementescalationpolicyid) | ID of the on-call schedule to create the on-call rotation in. |
| `name` | [`String`](scalars.md#string) | Name of the escalation policy. |
| `rules` | [`[EscalationRuleInput!]`](input_objects.md#escalationruleinput) | Steps of the escalation policy. |

### `escalationPolicyUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `escalationPolicy` | [`EscalationPolicyType`](objects.md#escalationpolicytype) | Escalation policy. |

## `exportRequirements`

**Input type:** `ExportRequirementsInput`

### `exportRequirements` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `authorUsername` | [`[String!]`](scalars.md#string) | Filter requirements by author username. |
| `projectPath` | [`ID!`](scalars.md#id) | Full project path the requirements are associated with. |
| `search` | [`String`](scalars.md#string) | Search query for requirement title. |
| `selectedFields` | [`[String!]`](scalars.md#string) | List of selected requirements fields to be exported. |
| `sort` | [`Sort`](enums.md#sort) | List requirements by sort order. |
| `state` | [`RequirementState`](enums.md#requirementstate) | Filter requirements by state. |

### `exportRequirements` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `externalAuditEventDestinationCreate`

Deprecated in GitLab 18.10. Use `groupAuditEventStreamingDestinationsCreate` instead.

**Input type:** `ExternalAuditEventDestinationCreateInput`

### `externalAuditEventDestinationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationUrl` | [`String!`](scalars.md#string) | Destination URL. |
| `groupPath` | [`ID!`](scalars.md#id) | Group path. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `verificationToken` | [`String`](scalars.md#string) | Verification token. |

### `externalAuditEventDestinationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `externalAuditEventDestination` | [`ExternalAuditEventDestination`](objects.md#externalauditeventdestination) | Destination created. |

## `externalAuditEventDestinationDestroy`

Deprecated in GitLab 18.10. Use `groupAuditEventStreamingDestinationsDelete` instead.

**Input type:** `ExternalAuditEventDestinationDestroyInput`

### `externalAuditEventDestinationDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AuditEventsExternalAuditEventDestinationID!`](scalars.md#auditeventsexternalauditeventdestinationid) | ID of external audit event destination to destroy. |

### `externalAuditEventDestinationDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `externalAuditEventDestinationUpdate`

Deprecated in GitLab 18.10. Use `groupAuditEventStreamingDestinationsUpdate` instead.

**Input type:** `ExternalAuditEventDestinationUpdateInput`

### `externalAuditEventDestinationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Active status of the destination. |
| `destinationUrl` | [`String`](scalars.md#string) | Destination URL to change. |
| `id` | [`AuditEventsExternalAuditEventDestinationID!`](scalars.md#auditeventsexternalauditeventdestinationid) | ID of external audit event destination to update. |
| `name` | [`String`](scalars.md#string) | Destination name. |

### `externalAuditEventDestinationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `externalAuditEventDestination` | [`ExternalAuditEventDestination`](objects.md#externalauditeventdestination) | Updated destination. |

## `geoRegistriesBulkUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.4.

Mutates multiple Geo registries for a given registry class.

**Input type:** `GeoRegistriesBulkUpdateInput`

### `geoRegistriesBulkUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `action` | [`GeoRegistriesBulkAction!`](enums.md#georegistriesbulkaction) | Action to be executed on Geo registries. |
| `ids` | [`[GeoBaseRegistryID!]`](scalars.md#geobaseregistryid) | Execute the action on registries selected by their ID. |
| `registryClass` | [`GeoRegistryClass!`](enums.md#georegistryclass) | Class of the Geo registries to be updated. |
| `replicationState` | [`ReplicationStateEnum`](enums.md#replicationstateenum) | Execute the action on registries selected by their replication state. |
| `verificationState` | [`VerificationStateEnum`](enums.md#verificationstateenum) | Execute the action on registries selected by their verification state. |

### `geoRegistriesBulkUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registryClass` | [`GeoRegistryClass`](enums.md#georegistryclass) | Updated Geo registry class. |

## `geoRegistriesUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.1.

Mutates a Geo registry.

**Input type:** `GeoRegistriesUpdateInput`

### `geoRegistriesUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `action` | [`GeoRegistryAction!`](enums.md#georegistryaction) | Action to be executed on a Geo registry. |
| `registryId` | [`GeoBaseRegistryID!`](scalars.md#geobaseregistryid) | ID of the Geo registry entry to be updated. |

### `geoRegistriesUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`Registrable`](unions.md#registrable) | Updated Geo registry entry. |

## `gitlabSubscriptionActivate`

**Input type:** `GitlabSubscriptionActivateInput`

### `gitlabSubscriptionActivate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `activationCode` | [`String!`](scalars.md#string) | Activation code received after purchasing a GitLab subscription. |

### `gitlabSubscriptionActivate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `futureSubscriptions` | [`[SubscriptionFutureEntry!]`](objects.md#subscriptionfutureentry) | Array of future subscriptions. |
| `license` | [`CurrentLicense`](objects.md#currentlicense) | Current license. |

## `googleCloudLoggingConfigurationCreate`

Deprecated in GitLab 18.10. Use `groupAuditEventStreamingDestinationsCreate` with `gcpLogging` category instead.

**Input type:** `GoogleCloudLoggingConfigurationCreateInput`

### `googleCloudLoggingConfigurationCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `clientEmail` | [`String!`](scalars.md#string) | Email address associated with the service account that will be used to authenticate and interact with the Google Cloud Logging service. This is part of the IAM credentials. |  |
| `googleProjectIdName` | [`String!`](scalars.md#string) | Unique identifier of the Google Cloud project to which the logging configuration belongs. |  |
| `groupPath` | [`ID!`](scalars.md#id) | Group path. |  |
| `logIdName` | [`String`](scalars.md#string) | Unique identifier used to distinguish and manage different logs within the same Google Cloud project.(defaults to `audit_events`). | `"audit_events"` |
| `name` | [`String`](scalars.md#string) | Destination name. |  |
| `privateKey` | [`String!`](scalars.md#string) | Private Key associated with the service account. This key is used to authenticate the service account and authorize it to interact with the Google Cloud Logging service. |  |

### `googleCloudLoggingConfigurationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `googleCloudLoggingConfiguration` | [`GoogleCloudLoggingConfigurationType`](objects.md#googlecloudloggingconfigurationtype) | configuration created. |

## `googleCloudLoggingConfigurationDestroy`

Deprecated in GitLab 18.10. Use `groupAuditEventStreamingDestinationsDelete` instead.

**Input type:** `GoogleCloudLoggingConfigurationDestroyInput`

### `googleCloudLoggingConfigurationDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AuditEventsGoogleCloudLoggingConfigurationID!`](scalars.md#auditeventsgooglecloudloggingconfigurationid) | ID of the Google Cloud logging configuration to destroy. |

### `googleCloudLoggingConfigurationDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `googleCloudLoggingConfigurationUpdate`

Deprecated in GitLab 18.10. Use `groupAuditEventStreamingDestinationsUpdate` instead.

**Input type:** `GoogleCloudLoggingConfigurationUpdateInput`

### `googleCloudLoggingConfigurationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Active status of the destination. |
| `clientEmail` | [`String`](scalars.md#string) | Email address associated with the service account that will be used to authenticate and interact with the Google Cloud Logging service. This is part of the IAM credentials. |
| `googleProjectIdName` | [`String`](scalars.md#string) | Unique identifier of the Google Cloud project to which the logging configuration belongs. |
| `id` | [`AuditEventsGoogleCloudLoggingConfigurationID!`](scalars.md#auditeventsgooglecloudloggingconfigurationid) | ID of the google Cloud configuration to update. |
| `logIdName` | [`String`](scalars.md#string) | Unique identifier used to distinguish and manage different logs within the same Google Cloud project. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `privateKey` | [`String`](scalars.md#string) | Private Key associated with the service account. This key is used to authenticate the service account and authorize it to interact with the Google Cloud Logging service. |

### `googleCloudLoggingConfigurationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `googleCloudLoggingConfiguration` | [`GoogleCloudLoggingConfigurationType`](objects.md#googlecloudloggingconfigurationtype) | configuration updated. |

## `governPolicyCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Creates a policy in the policy store for an organization or group.

**Input type:** `GovernPolicyCreateInput`

### `governPolicyCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `actions` | [`[JSON!]`](scalars.md#json) | Actions the policy takes. No more than 1000 actions. |
| `description` | [`String`](scalars.md#string) | Description of the policy. |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group whose policy store to use. Exactly one of `organizationId` or `groupPath` is required. |
| `lifecycleState` | [`String`](scalars.md#string) | Lifecycle state of the policy. |
| `mode` | [`String`](scalars.md#string) | Enforcement mode of the policy. |
| `name` | [`String!`](scalars.md#string) | Name of the policy. |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Global ID of the organization whose policy store to use. Exactly one of `organizationId` or `groupPath` is required. |
| `policyScope` | [`JSON`](scalars.md#json) | Authored scope of the policy. Mutually exclusive with scopeRego. |
| `rules` | [`[JSON!]!`](scalars.md#json) | Rules of the policy, at least one. No more than 1000 rules. |
| `scopeRego` | [`String`](scalars.md#string) | Rego expression scoping the policy. Mutually exclusive with policyScope. |
| `triggerType` | [`String!`](scalars.md#string) | Trigger the policy responds to. |

### `governPolicyCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `policy` | [`GovernPolicy`](objects.md#governpolicy) | Policy created in the policy store. |

## `governPolicyDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes a policy from the policy store for an organization or group.

**Input type:** `GovernPolicyDeleteInput`

### `governPolicyDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group whose policy store to use. Exactly one of `organizationId` or `groupPath` is required. |
| `id` | [`String!`](scalars.md#string) | ID of the policy to delete. |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Global ID of the organization whose policy store to use. Exactly one of `organizationId` or `groupPath` is required. |

### `governPolicyDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `governPolicyUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Updates a policy in the policy store for an organization or group. Only the supplied fields are changed; omitted fields keep their current values, while an explicit null clears a nullable field.

**Input type:** `GovernPolicyUpdateInput`

### `governPolicyUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `actions` | [`[JSON!]`](scalars.md#json) | Actions the policy takes. No more than 1000 actions. |
| `description` | [`String`](scalars.md#string) | Description of the policy. |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group whose policy store to use. Exactly one of `organizationId` or `groupPath` is required. |
| `lifecycleState` | [`String`](scalars.md#string) | Lifecycle state of the policy. |
| `mode` | [`String`](scalars.md#string) | Enforcement mode of the policy. |
| `name` | [`String`](scalars.md#string) | Name of the policy. |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Global ID of the organization whose policy store to use. Exactly one of `organizationId` or `groupPath` is required. |
| `policyId` | [`String!`](scalars.md#string) | ID of the policy. |
| `policyScope` | [`JSON`](scalars.md#json) | Authored scope of the policy. Mutually exclusive with scopeRego. |
| `rules` | [`[JSON!]`](scalars.md#json) | Rules of the policy, at least one when supplied. No more than 1000 rules. |
| `scopeRego` | [`String`](scalars.md#string) | Rego expression scoping the policy. Mutually exclusive with policyScope. |
| `triggerType` | [`String`](scalars.md#string) | Trigger the policy responds to. |

### `governPolicyUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `policy` | [`GovernPolicy`](objects.md#governpolicy) | Policy updated in the policy store. |

## `groupAuditEventStreamingDestinationsCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.11.

**Input type:** `GroupAuditEventStreamingDestinationsCreateInput`

### `groupAuditEventStreamingDestinationsCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `category` | [`String!`](scalars.md#string) | Destination category. |
| `config` | [`JSON!`](scalars.md#json) | Destination config. |
| `groupPath` | [`ID!`](scalars.md#id) | Group path. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `secretToken` | [`String`](scalars.md#string) | Secret token. |

### `groupAuditEventStreamingDestinationsCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `externalAuditEventDestination` | [`GroupAuditEventStreamingDestination`](objects.md#groupauditeventstreamingdestination) | Destination created. |

## `groupAuditEventStreamingDestinationsDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.11.

**Input type:** `GroupAuditEventStreamingDestinationsDeleteInput`

### `groupAuditEventStreamingDestinationsDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AuditEventsGroupExternalStreamingDestinationID!`](scalars.md#auditeventsgroupexternalstreamingdestinationid) | ID of the audit events external streaming destination to delete. |

### `groupAuditEventStreamingDestinationsDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `groupAuditEventStreamingDestinationsUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.11.

**Input type:** `GroupAuditEventStreamingDestinationsUpdateInput`

### `groupAuditEventStreamingDestinationsUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Active status of the destination. |
| `category` | [`String`](scalars.md#string) | Destination category. |
| `config` | [`JSON`](scalars.md#json) | Destination config. |
| `id` | [`AuditEventsGroupExternalStreamingDestinationID!`](scalars.md#auditeventsgroupexternalstreamingdestinationid) | ID of external audit event destination to update. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `secretToken` | [`String`](scalars.md#string) | Secret token. |

### `groupAuditEventStreamingDestinationsUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `externalAuditEventDestination` | [`GroupAuditEventStreamingDestination`](objects.md#groupauditeventstreamingdestination) | Updated destination. |

## `groupMemberBulkUpdate`

**Input type:** `GroupMemberBulkUpdateInput`

### `groupMemberBulkUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `accessLevel` | [`MemberAccessLevel!`](enums.md#memberaccesslevel) | Access level to update the members to. |
| `expiresAt` | [`Time`](scalars.md#time) | Date and time the membership expires. |
| `groupId` | [`GroupID!`](scalars.md#groupid) | Global ID of the group. |
| `userIds` | [`[UserID!]!`](scalars.md#userid) | Global IDs of the members. |

### `groupMemberBulkUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `groupMembers` | [`[GroupMember!]`](objects.md#groupmember) | Group members after mutation. |
| `queuedMemberApprovals` | [`MemberApprovalConnection`](objects.md#memberapprovalconnection) | List of queued pending members approvals. This field is a [connection](objects.md#connections-and-pagination) and accepts the four standard pagination arguments: `before`, `after`, `first`, `last`. |

## `groupMembersExport`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.4.

**Input type:** `GroupMembersExportInput`

### `groupMembersExport` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupId` | [`GroupID!`](scalars.md#groupid) | Global ID of the group. |

### `groupMembersExport` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `message` | [`String`](scalars.md#string) | Export request result message. |

## `groupSavedReplyCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.10.

**Input type:** `GroupSavedReplyCreateInput`

### `groupSavedReplyCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `content` | [`String!`](scalars.md#string) | Content of the saved reply. |
| `groupId` | [`GroupID!`](scalars.md#groupid) | Group for the save reply. |
| `name` | [`String!`](scalars.md#string) | Name of the saved reply. |

### `groupSavedReplyCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedReply` | [`GroupSavedReply`](objects.md#groupsavedreply) | Saved reply after mutation. |

## `groupSavedReplyDestroy`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.10.

**Input type:** `GroupSavedReplyDestroyInput`

### `groupSavedReplyDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`GroupsSavedReplyID!`](scalars.md#groupssavedreplyid) | Global ID of the group-level saved reply. |

### `groupSavedReplyDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedReply` | [`GroupSavedReply`](objects.md#groupsavedreply) | Saved reply after mutation. |

## `groupSavedReplyUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.10.

**Input type:** `GroupSavedReplyUpdateInput`

### `groupSavedReplyUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `content` | [`String!`](scalars.md#string) | Content of the saved reply. |
| `id` | [`GroupsSavedReplyID!`](scalars.md#groupssavedreplyid) | Global ID of the group-level saved reply. |
| `name` | [`String!`](scalars.md#string) | Name of the saved reply. |

### `groupSavedReplyUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedReply` | [`GroupSavedReply`](objects.md#groupsavedreply) | Saved reply after mutation. |

## `groupSecretCreate`

**Input type:** `GroupSecretCreateInput`

### `groupSecretCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the group secret. |
| `environment` | [`String!`](scalars.md#string) | Environment that can access the secret. |
| `groupPath` | [`ID!`](scalars.md#id) | Group of the secret. |
| `name` | [`String!`](scalars.md#string) | Name of the group secret. |
| `protected` | [`Boolean!`](scalars.md#boolean) | Whether the secret is only accessible from protected branches. |
| `rotationIntervalDays` | [`Int`](scalars.md#int) | Number of days between rotation reminders for the secret. |
| `secret` | [`String!`](scalars.md#string) | Value of the group secret. |

### `groupSecretCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `groupSecret` | [`GroupSecret`](objects.md#groupsecret) | Group secret. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |

## `groupSecretDelete`

**Input type:** `GroupSecretDeleteInput`

### `groupSecretDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Group of the secret. |
| `name` | [`String!`](scalars.md#string) | Name of the group secret to delete. |

### `groupSecretDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `groupSecret` | [`GroupSecret`](objects.md#groupsecret) | Deleted group secret. |

## `groupSecretUpdate`

**Input type:** `GroupSecretUpdateInput`

### `groupSecretUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | New description of the group secret. |
| `environment` | [`String`](scalars.md#string) | New environment that can access the secret. |
| `groupPath` | [`ID!`](scalars.md#id) | Group of the secret. |
| `metadataCas` | [`Int!`](scalars.md#int) | This should match the current metadata version of the group secret being updated. |
| `name` | [`String!`](scalars.md#string) | Name of the group secret to update. |
| `protected` | [`Boolean`](scalars.md#boolean) | Whether the secret is only accessible from protected branches. |
| `rotationIntervalDays` | [`Int`](scalars.md#int) | Number of days between rotation reminders for the secret. |
| `secret` | [`String`](scalars.md#string) | New value of the group secret. |

### `groupSecretUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `groupSecret` | [`GroupSecret`](objects.md#groupsecret) | Updated group secret. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |

## `groupSecretsManagerDeprovision`

**Input type:** `GroupSecretsManagerDeprovisionInput`

### `groupSecretsManagerDeprovision` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Group of the secrets manager. |

### `groupSecretsManagerDeprovision` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `groupSecretsManager` | [`GroupSecretsManager`](objects.md#groupsecretsmanager) | Group secrets manager. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |

## `groupSecretsManagerInitialize`

**Input type:** `GroupSecretsManagerInitializeInput`

### `groupSecretsManagerInitialize` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Group of the secrets manager. |

### `groupSecretsManagerInitialize` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `groupSecretsManager` | [`GroupSecretsManager`](objects.md#groupsecretsmanager) | Group secrets manager. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |

## `groupSecretsPermissionDelete`

**Input type:** `GroupSecretsPermissionDeleteInput`

### `groupSecretsPermissionDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Group permissions for the secret. |
| `principal` | [`PrincipalInput!`](input_objects.md#principalinput) | Whose permission to be deleted. |

### `groupSecretsPermissionDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |
| `secretsPermission` | [`GroupSecretsPermission`](objects.md#groupsecretspermission) | Deleted Secrets Permission. |

## `groupSecretsPermissionUpdate`

**Input type:** `GroupSecretsPermissionUpdateInput`

### `groupSecretsPermissionUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `actions` | [`[SecretsManagementAction!]!`](enums.md#secretsmanagementaction) | Actions that can be performed on secrets. |
| `expiredAt` | [`ISO8601Date`](scalars.md#iso8601date) | Expiration date for Secret Permission (optional). |
| `groupPath` | [`ID!`](scalars.md#id) | Group to which the permissions are added. |
| `principal` | [`PrincipalInput!`](input_objects.md#principalinput) | User/MemberRole/Role that is provided access. |

### `groupSecretsPermissionUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |
| `secretsPermission` | [`GroupSecretsPermission`](objects.md#groupsecretspermission) | Secrets Permission that was created. |

## `groupTransfer`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

**Input type:** `GroupTransferInput`

### `groupTransfer` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`GroupID!`](scalars.md#groupid) | Global ID of the group to transfer. |
| `targetId` | [`GroupID`](scalars.md#groupid) | Global ID of the target parent group. Omit to make group top-level. |

### `groupTransfer` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `group` | [`Group`](objects.md#group) | Group after mutation. |

## `groupUpdate`

**Input type:** `GroupUpdateInput`

### `groupUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiAuditEventsStorageEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Indicates whether AI audit events are stored for the group. |
| `aiGovernanceDapDashboardEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether the AI Governance dashboard for GitLab Duo Agent Platform is turned on for the group. |
| `aiGovernanceExternalAgentsDashboardEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether the AI Governance dashboard for external agents is turned on for the group. |
| `aiGovernanceMcpAuditingEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether MCP auditing is turned on for the group. |
| `builtInProjectTemplatesEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.Indicates whether built-in project templates are available for new projects in the group. |
| `duoAutoModeEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Indicates whether Duo Agent Platform auto mode is enabled for the group. |
| `duoFeaturesEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.10.Indicates whether GitLab Duo features are enabled for the group. |
| `fullPath` | [`ID!`](scalars.md#id) | Full path of the group that will be updated. |
| `lockAiAuditEventsStorageEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Indicates whether AI audit events storage is enforced for all subgroups and projects. |
| `lockAiGovernanceDapDashboardEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether the `aiGovernanceDapDashboardEnabled` setting is enforced for all subgroups and projects. |
| `lockAiGovernanceExternalAgentsDashboardEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether the `aiGovernanceExternalAgentsDashboardEnabled` setting is enforced for all subgroups and projects. |
| `lockAiGovernanceMcpAuditingEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether the `aiGovernanceMcpAuditingEnabled` setting is enforced for all subgroups and projects. |
| `lockBuiltInProjectTemplatesEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.Indicates if the built-in project templates enabled setting is enforced for all subgroups. |
| `lockDuoAutoModeEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Indicates if the Duo Agent Platform auto mode setting is enforced for all subgroups. |
| `lockDuoFeaturesEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.10.Indicates if the GitLab Duo features enabled setting is enforced for all subgroups. |
| `lockMathRenderingLimitsEnabled` | [`Boolean`](scalars.md#boolean) | Indicates if math rendering limits are locked for all descendant groups. |
| `lockToolApprovalForSessionEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.Indicates if the tool approval for session setting is enforced for all subgroups. |
| `mathRenderingLimitsEnabled` | [`Boolean`](scalars.md#boolean) | Indicates if math rendering limits are used for the group. |
| `name` | [`String`](scalars.md#string) | Name of the group. |
| `path` | [`String`](scalars.md#string) | Path of the namespace. |
| `sharedRunnersSetting` | [`SharedRunnersSetting`](enums.md#sharedrunnerssetting) | Shared runners availability for the namespace and its descendants. |
| `stepUpAuthRequiredOauthProvider` | [`String`](scalars.md#string) | OAuth provider required for step-up authentication. |
| `toolApprovalForSessionEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.Indicates whether tool approval for session is enabled for the group. |
| `visibility` | [`VisibilityLevelsEnum`](enums.md#visibilitylevelsenum) | Visibility of the namespace. |
| `webBasedCommitSigningEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Indicates whether web-based commit signing is enabled for the group. |

### `groupUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `group` | [`Group`](objects.md#group) | Group after update. |

## `httpIntegrationCreate`

**Input type:** `HttpIntegrationCreateInput`

### `httpIntegrationCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `active` | [`Boolean!`](scalars.md#boolean) | Whether the integration is receiving alerts. |  |
| `name` | [`String!`](scalars.md#string) | Name of the integration. |  |
| `payloadAttributeMappings` | [`[AlertManagementPayloadAlertFieldInput!]`](input_objects.md#alertmanagementpayloadalertfieldinput) | Custom mapping of GitLab alert attributes to fields from the payload example. |  |
| `payloadExample` | [`JsonString`](scalars.md#jsonstring) | Example of an alert payload. |  |
| `projectPath` | [`ID!`](scalars.md#id) | Project to create the integration in. |  |
| `type` | [`AlertManagementIntegrationType`](enums.md#alertmanagementintegrationtype) | Type of integration to create. Cannot be changed after creation. | `HTTP` |

### `httpIntegrationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `integration` | [`AlertManagementHttpIntegration`](objects.md#alertmanagementhttpintegration) | Alerting integration. |

## `httpIntegrationDestroy`

**Input type:** `HttpIntegrationDestroyInput`

### `httpIntegrationDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AlertManagementHttpIntegrationID!`](scalars.md#alertmanagementhttpintegrationid) | ID of the integration to remove. |

### `httpIntegrationDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `integration` | [`AlertManagementHttpIntegration`](objects.md#alertmanagementhttpintegration) | Alerting integration. |

## `httpIntegrationResetToken`

**Input type:** `HttpIntegrationResetTokenInput`

### `httpIntegrationResetToken` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AlertManagementHttpIntegrationID!`](scalars.md#alertmanagementhttpintegrationid) | ID of the integration to mutate. |

### `httpIntegrationResetToken` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `integration` | [`AlertManagementHttpIntegration`](objects.md#alertmanagementhttpintegration) | Alerting integration. |

## `httpIntegrationUpdate`

**Input type:** `HttpIntegrationUpdateInput`

### `httpIntegrationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Whether the integration is receiving alerts. |
| `id` | [`AlertManagementHttpIntegrationID!`](scalars.md#alertmanagementhttpintegrationid) | ID of the integration to mutate. |
| `name` | [`String`](scalars.md#string) | Name of the integration. |
| `payloadAttributeMappings` | [`[AlertManagementPayloadAlertFieldInput!]`](input_objects.md#alertmanagementpayloadalertfieldinput) | Custom mapping of GitLab alert attributes to fields from the payload example. |
| `payloadExample` | [`JsonString`](scalars.md#jsonstring) | Example of an alert payload. |

### `httpIntegrationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `integration` | [`AlertManagementHttpIntegration`](objects.md#alertmanagementhttpintegration) | Alerting integration. |

## `importSourceUserCancelReassignment`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.

**Input type:** `ImportSourceUserCancelReassignmentInput`

### `importSourceUserCancelReassignment` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ImportSourceUserID!`](scalars.md#importsourceuserid) | Global ID of the mapping of a user on source instance to a user on destination instance. |

### `importSourceUserCancelReassignment` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `importSourceUser` | [`ImportSourceUser`](objects.md#importsourceuser) | Mapping of a user on source instance to a user on destination instance after mutation. |

## `importSourceUserKeepAllAsPlaceholder`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.6.

**Input type:** `ImportSourceUserKeepAllAsPlaceholderInput`

### `importSourceUserKeepAllAsPlaceholder` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | Global ID of the namespace. |

### `importSourceUserKeepAllAsPlaceholder` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `updatedImportSourceUserCount` | [`Int`](scalars.md#int) | Number of successfully updated mappings of users on source instance to their destination users. |

## `importSourceUserKeepAsPlaceholder`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.

**Input type:** `ImportSourceUserKeepAsPlaceholderInput`

### `importSourceUserKeepAsPlaceholder` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ImportSourceUserID!`](scalars.md#importsourceuserid) | Global ID of the mapping of a user on source instance to a user on destination instance. |

### `importSourceUserKeepAsPlaceholder` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `importSourceUser` | [`ImportSourceUser`](objects.md#importsourceuser) | Mapping of a user on source instance to a user on destination instance after mutation. |

## `importSourceUserReassign`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.

**Input type:** `ImportSourceUserReassignInput`

### `importSourceUserReassign` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeUserId` | [`UserID!`](scalars.md#userid) | Global ID of the assignee user. |
| `id` | [`ImportSourceUserID!`](scalars.md#importsourceuserid) | Global ID of the mapping of a user on source instance to a user on destination instance. |

### `importSourceUserReassign` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `importSourceUser` | [`ImportSourceUser`](objects.md#importsourceuser) | Mapping of a user on source instance to a user on destination instance after mutation. |

## `importSourceUserResendNotification`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.

**Input type:** `ImportSourceUserResendNotificationInput`

### `importSourceUserResendNotification` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ImportSourceUserID!`](scalars.md#importsourceuserid) | Global ID of the mapping of a user on source instance to a user on destination instance. |

### `importSourceUserResendNotification` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `importSourceUser` | [`ImportSourceUser`](objects.md#importsourceuser) | Mapping of a user on source instance to a user on destination instance after mutation. |

## `importSourceUserRetryFailedReassignment`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.

**Input type:** `ImportSourceUserRetryFailedReassignmentInput`

### `importSourceUserRetryFailedReassignment` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ImportSourceUserID!`](scalars.md#importsourceuserid) | Global ID of the mapping of a user on source instance to a user on destination instance. |

### `importSourceUserRetryFailedReassignment` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `importSourceUser` | [`ImportSourceUser`](objects.md#importsourceuser) | Mapping of a user on source instance to a user on destination instance after mutation. |

## `importSourceUserRevoke`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

**Input type:** `ImportSourceUserRevokeInput`

### `importSourceUserRevoke` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ImportSourceUserID!`](scalars.md#importsourceuserid) | Global ID of the mapping of a user on source instance to a user on destination instance. |

### `importSourceUserRevoke` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `importSourceUser` | [`ImportSourceUser`](objects.md#importsourceuser) | Mapping of a user on source instance to a user on destination instance after mutation. |

## `importSourceUserUndoKeepAsPlaceholder`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.4.

**Input type:** `ImportSourceUserUndoKeepAsPlaceholderInput`

### `importSourceUserUndoKeepAsPlaceholder` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ImportSourceUserID!`](scalars.md#importsourceuserid) | Global ID of the mapping of a user on source instance to a user on destination instance. |

### `importSourceUserUndoKeepAsPlaceholder` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `importSourceUser` | [`ImportSourceUser`](objects.md#importsourceuser) | Mapping of a user on source instance to a user on destination instance after mutation. |

## `instanceAuditEventStreamingDestinationsCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.11.

**Input type:** `InstanceAuditEventStreamingDestinationsCreateInput`

### `instanceAuditEventStreamingDestinationsCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `category` | [`String!`](scalars.md#string) | Destination category. |
| `config` | [`JSON!`](scalars.md#json) | Destination config. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `secretToken` | [`String`](scalars.md#string) | Secret token. |

### `instanceAuditEventStreamingDestinationsCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `externalAuditEventDestination` | [`InstanceAuditEventStreamingDestination`](objects.md#instanceauditeventstreamingdestination) | Destination created. |

## `instanceAuditEventStreamingDestinationsDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.11.

**Input type:** `InstanceAuditEventStreamingDestinationsDeleteInput`

### `instanceAuditEventStreamingDestinationsDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AuditEventsInstanceExternalStreamingDestinationID!`](scalars.md#auditeventsinstanceexternalstreamingdestinationid) | ID of the audit events external streaming destination to delete. |

### `instanceAuditEventStreamingDestinationsDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `instanceAuditEventStreamingDestinationsUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.11.

**Input type:** `InstanceAuditEventStreamingDestinationsUpdateInput`

### `instanceAuditEventStreamingDestinationsUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Active status of the destination. |
| `category` | [`String`](scalars.md#string) | Destination category. |
| `config` | [`JSON`](scalars.md#json) | Destination config. |
| `id` | [`AuditEventsInstanceExternalStreamingDestinationID!`](scalars.md#auditeventsinstanceexternalstreamingdestinationid) | ID of external audit event destination to update. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `secretToken` | [`String`](scalars.md#string) | Secret token. |

### `instanceAuditEventStreamingDestinationsUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `externalAuditEventDestination` | [`InstanceAuditEventStreamingDestination`](objects.md#instanceauditeventstreamingdestination) | Updated destination. |

## `instanceExternalAuditEventDestinationCreate`

Deprecated in GitLab 18.10. Use `instanceAuditEventStreamingDestinationsCreate` instead.

**Input type:** `InstanceExternalAuditEventDestinationCreateInput`

### `instanceExternalAuditEventDestinationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destinationUrl` | [`String!`](scalars.md#string) | Destination URL. |
| `name` | [`String`](scalars.md#string) | Destination name. |

### `instanceExternalAuditEventDestinationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `instanceExternalAuditEventDestination` | [`InstanceExternalAuditEventDestination`](objects.md#instanceexternalauditeventdestination) | Destination created. |

## `instanceExternalAuditEventDestinationDestroy`

Deprecated in GitLab 18.10. Use `instanceAuditEventStreamingDestinationsDelete` instead.

**Input type:** `InstanceExternalAuditEventDestinationDestroyInput`

### `instanceExternalAuditEventDestinationDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AuditEventsInstanceExternalAuditEventDestinationID!`](scalars.md#auditeventsinstanceexternalauditeventdestinationid) | ID of the external instance audit event destination to destroy. |

### `instanceExternalAuditEventDestinationDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `instanceExternalAuditEventDestinationUpdate`

Deprecated in GitLab 18.10. Use `instanceAuditEventStreamingDestinationsUpdate` instead.

**Input type:** `InstanceExternalAuditEventDestinationUpdateInput`

### `instanceExternalAuditEventDestinationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Active status of the destination. |
| `destinationUrl` | [`String`](scalars.md#string) | Destination URL to change. |
| `id` | [`AuditEventsInstanceExternalAuditEventDestinationID!`](scalars.md#auditeventsinstanceexternalauditeventdestinationid) | ID of the external instance audit event destination to update. |
| `name` | [`String`](scalars.md#string) | Destination name. |

### `instanceExternalAuditEventDestinationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `instanceExternalAuditEventDestination` | [`InstanceExternalAuditEventDestination`](objects.md#instanceexternalauditeventdestination) | Updated destination. |

## `instanceGoogleCloudLoggingConfigurationCreate`

Deprecated in GitLab 18.10. Use `instanceAuditEventStreamingDestinationsCreate` with `gcpLogging` category instead.

**Input type:** `InstanceGoogleCloudLoggingConfigurationCreateInput`

### `instanceGoogleCloudLoggingConfigurationCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `clientEmail` | [`String!`](scalars.md#string) | Email address associated with the service account that will be used to authenticate and interact with the Google Cloud Logging service. This is part of the IAM credentials. |  |
| `googleProjectIdName` | [`String!`](scalars.md#string) | Unique identifier of the Google Cloud project to which the logging configuration belongs. |  |
| `logIdName` | [`String`](scalars.md#string) | Unique identifier used to distinguish and manage different logs within the same Google Cloud project.(defaults to `audit_events`). | `"audit_events"` |
| `name` | [`String`](scalars.md#string) | Destination name. |  |
| `privateKey` | [`String!`](scalars.md#string) | Private Key associated with the service account. This key is used to authenticate the service account and authorize it to interact with the Google Cloud Logging service. |  |

### `instanceGoogleCloudLoggingConfigurationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `instanceGoogleCloudLoggingConfiguration` | [`InstanceGoogleCloudLoggingConfigurationType`](objects.md#instancegooglecloudloggingconfigurationtype) | configuration created. |

## `instanceGoogleCloudLoggingConfigurationDestroy`

Deprecated in GitLab 18.10. Use `instanceAuditEventStreamingDestinationsDelete` instead.

**Input type:** `InstanceGoogleCloudLoggingConfigurationDestroyInput`

### `instanceGoogleCloudLoggingConfigurationDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AuditEventsInstanceGoogleCloudLoggingConfigurationID!`](scalars.md#auditeventsinstancegooglecloudloggingconfigurationid) | ID of the Google Cloud logging configuration to destroy. |

### `instanceGoogleCloudLoggingConfigurationDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `instanceGoogleCloudLoggingConfigurationUpdate`

Deprecated in GitLab 18.10. Use `instanceAuditEventStreamingDestinationsUpdate` instead.

**Input type:** `InstanceGoogleCloudLoggingConfigurationUpdateInput`

### `instanceGoogleCloudLoggingConfigurationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Active status of the destination. |
| `clientEmail` | [`String`](scalars.md#string) | Email address associated with the service account that will be used to authenticate and interact with the Google Cloud Logging service. This is part of the IAM credentials. |
| `googleProjectIdName` | [`String`](scalars.md#string) | Unique identifier of the Google Cloud project to which the logging configuration belongs. |
| `id` | [`AuditEventsInstanceGoogleCloudLoggingConfigurationID!`](scalars.md#auditeventsinstancegooglecloudloggingconfigurationid) | ID of the instance google Cloud configuration to update. |
| `logIdName` | [`String`](scalars.md#string) | Unique identifier used to distinguish and manage different logs within the same Google Cloud project. |
| `name` | [`String`](scalars.md#string) | Destination name. |
| `privateKey` | [`String`](scalars.md#string) | Private Key associated with the service account. This key is used to authenticate the service account and authorize it to interact with the Google Cloud Logging service. |

### `instanceGoogleCloudLoggingConfigurationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `instanceGoogleCloudLoggingConfiguration` | [`InstanceGoogleCloudLoggingConfigurationType`](objects.md#instancegooglecloudloggingconfigurationtype) | configuration updated. |

## `instanceSecretsManagerEnroll`

**Input type:** `InstanceSecretsManagerEnrollInput`

### `instanceSecretsManagerEnroll` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `instanceSecretsManagerUnenroll`

**Input type:** `InstanceSecretsManagerUnenrollInput`

### `instanceSecretsManagerUnenroll` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `integrationExclusionCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

**Input type:** `IntegrationExclusionCreateInput`

### `integrationExclusionCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupIds` | [`[GroupID!]`](scalars.md#groupid) | IDs of groups to exclude up to a maximum of 100. |
| `integrationName` | [`IntegrationType!`](enums.md#integrationtype) | Type of integration to exclude. |
| `projectIds` | [`[ProjectID!]`](scalars.md#projectid) | IDs of projects to exclude up to a maximum of 100. |

### `integrationExclusionCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `exclusions` | [`[IntegrationExclusion!]`](objects.md#integrationexclusion) | Integration exclusions created by the mutation. |

## `integrationExclusionDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

**Input type:** `IntegrationExclusionDeleteInput`

### `integrationExclusionDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupIds` | [`[GroupID!]`](scalars.md#groupid) | IDs of excluded groups. |
| `integrationName` | [`IntegrationType!`](enums.md#integrationtype) | Type of integration. |
| `projectIds` | [`[ProjectID!]`](scalars.md#projectid) | IDs of excluded projects. |

### `integrationExclusionDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `exclusions` | [`[IntegrationExclusion!]`](objects.md#integrationexclusion) | Project no longer excluded due to the mutation. |

## `issuableResourceLinkCreate`

**Input type:** `IssuableResourceLinkCreateInput`

### `issuableResourceLinkCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IssueID!`](scalars.md#issueid) | Incident id to associate the resource link with. |
| `link` | [`String!`](scalars.md#string) | Link of the resource. |
| `linkText` | [`String`](scalars.md#string) | Link text of the resource. |
| `linkType` | [`IssuableResourceLinkType`](enums.md#issuableresourcelinktype) | Link type of the resource. |

### `issuableResourceLinkCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issuableResourceLink` | [`IssuableResourceLink`](objects.md#issuableresourcelink) | Issuable resource link. |

## `issuableResourceLinkDestroy`

**Input type:** `IssuableResourceLinkDestroyInput`

### `issuableResourceLinkDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IncidentManagementIssuableResourceLinkID!`](scalars.md#incidentmanagementissuableresourcelinkid) | Issuable resource link ID to remove. |

### `issuableResourceLinkDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issuableResourceLink` | [`IssuableResourceLink`](objects.md#issuableresourcelink) | Issuable resource link. |

## `issueLinkAlerts`

**Input type:** `IssueLinkAlertsInput`

### `issueLinkAlerts` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `alertReferences` | [`[String!]!`](scalars.md#string) | Alerts references to be linked to the incident. |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |

### `issueLinkAlerts` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueMove`

**Input type:** `IssueMoveInput`

### `issueMove` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |
| `targetProjectPath` | [`ID!`](scalars.md#id) | Project to move the issue to. |
| `targetWorkItemTypeId` | [`WorkItemsTypeID`](scalars.md#workitemstypeid) | Work item type to use in the target project. When omitted, the source work item type is preserved. |

### `issueMove` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueMoveList`

**Input type:** `IssueMoveListInput`

### `issueMoveList` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `boardId` | [`BoardID!`](scalars.md#boardid) | Global ID of the board that the issue is in. |
| `epicId` | [`EpicID`](scalars.md#epicid) | Deprecated in GitLab 17.5. This will be replaced by WorkItem hierarchyWidget. |
| `fromListId` | [`ID`](scalars.md#id) | ID of the board list that the issue will be moved from. |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `moveAfterId` | [`ID`](scalars.md#id) | ID of issue that should be placed after the current issue. |
| `moveBeforeId` | [`ID`](scalars.md#id) | ID of issue that should be placed before the current issue. |
| `positionInList` | [`Int`](scalars.md#int) | Position of issue within the board list. Positions start at 0. Use -1 to move to the end of the list. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |
| `toListId` | [`ID`](scalars.md#id) | ID of the board list that the issue will be moved to. |

### `issueMoveList` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetAssignees`

**Input type:** `IssueSetAssigneesInput`

### `issueSetAssignees` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `assigneeUsernames` | [`[String!]!`](scalars.md#string) | Usernames to assign to the resource. Replaces existing assignees by default. |  |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |  |
| `operationMode` | [`MutationOperationMode`](enums.md#mutationoperationmode) | Operation to perform. Defaults to REPLACE. | `REPLACE` |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |  |

### `issueSetAssignees` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetConfidential`

**Input type:** `IssueSetConfidentialInput`

### `issueSetConfidential` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `confidential` | [`Boolean!`](scalars.md#boolean) | Whether or not to set the issue as a confidential. |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |

### `issueSetConfidential` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetCrmContacts`

**Input type:** `IssueSetCrmContactsInput`

### `issueSetCrmContacts` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `contactIds` | [`[CustomerRelationsContactID!]!`](scalars.md#customerrelationscontactid) | Customer relations contact IDs to set. Replaces existing contacts by default. |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `operationMode` | [`MutationOperationMode`](enums.md#mutationoperationmode) | Changes the operation mode. Defaults to REPLACE. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |

### `issueSetCrmContacts` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetDueDate`

**Input type:** `IssueSetDueDateInput`

### `issueSetDueDate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dueDate` | [`Time`](scalars.md#time) | Desired due date for the issue. Due date is removed if null. |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |

### `issueSetDueDate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetEpic`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `IssueSetEpicInput`

### `issueSetEpic` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epicId` | [`EpicID`](scalars.md#epicid) | Deprecated in GitLab 17.5. This will be replaced by WorkItem hierarchyWidget. |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |

### `issueSetEpic` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetEscalationPolicy`

**Input type:** `IssueSetEscalationPolicyInput`

### `issueSetEscalationPolicy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `escalationPolicyId` | [`IncidentManagementEscalationPolicyID`](scalars.md#incidentmanagementescalationpolicyid) | Global ID of the escalation policy to assign to the issue. Policy will be removed if absent or set to null. |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |

### `issueSetEscalationPolicy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetEscalationStatus`

**Input type:** `IssueSetEscalationStatusInput`

### `issueSetEscalationStatus` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |
| `status` | [`IssueEscalationStatus!`](enums.md#issueescalationstatus) | Set the escalation status. |

### `issueSetEscalationStatus` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetIteration`

**Input type:** `IssueSetIterationInput`

### `issueSetIteration` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `iterationId` | [`IterationID`](scalars.md#iterationid) | Iteration to assign to the issue. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |

### `issueSetIteration` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetLocked`

**Input type:** `IssueSetLockedInput`

### `issueSetLocked` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `locked` | [`Boolean!`](scalars.md#boolean) | Whether or not to lock discussion on the issue. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |

### `issueSetLocked` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetSeverity`

**Input type:** `IssueSetSeverityInput`

### `issueSetSeverity` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |
| `severity` | [`IssuableSeverity!`](enums.md#issuableseverity) | Set the incident severity level. |

### `issueSetSeverity` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetSubscription`

**Input type:** `IssueSetSubscriptionInput`

### `issueSetSubscription` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |
| `subscribedState` | [`Boolean!`](scalars.md#boolean) | Desired state of the subscription. |

### `issueSetSubscription` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueSetWeight`

**Input type:** `IssueSetWeightInput`

### `issueSetWeight` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |
| `weight` | [`Int`](scalars.md#int) | The desired weight for the issue. If set to null, weight is removed. |

### `issueSetWeight` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `issueUnlinkAlert`

**Input type:** `IssueUnlinkAlertInput`

### `issueUnlinkAlert` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `alertId` | [`AlertManagementAlertID!`](scalars.md#alertmanagementalertid) | Global ID of the alert to unlink from the incident. |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |

### `issueUnlinkAlert` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `iterationCadenceCreate`

**Input type:** `IterationCadenceCreateInput`

### `iterationCadenceCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean!`](scalars.md#boolean) | Whether the iteration cadence is active. |
| `automatic` | [`Boolean!`](scalars.md#boolean) | Whether the iteration cadence should automatically generate upcoming iterations. |
| `description` | [`String`](scalars.md#string) | Description of the iteration cadence. Maximum length is 5000 characters. |
| `durationInWeeks` | [`Int`](scalars.md#int) | Duration in weeks of the iterations within the cadence. |
| `groupPath` | [`ID!`](scalars.md#id) | Group where the iteration cadence is created. |
| `iterationsInAdvance` | [`Int`](scalars.md#int) | Number of future iterations to schedule in addition to the current one. |
| `rollOver` | [`Boolean`](scalars.md#boolean) | Whether the iteration cadence should roll over issues to the next iteration or not. |
| `startDate` | [`Time`](scalars.md#time) | Automation start date. |
| `title` | [`String`](scalars.md#string) | Title of the iteration cadence. |

### `iterationCadenceCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `iterationCadence` | [`IterationCadence`](objects.md#iterationcadence) | Created iteration cadence. |

## `iterationCadenceDestroy`

**Input type:** `IterationCadenceDestroyInput`

### `iterationCadenceDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IterationsCadenceID!`](scalars.md#iterationscadenceid) | Global ID of the iteration cadence. |

### `iterationCadenceDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `group` | [`Group!`](objects.md#group) | Group the iteration cadence belongs to. |

## `iterationCadenceUpdate`

**Input type:** `IterationCadenceUpdateInput`

### `iterationCadenceUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Whether the iteration cadence is active. |
| `automatic` | [`Boolean`](scalars.md#boolean) | Whether the iteration cadence should automatically generate upcoming iterations. |
| `description` | [`String`](scalars.md#string) | Description of the iteration cadence. Maximum length is 5000 characters. |
| `durationInWeeks` | [`Int`](scalars.md#int) | Duration in weeks of the iterations within the cadence. |
| `id` | [`IterationsCadenceID!`](scalars.md#iterationscadenceid) | Global ID of the iteration cadence. |
| `iterationsInAdvance` | [`Int`](scalars.md#int) | Number of future iterations to schedule in addition to the current one. |
| `rollOver` | [`Boolean`](scalars.md#boolean) | Whether the iteration cadence should roll over issues to the next iteration or not. |
| `startDate` | [`Time`](scalars.md#time) | Automation start date. |
| `title` | [`String`](scalars.md#string) | Title of the iteration cadence. |

### `iterationCadenceUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `iterationCadence` | [`IterationCadence`](objects.md#iterationcadence) | Updated iteration cadence. |

## `iterationCreate`

**Input type:** `iterationCreateInput`

### `iterationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the iteration. |
| `dueDate` | [`String`](scalars.md#string) | End date of the iteration. |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group with which the resource is associated. |
| `iterationsCadenceId` | [`IterationsCadenceID`](scalars.md#iterationscadenceid) | Global ID of the iteration cadence to be assigned to the new iteration. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project with which the resource is associated. |
| `startDate` | [`String`](scalars.md#string) | Start date of the iteration. |
| `title` | [`String`](scalars.md#string) | Title of the iteration. |

### `iterationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `iteration` | [`Iteration`](objects.md#iteration) | Created iteration. |

## `iterationDelete`

**Input type:** `IterationDeleteInput`

### `iterationDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IterationID!`](scalars.md#iterationid) | ID of the iteration. |

### `iterationDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `group` | [`Group!`](objects.md#group) | Group the iteration belongs to. |

## `jiraImportStart`

**Input type:** `JiraImportStartInput`

### `jiraImportStart` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `jiraProjectKey` | [`String!`](scalars.md#string) | Project key of the importer Jira project. |
| `jiraProjectName` | [`String`](scalars.md#string) | Deprecated in GitLab 17.4. Argument is not used. |
| `projectPath` | [`ID!`](scalars.md#id) | Project to import the Jira project into. |
| `usersMapping` | [`[JiraUsersMappingInputType!]`](input_objects.md#jirausersmappinginputtype) | Mapping of Jira to GitLab users. |

### `jiraImportStart` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `jiraImport` | [`JiraImport`](objects.md#jiraimport) | Jira import data after mutation. |

## `jiraImportUsers`

**Input type:** `JiraImportUsersInput`

### `jiraImportUsers` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Project to import the Jira users into. |
| `startAt` | [`Int`](scalars.md#int) | Index of the record the import should started at, default 0 (50 records returned). |

### `jiraImportUsers` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `jiraUsers` | [`[JiraUser!]`](objects.md#jirauser) | Users returned from Jira, matched by email and name if possible. |

## `jobArtifactsDestroy`

**Input type:** `JobArtifactsDestroyInput`

### `jobArtifactsDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiBuildID!`](scalars.md#cibuildid) | ID of the job to mutate. |

### `jobArtifactsDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `destroyedArtifactsCount` | [`Int!`](scalars.md#int) | Number of artifacts deleted. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `job` | [`CiJob`](objects.md#cijob) | Job with artifacts to be deleted. |

## `jobCancel`

**Input type:** `JobCancelInput`

### `jobCancel` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiBuildID!`](scalars.md#cibuildid) | ID of the job to mutate. |

### `jobCancel` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `job` | [`CiJob`](objects.md#cijob) | Job after the mutation. |

## `jobPlay`

**Input type:** `JobPlayInput`

### `jobPlay` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `id` | [`CiProcessableID!`](scalars.md#ciprocessableid) | ID of the job to mutate. |  |
| `inputs` | [`[CiInputsInput!]`](input_objects.md#ciinputsinput) | Inputs to use when playing the job. | `[]` |
| `variables` | [`[CiVariableInput!]`](input_objects.md#civariableinput) | Variables to use when playing a manual job. | `[]` |

### `jobPlay` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `job` | [`CiJob`](objects.md#cijob) | Job after the mutation. |

## `jobRetry`

**Input type:** `JobRetryInput`

### `jobRetry` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `id` | [`CiProcessableID!`](scalars.md#ciprocessableid) | ID of the job to mutate. |  |
| `inputs` | [`[CiInputsInput!]`](input_objects.md#ciinputsinput) | Inputs to use when retrying the job. | `[]` |
| `variables` | [`[CiVariableInput!]`](input_objects.md#civariableinput) | Variables to use when retrying a manual job. | `[]` |

### `jobRetry` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `job` | [`CiJob`](objects.md#cijob) | Job after the mutation. |

## `jobUnschedule`

**Input type:** `JobUnscheduleInput`

### `jobUnschedule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiBuildID!`](scalars.md#cibuildid) | ID of the job to mutate. |

### `jobUnschedule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `job` | [`CiJob`](objects.md#cijob) | Job after the mutation. |

## `labelCreate`

**Input type:** `LabelCreateInput`

### `labelCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `color` | [`String`](scalars.md#string) | The color of the label given in 6-digit hex notation with leading '#' sign (for example, `#FFAABB`) or one of the CSS color names. See [List of color keywords at mozilla.org](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#Color_keywords). | `"#6699cc"` |
| `description` | [`String`](scalars.md#string) | Description of the label. |  |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group with which the resource is associated. |  |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project with which the resource is associated. |  |
| `title` | [`String!`](scalars.md#string) | Title of the label. |  |

### `labelCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `label` | [`Label`](objects.md#label) | Label after mutation. |

## `labelUpdate`

**Input type:** `LabelUpdateInput`

### `labelUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `archived` | [`Boolean`](scalars.md#boolean) | Whether to archive the label. Introduced in GitLab 18.10. |
| `id` | [`LabelID!`](scalars.md#labelid) | Global ID of the label to update. |

### `labelUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `label` | [`Label`](objects.md#label) | Label after mutation. |

## `ldapAdminRoleLinkCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.

Creates an instance-level custom admin role LDAP link.

**Input type:** `LdapAdminRoleLinkCreateInput`

### `ldapAdminRoleLinkCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `adminMemberRoleId` | [`MemberRoleID!`](scalars.md#memberroleid) | Global ID of the custom admin role to be assigned to a user. |
| `cn` | [`String`](scalars.md#string) | Common Name (CN) of the LDAP group. |
| `filter` | [`String`](scalars.md#string) | Search filter for the LDAP group. |
| `provider` | [`String!`](scalars.md#string) | LDAP provider for the LDAP link. |

### `ldapAdminRoleLinkCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `ldapAdminRoleLink` | [`LdapAdminRoleLink`](objects.md#ldapadminrolelink) | Created instance-level LDAP link. |

## `ldapAdminRoleLinkDestroy`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.0.

Destroys an instance-level custom admin role LDAP link.

**Input type:** `LdapAdminRoleLinkDestroyInput`

### `ldapAdminRoleLinkDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AuthzLdapAdminRoleLinkID!`](scalars.md#authzldapadminrolelinkid) | Global ID of the instance-level LDAP link to delete. |

### `ldapAdminRoleLinkDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `ldapAdminRoleLink` | [`LdapAdminRoleLink`](objects.md#ldapadminrolelink) | Deleted instance-level LDAP link. |

## `lifecycleAttachWorkItemType`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.4.

**Input type:** `LifecycleAttachWorkItemTypeInput`

### `lifecycleAttachWorkItemType` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `lifecycleId` | [`WorkItemsStatusesLifecycleID!`](scalars.md#workitemsstatuseslifecycleid) | Global ID of the lifecycle to attach the work item type to. |
| `namespacePath` | [`ID!`](scalars.md#id) | Namespace path where the lifecycle exists. |
| `statusMappings` | [`[StatusMappingInput!]`](input_objects.md#statusmappinginput) | Status mappings from the old lifecycle to the new lifecycle. |
| `workItemTypeId` | [`WorkItemsTypeID!`](scalars.md#workitemstypeid) | Global ID of the work item type to attach to the lifecycle. |

### `lifecycleAttachWorkItemType` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `lifecycle` | [`WorkItemLifecycle`](objects.md#workitemlifecycle) | Lifecycle after attaching the work item type. |

## `lifecycleCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.4.

**Input type:** `LifecycleCreateInput`

### `lifecycleCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `defaultClosedStatusIndex` | [`Int!`](scalars.md#int) | Index of the default closed status in the statuses array. |
| `defaultDuplicateStatusIndex` | [`Int!`](scalars.md#int) | Index of the default duplicated status in the statuses array. |
| `defaultOpenStatusIndex` | [`Int!`](scalars.md#int) | Index of the default open status in the statuses array. |
| `name` | [`String!`](scalars.md#string) | Name of the lifecycle. |
| `namespacePath` | [`ID!`](scalars.md#id) | Namespace path where the lifecycle will be created. |
| `statuses` | [`[WorkItemStatusInput!]!`](input_objects.md#workitemstatusinput) | Statuses of the lifecycle. Can be existing (with id) or new (without id). |

### `lifecycleCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `lifecycle` | [`WorkItemLifecycle`](objects.md#workitemlifecycle) | Lifecycle created. |

## `lifecycleDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.4.

**Input type:** `LifecycleDeleteInput`

### `lifecycleDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemsStatusesLifecycleID!`](scalars.md#workitemsstatuseslifecycleid) | Global ID of the lifecycle to delete. |
| `namespacePath` | [`ID!`](scalars.md#id) | Namespace path where the lifecycle exists. |

### `lifecycleDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `lifecycle` | [`WorkItemLifecycle`](objects.md#workitemlifecycle) | Deleted lifecycle. |

## `lifecycleUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.1.

**Input type:** `LifecycleUpdateInput`

### `lifecycleUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `defaultClosedStatusIndex` | [`Int`](scalars.md#int) | Index of the default closed status in the statuses array. |
| `defaultDuplicateStatusIndex` | [`Int`](scalars.md#int) | Index of the default duplicated status in the statuses array. |
| `defaultOpenStatusIndex` | [`Int`](scalars.md#int) | Index of the default open status in the statuses array. |
| `id` | [`WorkItemsStatusesLifecycleID!`](scalars.md#workitemsstatuseslifecycleid) | Global ID of the lifecycle to be updated. |
| `name` | [`String`](scalars.md#string) | Name of the lifecycle. |
| `namespacePath` | [`ID!`](scalars.md#id) | Namespace path where the lifecycle exists. |
| `statusMappings` | [`[StatusMappingInput!]`](input_objects.md#statusmappinginput) | Mappings for statuses being removed from the lifecycle. Maps old status to replacement status. |
| `statuses` | [`[WorkItemStatusInput!]`](input_objects.md#workitemstatusinput) | Statuses of the lifecycle. Can be existing (with id) or new (without id). |

### `lifecycleUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `lifecycle` | [`WorkItemLifecycle`](objects.md#workitemlifecycle) | Lifecycle updated. |

## `linkProjectComplianceViolationIssue`

**Input type:** `LinkProjectComplianceViolationIssueInput`

### `linkProjectComplianceViolationIssue` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `issueIid` | [`String!`](scalars.md#string) | IID of the issue to be linked. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the issue belongs to. |
| `violationId` | [`ComplianceManagementProjectsComplianceViolationID!`](scalars.md#compliancemanagementprojectscomplianceviolationid) | Global ID of the project compliance violation. |

### `linkProjectComplianceViolationIssue` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `violation` | [`ProjectComplianceViolation`](objects.md#projectcomplianceviolation) | Updated project compliance violation. |

## `markAsSpamSnippet`

**Input type:** `MarkAsSpamSnippetInput`

### `markAsSpamSnippet` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`SnippetID!`](scalars.md#snippetid) | Global ID of the snippet to update. |

### `markAsSpamSnippet` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `snippet` | [`Snippet`](objects.md#snippet) | Snippet after mutation. |

## `mavenCacheEntryDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `MavenCacheEntryDeleteInput`

### `mavenCacheEntryDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`String!`](scalars.md#string) | ID of the cache entry. |

### `mavenCacheEntryDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `cacheEntry` | [`MavenUpstreamCacheEntry`](objects.md#mavenupstreamcacheentry) | Maven cache entry. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `mavenUpstreamCacheDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `MavenUpstreamCacheDeleteInput`

### `mavenUpstreamCacheDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VirtualRegistriesPackagesMavenUpstreamID!`](scalars.md#virtualregistriespackagesmavenupstreamid) | ID of the Maven virtual registry upstream. |

### `mavenUpstreamCacheDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `upstream` | [`MavenUpstreamDetails`](objects.md#mavenupstreamdetails) | Maven virtual registry upstream. |

## `mavenUpstreamCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.

**Input type:** `MavenUpstreamCreateInput`

### `mavenUpstreamCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `cacheValidityHours` | [`Int`](scalars.md#int) | Cache validity period. Defaults to 24 hours. | `24` |
| `description` | [`String`](scalars.md#string) | Description of the upstream registry. |  |
| `id` | [`VirtualRegistriesPackagesMavenRegistryID!`](scalars.md#virtualregistriespackagesmavenregistryid) | ID of the upstream registry. |  |
| `metadataCacheValidityHours` | [`Int`](scalars.md#int) | Metadata cache validity period. Defaults to 24 hours. | `24` |
| `name` | [`String!`](scalars.md#string) | Name of upstream registry. |  |
| `password` | [`String`](scalars.md#string) | Password of the upstream registry. |  |
| `url` | [`String!`](scalars.md#string) | URL of the upstream registry. |  |
| `username` | [`String`](scalars.md#string) | Username of the upstream registry. |  |

### `mavenUpstreamCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `upstream` | [`MavenUpstreamDetails`](objects.md#mavenupstreamdetails) | Maven upstream after the mutation. |

## `mavenUpstreamDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

**Input type:** `MavenUpstreamDeleteInput`

### `mavenUpstreamDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VirtualRegistriesPackagesMavenUpstreamID!`](scalars.md#virtualregistriespackagesmavenupstreamid) | ID of the upstream to be deleted. |

### `mavenUpstreamDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `upstream` | [`MavenUpstreamDetails`](objects.md#mavenupstreamdetails) | Destroyed upstream. |

## `mavenUpstreamUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `MavenUpstreamUpdateInput`

### `mavenUpstreamUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `cacheValidityHours` | [`Int`](scalars.md#int) | Cache validity period. |
| `description` | [`String`](scalars.md#string) | Description of the upstream registry. |
| `id` | [`VirtualRegistriesPackagesMavenUpstreamID!`](scalars.md#virtualregistriespackagesmavenupstreamid) | ID of the upstream registry. |
| `metadataCacheValidityHours` | [`Int`](scalars.md#int) | Metadata cache validity period. |
| `name` | [`String`](scalars.md#string) | Name of upstream registry. |
| `password` | [`String`](scalars.md#string) | Password of the upstream registry. |
| `url` | [`String`](scalars.md#string) | URL of the upstream registry. |
| `username` | [`String`](scalars.md#string) | Username of the upstream registry. |

### `mavenUpstreamUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `upstream` | [`MavenUpstreamDetails`](objects.md#mavenupstreamdetails) | Maven upstream after the mutation. |

## `mavenVirtualRegistryCacheDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `MavenVirtualRegistryCacheDeleteInput`

### `mavenVirtualRegistryCacheDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VirtualRegistriesPackagesMavenRegistryID!`](scalars.md#virtualregistriespackagesmavenregistryid) | ID of the Maven virtual registry. |

### `mavenVirtualRegistryCacheDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`MavenRegistry`](objects.md#mavenregistry) | Maven virtual registry. |

## `mavenVirtualRegistryCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

**Input type:** `MavenVirtualRegistryCreateInput`

### `mavenVirtualRegistryCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the virtual registry. |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the group with which the resource is associated. |
| `name` | [`String!`](scalars.md#string) | Name of virtual registry. |

### `mavenVirtualRegistryCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`MavenRegistry`](objects.md#mavenregistry) | Maven virtual registry after the mutation. |

## `mavenVirtualRegistryDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

**Input type:** `MavenVirtualRegistryDeleteInput`

### `mavenVirtualRegistryDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VirtualRegistriesPackagesMavenRegistryID!`](scalars.md#virtualregistriespackagesmavenregistryid) | ID of the Maven virtual registry to be deleted. |

### `mavenVirtualRegistryDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`MavenRegistry`](objects.md#mavenregistry) | Deleted Maven virtual registry. |

## `mavenVirtualRegistryUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `MavenVirtualRegistryUpdateInput`

### `mavenVirtualRegistryUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the virtual registry. |
| `id` | [`VirtualRegistriesPackagesMavenRegistryID!`](scalars.md#virtualregistriespackagesmavenregistryid) | ID of the Maven virtual registry to be updated. |
| `name` | [`String`](scalars.md#string) | Name of virtual registry. |

### `mavenVirtualRegistryUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registry` | [`MavenRegistry`](objects.md#mavenregistry) | Maven virtual registry after the mutation. |

## `mavenVirtualRegistryUpstreamDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.

**Input type:** `MavenVirtualRegistryUpstreamDeleteInput`

### `mavenVirtualRegistryUpstreamDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `upstreamId` | [`VirtualRegistriesPackagesMavenRegistryUpstreamID!`](scalars.md#virtualregistriespackagesmavenregistryupstreamid) | ID of the Maven virtual registry upstream. |

### `mavenVirtualRegistryUpstreamDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registryUpstream` | [`MavenRegistryUpstreamWithRegistry`](objects.md#mavenregistryupstreamwithregistry) | Deleted maven registry upstream. |

## `mavenVirtualRegistryUpstreamUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `MavenVirtualRegistryUpstreamUpdateInput`

### `mavenVirtualRegistryUpstreamUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VirtualRegistriesPackagesMavenRegistryUpstreamID!`](scalars.md#virtualregistriespackagesmavenregistryupstreamid) | ID of the Maven virtual registry upstream. |
| `position` | [`Int!`](scalars.md#int) | Priority order of an upstream within a virtual registry. |

### `mavenVirtualRegistryUpstreamUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `registryUpstream` | [`MavenRegistryUpstreamWithRegistry`](objects.md#mavenregistryupstreamwithregistry) | Maven registry upstream after update. |

## `memberRoleAdminCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.7.

**Input type:** `MemberRoleAdminCreateInput`

### `memberRoleAdminCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the member role. |
| `name` | [`String`](scalars.md#string) | Name of the member role. |
| `permissions` | [`[MemberRoleAdminPermission!]`](enums.md#memberroleadminpermission) | List of all customizable admin permissions. |

### `memberRoleAdminCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `memberRole` | [`AdminMemberRole`](objects.md#adminmemberrole) | Member role. |

## `memberRoleAdminDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.

**Input type:** `MemberRoleAdminDeleteInput`

### `memberRoleAdminDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`MemberRoleID!`](scalars.md#memberroleid) | ID of the admin member role to delete. |

### `memberRoleAdminDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `memberRole` | [`MemberRole`](objects.md#memberrole) | Deleted admin member role. |

## `memberRoleAdminUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.

**Input type:** `MemberRoleAdminUpdateInput`

### `memberRoleAdminUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the member role. |
| `id` | [`MemberRoleID!`](scalars.md#memberroleid) | ID of the member role to mutate. |
| `name` | [`String`](scalars.md#string) | Name of the member role. |
| `permissions` | [`[MemberRoleAdminPermission!]`](enums.md#memberroleadminpermission) | List of all customizable admin permissions. |

### `memberRoleAdminUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `memberRole` | [`AdminMemberRole`](objects.md#adminmemberrole) | Member role. |

## `memberRoleCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.5.

**Input type:** `MemberRoleCreateInput`

### `memberRoleCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `baseAccessLevel` | [`MemberRolesAccessLevel!`](enums.md#memberrolesaccesslevel) | Base access level for the custom role. |
| `description` | [`String`](scalars.md#string) | Description of the member role. |
| `groupPath` | [`ID`](scalars.md#id) | Group the member role to mutate is in. Required for SaaS. |
| `name` | [`String`](scalars.md#string) | Name of the member role. |
| `permissions` | [`[MemberRolePermission!]`](enums.md#memberrolepermission) | List of all customizable permissions. |

### `memberRoleCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `memberRole` | [`MemberRole`](objects.md#memberrole) | Member role. |

## `memberRoleDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.7.

**Input type:** `MemberRoleDeleteInput`

### `memberRoleDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`MemberRoleID!`](scalars.md#memberroleid) | ID of the member role to delete. |

### `memberRoleDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `memberRole` | [`MemberRole`](objects.md#memberrole) | Deleted member role. |

## `memberRoleToUserAssign`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.7.

**Input type:** `MemberRoleToUserAssignInput`

### `memberRoleToUserAssign` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `memberRoleId` | [`MemberRoleID`](scalars.md#memberroleid) | Global ID of the custom role to be assigned to a user. Admin roles will be unassigned from the user if omitted or set as NULL. |
| `userId` | [`UserID!`](scalars.md#userid) | Global ID of the user to be assigned to a custom role. |

### `memberRoleToUserAssign` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userMemberRole` | [`UserMemberRole`](objects.md#usermemberrole) | Created user member role or nil if the relation was deleted. |

## `memberRoleUpdate`

**Input type:** `MemberRoleUpdateInput`

### `memberRoleUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the member role. |
| `id` | [`MemberRoleID!`](scalars.md#memberroleid) | ID of the member role to mutate. |
| `name` | [`String`](scalars.md#string) | Name of the member role. |
| `permissions` | [`[MemberRolePermission!]`](enums.md#memberrolepermission) | List of all customizable permissions. |

### `memberRoleUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `memberRole` | [`MemberRole`](objects.md#memberrole) | Member role. |

## `mergeRequestAccept`

Accepts a merge request.
When accepted, the source branch will be scheduled to merge into the target branch, either
immediately if possible, or using one of the automatic merge strategies.

[In GitLab 16.5](https://gitlab.com/gitlab-org/gitlab/-/issues/421510), the merging happens asynchronously.
This results in `mergeRequest` and `state` not updating after a mutation request,
because the merging may not have happened yet.

**Input type:** `MergeRequestAcceptInput`

### `mergeRequestAccept` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `commitMessage` | [`String`](scalars.md#string) | Custom merge commit message. |  |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |  |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |  |
| `sha` | [`String!`](scalars.md#string) | HEAD SHA at the time when the merge was requested. |  |
| `shouldRemoveSourceBranch` | [`Boolean`](scalars.md#boolean) | Should the source branch be removed. |  |
| `squash` | [`Boolean`](scalars.md#boolean) | Squash commits on the source branch before merge. | `false` |
| `squashCommitMessage` | [`String`](scalars.md#string) | Custom squash commit message (if squash is true). |  |
| `strategy` | [`MergeStrategyEnum`](enums.md#mergestrategyenum) | How to merge the merge request. |  |

### `mergeRequestAccept` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestBypassSecurityPolicy`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.5.

Bypasses security policies for a merge request.

**Input type:** `MergeRequestBypassSecurityPolicyInput`

### `mergeRequestBypassSecurityPolicy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |
| `reason` | [`String!`](scalars.md#string) | Reason for bypassing the security policy. |
| `securityPolicyIds` | [`[ID!]!`](scalars.md#id) | ID of the security policy to bypass. |

### `mergeRequestBypassSecurityPolicy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestCreate`

**Input type:** `MergeRequestCreateInput`

### `mergeRequestCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the merge request (Markdown rendered as HTML for caching). |
| `labels` | [`[String!]`](scalars.md#string) | Labels of the merge request. |
| `mergeAfter` | [`Time`](scalars.md#time) | Date and time after which the merge request can be merged. |
| `mergeBefore` | [`Time`](scalars.md#time) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Date and time before which the merge request can be merged. |
| `projectPath` | [`ID!`](scalars.md#id) | Project full path the merge request is associated with. |
| `removeSourceBranch` | [`Boolean`](scalars.md#boolean) | Indicates if the source branch of the merge request will be deleted after merge. |
| `sourceBranch` | [`String!`](scalars.md#string) | Source branch of the merge request. |
| `targetBranch` | [`String!`](scalars.md#string) | Target branch of the merge request. |
| `title` | [`String!`](scalars.md#string) | Title of the merge request. |

### `mergeRequestCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestCreateWorkItemRelations`

Links work items to a merge request.

**Input type:** `MergeRequestCreateWorkItemRelationsInput`

### `mergeRequestCreateWorkItemRelations` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |  |
| `linkType` | [`MergeRequestWorkItemLinkType`](enums.md#mergerequestworkitemlinktype) | Type of relationship to create. Defaults to RELATED. MENTIONED relations are managed automatically and cannot be created. | `RELATED` |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |  |
| `workItemIds` | [`[WorkItemID!]!`](scalars.md#workitemid) | Global IDs of the work items to link. |  |

### `mergeRequestCreateWorkItemRelations` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |
| `workItemRelations` | [`[MergeRequestWorkItemRelation!]`](objects.md#mergerequestworkitemrelation) | Created merge request to work item relations. |

## `mergeRequestDestroyRequestedChanges`

**Input type:** `MergeRequestDestroyRequestedChangesInput`

### `mergeRequestDestroyRequestedChanges` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |

### `mergeRequestDestroyRequestedChanges` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestDestroyWorkItemRelations`

Removes relations between a merge request and work items.

**Input type:** `MergeRequestDestroyWorkItemRelationsInput`

### `mergeRequestDestroyWorkItemRelations` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[MergeRequestIssueID!]!`](scalars.md#mergerequestissueid) | Global IDs of the relations to remove. |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |

### `mergeRequestDestroyWorkItemRelations` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |
| `removedRelationIds` | [`[MergeRequestIssueID!]`](scalars.md#mergerequestissueid) | Global IDs of the removed relations. |

## `mergeRequestPipelineCreate`

Creates a pipeline for a merge request in the background. Check the result in `MergeRequest.pipelineCreationRequests`.

**Input type:** `MergeRequestPipelineCreateInput`

### `mergeRequestPipelineCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to create the pipeline for. |
| `inputs` | [`[CiInputsInput!]`](input_objects.md#ciinputsinput) | CI/CD inputs for the pipeline. Maximum of 1000 inputs. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |
| `variables` | [`[CiVariableInput!]`](input_objects.md#civariableinput) | CI/CD variables for the pipeline. Maximum of 1000 variables. |

### `mergeRequestPipelineCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `mergeRequestRequestChanges`

**Input type:** `MergeRequestRequestChangesInput`

### `mergeRequestRequestChanges` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |

### `mergeRequestRequestChanges` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestResolveConflicts`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Resolves the conflicts of a merge request the way the web UI does: commits a merge of the target branch into the source branch.

**Input type:** `MergeRequestResolveConflictsInput`

### `mergeRequestResolveConflicts` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `commitMessage` | [`String`](scalars.md#string) | Message of the merge commit. Defaults to the message the web UI uses. |
| `files` | [`[MergeRequestConflictFileResolutionInput!]!`](input_objects.md#mergerequestconflictfileresolutioninput) | Resolution of every file in `MergeRequest.conflictFiles`. `MergeRequest.conflictFiles` is paginated, so read every page to resolve every file. Maximum is 1000 files. |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |

### `mergeRequestResolveConflicts` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestResyncSecurityPolicies`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Triggers a re-evaluation of the security approval policies applicable to the merge request.

**Input type:** `MergeRequestResyncSecurityPoliciesInput`

### `mergeRequestResyncSecurityPolicies` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to re-evaluate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request belongs to. |

### `mergeRequestResyncSecurityPolicies` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after the re-evaluation was scheduled. |

## `mergeRequestReviewerRereview`

**Input type:** `MergeRequestReviewerRereviewInput`

### `mergeRequestReviewerRereview` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `duoCodeReviewLevel` | [`DuoCodeReviewLevel`](enums.md#duocodereviewlevel) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Level of the GitLab Duo Code Review Flow review to run when the user is the GitLab Duo Code Review bot. Ignored for other users, and where Standard reviews are not available for the project. |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |
| `userId` | [`UserID!`](scalars.md#userid) | User ID for the user that has been requested for a new review. |

### `mergeRequestReviewerRereview` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestSavedViewCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Creates a saved view on the merge request dashboard. Available only when the `mr_dashboard_saved_views` feature flag is enabled.

**Input type:** `MergeRequestSavedViewCreateInput`

### `mergeRequestSavedViewCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `filters` | [`MergeRequestSavedViewFilterInput`](input_objects.md#mergerequestsavedviewfilterinput) | Merge request filters stored in the saved view. |
| `name` | [`String!`](scalars.md#string) | Name of the saved view. |

### `mergeRequestSavedViewCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedView` | [`MergeRequestSavedView`](objects.md#mergerequestsavedview) | Saved view after the mutation. |

## `mergeRequestSavedViewDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Deletes a saved view from the merge request dashboard. Available only when the `mr_dashboard_saved_views` feature flag is enabled.

**Input type:** `MergeRequestSavedViewDeleteInput`

### `mergeRequestSavedViewDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`MergeRequestsSavedViewID!`](scalars.md#mergerequestssavedviewid) | Global ID of the saved view. |

### `mergeRequestSavedViewDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedView` | [`MergeRequestSavedView`](objects.md#mergerequestsavedview) | Saved view after the mutation. |

## `mergeRequestSavedViewUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Updates a saved view on the merge request dashboard. Available only when the `mr_dashboard_saved_views` feature flag is enabled.

**Input type:** `MergeRequestSavedViewUpdateInput`

### `mergeRequestSavedViewUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `filters` | [`MergeRequestSavedViewFilterInput`](input_objects.md#mergerequestsavedviewfilterinput) | Merge request filters stored in the saved view. |
| `id` | [`MergeRequestsSavedViewID!`](scalars.md#mergerequestssavedviewid) | Global ID of the saved view. |
| `name` | [`String`](scalars.md#string) | Name of the saved view. |

### `mergeRequestSavedViewUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedView` | [`MergeRequestSavedView`](objects.md#mergerequestsavedview) | Saved view after the mutation. |

## `mergeRequestSetAssignees`

**Input type:** `MergeRequestSetAssigneesInput`

### `mergeRequestSetAssignees` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `assigneeUsernames` | [`[String!]!`](scalars.md#string) | Usernames to assign to the resource. Replaces existing assignees by default. |  |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |  |
| `operationMode` | [`MutationOperationMode`](enums.md#mutationoperationmode) | Operation to perform. Defaults to REPLACE. | `REPLACE` |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |  |

### `mergeRequestSetAssignees` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestSetBlockingMergeRequests`

**Input type:** `MergeRequestSetBlockingMergeRequestsInput`

### `mergeRequestSetBlockingMergeRequests` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `blockingMergeRequestReferences` | [`[String!]!`](scalars.md#string) | Array of blocking merge request references (e.g., "!123", "project!456"). |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |

### `mergeRequestSetBlockingMergeRequests` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestSetDraft`

**Input type:** `MergeRequestSetDraftInput`

### `mergeRequestSetDraft` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `draft` | [`Boolean!`](scalars.md#boolean) | Whether or not to set the merge request as a draft. |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |

### `mergeRequestSetDraft` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestSetLabels`

**Input type:** `MergeRequestSetLabelsInput`

### `mergeRequestSetLabels` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `labelIds` | [`[LabelID!]!`](scalars.md#labelid) | Label IDs to set. Replaces existing labels by default. |
| `operationMode` | [`MutationOperationMode`](enums.md#mutationoperationmode) | Changes the operation mode. Defaults to REPLACE. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |

### `mergeRequestSetLabels` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestSetLocked`

**Input type:** `MergeRequestSetLockedInput`

### `mergeRequestSetLocked` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `locked` | [`Boolean!`](scalars.md#boolean) | Whether or not to lock the merge request. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |

### `mergeRequestSetLocked` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestSetMilestone`

**Input type:** `MergeRequestSetMilestoneInput`

### `mergeRequestSetMilestone` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `milestoneId` | [`MilestoneID`](scalars.md#milestoneid) | Milestone to assign to the merge request. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |

### `mergeRequestSetMilestone` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestSetReviewers`

**Input type:** `MergeRequestSetReviewersInput`

### `mergeRequestSetReviewers` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |  |
| `operationMode` | [`MutationOperationMode`](enums.md#mutationoperationmode) | Operation to perform. Defaults to REPLACE. | `REPLACE` |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |  |
| `reviewerUsernames` | [`[String!]!`](scalars.md#string) | Usernames of reviewers to assign. Replaces existing reviewers by default. Usernames that do not match a visible user are reported in `errors` and not assigned. |  |

### `mergeRequestSetReviewers` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestSetSubscription`

**Input type:** `MergeRequestSetSubscriptionInput`

### `mergeRequestSetSubscription` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |
| `subscribedState` | [`Boolean!`](scalars.md#boolean) | Desired state of the subscription. |

### `mergeRequestSetSubscription` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestUpdate`

Update attributes of a merge request.

**Input type:** `MergeRequestUpdateInput`

### `mergeRequestUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the merge request (Markdown rendered as HTML for caching). |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |
| `lockVersion` | [`Int`](scalars.md#int) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Value of `lockVersion` when the object was last read. If its title or description changed after that, updates that change the title or description fail and return the current object. If omitted, no check is performed. |
| `mergeAfter` | [`Time`](scalars.md#time) | Date and time after which the merge request can be merged. To remove the merge schedule, set `mergeAfter` and `mergeBefore` to `null`. |
| `mergeBefore` | [`Time`](scalars.md#time) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Date and time before which the merge request can be merged. Set to `null` to remove the end time. |
| `overrideRequestedChanges` | [`Boolean`](scalars.md#boolean) | Override all requested changes. Can only be set by users who have permissionto merge this merge request. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |
| `removeSourceBranch` | [`Boolean`](scalars.md#boolean) | Indicates if the source branch of the merge request will be deleted after merge. |
| `state` | [`MergeRequestNewState`](enums.md#mergerequestnewstate) | Action to perform to change the state. |
| `targetBranch` | [`String`](scalars.md#string) | Target branch of the merge request. |
| `timeEstimate` | [`String`](scalars.md#string) | Estimated time to complete the merge request. Use `null` or `0` to remove the current estimate. |
| `title` | [`String`](scalars.md#string) | Title of the merge request. |

### `mergeRequestUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestUpdateApprovalRule`

**Input type:** `MergeRequestUpdateApprovalRuleInput`

### `mergeRequestUpdateApprovalRule` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `approvalRuleId` | [`Int!`](scalars.md#int) | ID of an approval rule. |  |
| `approvalsRequired` | [`Int!`](scalars.md#int) | Number of required approvals for a given rule. |  |
| `groupIds` | [`[String!]`](scalars.md#string) | IDs of groups as approvers. | `[]` |
| `iid` | [`String!`](scalars.md#string) | IID of the merge request to mutate. |  |
| `name` | [`String!`](scalars.md#string) | Name of the approval rule. |  |
| `projectPath` | [`ID!`](scalars.md#id) | Project the merge request to mutate is in. |  |
| `removeHiddenGroups` | [`Boolean`](scalars.md#boolean) | Whether hidden groups should be removed. | `false` |
| `userIds` | [`[String!]`](scalars.md#string) | IDs of users as approvers. | `[]` |

### `mergeRequestUpdateApprovalRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge request after mutation. |

## `mergeRequestsCsvExport`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

**Input type:** `MergeRequestsCsvExportInput`

### `mergeRequestsCsvExport` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `approvedBy` | [`[String!]`](scalars.md#string) | Usernames of the approvers. |
| `approver` | [`[String!]`](scalars.md#string) | Usernames of possible approvers. |
| `assigneeUsername` | [`String`](scalars.md#string) | Username of the assignee. |
| `assigneeUsernames` | [`[String!]`](scalars.md#string) | Usernames of users assigned to the merge request. |
| `assigneeWildcardId` | [`AssigneeWildcardId`](enums.md#assigneewildcardid) | Filter by assignee presence. Incompatible with assigneeUsernames and assigneeUsername. |
| `authorUsername` | [`String`](scalars.md#string) | Username of the author. |
| `blobPath` | [`String`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.7.Path of the blob changed in merge request. Requires state, targetBranches, and createdAfter arguments. |
| `closedAfter` | [`Time`](scalars.md#time) | Merge requests closed after the date. |
| `closedBefore` | [`Time`](scalars.md#time) | Merge requests closed before the date. |
| `createdAfter` | [`Time`](scalars.md#time) | Merge requests created after the timestamp. |
| `createdBefore` | [`Time`](scalars.md#time) | Merge requests created before the timestamp. |
| `deployedAfter` | [`Time`](scalars.md#time) | Merge requests deployed after the timestamp. |
| `deployedBefore` | [`Time`](scalars.md#time) | Merge requests deployed before the timestamp. |
| `deploymentId` | [`String`](scalars.md#string) | ID of the deployment. |
| `draft` | [`Boolean`](scalars.md#boolean) | Limit result to draft merge requests. |
| `environmentName` | [`String`](scalars.md#string) | Environment merge requests have been deployed to. |
| `ignoredReviewerUsername` | [`String`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.0.Username of the reviewer to ignore when searching by reviewer state. |
| `iids` | [`[String!]`](scalars.md#string) | Array of IIDs of merge requests, for example `[1, 2]`. |
| `in` | [`[IssuableSearchableField!]`](enums.md#issuablesearchablefield) | Specify the fields to perform the search in. Defaults to `[TITLE, DESCRIPTION]`. Requires the `search` argument.'. |
| `labelName` | [`[String]`](scalars.md#string) | Labels applied to the merge request. |
| `labels` | [`[String!]`](scalars.md#string) | Deprecated in GitLab 17.1. Use `labelName`. |
| `mergedAfter` | [`Time`](scalars.md#time) | Merge requests merged after the date. |
| `mergedBefore` | [`Time`](scalars.md#time) | Merge requests merged before the date. |
| `mergedBy` | [`String`](scalars.md#string) | Username of the merger. |
| `milestoneTitle` | [`String`](scalars.md#string) | Title of the milestone. Incompatible with milestoneWildcardId. |
| `milestoneWildcardId` | [`MilestoneWildcardId`](enums.md#milestonewildcardid) | Filter issues by milestone ID wildcard. Incompatible with milestoneTitle. |
| `myReactionEmoji` | [`String`](scalars.md#string) | Filter by your reaction emoji. |
| `not` | [`MergeRequestsResolverNegatedParams`](input_objects.md#mergerequestsresolvernegatedparams) | List of negated arguments. Warning: this argument is experimental and a subject to change in future. |
| `or` | [`UnionedMergeRequestFilterInput`](input_objects.md#unionedmergerequestfilterinput) | List of arguments with inclusive OR. |
| `projectPath` | [`ID!`](scalars.md#id) | Full project path. |
| `releaseTag` | [`String`](scalars.md#string) | Filter by release tag. |
| `reviewState` | [`MergeRequestReviewState`](enums.md#mergerequestreviewstate) | Reviewer state of the merge request. |
| `reviewStates` | [`[MergeRequestReviewState!]`](enums.md#mergerequestreviewstate) | Reviewer states of the merge request. |
| `reviewerUsername` | [`String`](scalars.md#string) | Username of the reviewer. |
| `reviewerWildcardId` | [`ReviewerWildcardId`](enums.md#reviewerwildcardid) | Filter by reviewer presence. Incompatible with reviewerUsername. |
| `search` | [`String`](scalars.md#string) | Search query for title or description. |
| `sourceBranches` | [`[String!]`](scalars.md#string) | Array of source branch names. All resolved merge requests will have one of these branches as their source. |
| `state` | [`MergeRequestState`](enums.md#mergerequeststate) | Merge request state. If provided, all resolved merge requests will have the state. |
| `subscribed` | [`SubscriptionStatus`](enums.md#subscriptionstatus) | Merge requests the current user is subscribed to. |
| `targetBranches` | [`[String!]`](scalars.md#string) | Array of target branch names. All resolved merge requests will have one of these branches as their target. |
| `updatedAfter` | [`Time`](scalars.md#time) | Merge requests updated after the timestamp. |
| `updatedBefore` | [`Time`](scalars.md#time) | Merge requests updated before the timestamp. |

### `mergeRequestsCsvExport` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `message` | [`String`](scalars.md#string) | Export request result message. |

## `mergeTrainsDeleteCar`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.

**Input type:** `MergeTrainsDeleteCarInput`

### `mergeTrainsDeleteCar` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `carId` | [`MergeTrainsCarID!`](scalars.md#mergetrainscarid) | Global ID of the car. |

### `mergeTrainsDeleteCar` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `mlModelCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.8.

**Input type:** `MlModelCreateInput`

### `mlModelCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the model. |
| `name` | [`String!`](scalars.md#string) | Name of the model. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the model to mutate is in. |

### `mlModelCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `model` | [`MlModel`](objects.md#mlmodel) | Model after mutation. |

## `mlModelDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

**Input type:** `MlModelDeleteInput`

### `mlModelDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`MlModelID!`](scalars.md#mlmodelid) | Global ID of the model to be deleted. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the model to mutate is in. |

### `mlModelDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `model` | [`MlModel`](objects.md#mlmodel) | Model after mutation. |

## `mlModelDestroy`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.10.

**Input type:** `MlModelDestroyInput`

### `mlModelDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`MlModelID!`](scalars.md#mlmodelid) | Global ID of the model to be deleted. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the model to mutate is in. |

### `mlModelDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `message` | [`String`](scalars.md#string) | Model deletion result message. |
| `model` | [`MlModel`](objects.md#mlmodel) | Model after mutation. |

## `mlModelEdit`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.3.

**Input type:** `MlModelEditInput`

### `mlModelEdit` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the model. |
| `modelId` | [`Int`](scalars.md#int) | Id of the model. |
| `name` | [`String!`](scalars.md#string) | Name of the model. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the model to mutate is in. |

### `mlModelEdit` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `model` | [`MlModel`](objects.md#mlmodel) | Model after mutation. |

## `mlModelVersionCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.1.

**Input type:** `MlModelVersionCreateInput`

### `mlModelVersionCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `candidateId` | [`MlCandidateID`](scalars.md#mlcandidateid) | Global ID of a candidate to promote optionally. |
| `description` | [`String`](scalars.md#string) | Description of the model version. |
| `modelId` | [`MlModelID!`](scalars.md#mlmodelid) | Global ID of the model the version belongs to. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the model to mutate is in. |
| `version` | [`String`](scalars.md#string) | Model version. |

### `mlModelVersionCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `modelVersion` | [`MlModelVersion`](objects.md#mlmodelversion) | Model after mutation. |

## `mlModelVersionDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.0.

**Input type:** `MlModelVersionDeleteInput`

### `mlModelVersionDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`MlModelVersionID!`](scalars.md#mlmodelversionid) | Global ID of the model version to be deleted. |

### `mlModelVersionDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `modelVersion` | [`MlModelVersion`](objects.md#mlmodelversion) | Deleted model version. |

## `mlModelVersionEdit`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.4.

**Input type:** `MlModelVersionEditInput`

### `mlModelVersionEdit` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String!`](scalars.md#string) | Description of the model version. |
| `modelId` | [`MlModelID!`](scalars.md#mlmodelid) | Global ID of the model the version belongs to. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the model to mutate is in. |
| `version` | [`String!`](scalars.md#string) | Model version. |

### `mlModelVersionEdit` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `modelVersion` | [`MlModelVersion`](objects.md#mlmodelversion) | Model after mutation. |

## `namespaceBanDestroy`

**Input type:** `NamespaceBanDestroyInput`

### `namespaceBanDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`NamespacesNamespaceBanID!`](scalars.md#namespacesnamespacebanid) | Global ID of the namespace ban to remove. |

### `namespaceBanDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `namespaceBan` | [`NamespaceBan`](objects.md#namespaceban) | Namespace Ban. |

## `namespaceCiCdSettingsUpdate`

**Input type:** `NamespaceCiCdSettingsUpdateInput`

### `namespaceCiCdSettingsUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `allowStaleRunnerPruning` | [`Boolean`](scalars.md#boolean) | Indicates if stale runners directly belonging to the namespace should be periodically pruned. |
| `fullPath` | [`ID!`](scalars.md#id) | Full path of the namespace the settings belong to. |

### `namespaceCiCdSettingsUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ciCdSettings` | [`NamespaceCiCdSetting!`](objects.md#namespacecicdsetting) | CI/CD settings after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `namespaceCreateRemoteDevelopmentClusterAgentMapping`

**Input type:** `NamespaceCreateRemoteDevelopmentClusterAgentMappingInput`

### `namespaceCreateRemoteDevelopmentClusterAgentMapping` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `clusterAgentId` | [`ClustersAgentID!`](scalars.md#clustersagentid) | GlobalID of the cluster agent to be associated with the namespace. |
| `namespaceId` | [`GroupID!`](scalars.md#groupid) | GlobalID of the group to be associated with the cluster agent. |

### `namespaceCreateRemoteDevelopmentClusterAgentMapping` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `namespaceClusterAgentMapping` | [`NamespaceClusterAgentMapping`](objects.md#namespaceclusteragentmapping) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.Created namespace cluster agent mapping. |

## `namespaceDeleteRemoteDevelopmentClusterAgentMapping`

**Input type:** `NamespaceDeleteRemoteDevelopmentClusterAgentMappingInput`

### `namespaceDeleteRemoteDevelopmentClusterAgentMapping` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `clusterAgentId` | [`ClustersAgentID!`](scalars.md#clustersagentid) | GlobalID of the cluster agent to be un-associated from the namespace. |
| `namespaceId` | [`GroupID!`](scalars.md#groupid) | GlobalID of the group to be un-associated from the cluster agent. |

### `namespaceDeleteRemoteDevelopmentClusterAgentMapping` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `namespaceClusterAgentMapping` | [`NamespaceClusterAgentMapping`](objects.md#namespaceclusteragentmapping) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.Created namespace cluster agent mapping. |

## `namespaceSecretsManagerEnroll`

**Input type:** `NamespaceSecretsManagerEnrollInput`

### `namespaceSecretsManagerEnroll` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace to enroll. |

### `namespaceSecretsManagerEnroll` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enrollment` | [`SecretsManagerEnrollment`](objects.md#secretsmanagerenrollment) | Enrollment record. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `namespaceSecretsManagerUnenroll`

**Input type:** `NamespaceSecretsManagerUnenrollInput`

### `namespaceSecretsManagerUnenroll` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace to unenroll. |

### `namespaceSecretsManagerUnenroll` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enrollment` | [`SecretsManagerEnrollment`](objects.md#secretsmanagerenrollment) | Enrollment record. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `namespaceSettingsUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `NamespaceSettingsUpdateInput`

### `namespaceSettingsUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID!`](scalars.md#id) | Full path of the namespace the settings belong to. |
| `pipelineVariablesDefaultRole` | [`PipelineVariablesDefaultRoleType`](enums.md#pipelinevariablesdefaultroletype) | Indicates the default minimum role required to override pipeline variables in the namespace. |

### `namespaceSettingsUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ciCdSettings` | [`CiCdSettings!`](objects.md#cicdsettings) | Namespace CI/CD settings after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `namespacesRegenerateNewWorkItemEmailAddress`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.

**Input type:** `NamespacesRegenerateNewWorkItemEmailAddressInput`

### `namespacesRegenerateNewWorkItemEmailAddress` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID!`](scalars.md#id) | Full path of the namespace to regenerate the new work item email address for. |

### `namespacesRegenerateNewWorkItemEmailAddress` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `namespace` | [`Namespace`](objects.md#namespace) | Namespace after regenerating the new work item email address. |

## `noteConvertToThread`

Convert a standard comment to a resolvable thread.

**Input type:** `NoteConvertToThreadInput`

### `noteConvertToThread` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`NoteID!`](scalars.md#noteid) | Global ID of the Note to convert. |

### `noteConvertToThread` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `note` | [`Note`](objects.md#note) | Note after mutation. |
| `quickActionsStatus` | [`QuickActionsStatus`](objects.md#quickactionsstatus) | Status of quick actions after mutation. |

## `oncallRotationCreate`

**Input type:** `OncallRotationCreateInput`

### `oncallRotationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `activePeriod` | [`OncallRotationActivePeriodInputType`](input_objects.md#oncallrotationactiveperiodinputtype) | Active period of time that the on-call rotation should take place. |
| `endsAt` | [`OncallRotationDateInputType`](input_objects.md#oncallrotationdateinputtype) | End date and time of the on-call rotation, in the timezone of the on-call schedule. |
| `name` | [`String!`](scalars.md#string) | Name of the on-call rotation. |
| `participants` | [`[OncallUserInputType!]!`](input_objects.md#oncalluserinputtype) | Usernames of users participating in the on-call rotation. A maximum limit of 100 participants applies. |
| `projectPath` | [`ID!`](scalars.md#id) | Project to create the on-call schedule in. |
| `rotationLength` | [`OncallRotationLengthInputType!`](input_objects.md#oncallrotationlengthinputtype) | Rotation length of the on-call rotation. |
| `scheduleIid` | [`String!`](scalars.md#string) | IID of the on-call schedule to create the on-call rotation in. |
| `startsAt` | [`OncallRotationDateInputType!`](input_objects.md#oncallrotationdateinputtype) | Start date and time of the on-call rotation, in the timezone of the on-call schedule. |

### `oncallRotationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `oncallRotation` | [`IncidentManagementOncallRotation`](objects.md#incidentmanagementoncallrotation) | On-call rotation. |

## `oncallRotationDestroy`

**Input type:** `OncallRotationDestroyInput`

### `oncallRotationDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IncidentManagementOncallRotationID!`](scalars.md#incidentmanagementoncallrotationid) | ID of the on-call rotation to remove. |
| `projectPath` | [`ID!`](scalars.md#id) | Project to remove the on-call schedule from. |
| `scheduleIid` | [`String!`](scalars.md#string) | IID of the on-call schedule to the on-call rotation belongs to. |

### `oncallRotationDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `oncallRotation` | [`IncidentManagementOncallRotation`](objects.md#incidentmanagementoncallrotation) | On-call rotation. |

## `oncallRotationUpdate`

**Input type:** `OncallRotationUpdateInput`

### `oncallRotationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `activePeriod` | [`OncallRotationActivePeriodInputType`](input_objects.md#oncallrotationactiveperiodinputtype) | Active period of time that the on-call rotation should take place. |
| `endsAt` | [`OncallRotationDateInputType`](input_objects.md#oncallrotationdateinputtype) | End date and time of the on-call rotation, in the timezone of the on-call schedule. |
| `id` | [`IncidentManagementOncallRotationID!`](scalars.md#incidentmanagementoncallrotationid) | ID of the on-call schedule to create the on-call rotation in. |
| `name` | [`String`](scalars.md#string) | Name of the on-call rotation. |
| `participants` | [`[OncallUserInputType!]`](input_objects.md#oncalluserinputtype) | Usernames of users participating in the on-call rotation. A maximum limit of 100 participants applies. |
| `rotationLength` | [`OncallRotationLengthInputType`](input_objects.md#oncallrotationlengthinputtype) | Rotation length of the on-call rotation. |
| `startsAt` | [`OncallRotationDateInputType`](input_objects.md#oncallrotationdateinputtype) | Start date and time of the on-call rotation, in the timezone of the on-call schedule. |

### `oncallRotationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `oncallRotation` | [`IncidentManagementOncallRotation`](objects.md#incidentmanagementoncallrotation) | On-call rotation. |

## `oncallScheduleCreate`

**Input type:** `OncallScheduleCreateInput`

### `oncallScheduleCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the on-call schedule. |
| `name` | [`String!`](scalars.md#string) | Name of the on-call schedule. |
| `projectPath` | [`ID!`](scalars.md#id) | Project to create the on-call schedule in. |
| `timezone` | [`String!`](scalars.md#string) | Timezone of the on-call schedule. |

### `oncallScheduleCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `oncallSchedule` | [`IncidentManagementOncallSchedule`](objects.md#incidentmanagementoncallschedule) | On-call schedule. |

## `oncallScheduleDestroy`

**Input type:** `OncallScheduleDestroyInput`

### `oncallScheduleDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | On-call schedule internal ID to remove. |
| `projectPath` | [`ID!`](scalars.md#id) | Project to remove the on-call schedule from. |

### `oncallScheduleDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `oncallSchedule` | [`IncidentManagementOncallSchedule`](objects.md#incidentmanagementoncallschedule) | On-call schedule. |

## `oncallScheduleUpdate`

**Input type:** `OncallScheduleUpdateInput`

### `oncallScheduleUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the on-call schedule. |
| `iid` | [`String!`](scalars.md#string) | On-call schedule internal ID to update. |
| `name` | [`String`](scalars.md#string) | Name of the on-call schedule. |
| `projectPath` | [`ID!`](scalars.md#id) | Project to update the on-call schedule in. |
| `timezone` | [`String`](scalars.md#string) | Timezone of the on-call schedule. |

### `oncallScheduleUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `oncallSchedule` | [`IncidentManagementOncallSchedule`](objects.md#incidentmanagementoncallschedule) | On-call schedule. |

## `orbitExcludedGroupCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

**Input type:** `OrbitExcludedGroupCreateInput`

### `orbitExcludedGroupCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group to exclude. |

### `orbitExcludedGroupCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `group` | [`Group`](objects.md#group) | Excluded group. |

## `orbitExcludedGroupDestroy`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

**Input type:** `OrbitExcludedGroupDestroyInput`

### `orbitExcludedGroupDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group to remove from exclusions. |

### `orbitExcludedGroupDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `group` | [`Group`](objects.md#group) | Group removed from exclusions. |

## `orbitInstanceStartTrial`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

**Input type:** `OrbitInstanceStartTrialInput`

### `orbitInstanceStartTrial` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `access` | [`OrbitAccess`](objects.md#orbitaccess) | Instance Orbit access state after starting the trial. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `orbitStartTrial`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

**Input type:** `OrbitStartTrialInput`

### `orbitStartTrial` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group. |

### `orbitStartTrial` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `group` | [`Group`](objects.md#group) | Group the trial was requested for, also returned on error. Read `orbit { enabled access { trial } }` from it. |

## `orbitUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

Turns Orbit on or off for a top-level group.

**Input type:** `OrbitUpdateInput`

### `orbitUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enabled` | [`Boolean!`](scalars.md#boolean) | Whether to turn Orbit on or off for the top-level group. |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group to update. |

### `orbitUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `group` | [`Group`](objects.md#group) | Group after mutation. |

## `organizationConfirm`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

**Input type:** `OrganizationConfirmInput`

### `organizationConfirm` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groups` | [`[GroupID!]`](scalars.md#groupid) | Global IDs of top-level groups to transfer to the organization. |
| `id` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | Global ID of the organization to confirm. |

### `organizationConfirm` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `organization` | [`Organization`](objects.md#organization) | Organization after mutation. |

## `organizationCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.6.

**Input type:** `OrganizationCreateInput`

### `organizationCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `avatar` | [`Upload`](scalars.md#upload) | Avatar for the organization. |
| `description` | [`String`](scalars.md#string) | Description of the organization. |
| `name` | [`String!`](scalars.md#string) | Name for the organization. |
| `path` | [`String!`](scalars.md#string) | Path for the organization. |
| `visibility` | [`OrganizationVisibility`](enums.md#organizationvisibility) | Visibility for the organization. |

### `organizationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `organization` | [`Organization`](objects.md#organization) | Organization after mutation. |

## `organizationCreateClusterAgentMapping`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.

**Input type:** `OrganizationCreateClusterAgentMappingInput`

### `organizationCreateClusterAgentMapping` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `clusterAgentId` | [`ClustersAgentID!`](scalars.md#clustersagentid) | GlobalID of the cluster agent to be associated with the organization. |
| `organizationId` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | GlobalID of the organization to be associated with the cluster agent. |

### `organizationCreateClusterAgentMapping` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `organizationDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

**Input type:** `OrganizationDeleteInput`

### `organizationDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `avatar` | [`Upload`](scalars.md#upload) | Avatar for the organization. |
| `description` | [`String`](scalars.md#string) | Description of the organization. |
| `id` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | ID of the organization to soft-delete. |

### `organizationDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `organization` | [`Organization`](objects.md#organization) | Soft-deleted organization. |

## `organizationDeleteClusterAgentMapping`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.

**Input type:** `OrganizationDeleteClusterAgentMappingInput`

### `organizationDeleteClusterAgentMapping` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `clusterAgentId` | [`ClustersAgentID!`](scalars.md#clustersagentid) | GlobalID of the cluster agent to be dissociated with the organization. |
| `organizationId` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | GlobalID of the organization to be dissociated with the cluster agent. |

### `organizationDeleteClusterAgentMapping` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `organizationRestore`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

**Input type:** `OrganizationRestoreInput`

### `organizationRestore` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | ID of the organization to restore. |

### `organizationRestore` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `organization` | [`Organization`](objects.md#organization) | Restored organization. |

## `organizationUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.7.

**Input type:** `OrganizationUpdateInput`

### `organizationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `avatar` | [`Upload`](scalars.md#upload) | Avatar for the organization. |
| `description` | [`String`](scalars.md#string) | Description of the organization. |
| `id` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | ID of the organization to mutate. |
| `name` | [`String`](scalars.md#string) | Name for the organization. |
| `path` | [`String`](scalars.md#string) | Path for the organization. |
| `policyStoreExperimentEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.Opt the organization in to or out of the Policy Store experiment. Opting in returns an error when the experiment is not available to the organization; opting out is always accepted. |
| `visibility` | [`OrganizationVisibility`](enums.md#organizationvisibility) | Visibility for the organization. |

### `organizationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `organization` | [`Organization`](objects.md#organization) | Organization after mutation. |

## `organizationUserCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

**Input type:** `OrganizationUserCreateInput`

### `organizationUserCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `organizationId` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | ID of the organization to add the user to. |
| `userType` | [`OrganizationUserType!`](enums.md#organizationusertype) | Type to add the organization user with. |
| `username` | [`String!`](scalars.md#string) | Username of the user to add to the organization. |

### `organizationUserCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `organizationUser` | [`OrganizationUser`](objects.md#organizationuser) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.Organization user added by the mutation. |

## `organizationUserDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

**Input type:** `OrganizationUserDeleteInput`

### `organizationUserDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`OrganizationsOrganizationUserID!`](scalars.md#organizationsorganizationuserid) | ID of the organization user to delete. |

### `organizationUserDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `organizationUser` | [`OrganizationUser`](objects.md#organizationuser) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.Organization user that was deleted. |

## `organizationUserUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.5.

**Input type:** `OrganizationUserUpdateInput`

### `organizationUserUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `accessLevel` | [`OrganizationUserAccessLevel!`](enums.md#organizationuseraccesslevel) | Access level to update the organization user to. |
| `id` | [`OrganizationsOrganizationUserID!`](scalars.md#organizationsorganizationuserid) | ID of the organization user to mutate. |

### `organizationUserUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `organizationUser` | [`OrganizationUser`](objects.md#organizationuser) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.5.Organization user after mutation. |

## `pagesMarkOnboardingComplete`

**Input type:** `PagesMarkOnboardingCompleteInput`

### `pagesMarkOnboardingComplete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `pagesMarkOnboardingComplete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `onboardingComplete` | [`Boolean!`](scalars.md#boolean) | Indicates the new onboarding_complete state of the project's Pages metadata. |

## `personalAccessTokenCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

Creates a personal access token for the current user.

**Input type:** `PersonalAccessTokenCreateInput`

### `personalAccessTokenCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `description` | [`String`](scalars.md#string) | Description of the token. |  |
| `expiresAt` | [`ISO8601Date`](scalars.md#iso8601date) | Expiration date of the token. |  |
| `granularScopes` | [`[GranularScopeInput!]!`](input_objects.md#granularscopeinput) | List of granular scopes to assign to the token. |  |
| `name` | [`String!`](scalars.md#string) | Name of the token. |  |
| `sudo` | [`Boolean`](scalars.md#boolean) | Whether the token can impersonate other users with sudo. Requires the token owner to be an administrator. | `false` |

### `personalAccessTokenCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `token` | [`String`](scalars.md#string) | Created personal access token. |

## `personalAccessTokenRevoke`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.8.

Revokes a specified personal access token.

**Input type:** `PersonalAccessTokenRevokeInput`

### `personalAccessTokenRevoke` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`PersonalAccessTokenID!`](scalars.md#personalaccesstokenid) | Global ID of the personal access token that will be revoked. |

### `personalAccessTokenRevoke` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `personalAccessTokenRotate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

Rotate a specified personal access token.

**Input type:** `PersonalAccessTokenRotateInput`

### `personalAccessTokenRotate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `expiresAt` | [`ISO8601Date`](scalars.md#iso8601date) | Expiration date of the token. |
| `id` | [`PersonalAccessTokenID!`](scalars.md#personalaccesstokenid) | Global ID of the personal access token that will be rotated. |

### `personalAccessTokenRotate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `token` | [`String`](scalars.md#string) | Created personal access token. |

## `pipelineCancel`

**Input type:** `PipelineCancelInput`

### `pipelineCancel` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiPipelineID!`](scalars.md#cipipelineid) | ID of the pipeline to mutate. |

### `pipelineCancel` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipeline` | [`Pipeline`](objects.md#pipeline) | Pipeline after mutation. |

## `pipelineCreate`

**Input type:** `PipelineCreateInput`

### `pipelineCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `async` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.8.When `true`, the request does not wait for the pipeline to be created, and returns a unique identifier that can be used to check the creation status. |
| `inputs` | [`[CiInputsInput!]`](input_objects.md#ciinputsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.Inputs for the pipeline. |
| `mergeRequestIid` | [`String`](scalars.md#string) | IID of the merge request to create pipeline for. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project that is triggering the pipeline. |
| `ref` | [`String!`](scalars.md#string) | Ref on which to run the pipeline. Ignored when `mergeRequestIid` is provided; the merge request ref path is used instead. |
| `variables` | [`[CiVariableInput!]`](input_objects.md#civariableinput) | Variables for the pipeline. |

### `pipelineCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipeline` | [`Pipeline`](objects.md#pipeline) | Pipeline created after mutation. Null if `async: true`. |
| `requestId` | [`String`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.8.ID for checking the pipeline creation status. Null if `async: false`. |

## `pipelineDestroy`

**Input type:** `PipelineDestroyInput`

### `pipelineDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiPipelineID!`](scalars.md#cipipelineid) | ID of the pipeline to mutate. |

### `pipelineDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `pipelineExecutionSchedulePolicyTestRun`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

Triggers a test-run for a Scheduled Pipeline Execution Policy on a specific project.

**Input type:** `PipelineExecutionSchedulePolicyTestRunInput`

### `pipelineExecutionSchedulePolicyTestRun` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `policyId` | [`SecurityPolicyID!`](scalars.md#securitypolicyid) | Global ID of the pipeline execution schedule policy to test. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project to run the test on. |

### `pipelineExecutionSchedulePolicyTestRun` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `testRun` | [`PolicyScheduleTestRun`](objects.md#policyscheduletestrun) | Test-run record created. |

## `pipelineRetry`

**Input type:** `PipelineRetryInput`

### `pipelineRetry` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiPipelineID!`](scalars.md#cipipelineid) | ID of the pipeline to mutate. |

### `pipelineRetry` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipeline` | [`Pipeline`](objects.md#pipeline) | Pipeline after mutation. |

## `pipelineScheduleCreate`

**Input type:** `PipelineScheduleCreateInput`

### `pipelineScheduleCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Indicates if the pipeline schedule should be active or not. |
| `cron` | [`String!`](scalars.md#string) | Cron expression of the pipeline schedule. |
| `cronTimezone` | [`String`](scalars.md#string) | Cron time zone supported by `ActiveSupport::TimeZone`. For example: `Pacific Time (US & Canada)` (default: `UTC`). |
| `description` | [`String!`](scalars.md#string) | Description of the pipeline schedule. |
| `inputs` | [`[CiInputsInput!]`](input_objects.md#ciinputsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.Inputs for the pipeline schedule. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the pipeline schedule is associated with. |
| `ref` | [`String!`](scalars.md#string) | Ref of the pipeline schedule. |
| `variables` | [`[PipelineScheduleVariableInput!]`](input_objects.md#pipelineschedulevariableinput) | Variables for the pipeline schedule. |

### `pipelineScheduleCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipelineSchedule` | [`PipelineSchedule`](objects.md#pipelineschedule) | Created pipeline schedule. |

## `pipelineScheduleDelete`

**Input type:** `PipelineScheduleDeleteInput`

### `pipelineScheduleDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiPipelineScheduleID!`](scalars.md#cipipelinescheduleid) | ID of the pipeline schedule to mutate. |

### `pipelineScheduleDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `pipelineSchedulePlay`

**Input type:** `PipelineSchedulePlayInput`

### `pipelineSchedulePlay` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiPipelineScheduleID!`](scalars.md#cipipelinescheduleid) | ID of the pipeline schedule to mutate. |

### `pipelineSchedulePlay` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipelineSchedule` | [`PipelineSchedule`](objects.md#pipelineschedule) | Pipeline schedule after mutation. |

## `pipelineScheduleTakeOwnership`

**Input type:** `PipelineScheduleTakeOwnershipInput`

### `pipelineScheduleTakeOwnership` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiPipelineScheduleID!`](scalars.md#cipipelinescheduleid) | ID of the pipeline schedule to mutate. |

### `pipelineScheduleTakeOwnership` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipelineSchedule` | [`PipelineSchedule`](objects.md#pipelineschedule) | Updated pipeline schedule ownership. |

## `pipelineScheduleUpdate`

**Input type:** `PipelineScheduleUpdateInput`

### `pipelineScheduleUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Indicates if the pipeline schedule should be active or not. |
| `cron` | [`String`](scalars.md#string) | Cron expression of the pipeline schedule. |
| `cronTimezone` | [`String`](scalars.md#string) | Cron time zone supported by `ActiveSupport::TimeZone`. For example: `Pacific Time (US & Canada)` (default: `UTC`). |
| `description` | [`String`](scalars.md#string) | Description of the pipeline schedule. |
| `id` | [`CiPipelineScheduleID!`](scalars.md#cipipelinescheduleid) | ID of the pipeline schedule to mutate. |
| `inputs` | [`[CiInputsInput!]`](input_objects.md#ciinputsinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.Inputs for the pipeline schedule. |
| `ref` | [`String`](scalars.md#string) | Ref of the pipeline schedule. |
| `variables` | [`[PipelineScheduleVariableInput!]`](input_objects.md#pipelineschedulevariableinput) | Variables for the pipeline schedule. |

### `pipelineScheduleUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipelineSchedule` | [`PipelineSchedule`](objects.md#pipelineschedule) | Updated pipeline schedule. |

## `pipelineTriggerCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.3.

**Input type:** `PipelineTriggerCreateInput`

### `pipelineTriggerCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String!`](scalars.md#string) | Description of the pipeline trigger token. |
| `expiresAt` | [`Time`](scalars.md#time) | Timestamp of when the pipeline trigger token expires. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project that the pipeline trigger token to mutate is in. |

### `pipelineTriggerCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipelineTrigger` | [`PipelineTrigger`](objects.md#pipelinetrigger) | Mutated pipeline trigger token. |

## `pipelineTriggerDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.3.

**Input type:** `PipelineTriggerDeleteInput`

### `pipelineTriggerDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiTriggerID!`](scalars.md#citriggerid) | ID of the pipeline trigger token to delete. |

### `pipelineTriggerDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `pipelineTriggerUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.3.

**Input type:** `PipelineTriggerUpdateInput`

### `pipelineTriggerUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String!`](scalars.md#string) | Description of the pipeline trigger token. |
| `id` | [`CiTriggerID!`](scalars.md#citriggerid) | ID of the pipeline trigger token to update. |

### `pipelineTriggerUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pipelineTrigger` | [`PipelineTrigger`](objects.md#pipelinetrigger) | Mutated pipeline trigger token. |

## `processUserBillablePromotionRequest`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.

**Input type:** `ProcessUserBillablePromotionRequestInput`

### `processUserBillablePromotionRequest` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `status` | [`MemberApprovalStatusType!`](enums.md#memberapprovalstatustype) | Status for the member approval request (approved, denied, pending). |
| `userId` | [`UserID!`](scalars.md#userid) | Global ID of user to be promoted. |

### `processUserBillablePromotionRequest` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `result` | [`UserPromotionStatusType`](enums.md#userpromotionstatustype) | Status of the user promotion process (success, partial_success, failed). |

## `projectBlobsRemove`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.1.

**Input type:** `projectBlobsRemoveInput`

### `projectBlobsRemove` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `blobOids` | [`[String!]!`](scalars.md#string) | List of blob oids. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project to replace. |

### `projectBlobsRemove` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `projectCiCdSettingsUpdate`

**Input type:** `ProjectCiCdSettingsUpdateInput`

### `projectCiCdSettingsUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `crossProjectPushForJobTokenAllowed` | [`Boolean`](scalars.md#boolean) | Indicates the ability to push to this repository using a job token from an allowlisted project. |
| `displayPipelineVariables` | [`Boolean`](scalars.md#boolean) | Indicates whether pipeline variables can be displayed in the UI. |
| `fullPath` | [`ID!`](scalars.md#id) | Full Path of the project the settings belong to. |
| `groupRunnersEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether group runners are enabled for the project. |
| `inboundJobTokenScopeEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether CI/CD job tokens generated in other projects have restricted access to this project. |
| `jobTokenScopeEnabled` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 16.0. Outbound job token scope is being removed. This field can now only be set to false. |
| `keepLatestArtifact` | [`Boolean`](scalars.md#boolean) | Indicates whether the latest artifact should be kept for the project. |
| `maxPipelinesPerMergeTrain` | [`Int`](scalars.md#int) | Maximum number of parallel pipelines per merge train. |
| `mergePipelinesEnabled` | [`Boolean`](scalars.md#boolean) | Indicates if merged results pipelines are enabled for the project. |
| `mergeTrainEnforcement` | [`MergeTrainEnforcement`](enums.md#mergetrainenforcement) | Merge train enforcement level for the project. |
| `mergeTrainsEnabled` | [`Boolean`](scalars.md#boolean) | Indicates if merge trains are enabled for the project. |
| `mergeTrainsSkipTrainAllowed` | [`Boolean`](scalars.md#boolean) | Indicates whether an option is allowed to merge without refreshing the merge train. Ignored unless the `merge_trains_skip_train` feature flag is also enabled. |
| `pipelineVariablesMinimumOverrideRole` | [`String`](scalars.md#string) | Minimum role required to set variables when creating a pipeline or running a job. |
| `pushRepositoryForJobTokenAllowed` | [`Boolean`](scalars.md#boolean) | Indicates the ability to push to the original project repository using a job token. |
| `resourceGroupDefaultProcessMode` | [`ResourceGroupsProcessMode`](enums.md#resourcegroupsprocessmode) | Default process mode for resource groups in the project. |
| `skipBranchPipelinesForMrs` | [`Boolean`](scalars.md#boolean) | Indicates whether branch pipelines are skipped if a merge request is open. |

### `projectCiCdSettingsUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ciCdSettings` | [`ProjectCiCdSetting!`](objects.md#projectcicdsetting) | CI/CD settings after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `projectCustomAttributeSet`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

Sets (creates or updates) a custom attribute on a project. Only available to admins.

**Input type:** `ProjectCustomAttributeSetInput`

### `projectCustomAttributeSet` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `key` | [`String!`](scalars.md#string) | Key of the custom attribute. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |
| `value` | [`String!`](scalars.md#string) | Value of the custom attribute. |

### `projectCustomAttributeSet` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customAttribute` | [`CustomAttribute`](objects.md#customattribute) | Custom attribute after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `projectMemberBulkUpdate`

Updates multiple members of a project. To use this mutation, you must have at least the Maintainer role.

**Input type:** `ProjectMemberBulkUpdateInput`

### `projectMemberBulkUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `accessLevel` | [`MemberAccessLevel!`](enums.md#memberaccesslevel) | Access level to update the members to. |
| `expiresAt` | [`Time`](scalars.md#time) | Date and time the membership expires. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Global ID of the project. |
| `userIds` | [`[UserID!]!`](scalars.md#userid) | Global IDs of the members. |

### `projectMemberBulkUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `projectMembers` | [`[ProjectMember!]`](objects.md#projectmember) | Project members after mutation. |
| `queuedMemberApprovals` | [`MemberApprovalConnection`](objects.md#memberapprovalconnection) | List of queued pending members approvals. This field is a [connection](objects.md#connections-and-pagination) and accepts the four standard pagination arguments: `before`, `after`, `first`, `last`. |

## `projectSavedReplyCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.11.

**Input type:** `ProjectSavedReplyCreateInput`

### `projectSavedReplyCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `content` | [`String!`](scalars.md#string) | Content of the saved reply. |
| `name` | [`String!`](scalars.md#string) | Name of the saved reply. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Project for the saved reply. |

### `projectSavedReplyCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedReply` | [`ProjectSavedReply`](objects.md#projectsavedreply) | Saved reply after mutation. |

## `projectSavedReplyDestroy`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.11.

**Input type:** `ProjectSavedReplyDestroyInput`

### `projectSavedReplyDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ProjectsSavedReplyID!`](scalars.md#projectssavedreplyid) | Global ID of the project-level saved reply. |

### `projectSavedReplyDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedReply` | [`ProjectSavedReply`](objects.md#projectsavedreply) | Saved reply after mutation. |

## `projectSavedReplyUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.11.

**Input type:** `ProjectSavedReplyUpdateInput`

### `projectSavedReplyUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `content` | [`String!`](scalars.md#string) | Content of the saved reply. |
| `id` | [`ProjectsSavedReplyID!`](scalars.md#projectssavedreplyid) | Global ID of the project-level saved reply. |
| `name` | [`String!`](scalars.md#string) | Name of the saved reply. |

### `projectSavedReplyUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedReply` | [`ProjectSavedReply`](objects.md#projectsavedreply) | Saved reply after mutation. |

## `projectSecretCreate`

**Input type:** `ProjectSecretCreateInput`

### `projectSecretCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branch` | [`String!`](scalars.md#string) | Branches that can access the secret. |
| `description` | [`String`](scalars.md#string) | Description of the project secret. |
| `environment` | [`String!`](scalars.md#string) | Environments that can access the secret. |
| `name` | [`String!`](scalars.md#string) | Name of the project secret. |
| `projectPath` | [`ID!`](scalars.md#id) | Project of the secret. |
| `rotationIntervalDays` | [`Int`](scalars.md#int) | Number of days between rotation reminders for the secret. |
| `secret` | [`String!`](scalars.md#string) | Value of the project secret. |

### `projectSecretCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `projectSecret` | [`ProjectSecret`](objects.md#projectsecret) | Project secret. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |

## `projectSecretCreateFromLeakedToken`

Rotates the personal access token leaked in a specified secret detection vulnerability and stores the new token as a project secret. This revokes the leaked token and creates a token with the same lifetime. The new token value is not returned. Administrators can rotate tokens for any user. Non-administrators can only rotate their own tokens. Fine-grained tokens also need the `rotate_personal_access_token` permission on the user boundary.

**Input type:** `ProjectSecretCreateFromLeakedTokenInput`

### `projectSecretCreateFromLeakedToken` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the project secret. |
| `name` | [`String!`](scalars.md#string) | Name of the project secret. |
| `vulnerabilityId` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | Global ID of the secret detection vulnerability whose leaked token to rotate. |

### `projectSecretCreateFromLeakedToken` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `projectSecret` | [`ProjectSecret`](objects.md#projectsecret) | Project secret created to store the rotated token. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |

## `projectSecretDelete`

**Input type:** `ProjectSecretDeleteInput`

### `projectSecretDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the project secret. |
| `projectPath` | [`ID!`](scalars.md#id) | Project of the secret. |

### `projectSecretDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `projectSecret` | [`ProjectSecret`](objects.md#projectsecret) | Deleted project secret. |

## `projectSecretUpdate`

**Input type:** `ProjectSecretUpdateInput`

### `projectSecretUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branch` | [`String`](scalars.md#string) | New branches that can access the secret. |
| `description` | [`String`](scalars.md#string) | New description of the project secret. |
| `environment` | [`String`](scalars.md#string) | New environments that can access the secret. |
| `metadataCas` | [`Int!`](scalars.md#int) | This should match the current metadata version of the project secret being updated. |
| `name` | [`String!`](scalars.md#string) | Name of the project secret to update. |
| `projectPath` | [`ID!`](scalars.md#id) | Project of the secret. |
| `rotationIntervalDays` | [`Int`](scalars.md#int) | Number of days between rotation reminders for the secret. |
| `secret` | [`String`](scalars.md#string) | New value of the project secret. |

### `projectSecretUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `projectSecret` | [`ProjectSecret`](objects.md#projectsecret) | Updated project secret. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |

## `projectSecretsManagerDeprovision`

**Input type:** `ProjectSecretsManagerDeprovisionInput`

### `projectSecretsManagerDeprovision` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Project of the secrets manager. |

### `projectSecretsManagerDeprovision` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `projectSecretsManager` | [`ProjectSecretsManager`](objects.md#projectsecretsmanager) | Project secrets manager. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |

## `projectSecretsManagerInitialize`

**Input type:** `ProjectSecretsManagerInitializeInput`

### `projectSecretsManagerInitialize` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Project of the secrets manager. |

### `projectSecretsManagerInitialize` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `projectSecretsManager` | [`ProjectSecretsManager`](objects.md#projectsecretsmanager) | Project secrets manager. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |

## `projectSecretsPermissionDelete`

**Input type:** `ProjectSecretsPermissionDeleteInput`

### `projectSecretsPermissionDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `principal` | [`PrincipalInput!`](input_objects.md#principalinput) | User/MemberRole/Role whose access is being removed. |
| `projectPath` | [`ID!`](scalars.md#id) | Project from which the permissions are removed. |

### `projectSecretsPermissionDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |
| `secretsPermission` | [`ProjectSecretsPermission`](objects.md#projectsecretspermission) | Secrets Permission that was deleted. |

## `projectSecretsPermissionUpdate`

**Input type:** `ProjectSecretsPermissionUpdateInput`

### `projectSecretsPermissionUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `actions` | [`[SecretsManagementAction!]!`](enums.md#secretsmanagementaction) | Actions that can be performed on secrets. |
| `expiredAt` | [`ISO8601Date`](scalars.md#iso8601date) | Expiration date for Secret Permission (optional). |
| `principal` | [`PrincipalInput!`](input_objects.md#principalinput) | User/MemberRole/Role that is provided access. |
| `projectPath` | [`ID!`](scalars.md#id) | Project to which the permissions are added. |

### `projectSecretsPermissionUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `reason` | [`SecretsManagerWriteDenialReason`](enums.md#secretsmanagerwritedenialreason) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Reason the write was denied due to entitlement; null when not denied for that reason. |
| `secretsPermission` | [`ProjectSecretsPermission`](objects.md#projectsecretspermission) | Secrets Permission that was created. |

## `projectSecurityExclusionCreate`

**Input type:** `ProjectSecurityExclusionCreateInput`

### `projectSecurityExclusionCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean!`](scalars.md#boolean) | Whether the exclusion is active. |
| `description` | [`String`](scalars.md#string) | Optional description for the exclusion. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the exclusion will be associated with. |
| `scanner` | [`ExclusionScannerEnum!`](enums.md#exclusionscannerenum) | Scanner to ignore values for based on the exclusion. |
| `type` | [`ExclusionTypeEnum!`](enums.md#exclusiontypeenum) | Type of the exclusion. |
| `value` | [`String!`](scalars.md#string) | Value of the exclusion. |

### `projectSecurityExclusionCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityExclusion` | [`ProjectSecurityExclusion`](objects.md#projectsecurityexclusion) | Project security exclusion created. |

## `projectSecurityExclusionDelete`

**Input type:** `ProjectSecurityExclusionDeleteInput`

### `projectSecurityExclusionDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`SecurityProjectSecurityExclusionID!`](scalars.md#securityprojectsecurityexclusionid) | Global ID of the exclusion to be deleted. |

### `projectSecurityExclusionDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `projectSecurityExclusionUpdate`

**Input type:** `ProjectSecurityExclusionUpdateInput`

### `projectSecurityExclusionUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Whether the exclusion is active. |
| `description` | [`String`](scalars.md#string) | Optional description for the exclusion. |
| `id` | [`SecurityProjectSecurityExclusionID!`](scalars.md#securityprojectsecurityexclusionid) | Global ID of the exclusion to be updated. |
| `scanner` | [`ExclusionScannerEnum`](enums.md#exclusionscannerenum) | Scanner to ignore values for based on the exclusion. |
| `type` | [`ExclusionTypeEnum`](enums.md#exclusiontypeenum) | Type of the exclusion. |
| `value` | [`String`](scalars.md#string) | Value of the exclusion. |

### `projectSecurityExclusionUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityExclusion` | [`ProjectSecurityExclusion`](objects.md#projectsecurityexclusion) | Project security exclusion updated. |

## `projectSetComplianceFramework`

Deprecated in GitLab 17.11. Use mutation ProjectUpdateComplianceFrameworks instead of this.

**Input type:** `ProjectSetComplianceFrameworkInput`

### `projectSetComplianceFramework` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `complianceFrameworkId` | [`ComplianceManagementFrameworkID`](scalars.md#compliancemanagementframeworkid) | ID of the compliance framework to assign to the project. Set to `null` to unset. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | ID of the project to change the compliance framework of. |

### `projectSetComplianceFramework` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `project` | [`Project`](objects.md#project) | Project after mutation. |

## `projectSetContinuousVulnerabilityScanning`

Deprecated in GitLab 17.3. CVS has been enabled permanently. See [this epic](https://gitlab.com/groups/gitlab-org/-/epics/11474) for more information.

**Input type:** `ProjectSetContinuousVulnerabilityScanningInput`

### `projectSetContinuousVulnerabilityScanning` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enable` | [`Boolean!`](scalars.md#boolean) | Desired status for continuous vulnerability scanning feature. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `projectSetContinuousVulnerabilityScanning` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `continuousVulnerabilityScanningEnabled` | [`Boolean!`](scalars.md#boolean) | Whether feature is enabled. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `projectSetLocked`

**Input type:** `ProjectSetLockedInput`

### `projectSetLocked` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `filePath` | [`String!`](scalars.md#string) | Full path to the file. |
| `lock` | [`Boolean!`](scalars.md#boolean) | Whether or not to lock the file path. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project to mutate. |

### `projectSetLocked` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `project` | [`Project`](objects.md#project) | Project after mutation. |

## `projectSettingsUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.9.

**Input type:** `ProjectSettingsUpdateInput`

### `projectSettingsUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `aiAuditEventsStorageEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Indicates whether AI audit events are stored for the project. |
| `aiGovernanceDapDashboardEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether the AI Governance dashboard for GitLab Duo Agent Platform is turned on for the project. |
| `aiGovernanceExternalAgentsDashboardEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether the AI Governance dashboard for external agents is turned on for the project. |
| `aiGovernanceMcpAuditingEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether MCP auditing is turned on for the project. |
| `duoAutoModeEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether Duo Agent Platform auto mode is enabled for the project. |
| `duoContextExclusionSettings` | [`DuoContextExclusionSettingsInput`](input_objects.md#duocontextexclusionsettingsinput) | Settings for excluding files from Duo context. |
| `duoFeaturesEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether GitLab Duo features are enabled for the project. |
| `duoSastFpDetectionEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether SAST False Positive Detection is enabled for the project. |
| `duoSastVrWorkflowEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether SAST Vulnerability Resolution workflow is enabled for the project. |
| `duoSecretDetectionFpEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether Secret Detection False Positive Detection is enabled for the project. |
| `fullPath` | [`ID!`](scalars.md#id) | Full Path of the project the settings belong to. |
| `toolApprovalForSessionEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether tool approval for Duo Workflow sessions is enabled for the project. |
| `webBasedCommitSigningEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Indicates whether web-based commit signing is enabled for the project. |

### `projectSettingsUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `projectSettings` | [`ProjectSetting!`](objects.md#projectsetting) | Project settings after mutation. |

## `projectSubscriptionCreate`

**Input type:** `ProjectSubscriptionCreateInput`

### `projectSubscriptionCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`String!`](scalars.md#string) | Full path of the downstream project of the Project Subscription. |
| `upstreamPath` | [`String!`](scalars.md#string) | Full path of the upstream project of the Project Subscription. |

### `projectSubscriptionCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `subscription` | [`CiSubscriptionsProject`](objects.md#cisubscriptionsproject) | Project Subscription created by the mutation. |

## `projectSubscriptionDelete`

**Input type:** `ProjectSubscriptionDeleteInput`

### `projectSubscriptionDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `subscriptionId` | [`CiSubscriptionsProjectID!`](scalars.md#cisubscriptionsprojectid) | ID of the subscription to delete. |

### `projectSubscriptionDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `project` | [`Project`](objects.md#project) | Project after mutation. |

## `projectSyncFork`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.9.

**Input type:** `ProjectSyncForkInput`

### `projectSyncFork` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the fork to update. |
| `targetBranch` | [`String!`](scalars.md#string) | Branch of the fork to merge the upstream default branch into. |

### `projectSyncFork` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `details` | [`ForkDetails`](objects.md#forkdetails) | Updated fork details. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `projectTargetBranchRuleCreate`

**Input type:** `ProjectTargetBranchRuleCreateInput`

### `projectTargetBranchRuleCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name for the target branch rule. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Project ID for the target branch rule. |
| `targetBranch` | [`String!`](scalars.md#string) | Target branch for the target branch rule. |

### `projectTargetBranchRuleCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `targetBranchRule` | [`ProjectTargetBranchRule`](objects.md#projecttargetbranchrule) | Target branch rule after mutation. |

## `projectTargetBranchRuleDestroy`

**Input type:** `ProjectTargetBranchRuleDestroyInput`

### `projectTargetBranchRuleDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ProjectsTargetBranchRuleID!`](scalars.md#projectstargetbranchruleid) | ID for the target branch rule. |

### `projectTargetBranchRuleDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `projectTextReplace`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.1.

**Input type:** `projectTextReplaceInput`

### `projectTextReplace` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project to replace. |
| `replacements` | [`[String!]!`](scalars.md#string) | List of text patterns to replace project-wide. |

### `projectTextReplace` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `projectTransfer`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

**Input type:** `ProjectTransferInput`

### `projectTransfer` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ProjectID!`](scalars.md#projectid) | Global ID of the project to transfer. |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | Global ID of the target namespace. |

### `projectTransfer` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `project` | [`Project`](objects.md#project) | Project after mutation. |

## `projectUpdateComplianceFrameworks`

Update compliance frameworks for a project.

**Input type:** `ProjectUpdateComplianceFrameworksInput`

### `projectUpdateComplianceFrameworks` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `complianceFrameworkIds` | [`[ComplianceManagementFrameworkID!]!`](scalars.md#compliancemanagementframeworkid) | IDs of the compliance framework to update for the project. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | ID of the project to change the compliance framework of. |

### `projectUpdateComplianceFrameworks` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `project` | [`Project`](objects.md#project) | Project after mutation. |

## `prometheusIntegrationCreate`

Deprecated in GitLab 18.2. Use HttpIntegrationCreate.

**Input type:** `PrometheusIntegrationCreateInput`

### `prometheusIntegrationCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `active` | [`Boolean!`](scalars.md#boolean) | Whether the integration is receiving alerts. |  |
| `apiUrl` | [`String`](scalars.md#string) | Deprecated in GitLab 18.2. Feature removed in 16.0. |  |
| `name` | [`String`](scalars.md#string) | Name of the integration. | `"Prometheus"` |
| `payloadAttributeMappings` | [`[AlertManagementPayloadAlertFieldInput!]`](input_objects.md#alertmanagementpayloadalertfieldinput) | Custom mapping of GitLab alert attributes to fields from the payload example. |  |
| `payloadExample` | [`JsonString`](scalars.md#jsonstring) | Example of an alert payload. |  |
| `projectPath` | [`ID!`](scalars.md#id) | Project to create the integration in. |  |
| `type` | [`AlertManagementIntegrationType`](enums.md#alertmanagementintegrationtype) | Type of integration to create. Cannot be changed after creation. | `HTTP` |

### `prometheusIntegrationCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `integration` | [`AlertManagementPrometheusIntegration`](objects.md#alertmanagementprometheusintegration) | Newly created integration. |

## `prometheusIntegrationResetToken`

Deprecated in GitLab 18.2. Use HttpIntegrationResetToken.

**Input type:** `PrometheusIntegrationResetTokenInput`

### `prometheusIntegrationResetToken` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IntegrationsPrometheusID!`](scalars.md#integrationsprometheusid) | ID of the integration to mutate. |

### `prometheusIntegrationResetToken` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `integration` | [`AlertManagementPrometheusIntegration`](objects.md#alertmanagementprometheusintegration) | Updated integration. |

## `prometheusIntegrationUpdate`

Deprecated in GitLab 18.2. Use HttpIntegrationUpdate.

**Input type:** `PrometheusIntegrationUpdateInput`

### `prometheusIntegrationUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `active` | [`Boolean`](scalars.md#boolean) | Whether the integration is receiving alerts. |
| `apiUrl` | [`String`](scalars.md#string) | Deprecated in GitLab 18.2. Feature removed in 16.0. |
| `id` | [`IntegrationsPrometheusID!`](scalars.md#integrationsprometheusid) | ID of the integration to mutate. |
| `name` | [`String`](scalars.md#string) | Name of the integration. |
| `payloadAttributeMappings` | [`[AlertManagementPayloadAlertFieldInput!]`](input_objects.md#alertmanagementpayloadalertfieldinput) | Custom mapping of GitLab alert attributes to fields from the payload example. |
| `payloadExample` | [`JsonString`](scalars.md#jsonstring) | Example of an alert payload. |

### `prometheusIntegrationUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `integration` | [`AlertManagementPrometheusIntegration`](objects.md#alertmanagementprometheusintegration) | Updated integration. |

## `promoteToEpic`

Deprecated in GitLab 17.5. Replaced by `WorkItem` type. For more information, see [migration guide](https://docs.gitlab.com/api/graphql/epic_work_items_api_migration_guide/).

**Input type:** `PromoteToEpicInput`

### `promoteToEpic` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID`](scalars.md#id) | Group the promoted epic will belong to. |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |

### `promoteToEpic` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epic` | [`Epic`](objects.md#epic) | Epic after issue promotion. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `refreshFindingTokenStatus`

**Input type:** `RefreshFindingTokenStatusInput`

### `refreshFindingTokenStatus` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `vulnerabilityId` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | Global ID of the Vulnerability whose token status should be refreshed. |

### `refreshFindingTokenStatus` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `findingTokenStatus` | [`VulnerabilityFindingTokenStatus`](objects.md#vulnerabilityfindingtokenstatus) | Updated token status record for the given finding. |

## `refreshSecurityFindingTokenStatus`

**Input type:** `RefreshSecurityFindingTokenStatusInput`

### `refreshSecurityFindingTokenStatus` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project the finding belongs to. Required when authenticating with a fine-grained access token. |
| `securityFindingUuid` | [`String!`](scalars.md#string) | UUID of the Security::Finding whose token status should be refreshed (MR context). |

### `refreshSecurityFindingTokenStatus` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `findingTokenStatus` | [`SecurityFindingTokenStatus`](objects.md#securityfindingtokenstatus) | Updated token status record for the given Security::Finding. |

## `refreshStandardsAdherenceChecks`

**Input type:** `RefreshStandardsAdherenceChecksInput`

### `refreshStandardsAdherenceChecks` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Group path. |

### `refreshStandardsAdherenceChecks` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `adherenceChecksStatus` | [`StandardsAdherenceChecksStatus`](objects.md#standardsadherencechecksstatus) | Progress of standards adherence checks. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `refreshVulnerabilityFindingTokenStatus`

**Input type:** `RefreshVulnerabilityFindingTokenStatusInput`

### `refreshVulnerabilityFindingTokenStatus` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `vulnerabilityId` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | Global ID of the Vulnerability whose token status should be refreshed. |

### `refreshVulnerabilityFindingTokenStatus` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `findingTokenStatus` | [`VulnerabilityFindingTokenStatus`](objects.md#vulnerabilityfindingtokenstatus) | Updated token status record for the given Vulnerabilities::Finding. |

## `releaseAssetLinkCreate`

**Input type:** `ReleaseAssetLinkCreateInput`

### `releaseAssetLinkCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `directAssetPath` | [`String`](scalars.md#string) | Relative path for a direct asset link. |  |
| `linkType` | [`ReleaseAssetLinkType`](enums.md#releaseassetlinktype) | Type of the asset link. | `OTHER` |
| `name` | [`String!`](scalars.md#string) | Name of the asset link. |  |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the asset link is associated with. |  |
| `tagName` | [`String!`](scalars.md#string) | Name of the associated release's tag. |  |
| `url` | [`String!`](scalars.md#string) | URL of the asset link. |  |

### `releaseAssetLinkCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `link` | [`ReleaseAssetLink`](objects.md#releaseassetlink) | Asset link after mutation. |

## `releaseAssetLinkDelete`

**Input type:** `ReleaseAssetLinkDeleteInput`

### `releaseAssetLinkDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ReleasesLinkID!`](scalars.md#releaseslinkid) | ID of the release asset link to delete. |

### `releaseAssetLinkDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `link` | [`ReleaseAssetLink`](objects.md#releaseassetlink) | Deleted release asset link. |

## `releaseAssetLinkUpdate`

**Input type:** `ReleaseAssetLinkUpdateInput`

### `releaseAssetLinkUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `directAssetPath` | [`String`](scalars.md#string) | Relative path for a direct asset link. |
| `id` | [`ReleasesLinkID!`](scalars.md#releaseslinkid) | ID of the release asset link to update. |
| `linkType` | [`ReleaseAssetLinkType`](enums.md#releaseassetlinktype) | Type of the asset link. |
| `name` | [`String`](scalars.md#string) | Name of the asset link. |
| `url` | [`String`](scalars.md#string) | URL of the asset link. |

### `releaseAssetLinkUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `link` | [`ReleaseAssetLink`](objects.md#releaseassetlink) | Asset link after mutation. |

## `releaseCreate`

Creates a release. Release creates and updates are rate limited per project (`release_writes_limit_per_project` application setting) and per user (`release_writes_limit_per_user` application setting). Requests over a limit are blocked when its feature flag (`rate_limit_release_writes_per_project` or `rate_limit_release_writes_per_user`) is enabled, and only logged otherwise.

**Input type:** `ReleaseCreateInput`

### `releaseCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assets` | [`ReleaseAssetsInput`](input_objects.md#releaseassetsinput) | Assets associated to the release. |
| `description` | [`String`](scalars.md#string) | Description (also known as "release notes") of the release. |
| `milestones` | [`[String!]`](scalars.md#string) | Title of each milestone the release is associated with. GitLab Premium customers can specify group milestones. |
| `name` | [`String`](scalars.md#string) | Name of the release. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the release is associated with. |
| `ref` | [`String`](scalars.md#string) | Commit SHA or branch name to use if creating a new tag. |
| `releasedAt` | [`Time`](scalars.md#time) | Date and time for the release. Defaults to the current time. Expected in ISO 8601 format (`2019-03-15T08:00:00Z`). Only provide this field if creating an upcoming or historical release. |
| `tagMessage` | [`String`](scalars.md#string) | Message to use if creating a new annotated tag. |
| `tagName` | [`String!`](scalars.md#string) | Name of the tag to associate with the release. |

### `releaseCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `release` | [`Release`](objects.md#release) | Release after mutation. |
| `warnings` | [`[String!]`](scalars.md#string) | Non-fatal problems encountered while creating the release. The release was still created. Returns a warning, only if the `release_evidence_size_limit` feature flag is enabled, when the release evidence would exceed the `release_evidence_max_size_bytes` application setting even without its issues: no evidence was collected, or, for an upcoming release, none is collected on its release date if it still exceeds the limit then. |

## `releaseDelete`

**Input type:** `ReleaseDeleteInput`

### `releaseDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the release is associated with. |
| `tagName` | [`String!`](scalars.md#string) | Name of the tag associated with the release to delete. |

### `releaseDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `release` | [`Release`](objects.md#release) | Deleted release. |

## `releaseUpdate`

Updates a release. Release creates and updates are rate limited per project (`release_writes_limit_per_project` application setting) and per user (`release_writes_limit_per_user` application setting). Requests over a limit are blocked when its feature flag (`rate_limit_release_writes_per_project` or `rate_limit_release_writes_per_user`) is enabled, and only logged otherwise.

**Input type:** `ReleaseUpdateInput`

### `releaseUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description (release notes) of the release. |
| `milestones` | [`[String!]`](scalars.md#string) | Title of each milestone the release is associated with. GitLab Premium customers can specify group milestones. |
| `name` | [`String`](scalars.md#string) | Name of the release. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the release is associated with. |
| `releasedAt` | [`Time`](scalars.md#time) | Release date. |
| `tagName` | [`String!`](scalars.md#string) | Name of the tag associated with the release. |

### `releaseUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `release` | [`Release`](objects.md#release) | Release after mutation. |

## `removeProjectFromSecurityDashboard`

**Input type:** `RemoveProjectFromSecurityDashboardInput`

### `removeProjectFromSecurityDashboard` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ProjectID!`](scalars.md#projectid) | ID of the project to remove from the Instance Security Dashboard. |

### `removeProjectFromSecurityDashboard` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `repositionImageDiffNote`

Repositions a DiffNote on an image (a `Note` where the `position.positionType` is `"image"`).

**Input type:** `RepositionImageDiffNoteInput`

### `repositionImageDiffNote` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`DiffNoteID!`](scalars.md#diffnoteid) | Global ID of the DiffNote to update. |
| `position` | [`UpdateDiffImagePositionInput!`](input_objects.md#updatediffimagepositioninput) | Position of the note on a diff. |

### `repositionImageDiffNote` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `note` | [`Note`](objects.md#note) | Note after mutation. |
| `quickActionsStatus` | [`QuickActionsStatus`](objects.md#quickactionsstatus) | Status of quick actions after mutation. |

## `restorePagesDeployment`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.1.

Restores a Pages deployment that has been scheduled for deletion.

**Input type:** `RestorePagesDeploymentInput`

### `restorePagesDeployment` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`PagesDeploymentID!`](scalars.md#pagesdeploymentid) | ID of the Pages Deployment. |

### `restorePagesDeployment` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `pagesDeployment` | [`PagesDeployment!`](objects.md#pagesdeployment) | Restored Pages Deployment. |

## `resyncSecurityPolicies`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.1.

Triggers a resynchronization of security policies linked to the given project or group (`full_path`).

**Input type:** `ResyncSecurityPoliciesInput`

### `resyncSecurityPolicies` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `fullPath` | [`String!`](scalars.md#string) | Full path of the project or group. |  |
| `relationship` | [`RelationshipType`](enums.md#relationshiptype) | Relationship of the policies to resync. | `DIRECT` |

### `resyncSecurityPolicies` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `runnerAssignToProject`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.1.

**Input type:** `RunnerAssignToProjectInput`

### `runnerAssignToProject` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project to which the runner will be assigned. |
| `runnerId` | [`CiRunnerID!`](scalars.md#cirunnerid) | ID of the runner to assign to the project . |

### `runnerAssignToProject` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `runnerBulkPause`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.

**Input type:** `RunnerBulkPauseInput`

### `runnerBulkPause` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[CiRunnerID!]!`](scalars.md#cirunnerid) | IDs of the runners to pause or unpause. |
| `paused` | [`Boolean!`](scalars.md#boolean) | Indicates the runner is not allowed to receive jobs. |

### `runnerBulkPause` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `updatedCount` | [`Int`](scalars.md#int) | Number of records effectively updated. Only present if operation was performed synchronously. |
| `updatedRunners` | [`[CiRunner!]`](objects.md#cirunner) | Runners after mutation. |

## `runnerCacheClear`

**Input type:** `RunnerCacheClearInput`

### `runnerCacheClear` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Global ID of the project that will have its runner cache cleared. |

### `runnerCacheClear` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `runnerCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.10.

**Input type:** `RunnerCreateInput`

### `runnerCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `accessLevel` | [`CiRunnerAccessLevel`](enums.md#cirunneraccesslevel) | Access level of the runner. |
| `description` | [`String`](scalars.md#string) | Description of the runner. |
| `groupId` | [`GroupID`](scalars.md#groupid) | Global ID of the group that the runner is created in (valid only for group runner). |
| `locked` | [`Boolean`](scalars.md#boolean) | Indicates the runner is locked. |
| `maintenanceNote` | [`String`](scalars.md#string) | Runner's maintenance notes. |
| `maximumTimeout` | [`Int`](scalars.md#int) | Maximum timeout (in seconds) for jobs processed by the runner. |
| `paused` | [`Boolean`](scalars.md#boolean) | Indicates the runner is not allowed to receive jobs. |
| `privateProjectsMinutesCostFactor` | [`Float`](scalars.md#float) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.7.Private projects' "compute cost factor" associated with the runner (GitLab.com only). |
| `projectId` | [`ProjectID`](scalars.md#projectid) | Global ID of the project that the runner is created in (valid only for project runner). |
| `publicProjectsMinutesCostFactor` | [`Float`](scalars.md#float) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.7.Public projects' "compute cost factor" associated with the runner (GitLab.com only). |
| `runUntagged` | [`Boolean`](scalars.md#boolean) | Indicates the runner is able to run untagged jobs. |
| `runnerType` | [`CiRunnerType!`](enums.md#cirunnertype) | Type of the runner to create. |
| `tagList` | [`[String!]`](scalars.md#string) | Tags associated with the runner. |
| `tokenExpiresAt` | [`Time`](scalars.md#time) | Token expiration time (ISO 8601 format). Must be between 5 minutes and 21 days in the future, and cannot exceed instance/group/project limits. |
| `tokenRotationDeadline` | [`Time`](scalars.md#time) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.Deadline for token rotation (ISO 8601 format). Requires tokenExpiresAt. Must be <= tokenExpiresAt. Setting both to the same value disables token rotation. |

### `runnerCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `runner` | [`CiRunner`](objects.md#cirunner) | Runner after mutation. |

## `runnerDelete`

**Input type:** `RunnerDeleteInput`

### `runnerDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`CiRunnerID!`](scalars.md#cirunnerid) | ID of the runner to delete. |

### `runnerDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `runnerUnassignFromProject`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.1.

**Input type:** `RunnerUnassignFromProjectInput`

### `runnerUnassignFromProject` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project from which the runner will be unassigned. |
| `runnerId` | [`CiRunnerID!`](scalars.md#cirunnerid) | ID of the runner to unassign from the project. |

### `runnerUnassignFromProject` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `runnerUpdate`

**Input type:** `RunnerUpdateInput`

### `runnerUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `accessLevel` | [`CiRunnerAccessLevel`](enums.md#cirunneraccesslevel) | Access level of the runner. |
| `active` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 14.8. Renamed. Use `paused` instead. |
| `associatedProjects` | [`[ProjectID!]`](scalars.md#projectid) | Projects associated with the runner. Available only for project runners. |
| `description` | [`String`](scalars.md#string) | Description of the runner. |
| `id` | [`CiRunnerID!`](scalars.md#cirunnerid) | ID of the runner to update. |
| `locked` | [`Boolean`](scalars.md#boolean) | Indicates the runner is locked. |
| `maintenanceNote` | [`String`](scalars.md#string) | Runner's maintenance notes. |
| `maximumTimeout` | [`Int`](scalars.md#int) | Maximum timeout (in seconds) for jobs processed by the runner. |
| `paused` | [`Boolean`](scalars.md#boolean) | Indicates the runner is not allowed to receive jobs. |
| `privateProjectsMinutesCostFactor` | [`Float`](scalars.md#float) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.7.Private projects' "compute cost factor" associated with the runner (GitLab.com only). |
| `publicProjectsMinutesCostFactor` | [`Float`](scalars.md#float) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.7.Public projects' "compute cost factor" associated with the runner (GitLab.com only). |
| `runUntagged` | [`Boolean`](scalars.md#boolean) | Indicates the runner is able to run untagged jobs. |
| `tagList` | [`[String!]`](scalars.md#string) | Tags associated with the runner. |

### `runnerUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `runner` | [`CiRunner`](objects.md#cirunner) | Runner after mutation. |

## `runnersExportUsage`

**Input type:** `RunnersExportUsageInput`

### `runnersExportUsage` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `fromDate` | [`ISO8601Date`](scalars.md#iso8601date) | UTC start date of the period to report on. Defaults to the start of last full month. |  |
| `fullPath` | [`ID`](scalars.md#id) | Filter jobs by the full path of the group or project they belong to. For example, `gitlab-org` or `gitlab-org/gitlab`. Available only to administrators and users with the Maintainer role for the group (when a group is specified), or project (when a project is specified). Limited to runners from 5000 child projects. |  |
| `maxProjectCount` | [`Int`](scalars.md#int) | Maximum number of projects to return. All other runner usage will be attributed to an `<Other projects>` entry. Defaults to 1000 projects. | `1000` |
| `runnerType` | [`CiRunnerType`](enums.md#cirunnertype) | Scope of the runners to include in the report. |  |
| `toDate` | [`ISO8601Date`](scalars.md#iso8601date) | UTC end date of the period to report on. " \ "Defaults to the end of the month specified by `fromDate`. |  |

### `runnersExportUsage` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `runnersRegistrationTokenReset`

Deprecated in GitLab 17.7. Underlying feature was deprecated in 15.6 and will be removed in 18.0.

**Input type:** `RunnersRegistrationTokenResetInput`

### `runnersRegistrationTokenReset` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ID`](scalars.md#id) | ID of the project or group to reset the token for. Omit if resetting instance runner token. |
| `type` | [`CiRunnerType!`](enums.md#cirunnertype) | Scope of the object to reset the token for. |

### `runnersRegistrationTokenReset` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `token` | [`String`](scalars.md#string) | Runner token after mutation. |

## `safeDisablePipelineVariables`

**Input type:** `SafeDisablePipelineVariablesInput`

### `safeDisablePipelineVariables` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`ID!`](scalars.md#id) | Full path of the group to disable pipeline variables for. |

### `safeDisablePipelineVariables` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `success` | [`Boolean!`](scalars.md#boolean) | Indicates whether the migration was successfully enqueued. |

## `savedReplyCreate`

**Input type:** `SavedReplyCreateInput`

### `savedReplyCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `content` | [`String!`](scalars.md#string) | Content of the saved reply. |
| `name` | [`String!`](scalars.md#string) | Name of the saved reply. |

### `savedReplyCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedReply` | [`SavedReply`](objects.md#savedreply) | Saved reply after mutation. |

## `savedReplyDestroy`

**Input type:** `SavedReplyDestroyInput`

### `savedReplyDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`UsersSavedReplyID!`](scalars.md#userssavedreplyid) | Global ID of the user saved reply. |

### `savedReplyDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedReply` | [`SavedReply`](objects.md#savedreply) | Saved reply after mutation. |

## `savedReplyUpdate`

**Input type:** `SavedReplyUpdateInput`

### `savedReplyUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `content` | [`String!`](scalars.md#string) | Content of the saved reply. |
| `id` | [`UsersSavedReplyID!`](scalars.md#userssavedreplyid) | Global ID of the user saved reply. |
| `name` | [`String!`](scalars.md#string) | Name of the saved reply. |

### `savedReplyUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedReply` | [`SavedReply`](objects.md#savedreply) | Saved reply after mutation. |

## `scanExecutionPolicyCommit`

Commits the `policy_yaml` content to the assigned security policy project for the given project (`full_path`).

**Input type:** `ScanExecutionPolicyCommitInput`

### `scanExecutionPolicyCommit` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`String`](scalars.md#string) | Full path of the project. |
| `name` | [`String!`](scalars.md#string) | Name of the policy. If the name is null, the `name` field from `policy_yaml` is used. |
| `operationMode` | [`MutationOperationMode!`](enums.md#mutationoperationmode) | Changes the operation mode. |
| `policyYaml` | [`String!`](scalars.md#string) | YAML snippet of the policy. |
| `projectPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 14.10. Use `fullPath`. |

### `scanExecutionPolicyCommit` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `branch` | [`String`](scalars.md#string) | Name of the branch to which the policy changes are committed. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `validationErrors` | [`[SecurityPolicyValidationError!]`](objects.md#securitypolicyvalidationerror) | Validation errors encountered during execution of the mutation. |

## `secretsManagerEnableAddOn`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

**Input type:** `SecretsManagerEnableAddOnInput`

### `secretsManagerEnableAddOn` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group to enable the Secrets Manager add-on for. |

### `secretsManagerEnableAddOn` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `entitlement` | [`SecretsManagerEntitlement`](objects.md#secretsmanagerentitlement) | Secrets Manager entitlement state after enabling the add-on. Null when enabling failed; see errors for the reason. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `secretsManagerInstanceEnableAddOn`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

**Input type:** `SecretsManagerInstanceEnableAddOnInput`

### `secretsManagerInstanceEnableAddOn` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `entitlement` | [`SecretsManagerEntitlement`](objects.md#secretsmanagerentitlement) | Instance-level Secrets Manager entitlement state after enabling the add-on. Null when enabling failed; see errors for the reason. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `secretsManagerInstanceRefreshEntitlement`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

**Input type:** `SecretsManagerInstanceRefreshEntitlementInput`

### `secretsManagerInstanceRefreshEntitlement` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `entitlement` | [`SecretsManagerEntitlement`](objects.md#secretsmanagerentitlement) | Instance-wide Secrets Manager entitlement state as the subscription service reports it now. Null when refreshing failed; see errors for the reason. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `secretsManagerInstanceStartTrial`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

**Input type:** `SecretsManagerInstanceStartTrialInput`

### `secretsManagerInstanceStartTrial` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `entitlement` | [`SecretsManagerEntitlement`](objects.md#secretsmanagerentitlement) | Instance-wide Secrets Manager entitlement state after starting the trial. Null when the post-trial state cannot be resolved; query `secretsManagerInstanceEntitlement` instead. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `secretsManagerRefreshEntitlement`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

**Input type:** `SecretsManagerRefreshEntitlementInput`

### `secretsManagerRefreshEntitlement` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group to refresh the Secrets Manager entitlement for. |

### `secretsManagerRefreshEntitlement` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `entitlement` | [`SecretsManagerEntitlement`](objects.md#secretsmanagerentitlement) | Secrets Manager entitlement state as the subscription service reports it now. Null when the subscription service could not be reached; see errors. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `secretsManagerStartTrial`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

**Input type:** `SecretsManagerStartTrialInput`

### `secretsManagerStartTrial` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group to start a Secrets Manager trial for. |

### `secretsManagerStartTrial` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `entitlement` | [`SecretsManagerEntitlement`](objects.md#secretsmanagerentitlement) | Secrets Manager entitlement state after starting the trial. Null when the post-trial state cannot be resolved; query the group entitlement directly instead. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `securityAiFlowFeedbackCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Submits feedback on the latest AI assessment of a vulnerability, such as a false positive detection. Emits an internal event and stores nothing.

**Input type:** `SecurityAiFlowFeedbackCreateInput`

### `securityAiFlowFeedbackCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `reasons` | [`[SecurityAiFlowFeedbackReason!]`](enums.md#securityaiflowfeedbackreason) | Reasons for the feedback. Only allowed when the sentiment is `DISAGREE`. Maximum 5 reasons. |
| `sentiment` | [`SecurityAiFlowFeedbackSentiment!`](enums.md#securityaiflowfeedbacksentiment) | Sentiment of the feedback. |
| `vulnerabilityId` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | Global ID of the vulnerability whose latest AI assessment the feedback is about. |

### `securityAiFlowFeedbackCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `securityAttributeCreate`

**Input type:** `SecurityAttributeCreateInput`

### `securityAttributeCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `attributes` | [`[SecurityAttributeInput!]!`](input_objects.md#securityattributeinput) | Attributes to create. |
| `categoryId` | [`SecurityCategoryID!`](scalars.md#securitycategoryid) | Global ID of the security category. |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | Global ID of the namespace. |

### `securityAttributeCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityAttributes` | [`[SecurityAttribute!]`](objects.md#securityattribute) | Created security attributes. |

## `securityAttributeDestroy`

**Input type:** `SecurityAttributeDestroyInput`

### `securityAttributeDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`SecurityAttributeID!`](scalars.md#securityattributeid) | Global ID of the security attribute to destroy. |

### `securityAttributeDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deletedAttributeGid` | [`SecurityAttributeID`](scalars.md#securityattributeid) | Global ID of the destroyed security attribute. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `securityAttributeProjectUpdate`

**Input type:** `SecurityAttributeProjectUpdateInput`

### `securityAttributeProjectUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addAttributeIds` | [`[SecurityAttributeID!]`](scalars.md#securityattributeid) | Global IDs of the security attributes to add to the project. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Global ID of the project. |
| `removeAttributeIds` | [`[SecurityAttributeID!]`](scalars.md#securityattributeid) | Global IDs of the security attributes to remove from the project. |

### `securityAttributeProjectUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addedCount` | [`Int`](scalars.md#int) | Number of attributes added. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `project` | [`Project`](objects.md#project) | Updated project. |
| `removedCount` | [`Int`](scalars.md#int) | Number of attributes removed. |

## `securityAttributeUpdate`

**Input type:** `SecurityAttributeUpdateInput`

### `securityAttributeUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `color` | [`Color`](scalars.md#color) | Color of the security attribute. |
| `description` | [`String`](scalars.md#string) | Description of the security attribute. |
| `id` | [`SecurityAttributeID!`](scalars.md#securityattributeid) | Global ID of the security attribute. |
| `name` | [`String`](scalars.md#string) | Name of the security attribute. |

### `securityAttributeUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityAttribute` | [`SecurityAttribute`](objects.md#securityattribute) | Updated security attribute. |

## `securityCategoryCreate`

**Input type:** `SecurityCategoryCreateInput`

### `securityCategoryCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the security category. |
| `multipleSelection` | [`Boolean`](scalars.md#boolean) | Whether multiple attributes can be selected. |
| `name` | [`String!`](scalars.md#string) | Name of the security category. |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | Global ID of the category namespace. |

### `securityCategoryCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityCategory` | [`SecurityCategory`](objects.md#securitycategory) | Created security category. |

## `securityCategoryDestroy`

**Input type:** `SecurityCategoryDestroyInput`

### `securityCategoryDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`SecurityCategoryID!`](scalars.md#securitycategoryid) | Global ID of the security category to destroy. |

### `securityCategoryDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deletedAttributesGid` | [`[SecurityAttributeID!]`](scalars.md#securityattributeid) | Global IDs of the deleted security attributes. |
| `deletedCategoryGid` | [`SecurityCategoryID`](scalars.md#securitycategoryid) | Global ID of the deleted security category. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `securityCategoryUpdate`

**Input type:** `SecurityCategoryUpdateInput`

### `securityCategoryUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the security category. |
| `id` | [`SecurityCategoryID!`](scalars.md#securitycategoryid) | Global ID of the security category. |
| `name` | [`String`](scalars.md#string) | Name of the security category. |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | Global ID of the category namespace. |

### `securityCategoryUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityCategory` | [`SecurityCategory`](objects.md#securitycategory) | Updated security category. |

## `securityFindingConfirm`

**Input type:** `SecurityFindingConfirmInput`

### `securityFindingConfirm` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String`](scalars.md#string) | Comment that explains why the finding was confirmed (maximum 50,000 characters). |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the finding belongs to. |
| `uuid` | [`String!`](scalars.md#string) | UUID of the finding to be confirmed. |

### `securityFindingConfirm` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityFinding` | [`PipelineSecurityReportFinding`](objects.md#pipelinesecurityreportfinding) | Confirmed finding. |

## `securityFindingCreateIssue`

**Input type:** `SecurityFindingCreateIssueInput`

### `securityFindingCreateIssue` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `project` | [`ProjectID!`](scalars.md#projectid) | ID of the project to attach the issue to. |
| `uuid` | [`String!`](scalars.md#string) | UUID of the security finding to be used to create an issue. |

### `securityFindingCreateIssue` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue created after mutation. |

## `securityFindingCreateMergeRequest`

**Input type:** `SecurityFindingCreateMergeRequestInput`

### `securityFindingCreateMergeRequest` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project the finding belongs to. Required when authenticating with a fine-grained access token. |
| `uuid` | [`String!`](scalars.md#string) | UUID of the security finding to be used to create a merge request. |

### `securityFindingCreateMergeRequest` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `mergeRequest` | [`MergeRequest`](objects.md#mergerequest) | Merge Request created after mutation. |

## `securityFindingCreateVulnerability`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.5.

**Input type:** `SecurityFindingCreateVulnerabilityInput`

### `securityFindingCreateVulnerability` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project the finding belongs to. Required when authenticating with a fine-grained access token. |
| `uuid` | [`String!`](scalars.md#string) | UUID of the security finding to be used to create a vulnerability. |

### `securityFindingCreateVulnerability` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerability` | [`Vulnerability`](objects.md#vulnerability) | Vulnerability created after mutation. |

## `securityFindingDismiss`

**Input type:** `SecurityFindingDismissInput`

### `securityFindingDismiss` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String`](scalars.md#string) | Comment why finding should be dismissed (maximum 50,000 characters). |
| `dismissalReason` | [`VulnerabilityDismissalReason`](enums.md#vulnerabilitydismissalreason) | Reason why finding should be dismissed. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project the finding belongs to. Required when authenticating with a fine-grained access token. |
| `uuid` | [`String!`](scalars.md#string) | UUID of the finding to be dismissed. |

### `securityFindingDismiss` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityFinding` | [`PipelineSecurityReportFinding`](objects.md#pipelinesecurityreportfinding) | Dismissed finding. |
| `uuid` | [`String`](scalars.md#string) | UUID of dismissed finding. |

## `securityFindingExternalIssueLinkCreate`

**Input type:** `SecurityFindingExternalIssueLinkCreateInput`

### `securityFindingExternalIssueLinkCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `externalTracker` | [`VulnerabilityExternalIssueLinkExternalTracker!`](enums.md#vulnerabilityexternalissuelinkexternaltracker) | External tracker type of the external issue link. |
| `linkType` | [`VulnerabilityExternalIssueLinkType!`](enums.md#vulnerabilityexternalissuelinktype) | Type of the external issue link. |
| `project` | [`ProjectID!`](scalars.md#projectid) | ID of the project to attach the issue to. |
| `uuid` | [`String!`](scalars.md#string) | UUID of the security finding to be used to create an issue. |

### `securityFindingExternalIssueLinkCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `externalIssueLink` | [`VulnerabilityExternalIssueLink`](objects.md#vulnerabilityexternalissuelink) | Created external issue link. |

## `securityFindingJiraIssueFormUrlCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

**Input type:** `SecurityFindingJiraIssueFormUrlCreateInput`

### `securityFindingJiraIssueFormUrlCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `project` | [`ProjectID!`](scalars.md#projectid) | ID of the project to attach the issue to. |
| `uuid` | [`String!`](scalars.md#string) | UUID of the security finding to be used to create an issue. |

### `securityFindingJiraIssueFormUrlCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `jiraIssueFormUrl` | [`String`](scalars.md#string) | URL to Jira issue creation form with pre-filled vulnerability data. |

## `securityFindingResolve`

**Input type:** `SecurityFindingResolveInput`

### `securityFindingResolve` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String`](scalars.md#string) | Comment that explains why the finding was resolved (maximum 50,000 characters). |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the finding belongs to. |
| `uuid` | [`String!`](scalars.md#string) | UUID of the finding to be resolved. |

### `securityFindingResolve` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityFinding` | [`PipelineSecurityReportFinding`](objects.md#pipelinesecurityreportfinding) | Resolved finding. |

## `securityFindingRevertToDetected`

**Input type:** `SecurityFindingRevertToDetectedInput`

### `securityFindingRevertToDetected` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String`](scalars.md#string) | Comment that explains why the finding was reverted to detected status (maximum 50,000 characters). |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project the finding belongs to. Required when authenticating with a fine-grained access token. |
| `uuid` | [`String!`](scalars.md#string) | UUID of the finding to be dismissed. |

### `securityFindingRevertToDetected` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityFinding` | [`PipelineSecurityReportFinding`](objects.md#pipelinesecurityreportfinding) | Finding reverted to detected. |

## `securityFindingSeverityOverride`

**Input type:** `SecurityFindingSeverityOverrideInput`

### `securityFindingSeverityOverride` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project the finding belongs to. Required when authenticating with a fine-grained access token. |
| `severity` | [`VulnerabilitySeverity!`](enums.md#vulnerabilityseverity) | New severity value for the finding. |
| `uuid` | [`String!`](scalars.md#string) | UUID of the finding to modify. |

### `securityFindingSeverityOverride` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `securityFinding` | [`PipelineSecurityReportFinding`](objects.md#pipelinesecurityreportfinding) | Finding of which the severity was modified. |

## `securityPolicyProjectAssign`

Assigns the specified project(`security_policy_project_id`) as security policy project for the given project(`full_path`). If the project already has a security policy project, this reassigns the project's security policy project with the given `security_policy_project_id`.

**Input type:** `SecurityPolicyProjectAssignInput`

### `securityPolicyProjectAssign` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`String`](scalars.md#string) | Full path of the project or group. |
| `projectPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 14.10. Use `fullPath`. |
| `securityPolicyProjectId` | [`ProjectID!`](scalars.md#projectid) | ID of the security policy project. |

### `securityPolicyProjectAssign` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `securityPolicyProjectCreate`

Creates and assigns a security policy project for the given project or group (`full_path`).

**Input type:** `SecurityPolicyProjectCreateInput`

### `securityPolicyProjectCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`String`](scalars.md#string) | Full path of the project or group. |
| `projectPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 14.10. Use `fullPath`. |

### `securityPolicyProjectCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `project` | [`Project`](objects.md#project) | Security Policy Project that was created. |

## `securityPolicyProjectCreateAsync`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.3.

Creates and assigns a security policy project for the given project or group (`full_path`) async.

**Input type:** `SecurityPolicyProjectCreateAsyncInput`

### `securityPolicyProjectCreateAsync` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`String!`](scalars.md#string) | Full path of the project or group. |

### `securityPolicyProjectCreateAsync` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `securityPolicyProjectUnassign`

Unassigns the security policy project for the given project (`full_path`).

**Input type:** `SecurityPolicyProjectUnassignInput`

### `securityPolicyProjectUnassign` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `fullPath` | [`String`](scalars.md#string) | Full path of the project or group. |
| `projectPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 14.10. Use `fullPath`. |

### `securityPolicyProjectUnassign` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `securityRefsTrack`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `SecurityRefsTrackInput`

### `securityRefsTrack` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |
| `refs` | [`[SecurityRefInput!]!`](input_objects.md#securityrefinput) | Array of refs to be tracked. |

### `securityRefsTrack` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the operation. |
| `trackedRefs` | [`[SecurityTrackedRef!]`](objects.md#securitytrackedref) | Refs that were successfully tracked. |

## `securityRefsUntrack`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `SecurityRefsUntrackInput`

### `securityRefsUntrack` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `refIds` | [`[SecurityProjectTrackedContextID!]!`](scalars.md#securityprojecttrackedcontextid) | Global IDs of the tracked refs to stop tracking. |

### `securityRefsUntrack` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `untrackedRefIds` | [`[ID!]`](scalars.md#id) | Global IDs of refs that were successfully untracked. |

## `securityScanProfileAttach`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

Attaches a security scan profile to projects and groups. All projects and groups must belong to the same top-level group. Maximum of 100 project and group IDs combined.

**Input type:** `SecurityScanProfileAttachInput`

### `securityScanProfileAttach` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `groupIds` | [`[GroupID!]`](scalars.md#groupid) | Group IDs to attach the profile to. Applies the profile to all subgroups and projects in the specified group. Errors for these projects are not returned. | `[]` |
| `mode` | [`SecurityScanProfileAttachMode`](enums.md#securityscanprofileattachmode) | How to attach the profile relative to existing profiles of the same scan type. Defaults to `SET`. | `SET` |
| `projectIds` | [`[ProjectID!]`](scalars.md#projectid) | Project IDs to attach the profile to. | `[]` |
| `securityScanProfileId` | [`SecurityScanProfileID!`](scalars.md#securityscanprofileid) | Security scan profile ID to attach. For a default profile, use its identifier. For example, `gid://gitlab/Security::ScanProfile/sast`. |  |

### `securityScanProfileAttach` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `securityScanProfileCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

**Input type:** `SecurityScanProfileCreateInput`

### `securityScanProfileCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `description` | [`String!`](scalars.md#string) | Description of the scan profile. |  |
| `name` | [`String!`](scalars.md#string) | Name of the scan profile. |  |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | Global ID of the top level namespace to create the scan profile for. |  |
| `scanType` | [`SecurityScanProfileType!`](enums.md#securityscanprofiletype) | Type of the scan profile. |  |
| `stripDefaults` | [`Boolean`](scalars.md#boolean) | When true, trigger configuration values equal to the defaults are removed before storage so only overrides are persisted. When false, the configuration is stored as provided, ignoring defaults. | `true` |
| `triggers` | [`[SecurityScanProfileTriggerInput!]!`](input_objects.md#securityscanprofiletriggerinput) | Triggers with optional configuration for the scan profile. At least one is required. |  |

### `securityScanProfileCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `scanProfile` | [`ScanProfileType`](objects.md#scanprofiletype) | Created scan profile. |

## `securityScanProfileDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

**Input type:** `SecurityScanProfileDeleteInput`

### `securityScanProfileDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`SecurityScanProfileID!`](scalars.md#securityscanprofileid) | Global ID of the scan profile to delete. |

### `securityScanProfileDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deletedScanProfileId` | [`SecurityScanProfileID`](scalars.md#securityscanprofileid) | Global ID of the deleted scan profile. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `securityScanProfileDetach`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

Detaches a security scan profile from projects and groups. All projects and groups must belong to the same top-level group. Maximum of 100 project and group IDs combined.

**Input type:** `SecurityScanProfileDetachInput`

### `securityScanProfileDetach` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `groupIds` | [`[GroupID!]`](scalars.md#groupid) | Group IDs to detach the profile from. Detaches the profile from all subgroups and projects in the specified group. Errors for these projects are not returned. | `[]` |
| `projectIds` | [`[ProjectID!]`](scalars.md#projectid) | Project IDs to detach the profile from. | `[]` |
| `securityScanProfileId` | [`SecurityScanProfileID!`](scalars.md#securityscanprofileid) | Security scan profile ID to detach. Must be the ID of a profile, or the identifier of a default profile, such as `gid://gitlab/Security::ScanProfile/sast`. |  |

### `securityScanProfileDetach` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `securityScanProfileRun`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Starts the whole-repository Business Logic scan on the default branch of a project, from the Business Logic scan profile applied to it.

**Input type:** `SecurityScanProfileRunInput`

### `securityScanProfileRun` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project to scan. |

### `securityScanProfileRun` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workflow` | [`DuoWorkflow`](objects.md#duoworkflow) | Workflow of the scan that was started. |

## `securityScanProfileUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

**Input type:** `SecurityScanProfileUpdateInput`

### `securityScanProfileUpdate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `description` | [`String`](scalars.md#string) | Description of the scan profile. |  |
| `id` | [`SecurityScanProfileID!`](scalars.md#securityscanprofileid) | Global ID of the scan profile to update. |  |
| `name` | [`String`](scalars.md#string) | Name of the scan profile. |  |
| `stripDefaults` | [`Boolean`](scalars.md#boolean) | When true, trigger configuration values equal to the defaults are removed before storage so only overrides are persisted. When false, the configuration is stored as provided, ignoring defaults. | `true` |
| `triggers` | [`[SecurityScanProfileTriggerInput!]`](input_objects.md#securityscanprofiletriggerinput) | Complete set of triggers with optional configuration for the scan profile. When provided, triggers omitted from the list are removed, and a trigger sent without a configuration has its existing configuration removed. |  |

### `securityScanProfileUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `scanProfile` | [`ScanProfileType`](objects.md#scanprofiletype) | Updated scan profile. |

## `securityTrainingUpdate`

**Input type:** `SecurityTrainingUpdateInput`

### `securityTrainingUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `isEnabled` | [`Boolean!`](scalars.md#boolean) | Sets the training provider as enabled for the project. |
| `isPrimary` | [`Boolean`](scalars.md#boolean) | Sets the training provider as primary for the project. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |
| `providerId` | [`SecurityTrainingProviderID!`](scalars.md#securitytrainingproviderid) | ID of the provider. |

### `securityTrainingUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `training` | [`ProjectSecurityTraining`](objects.md#projectsecuritytraining) | Represents the training entity subject to mutation. |

## `securityUpdateTrackedContextQuota`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Updates the tracked security context quota for an organization.

**Input type:** `SecurityUpdateTrackedContextQuotaInput`

### `securityUpdateTrackedContextQuota` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `organizationId` | [`OrganizationsOrganizationID!`](scalars.md#organizationsorganizationid) | Organization to update the quota for. |
| `quota` | [`Int!`](scalars.md#int) | New tracked security context quota limit for the organization. |

### `securityUpdateTrackedContextQuota` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `quotaInfo` | [`SecurityTrackedContextQuota`](objects.md#securitytrackedcontextquota) | Updated tracked security context quota information. |

## `setContainerScanningForRegistry`

Enable/disable container scanning for registry for the given project.

**Input type:** `SetContainerScanningForRegistryInput`

### `setContainerScanningForRegistry` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enable` | [`Boolean!`](scalars.md#boolean) | Desired status for container scanning for registry feature. |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace (project). |

### `setContainerScanningForRegistry` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `containerScanningForRegistryEnabled` | [`Boolean`](scalars.md#boolean) | Whether the feature is enabled. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `setCvsForContainerScanning`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.

Enable or disable continuous vulnerability scanning for container scanning for the given project.

**Input type:** `SetCvsForContainerScanningInput`

### `setCvsForContainerScanning` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enable` | [`Boolean!`](scalars.md#boolean) | Desired status for CVS for container scanning. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `setCvsForContainerScanning` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `cvsForContainerScanningEnabled` | [`Boolean`](scalars.md#boolean) | Whether CVS for container scanning is enabled. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `setCvsForDependencyScanning`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.

Enable or disable continuous vulnerability scanning for dependency scanning for the given project.

**Input type:** `SetCvsForDependencyScanningInput`

### `setCvsForDependencyScanning` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enable` | [`Boolean!`](scalars.md#boolean) | Desired status for CVS for dependency scanning. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `setCvsForDependencyScanning` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `cvsForDependencyScanningEnabled` | [`Boolean`](scalars.md#boolean) | Whether CVS for dependency scanning is enabled. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `setGroupCustomAttribute`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

Creates or updates a custom attribute on a group. Only available to admins.

**Input type:** `SetGroupCustomAttributeInput`

### `setGroupCustomAttribute` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the group. |
| `key` | [`String!`](scalars.md#string) | Key of the custom attribute. |
| `value` | [`String!`](scalars.md#string) | Value of the custom attribute. |

### `setGroupCustomAttribute` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customAttribute` | [`CustomAttribute`](objects.md#customattribute) | Custom attribute after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `setGroupSecretPushProtection`

Enable or disable secret push protection for a group.

**Input type:** `SetGroupSecretPushProtectionInput`

### `setGroupSecretPushProtection` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the group. |
| `projectsToExclude` | [`[Int!]`](scalars.md#int) | IDs of projects to exclude from the feature. |
| `secretPushProtectionEnabled` | [`Boolean!`](scalars.md#boolean) | Whether to enable the feature. |

### `setGroupSecretPushProtection` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `setGroupValidityChecks`

Enable or disable Validity Checks for a group.

**Input type:** `SetGroupValidityChecksInput`

### `setGroupValidityChecks` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the group. |
| `projectsToExclude` | [`[Int!]`](scalars.md#int) | IDs of projects to exclude from validity checks configuration. |
| `validityChecksEnabled` | [`Boolean!`](scalars.md#boolean) | Whether to enable validity checks for all projects in the group. |

### `setGroupValidityChecks` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `validityChecksEnabled` | [`Boolean!`](scalars.md#boolean) | Indicates whether validity checks have been enabled for the group. |

## `setLicenseConfigurationSource`

Set the license information source for a given project.

**Input type:** `SetLicenseConfigurationSourceInput`

### `setLicenseConfigurationSource` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |
| `source` | [`SecurityPreferredLicenseSourceConfiguration!`](enums.md#securitypreferredlicensesourceconfiguration) | Preferred source of license information for dependencies. |

### `setLicenseConfigurationSource` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `licenseConfigurationSource` | [`SecurityPreferredLicenseSourceConfiguration`](enums.md#securitypreferredlicensesourceconfiguration) | Preferred source of license information for dependencies. |

## `setLicenseScanningForCyclonedx`

Enable/disable license scanning for CycloneDX SBOM files for the given project.

**Input type:** `SetLicenseScanningForCyclonedxInput`

### `setLicenseScanningForCyclonedx` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enable` | [`Boolean!`](scalars.md#boolean) | Desired status for license scanning for CycloneDX files. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project. |

### `setLicenseScanningForCyclonedx` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `licenseScanningForCyclonedxEnabled` | [`Boolean`](scalars.md#boolean) | Whether license scanning for CycloneDX files is enabled. |

## `setPagesForceHttps`

**Input type:** `SetPagesForceHttpsInput`

### `setPagesForceHttps` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Path of the project to set the pages force HTTPS. |
| `value` | [`Boolean!`](scalars.md#boolean) | Indicates user wants to enforce HTTPS on their pages. |

### `setPagesForceHttps` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `project` | [`Project`](objects.md#project) | Project that was updated. |

## `setPagesUseUniqueDomain`

**Input type:** `SetPagesUseUniqueDomainInput`

### `setPagesUseUniqueDomain` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectPath` | [`ID!`](scalars.md#id) | Path of the project to set the pages to use unique domains. |
| `value` | [`Boolean!`](scalars.md#boolean) | Indicates user wants to use unique subdomains for their pages. |

### `setPagesUseUniqueDomain` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `project` | [`Project`](objects.md#project) | Project that was updated. |

## `setPreReceiveSecretDetection`

Enable/disable secret push protection for the given project.

**Input type:** `SetPreReceiveSecretDetectionInput`

### `setPreReceiveSecretDetection` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enable` | [`Boolean!`](scalars.md#boolean) | Desired status for secret push protection feature. |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace (project). |

### `setPreReceiveSecretDetection` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `preReceiveSecretDetectionEnabled` | [`Boolean`](scalars.md#boolean) | Whether the feature is enabled. |
| `secretPushProtectionEnabled` | [`Boolean`](scalars.md#boolean) | Whether the feature is enabled. |
| `warnings` | [`[String!]`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Messages from warn-mode settings policies that flagged the change without blocking it. The setting was still updated. |

## `setSecretPushProtection`

Enable/disable secret push protection for the given project.

**Input type:** `SetSecretPushProtectionInput`

### `setSecretPushProtection` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enable` | [`Boolean!`](scalars.md#boolean) | Desired status for secret push protection feature. |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace (project). |

### `setSecretPushProtection` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `preReceiveSecretDetectionEnabled` | [`Boolean`](scalars.md#boolean) | Whether the feature is enabled. |
| `secretPushProtectionEnabled` | [`Boolean`](scalars.md#boolean) | Whether the feature is enabled. |
| `warnings` | [`[String!]`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Messages from warn-mode settings policies that flagged the change without blocking it. The setting was still updated. |

## `setValidityChecks`

Enable/disable secret detection validity checks for the given project.

**Input type:** `SetValidityChecksInput`

### `setValidityChecks` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enable` | [`Boolean!`](scalars.md#boolean) | Desired status for validity checks feature. |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace (project). |

### `setValidityChecks` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `validityChecksEnabled` | [`Boolean`](scalars.md#boolean) | Whether the feature is enabled. |

## `spendProfileCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Creates a spend profile. With `isDefault: true`, creates the default spend profile, which applies to users who are not in any other spend profile. Available only when the `spend_profiles_graphql_api` feature flag is enabled. When disabled, returns a `Resource not available` error.

**Input type:** `SpendProfileCreateInput`

### `spendProfileCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `isDefault` | [`Boolean`](scalars.md#boolean) | Indicates whether to create the default spend profile. Cannot be changed later. | `false` |
| `name` | [`String!`](scalars.md#string) | Name of the spend profile. Must be unique in the subscription or instance. |  |
| `namespacePath` | [`String`](scalars.md#string) | Path of the top-level group. Required on GitLab.com unless `organizationId` is given. Omit on GitLab Self-Managed and GitLab Dedicated. |  |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Global ID of the organization. GitLab.com only. |  |
| `sharedCap` | [`Float`](scalars.md#float) | Cap on the credits the members of the spend profile use together. |  |
| `sharedCapEnabled` | [`Boolean!`](scalars.md#boolean) | Indicates whether the shared cap is enabled. |  |

### `spendProfileCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `spendProfile` | [`GitlabSubscriptionSpendProfile`](objects.md#gitlabsubscriptionspendprofile) | Spend profile after the mutation. |

## `spendProfileDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Deletes a spend profile. The default spend profile cannot be deleted. When CustomersDot rejects a delete, the reason is returned in `errors`. Available only when the `spend_profiles_graphql_api` feature flag is enabled. When disabled, returns a `spend_profiles_graphql_api feature flag is disabled` error.

**Input type:** `SpendProfileDeleteInput`

### `spendProfileDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`String!`](scalars.md#string) | ID of the spend profile. |
| `namespacePath` | [`String`](scalars.md#string) | Path of the top-level group. Required on GitLab.com unless `organizationId` is given. Omit on GitLab Self-Managed and GitLab Dedicated. |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Global ID of the organization. GitLab.com only. |

### `spendProfileDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `spendProfile` | [`GitlabSubscriptionSpendProfile`](objects.md#gitlabsubscriptionspendprofile) | Deleted spend profile. |

## `spendProfileMembersAdd`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Adds users to a spend profile. If a user is in another spend profile, the request fails and lists them in `memberErrors`, unless `moveFromOtherProfiles` is true. When `errors` is not empty, no user was added. Available only when the `spend_profiles_graphql_api` feature flag is enabled. When disabled, returns a resource not available error.

**Input type:** `SpendProfileMembersAddInput`

### `spendProfileMembersAdd` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `id` | [`String!`](scalars.md#string) | ID of the spend profile. |  |
| `moveFromOtherProfiles` | [`Boolean`](scalars.md#boolean) | Indicates whether to move users who are in another spend profile. When false, the request fails and lists them in `memberErrors`. | `false` |
| `namespacePath` | [`String`](scalars.md#string) | Path of the top-level group. Required on GitLab.com unless `organizationId` is given. Omit on GitLab Self-Managed and GitLab Dedicated. |  |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Global ID of the organization. GitLab.com only. |  |
| `userIds` | [`[UserID!]!`](scalars.md#userid) | Global IDs of the users to add, at most 200. On GitLab.com, the users must be members of the top-level group, or of the organization when `organizationId` is given. |  |

### `spendProfileMembersAdd` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addedMembers` | [`[GitlabSubscriptionSpendProfileMember!]`](objects.md#gitlabsubscriptionspendprofilemember) | Users added to the spend profile, including moved users. Null if the request failed. |
| `alreadyMembers` | [`[GitlabSubscriptionSpendProfileMember!]`](objects.md#gitlabsubscriptionspendprofilemember) | Users already in the spend profile. Null if the request failed. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `memberErrors` | [`[GitlabSubscriptionSpendProfileMemberError!]!`](objects.md#gitlabsubscriptionspendprofilemembererror) | Users who could not be added, and why. When not empty, no user was added. |
| `movedMembers` | [`[GitlabSubscriptionSpendProfileMovedMember!]`](objects.md#gitlabsubscriptionspendprofilemovedmember) | Users moved from another spend profile, with the spend profile each came from. Null if the request failed. |
| `spendProfile` | [`GitlabSubscriptionSpendProfile`](objects.md#gitlabsubscriptionspendprofile) | Spend profile after the mutation. |

## `spendProfileMembersRemove`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Removes users from a spend profile. Removed users count against the default spend profile, if there is one. The users do not need to exist or be members of the top-level group, so users who left can be removed. When `errors` is not empty, no user was removed. Available only when the `spend_profiles_graphql_api` feature flag is enabled. When disabled, returns a resource not available error.

**Input type:** `SpendProfileMembersRemoveInput`

### `spendProfileMembersRemove` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`String!`](scalars.md#string) | ID of the spend profile. |
| `namespacePath` | [`String`](scalars.md#string) | Path of the top-level group. Required on GitLab.com unless `organizationId` is given. Omit on GitLab Self-Managed and GitLab Dedicated. |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Global ID of the organization. GitLab.com only. |
| `userIds` | [`[UserID!]!`](scalars.md#userid) | Global IDs of the users to remove, at most 500. |

### `spendProfileMembersRemove` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `notMembers` | [`[GitlabSubscriptionSpendProfileMember!]`](objects.md#gitlabsubscriptionspendprofilemember) | Users not in the spend profile. The default spend profile has no members, so every user given for it is listed here. Null if the request failed. |
| `removedMembers` | [`[GitlabSubscriptionSpendProfileMember!]`](objects.md#gitlabsubscriptionspendprofilemember) | Users removed from the spend profile. Null if the request failed. |
| `spendProfile` | [`GitlabSubscriptionSpendProfile`](objects.md#gitlabsubscriptionspendprofile) | Spend profile after the mutation. |

## `spendProfileUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Updates a spend profile, including the default one. Arguments that are not passed are left unchanged. Available only when the `spend_profiles_graphql_api` feature flag is enabled. When disabled, returns a `spend_profiles_graphql_api feature flag is disabled` error.

**Input type:** `SpendProfileUpdateInput`

### `spendProfileUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`String!`](scalars.md#string) | ID of the spend profile. |
| `name` | [`String`](scalars.md#string) | Name of the spend profile. Must be unique in the subscription or instance. |
| `namespacePath` | [`String`](scalars.md#string) | Path of the top-level group. Required on GitLab.com unless `organizationId` is given. Omit on GitLab Self-Managed and GitLab Dedicated. |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Global ID of the organization. GitLab.com only. |
| `sharedCap` | [`Float`](scalars.md#float) | Cap on the credits the members of the spend profile use together. Pass null to clear the cap, allowed only when `sharedCapEnabled` is false. |
| `sharedCapEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether the shared cap is enabled. |

### `spendProfileUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `spendProfile` | [`GitlabSubscriptionSpendProfile`](objects.md#gitlabsubscriptionspendprofile) | Spend profile after the mutation. |

## `starProject`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.7.

**Input type:** `StarProjectInput`

### `starProject` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Full path of the project to star or unstar. |
| `starred` | [`Boolean!`](scalars.md#boolean) | Indicates whether to star or unstar the project. |

### `starProject` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `count` | [`String!`](scalars.md#string) | Number of stars for the project. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `startVulnerabilityWorkflow`

Creates and starts a vulnerability workflow execution.

**Input type:** `StartVulnerabilityWorkflowInput`

### `startVulnerabilityWorkflow` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `findingUuids` | [`[String!]`](scalars.md#string) | Finding UUIDs to process, up to 1000. If omitted, all project findings are processed. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | Global ID of the project. |
| `severities` | [`[VulnerabilitySeverity!]`](enums.md#vulnerabilityseverity) | Severities to process. If omitted, all severities are processed. |
| `workflow` | [`VulnerabilityDuoWorkflow!`](enums.md#vulnerabilityduoworkflow) | Workflow to execute. |

### `startVulnerabilityWorkflow` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errorReason` | [`VulnerabilityWorkflowErrorReason`](enums.md#vulnerabilityworkflowerrorreason) | Machine-readable reason for the mutation error. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `execution` | [`VulnerabilityWorkflowExecution`](objects.md#vulnerabilityworkflowexecution) | Workflow execution. |

## `tagCreate`

Creates a tag in a project repository.
Rate limited per project by the `tags_create_limit` application setting.

**Input type:** `TagCreateInput`

### `tagCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `message` | [`String`](scalars.md#string) | Tagging message. | `""` |
| `name` | [`String!`](scalars.md#string) | Name of the tag. |  |
| `projectPath` | [`ID!`](scalars.md#id) | Project full path the branch is associated with. |  |
| `ref` | [`String!`](scalars.md#string) | Tag name or commit SHA to create tag from. |  |

### `tagCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `tag` | [`Tag`](objects.md#tag) | Tag after mutation. |

## `tagDelete`

**Input type:** `TagDeleteInput`

### `tagDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the tag. |
| `projectPath` | [`ID!`](scalars.md#id) | Project full path the branch is associated with. |

### `tagDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `tag` | [`Tag`](objects.md#tag) | Tag after mutation. |

## `terraformStateDelete`

**Input type:** `TerraformStateDeleteInput`

### `terraformStateDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TerraformStateID!`](scalars.md#terraformstateid) | Global ID of the Terraform state. |

### `terraformStateDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `terraformStateDeletePermanently`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Permanently deletes a Terraform state that is already marked for deletion.

**Input type:** `TerraformStateDeletePermanentlyInput`

### `terraformStateDeletePermanently` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TerraformStateID!`](scalars.md#terraformstateid) | Global ID of the Terraform state. |

### `terraformStateDeletePermanently` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `terraformStateLock`

**Input type:** `TerraformStateLockInput`

### `terraformStateLock` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TerraformStateID!`](scalars.md#terraformstateid) | Global ID of the Terraform state. |

### `terraformStateLock` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `terraformStateRestore`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

Restores a soft-deleted Terraform state. The state is not restored when terraform_state_delayed_deletion is disabled.

**Input type:** `TerraformStateRestoreInput`

### `terraformStateRestore` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TerraformStateID!`](scalars.md#terraformstateid) | Global ID of the Terraform state. |

### `terraformStateRestore` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during restore. |
| `terraformState` | [`TerraformState`](objects.md#terraformstate) | Terraform state after restore. |

## `terraformStateUnlock`

**Input type:** `TerraformStateUnlockInput`

### `terraformStateUnlock` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TerraformStateID!`](scalars.md#terraformstateid) | Global ID of the Terraform state. |

### `terraformStateUnlock` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `timelineEventCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.6.

**Input type:** `TimelineEventCreateInput`

### `timelineEventCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `incidentId` | [`IssueID!`](scalars.md#issueid) | Incident ID of the timeline event. |
| `note` | [`String!`](scalars.md#string) | Text note of the timeline event. |
| `occurredAt` | [`Time!`](scalars.md#time) | Timestamp of when the event occurred. |
| `timelineEventTagNames` | [`[String!]`](scalars.md#string) | Tags for the incident timeline event. |

### `timelineEventCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `timelineEvent` | [`TimelineEventType`](objects.md#timelineeventtype) | Timeline event. |

## `timelineEventDestroy`

**Input type:** `TimelineEventDestroyInput`

### `timelineEventDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IncidentManagementTimelineEventID!`](scalars.md#incidentmanagementtimelineeventid) | Timeline event ID to remove. |

### `timelineEventDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `timelineEvent` | [`TimelineEventType`](objects.md#timelineeventtype) | Timeline event. |

## `timelineEventPromoteFromNote`

**Input type:** `TimelineEventPromoteFromNoteInput`

### `timelineEventPromoteFromNote` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `noteId` | [`NoteID!`](scalars.md#noteid) | Note ID from which the timeline event promoted. |

### `timelineEventPromoteFromNote` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `timelineEvent` | [`TimelineEventType`](objects.md#timelineeventtype) | Timeline event. |

## `timelineEventTagCreate`

**Input type:** `TimelineEventTagCreateInput`

### `timelineEventTagCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Name of the tag. |
| `projectPath` | [`ID!`](scalars.md#id) | Project to create the timeline event tag in. |

### `timelineEventTagCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `timelineEventTag` | [`TimelineEventTagType`](objects.md#timelineeventtagtype) | Timeline event tag. |

## `timelineEventUpdate`

**Input type:** `TimelineEventUpdateInput`

### `timelineEventUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`IncidentManagementTimelineEventID!`](scalars.md#incidentmanagementtimelineeventid) | ID of the timeline event to update. |
| `note` | [`String`](scalars.md#string) | Text note of the timeline event. |
| `occurredAt` | [`Time`](scalars.md#time) | Timestamp when the event occurred. |
| `timelineEventTagNames` | [`[String!]`](scalars.md#string) | Tags for the incident timeline event. |

### `timelineEventUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `timelineEvent` | [`TimelineEventType`](objects.md#timelineeventtype) | Timeline event. |

## `timelogCategoryCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

**Input type:** `TimelogCategoryCreateInput`

### `timelogCategoryCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the timelog category. |
| `name` | [`String!`](scalars.md#string) | Name of the timelog category. |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | Namespace for the timelog category. |

### `timelogCategoryCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `timelogCategory` | [`TimeTrackingTimelogCategory`](objects.md#timetrackingtimelogcategory) | Timelog category created. |

## `timelogCreate`

**Input type:** `TimelogCreateInput`

### `timelogCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `issuableId` | [`IssuableID!`](scalars.md#issuableid) | Global ID of the issuable (Issue, WorkItem or MergeRequest). |
| `spentAt` | [`Time`](scalars.md#time) | Timestamp of when the time was spent. If empty, defaults to current time. |
| `summary` | [`String!`](scalars.md#string) | Summary of time spent. |
| `timeSpent` | [`String!`](scalars.md#string) | Amount of time spent. |

### `timelogCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `timelog` | [`Timelog`](objects.md#timelog) | Timelog. |

## `timelogDelete`

**Input type:** `TimelogDeleteInput`

### `timelogDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TimelogID!`](scalars.md#timelogid) | Global ID of the timelog. |

### `timelogDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `timelog` | [`Timelog`](objects.md#timelog) | Timelog. |

## `todoCreate`

**Input type:** `TodoCreateInput`

### `todoCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `noteId` | [`NoteID`](scalars.md#noteid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Global ID of a comment on the target to associate with the to-do item. |
| `targetId` | [`TodoableID!`](scalars.md#todoableid) | Global ID of the to-do item's parent. Issues, merge requests, designs, and epics are supported. |

### `todoCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `todo` | [`Todo`](objects.md#todo) | To-do item created. |

## `todoDeleteAllDone`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.

**Input type:** `TodoDeleteAllDoneInput`

### `todoDeleteAllDone` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `updatedBefore` | [`Time`](scalars.md#time) | To-do items marked as done before the timestamp will be deleted. |

### `todoDeleteAllDone` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `todoDeleteMany`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.

**Input type:** `TodoDeleteManyInput`

### `todoDeleteMany` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[TodoID!]!`](scalars.md#todoid) | Global IDs of the to-do items to process (a maximum of 100 is supported at once). |

### `todoDeleteMany` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `todoMarkDone`

**Input type:** `TodoMarkDoneInput`

### `todoMarkDone` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TodoID!`](scalars.md#todoid) | Global ID of the to-do item to mark as done. |

### `todoMarkDone` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `todo` | [`Todo!`](objects.md#todo) | Requested to-do item. |

## `todoResolveMany`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `TodoResolveManyInput`

### `todoResolveMany` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[TodoID!]!`](scalars.md#todoid) | Global IDs of the to-do items to process (a maximum of 100 is supported at once). |

### `todoResolveMany` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `todos` | [`[Todo!]!`](objects.md#todo) | Resolved to-do items. |

## `todoRestore`

**Input type:** `TodoRestoreInput`

### `todoRestore` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TodoID!`](scalars.md#todoid) | Global ID of the to-do item to restore. |

### `todoRestore` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `todo` | [`Todo!`](objects.md#todo) | Requested to-do item. |

## `todoRestoreMany`

**Input type:** `TodoRestoreManyInput`

### `todoRestoreMany` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[TodoID!]!`](scalars.md#todoid) | Global IDs of the to-do items to process (a maximum of 100 is supported at once). |

### `todoRestoreMany` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `todos` | [`[Todo!]!`](objects.md#todo) | Restored to-do items. |

## `todoSnooze`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.4.

**Input type:** `TodoSnoozeInput`

### `todoSnooze` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TodoID!`](scalars.md#todoid) | Global ID of the to-do item to be snoozed. |
| `snoozeUntil` | [`Time!`](scalars.md#time) | Time until which the todo should be snoozed. |

### `todoSnooze` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `todo` | [`Todo!`](objects.md#todo) | Requested to-do item. |

## `todoSnoozeMany`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `TodoSnoozeManyInput`

### `todoSnoozeMany` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[TodoID!]!`](scalars.md#todoid) | Global IDs of the to-do items to process (a maximum of 100 is supported at once). |
| `snoozeUntil` | [`Time!`](scalars.md#time) | Time until which the todos should be snoozed. |

### `todoSnoozeMany` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `todos` | [`[Todo!]!`](objects.md#todo) | Snoozed to-do items. |

## `todoUnSnooze`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.4.

**Input type:** `TodoUnSnoozeInput`

### `todoUnSnooze` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`TodoID!`](scalars.md#todoid) | Global ID of the to-do item to be snoozed. |

### `todoUnSnooze` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `todo` | [`Todo!`](objects.md#todo) | Requested to-do item. |

## `todoUnsnoozeMany`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `TodoUnsnoozeManyInput`

### `todoUnsnoozeMany` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[TodoID!]!`](scalars.md#todoid) | Global IDs of the to-do items to process (a maximum of 100 is supported at once). |

### `todoUnsnoozeMany` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `todos` | [`[Todo!]!`](objects.md#todo) | Unsnoozed to-do items. |

## `todosMarkAllDone`

**Input type:** `TodosMarkAllDoneInput`

### `todosMarkAllDone` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `action` | [`[TodoActionEnum!]`](enums.md#todoactionenum) | Action to be filtered. |
| `authorId` | [`[ID!]`](scalars.md#id) | ID of an author. |
| `groupId` | [`[ID!]`](scalars.md#id) | ID of a group. |
| `projectId` | [`[ID!]`](scalars.md#id) | ID of a project. |
| `targetId` | [`TodoableID`](scalars.md#todoableid) | Global ID of the to-do item's parent. Issues, merge requests, designs, and epics are supported. If argument is omitted, all pending to-do items of the current user are marked as done. |
| `type` | [`[TodoTargetEnum!]`](enums.md#todotargetenum) | Type of the todo. |

### `todosMarkAllDone` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `todos` | [`[Todo!]!`](objects.md#todo) | Updated to-do items. |

## `unlinkProjectComplianceViolationIssue`

**Input type:** `UnlinkProjectComplianceViolationIssueInput`

### `unlinkProjectComplianceViolationIssue` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `issueIid` | [`String!`](scalars.md#string) | IID of the issue to be unlinked. |
| `projectPath` | [`ID!`](scalars.md#id) | Full path of the project the issue belongs to. |
| `violationId` | [`ComplianceManagementProjectsComplianceViolationID!`](scalars.md#compliancemanagementprojectscomplianceviolationid) | Global ID of the project compliance violation. |

### `unlinkProjectComplianceViolationIssue` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `violation` | [`ProjectComplianceViolation`](objects.md#projectcomplianceviolation) | Updated project compliance violation. |

## `updateAiToolRule`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.1.

Updates the permission settings for an AI tool rule.

**Input type:** `UpdateAiToolRuleInput`

### `updateAiToolRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `backgroundAccess` | [`AiBackgroundToolPermission`](enums.md#aibackgroundtoolpermission) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.Permission mode for the background-flow surface. |
| `externalSurfaceAccess` | [`AiToolPermission`](enums.md#aitoolpermission) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Permission mode for External surfaces for GitLab Duo, such as GitLab Duo in Slack. Rejected when the `duo_tool_governance_messaging_surface` feature flag is disabled. |
| `fullPath` | [`ID!`](scalars.md#id) | Full path of the root namespace to update the tool rule for. |
| `localAccess` | [`AiToolPermission`](enums.md#aitoolpermission) | Permission mode for local or IDE surface. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project to update the tool rule for. When provided, creates a project-level rule that can only be stricter than the namespace rule. |
| `toolId` | [`String!`](scalars.md#string) | Tool name string identifying the tool to update. For example, "create_issue". |
| `unsetAccessTypes` | [`[AiToolAccessType!]`](enums.md#aitoolaccesstype) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.Access types to clear so they fall back to their defaults. The rule is deleted when every access type is unset. |
| `webAccess` | [`AiToolPermission`](enums.md#aitoolpermission) | Permission mode for web surface. |

### `updateAiToolRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `toolRule` | [`AiToolRule`](objects.md#aitoolrule) | Updated tool rule after mutation. |

## `updateAlertStatus`

**Input type:** `UpdateAlertStatusInput`

### `updateAlertStatus` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `iid` | [`String!`](scalars.md#string) | IID of the alert to mutate. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the alert to mutate is in. |
| `status` | [`AlertManagementStatus!`](enums.md#alertmanagementstatus) | Status to set the alert. |

### `updateAlertStatus` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `alert` | [`AlertManagementAlert`](objects.md#alertmanagementalert) | Alert after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue created after mutation. |
| `todo` | [`Todo`](objects.md#todo) | To-do item after mutation. |

## `updateBoard`

**Input type:** `UpdateBoardInput`

### `updateBoard` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeId` | [`UserID`](scalars.md#userid) | ID of user to be assigned to the board. |
| `hideBacklogList` | [`Boolean`](scalars.md#boolean) | Whether or not backlog list is hidden. |
| `hideClosedList` | [`Boolean`](scalars.md#boolean) | Whether or not closed list is hidden. |
| `id` | [`BoardID!`](scalars.md#boardid) | Board global ID. |
| `iterationCadenceId` | [`IterationsCadenceID`](scalars.md#iterationscadenceid) | ID of iteration cadence to be assigned to the board. |
| `iterationId` | [`IterationID`](scalars.md#iterationid) | ID of iteration to be assigned to the board. |
| `labelIds` | [`[LabelID!]`](scalars.md#labelid) | IDs of labels to be added to the board. |
| `labels` | [`[String!]`](scalars.md#string) | Labels of the issue. |
| `milestoneId` | [`MilestoneID`](scalars.md#milestoneid) | ID of milestone to be assigned to the board. |
| `name` | [`String`](scalars.md#string) | Board name. |
| `weight` | [`Int`](scalars.md#int) | Weight value to be assigned to the board. |

### `updateBoard` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `board` | [`Board`](objects.md#board) | Board after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateBoardEpicUserPreferences`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `UpdateBoardEpicUserPreferencesInput`

### `updateBoardEpicUserPreferences` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `boardId` | [`BoardID!`](scalars.md#boardid) | Board global ID. |
| `collapsed` | [`Boolean!`](scalars.md#boolean) | Whether the epic should be collapsed in the board. |
| `epicId` | [`EpicID!`](scalars.md#epicid) | ID of an epic to set preferences for. |

### `updateBoardEpicUserPreferences` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epicUserPreferences` | [`BoardEpicUserPreferences`](objects.md#boardepicuserpreferences) | User preferences for the epic in the board after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateBoardList`

**Input type:** `UpdateBoardListInput`

### `updateBoardList` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `collapsed` | [`Boolean`](scalars.md#boolean) | Indicates if the list is collapsed for the user. |
| `listId` | [`ListID!`](scalars.md#listid) | Global ID of the list. |
| `position` | [`Int`](scalars.md#int) | Position of list within the board. |

### `updateBoardList` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `list` | [`BoardList`](objects.md#boardlist) | Mutated list. |

## `updateComplianceFramework`

**Input type:** `UpdateComplianceFrameworkInput`

### `updateComplianceFramework` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ComplianceManagementFrameworkID!`](scalars.md#compliancemanagementframeworkid) | Global ID of the compliance framework to update. |
| `params` | [`ComplianceFrameworkInput!`](input_objects.md#complianceframeworkinput) | Parameters to update the compliance framework with. |

### `updateComplianceFramework` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `complianceFramework` | [`ComplianceFramework`](objects.md#complianceframework) | Compliance framework after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateComplianceRequirement`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.7.

**Input type:** `UpdateComplianceRequirementInput`

### `updateComplianceRequirement` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `controls` | [`[ComplianceRequirementsControlInput!]`](input_objects.md#compliancerequirementscontrolinput) | Controls to add or update to the compliance requirement. |
| `id` | [`ComplianceManagementComplianceFrameworkComplianceRequirementID!`](scalars.md#compliancemanagementcomplianceframeworkcompliancerequirementid) | Global ID of the compliance requirement to update. |
| `params` | [`ComplianceRequirementInput!`](input_objects.md#compliancerequirementinput) | Parameters to update the compliance requirement with. |

### `updateComplianceRequirement` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `requirement` | [`ComplianceRequirement`](objects.md#compliancerequirement) | Compliance requirement after updation. |

## `updateComplianceRequirementsControl`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `UpdateComplianceRequirementsControlInput`

### `updateComplianceRequirementsControl` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ComplianceManagementComplianceFrameworkComplianceRequirementsControlID!`](scalars.md#compliancemanagementcomplianceframeworkcompliancerequirementscontrolid) | Global ID of the compliance requirement control to update. |
| `params` | [`ComplianceRequirementsControlInput!`](input_objects.md#compliancerequirementscontrolinput) | Parameters to update the compliance requirement control with. |

### `updateComplianceRequirementsControl` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `requirementsControl` | [`ComplianceRequirementsControl`](objects.md#compliancerequirementscontrol) | Compliance requirement control after updation. |

## `updateContainerExpirationPolicy`

**Input type:** `UpdateContainerExpirationPolicyInput`

### `updateContainerExpirationPolicy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `cadence` | [`ContainerExpirationPolicyCadenceEnum`](enums.md#containerexpirationpolicycadenceenum) | Schedule of the container expiration policy. |
| `enabled` | [`Boolean`](scalars.md#boolean) | Indicates whether the container expiration policy is enabled. |
| `keepN` | [`ContainerExpirationPolicyKeepEnum`](enums.md#containerexpirationpolicykeepenum) | Number of tags to retain. |
| `nameRegex` | [`UntrustedRegexp`](scalars.md#untrustedregexp) | Tags with names matching the regex pattern will expire. |
| `nameRegexKeep` | [`UntrustedRegexp`](scalars.md#untrustedregexp) | Tags with names matching the regex pattern will be preserved. |
| `olderThan` | [`ContainerExpirationPolicyOlderThanEnum`](enums.md#containerexpirationpolicyolderthanenum) | Tags older than the given age will expire. |
| `projectPath` | [`ID!`](scalars.md#id) | Project path where the container expiration policy is located. |

### `updateContainerExpirationPolicy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `containerExpirationPolicy` | [`ContainerExpirationPolicy`](objects.md#containerexpirationpolicy) | Deprecated in GitLab 17.5. Use `container_tags_expiration_policy`. |
| `containerTagsExpirationPolicy` | [`ContainerTagsExpirationPolicy`](objects.md#containertagsexpirationpolicy) | Container tags expiration policy after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateContainerProtectionRepositoryRule`

Updates a container repository protection rule that controls who can modify container images based on user roles.

**Input type:** `UpdateContainerProtectionRepositoryRuleInput`

### `updateContainerProtectionRepositoryRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ContainerRegistryProtectionRuleID!`](scalars.md#containerregistryprotectionruleid) | Global ID of the container repository protection rule to be updated. |
| `minimumAccessLevelForDelete` | [`ContainerProtectionRepositoryRuleAccessLevel`](enums.md#containerprotectionrepositoryruleaccesslevel) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.Minimum GitLab access level required to delete container images from the container repository. Valid values include `MAINTAINER`, `OWNER`, or `ADMIN`. If the value is `nil`, the default minimum access level is `DEVELOPER`. Valid only when feature flag `container_registry_protected_containers_delete` is enabled. |
| `minimumAccessLevelForPush` | [`ContainerProtectionRepositoryRuleAccessLevel`](enums.md#containerprotectionrepositoryruleaccesslevel) | Minimum GitLab access level required to push container images to the container repository. Valid values include `MAINTAINER`, `OWNER`, or `ADMIN`. If the value is `nil`, the default minimum access level is `DEVELOPER`. |
| `repositoryPathPattern` | [`String`](scalars.md#string) | Container repository path pattern protected by the protection rule. Must start with the project's full path. For example: `my-project/*-prod-*`. Wildcard character `*` is allowed anywhere after the project's full path. |

### `updateContainerProtectionRepositoryRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `containerProtectionRepositoryRule` | [`ContainerProtectionRepositoryRule`](objects.md#containerprotectionrepositoryrule) | Container repository protection rule after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateContainerProtectionTagRule`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.8.

Updates a protection rule that controls which user roles can modify container image tags matching a specified pattern.

**Input type:** `UpdateContainerProtectionTagRuleInput`

### `updateContainerProtectionTagRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ContainerRegistryProtectionTagRuleID!`](scalars.md#containerregistryprotectiontagruleid) | Global ID of the tag protection rule to update. |
| `minimumAccessLevelForDelete` | [`ContainerProtectionTagRuleAccessLevel`](enums.md#containerprotectiontagruleaccesslevel) | Minimum GitLab access level required to delete container image tags from the container repository. Valid values include `MAINTAINER`, `OWNER`, or `ADMIN`. If the value is `nil`, no access level can delete tags. |
| `minimumAccessLevelForPush` | [`ContainerProtectionTagRuleAccessLevel`](enums.md#containerprotectiontagruleaccesslevel) | Minimum GitLab access level required to push container image tags to the container repository. Valid values include `MAINTAINER`, `OWNER`, or `ADMIN`. If the value is `nil`, no access level can push tags. |
| `tagNamePattern` | [`String`](scalars.md#string) | The pattern that matches container image tags to protect. For example, `v1.*`. Wildcard character `*` allowed. |

### `updateContainerProtectionTagRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `containerProtectionTagRule` | [`ContainerProtectionTagRule`](objects.md#containerprotectiontagrule) | Protection rule for container image tags after creation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateCustomDashboard`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

Updates a custom dashboard.

**Input type:** `UpdateCustomDashboardInput`

### `updateCustomDashboard` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `config` | [`JSON`](scalars.md#json) | Dashboard config, validated against the analytics dashboard JSON schema. |
| `description` | [`String`](scalars.md#string) | Deprecated in GitLab 19.6. Use `config.description`. |
| `id` | [`AnalyticsCustomDashboardsDashboardID!`](scalars.md#analyticscustomdashboardsdashboardid) | Global ID of the dashboard to update. |
| `name` | [`String`](scalars.md#string) | Deprecated in GitLab 19.6. Use `config.title`. |

### `updateCustomDashboard` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dashboard` | [`CustomDashboard`](objects.md#customdashboard) | Updated dashboard. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during update. |

## `updateDependencyProxyImageTtlGroupPolicy`

These settings can be adjusted only by the group Owner.

**Input type:** `UpdateDependencyProxyImageTtlGroupPolicyInput`

### `updateDependencyProxyImageTtlGroupPolicy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enabled` | [`Boolean`](scalars.md#boolean) | Indicates whether the policy is enabled or disabled. |
| `groupPath` | [`ID!`](scalars.md#id) | Group path for the group dependency proxy image TTL policy. |
| `ttl` | [`Int`](scalars.md#int) | Number of days to retain a cached image file. |

### `updateDependencyProxyImageTtlGroupPolicy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dependencyProxyImageTtlPolicy` | [`DependencyProxyImageTtlGroupPolicy`](objects.md#dependencyproxyimagettlgrouppolicy) | Group image TTL policy after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateDependencyProxyPackagesSettings`

Updates or creates dependency proxy for packages settings.
Requires the packages and dependency proxy to be enabled in the config.
Requires the packages feature to be enabled at the project level.

**Input type:** `UpdateDependencyProxyPackagesSettingsInput`

### `updateDependencyProxyPackagesSettings` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enabled` | [`Boolean`](scalars.md#boolean) | Indicates whether the dependency proxy for packages is enabled for the project. |
| `mavenExternalRegistryPassword` | [`String`](scalars.md#string) | Password for the external Maven packages registry. Introduced in 16.5: This feature is an Experiment. It can be changed or removed at any time. |
| `mavenExternalRegistryUrl` | [`String`](scalars.md#string) | URL for the external Maven packages registry. |
| `mavenExternalRegistryUsername` | [`String`](scalars.md#string) | Username for the external Maven packages registry. |
| `projectPath` | [`ID!`](scalars.md#id) | Project path for the dependency proxy for packages settings. |

### `updateDependencyProxyPackagesSettings` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dependencyProxyPackagesSetting` | [`DependencyProxyPackagesSetting`](objects.md#dependencyproxypackagessetting) | Dependency proxy for packages settings after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateDependencyProxySettings`

These settings can be adjusted only by the group Owner.

**Input type:** `UpdateDependencyProxySettingsInput`

### `updateDependencyProxySettings` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enabled` | [`Boolean`](scalars.md#boolean) | Indicates whether the policy is enabled or disabled. |
| `groupPath` | [`ID!`](scalars.md#id) | Group path for the group dependency proxy. |
| `identity` | [`String`](scalars.md#string) | Identity credential used to authenticate with Docker Hub when pulling images. Can be a username (for password or personal access token (PAT)) or organization name (for organization access token (OAT)). |
| `secret` | [`String`](scalars.md#string) | Secret credential used to authenticate with Docker Hub when pulling images. Can be a password, personal access token (PAT), or organization access token (OAT). |

### `updateDependencyProxySettings` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dependencyProxySetting` | [`DependencyProxySetting`](objects.md#dependencyproxysetting) | Group dependency proxy settings after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateDuoWorkflowAgentPrivileges`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

**Input type:** `UpdateDuoWorkflowAgentPrivilegesInput`

### `updateDuoWorkflowAgentPrivileges` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `agentPrivileges` | [`[Int!]`](scalars.md#int) | Replaces the set of actions the agent is allowed to perform. |
| `preApprovedAgentPrivileges` | [`[Int!]`](scalars.md#int) | Replaces the set of actions the agent can perform without asking for approval. |
| `workflowId` | [`AiDuoWorkflowsWorkflowID!`](scalars.md#aiduoworkflowsworkflowid) | Global ID of the workflow to update. |

### `updateDuoWorkflowAgentPrivileges` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during update. |
| `workflow` | [`DuoWorkflow`](objects.md#duoworkflow) | Updated workflow. |

## `updateDuoWorkflowToolCallApprovals`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

**Input type:** `UpdateDuoWorkflowToolCallApprovalsInput`

### `updateDuoWorkflowToolCallApprovals` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `approvalSource` | [`DuoWorkflowToolCallApprovalSource`](enums.md#duoworkflowtoolcallapprovalsource) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.Source of the approval decision, for audit purposes. |
| `pattern` | [`String`](scalars.md#string) | Glob pattern to approve for matching tool call arguments. |
| `toolCallArgs` | [`JSON`](scalars.md#json) | Arguments for the tool call as a JSON-encoded string. |
| `toolName` | [`String!`](scalars.md#string) | Name of the tool to approve. |
| `workflowId` | [`AiDuoWorkflowsWorkflowID!`](scalars.md#aiduoworkflowsworkflowid) | Global ID of the workflow to update. |

### `updateDuoWorkflowToolCallApprovals` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during update. |
| `workflow` | [`DuoWorkflow`](objects.md#duoworkflow) | Updated workflow with new tool approvals. |

## `updateDuoWorkflowWebSearch`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

**Input type:** `UpdateDuoWorkflowWebSearchInput`

### `updateDuoWorkflowWebSearch` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `webSearchEnabled` | [`Boolean!`](scalars.md#boolean) | Whether web search should be enabled for the session. |
| `workflowId` | [`AiDuoWorkflowsWorkflowID!`](scalars.md#aiduoworkflowsworkflowid) | Global ID of the workflow to update. |

### `updateDuoWorkflowWebSearch` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during update. |
| `workflow` | [`DuoWorkflow`](objects.md#duoworkflow) | Updated workflow. |

## `updateEpic`

Deprecated in GitLab 17.5. Replaced by `WorkItem` type. For more information, see [migration guide](https://docs.gitlab.com/api/graphql/epic_work_items_api_migration_guide/).

**Input type:** `UpdateEpicInput`

### `updateEpic` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addLabelIds` | [`[ID!]`](scalars.md#id) | IDs of labels to be added to the epic. |
| `addLabels` | [`[String!]`](scalars.md#string) | Array of labels to be added to the epic. |
| `color` | [`Color`](scalars.md#color) | Color of the epic. |
| `confidential` | [`Boolean`](scalars.md#boolean) | Indicates if the epic is confidential. |
| `description` | [`String`](scalars.md#string) | Description of the epic. |
| `dueDateFixed` | [`String`](scalars.md#string) | End date of the epic. |
| `dueDateIsFixed` | [`Boolean`](scalars.md#boolean) | Indicates end date should be sourced from due_date_fixed field not the issue milestones. |
| `groupPath` | [`ID!`](scalars.md#id) | Group the epic to mutate is in. |
| `iid` | [`ID!`](scalars.md#id) | IID of the epic to mutate. |
| `removeLabelIds` | [`[ID!]`](scalars.md#id) | IDs of labels to be removed from the epic. |
| `removeLabels` | [`[String!]`](scalars.md#string) | Array of labels to be removed from the epic. |
| `startDateFixed` | [`String`](scalars.md#string) | Start date of the epic. |
| `startDateIsFixed` | [`Boolean`](scalars.md#boolean) | Indicates start date should be sourced from start_date_fixed field not the issue milestones. |
| `stateEvent` | [`EpicStateEvent`](enums.md#epicstateevent) | State event for the epic. |
| `title` | [`String`](scalars.md#string) | Title of the epic. |

### `updateEpic` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `epic` | [`Epic`](objects.md#epic) | Epic after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateEpicBoardList`

Deprecated in GitLab 17.5. Replaced by WorkItem type.

**Input type:** `UpdateEpicBoardListInput`

### `updateEpicBoardList` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `collapsed` | [`Boolean`](scalars.md#boolean) | Indicates if the list is collapsed for the user. |
| `listId` | [`BoardsEpicListID!`](scalars.md#boardsepiclistid) | Global ID of the epic list. |
| `position` | [`Int`](scalars.md#int) | Position of list within the board. |

### `updateEpicBoardList` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `list` | [`EpicList`](objects.md#epiclist) | Mutated epic list. |

## `updateImageDiffNote`

Updates a DiffNote on an image (a `Note` where the `position.positionType` is `"image"`).
If the body of the Note contains only quick actions,
the Note will be destroyed during an update, and no Note will be
returned.

**Input type:** `UpdateImageDiffNoteInput`

### `updateImageDiffNote` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `body` | [`String`](scalars.md#string) | Content of the note. |
| `id` | [`NoteID!`](scalars.md#noteid) | Global ID of the note to update. |
| `position` | [`UpdateDiffImagePositionInput`](input_objects.md#updatediffimagepositioninput) | Position of the note on a diff. |

### `updateImageDiffNote` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `note` | [`Note`](objects.md#note) | Note after mutation. |
| `quickActionsStatus` | [`QuickActionsStatus`](objects.md#quickactionsstatus) | Status of quick actions after mutation. |

## `updateIssue`

**Input type:** `UpdateIssueInput`

### `updateIssue` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addLabelIds` | [`[ID!]`](scalars.md#id) | IDs of labels to be added to the issue. |
| `confidential` | [`Boolean`](scalars.md#boolean) | Indicates the issue is confidential. |
| `description` | [`String`](scalars.md#string) | Description of the issue. |
| `dueDate` | [`ISO8601Date`](scalars.md#iso8601date) | Due date of the issue. |
| `epicId` | [`EpicID`](scalars.md#epicid) | Deprecated in GitLab 17.5. This will be replaced by WorkItem hierarchyWidget. |
| `healthStatus` | [`HealthStatus`](enums.md#healthstatus) | Desired health status. |
| `iid` | [`String!`](scalars.md#string) | IID of the issue to mutate. |
| `labelIds` | [`[ID!]`](scalars.md#id) | IDs of labels to be set. Replaces existing issue labels. |
| `lockVersion` | [`Int`](scalars.md#int) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Value of `lockVersion` when the object was last read. If its title or description changed after that, updates that change the title or description fail and return the current object. If omitted, no check is performed. |
| `locked` | [`Boolean`](scalars.md#boolean) | Indicates discussion is locked on the issue. |
| `milestoneId` | [`ID`](scalars.md#id) | ID of the milestone to assign to the issue. Accepts either a global ID, for example `"gid://gitlab/Milestone/42"`, or a numeric ID, for example `"42"`. On update milestone will be removed if set to null. |
| `projectPath` | [`ID!`](scalars.md#id) | Project the issue to mutate is in. |
| `removeLabelIds` | [`[ID!]`](scalars.md#id) | IDs of labels to be removed from the issue. |
| `stateEvent` | [`IssueStateEvent`](enums.md#issuestateevent) | Close or reopen an issue. |
| `timeEstimate` | [`String`](scalars.md#string) | Estimated time to complete the issue. Use `null` or `0` to remove the current estimate. |
| `title` | [`String`](scalars.md#string) | Title of the issue. |
| `type` | [`IssueType`](enums.md#issuetype) | Type of the issue. |
| `weight` | [`Int`](scalars.md#int) | Weight of the issue. |

### `updateIssue` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue after mutation. |

## `updateIteration`

**Input type:** `UpdateIterationInput`

### `updateIteration` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the iteration. |
| `dueDate` | [`String`](scalars.md#string) | End date of the iteration. |
| `groupPath` | [`ID!`](scalars.md#id) | Group of the iteration. |
| `id` | [`ID!`](scalars.md#id) | Global ID of the iteration. |
| `startDate` | [`String`](scalars.md#string) | Start date of the iteration. |
| `title` | [`String`](scalars.md#string) | Title of the iteration. |

### `updateIteration` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `iteration` | [`Iteration`](objects.md#iteration) | Updated iteration. |

## `updateNamespacePackageSettings`

These settings can be adjusted only by the group Owner.

**Input type:** `UpdateNamespacePackageSettingsInput`

### `updateNamespacePackageSettings` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `auditEventsEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether audit events are created when publishing or deleting a package in the namespace (Premium and Ultimate only). |
| `genericDuplicateExceptionRegex` | [`UntrustedRegexp`](scalars.md#untrustedregexp) | When generic_duplicates_allowed is false, you can publish duplicate packages with names or versions that match this regex. When generic_duplicates_allowed is true, duplicate packages with names or versions that match this regex are rejected. |
| `genericDuplicatesAllowed` | [`Boolean`](scalars.md#boolean) | Indicates whether duplicate generic packages are allowed for the namespace. |
| `lockMavenPackageRequestsForwarding` | [`Boolean`](scalars.md#boolean) | Indicates whether Maven package forwarding is locked for all descendent namespaces. |
| `lockNpmPackageRequestsForwarding` | [`Boolean`](scalars.md#boolean) | Indicates whether npm package forwarding is locked for all descendent namespaces. |
| `lockPypiPackageRequestsForwarding` | [`Boolean`](scalars.md#boolean) | Indicates whether PyPI package forwarding is locked for all descendent namespaces. |
| `lockRubygemsPackageRequestsForwarding` | [`Boolean`](scalars.md#boolean) | Indicates whether RubyGems package forwarding is locked for all descendent namespaces. |
| `mavenDuplicateExceptionRegex` | [`UntrustedRegexp`](scalars.md#untrustedregexp) | When maven_duplicates_allowed is false, you can publish duplicate packages with names or versions that match this regex. When maven_duplicates_allowed is true, duplicate packages with names or versions that match this regex are rejected. |
| `mavenDuplicatesAllowed` | [`Boolean`](scalars.md#boolean) | Indicates whether duplicate Maven packages are allowed for the namespace. |
| `mavenPackageRequestsForwarding` | [`Boolean`](scalars.md#boolean) | Indicates whether Maven package forwarding is allowed for the namespace. |
| `namespacePath` | [`ID!`](scalars.md#id) | Namespace path where the namespace package setting is located. |
| `npmPackageRequestsForwarding` | [`Boolean`](scalars.md#boolean) | Indicates whether npm package forwarding is allowed for the namespace. |
| `nugetDuplicateExceptionRegex` | [`UntrustedRegexp`](scalars.md#untrustedregexp) | When nuget_duplicates_allowed is false, you can publish duplicate packages with names or versions that match this regex. When nuget_duplicates_allowed is true, duplicate packages with names or versions that match this regex are rejected. |
| `nugetDuplicatesAllowed` | [`Boolean`](scalars.md#boolean) | Indicates whether duplicate NuGet packages are allowed for the namespace. |
| `nugetSymbolServerEnabled` | [`Boolean`](scalars.md#boolean) | Indicates whether the NuGet symbol server is enabled for the namespace. |
| `pypiPackageRequestsForwarding` | [`Boolean`](scalars.md#boolean) | Indicates whether PyPI package forwarding is allowed for the namespace. |
| `rubygemsDuplicateExceptionRegex` | [`UntrustedRegexp`](scalars.md#untrustedregexp) | When rubygems_duplicates_allowed is false, you can publish duplicate packages with names or versions that match this regex. When rubygems_duplicates_allowed is true, duplicate packages with names or versions that match this regex are rejected. |
| `rubygemsDuplicatesAllowed` | [`Boolean`](scalars.md#boolean) | Indicates whether duplicate RubyGems packages are allowed for the namespace. |
| `rubygemsPackageRequestsForwarding` | [`Boolean`](scalars.md#boolean) | Indicates whether RubyGems package forwarding is allowed for the namespace. |
| `terraformModuleDuplicateExceptionRegex` | [`UntrustedRegexp`](scalars.md#untrustedregexp) | When terraform_module_duplicates_allowed is false, you can publish duplicate packages with names that match this regex. When terraform_module_duplicates_allowed is true, duplicate packages with names that match this regex are rejected. |
| `terraformModuleDuplicatesAllowed` | [`Boolean`](scalars.md#boolean) | Indicates whether duplicate Terraform packages are allowed for the namespace. |

### `updateNamespacePackageSettings` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `packageSettings` | [`PackageSettings`](objects.md#packagesettings) | Namespace package setting after mutation. |

## `updateNote`

Updates a Note.
If the body of the Note contains only quick actions,
the Note will be destroyed during an update, and no Note will be
returned.

**Input type:** `UpdateNoteInput`

### `updateNote` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `body` | [`String`](scalars.md#string) | Content of the note. |
| `id` | [`NoteID!`](scalars.md#noteid) | Global ID of the note to update. |

### `updateNote` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `note` | [`Note`](objects.md#note) | Note after mutation. |
| `quickActionsStatus` | [`QuickActionsStatus`](objects.md#quickactionsstatus) | Status of quick actions after mutation. |

## `updatePackagesCleanupPolicy`

**Input type:** `UpdatePackagesCleanupPolicyInput`

### `updatePackagesCleanupPolicy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `deleteGenericPackagesNotDownloadedInDays` | [`Int`](scalars.md#int) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Number of days after which generic packages that have not been downloaded are deleted. `null` when disabled. The value is ignored unless the `packages_cleanup_delete_generic_not_downloaded` feature flag is enabled. |
| `keepNDuplicatedPackageFiles` | [`PackagesCleanupKeepDuplicatedPackageFilesEnum`](enums.md#packagescleanupkeepduplicatedpackagefilesenum) | Number of duplicated package files to retain. |
| `projectPath` | [`ID!`](scalars.md#id) | Project path where the packages cleanup policy is located. |

### `updatePackagesCleanupPolicy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `packagesCleanupPolicy` | [`PackagesCleanupPolicy`](objects.md#packagescleanuppolicy) | Packages cleanup policy after mutation. |

## `updatePackagesProtectionRule`

Updates a package protection rule to restrict access to project packages. You can prevent users without certain permissions from altering packages.

**Input type:** `UpdatePackagesProtectionRuleInput`

### `updatePackagesProtectionRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`PackagesProtectionRuleID!`](scalars.md#packagesprotectionruleid) | Global ID of the package protection rule to be updated. |
| `minimumAccessLevelForDelete` | [`PackagesProtectionRuleAccessLevelForDelete`](enums.md#packagesprotectionruleaccesslevelfordelete) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.Minimum GitLab access required to delete packages from the package registry. Valid values include `OWNER` or `ADMIN`. If the value is `nil`, the default minimum access level is `MAINTAINER`. Available only when feature flag `packages_protected_packages_delete` is enabled. |
| `minimumAccessLevelForPush` | [`PackagesProtectionRuleAccessLevel`](enums.md#packagesprotectionruleaccesslevel) | Minimum GitLab access required to push packages to the package registry. Valid values include `MAINTAINER`, `OWNER`, or `ADMIN`. If the value is `nil`, the default minimum access level is `DEVELOPER`. |
| `packageNamePattern` | [`String`](scalars.md#string) | Package name protected by the protection rule. For example, `@my-scope/my-package-*`. Wildcard character `*` allowed. |
| `packageType` | [`PackagesProtectionRulePackageType`](enums.md#packagesprotectionrulepackagetype) | Package type protected by the protection rule. For example, `NPM`, `PYPI`. |

### `updatePackagesProtectionRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `packageProtectionRule` | [`PackagesProtectionRule`](objects.md#packagesprotectionrule) | Packages protection rule after mutation. |

## `updateProjectComplianceViolation`

**Input type:** `UpdateProjectComplianceViolationInput`

### `updateProjectComplianceViolation` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`ComplianceManagementProjectsComplianceViolationID!`](scalars.md#compliancemanagementprojectscomplianceviolationid) | Global ID of the project compliance violation to update. |
| `status` | [`ComplianceViolationStatus!`](enums.md#complianceviolationstatus) | New status for the project compliance violation. |

### `updateProjectComplianceViolation` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `complianceViolation` | [`ProjectComplianceViolation`](objects.md#projectcomplianceviolation) | Compliance violation after status update. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `updateRequirement`

**Input type:** `UpdateRequirementInput`

### `updateRequirement` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the requirement. |
| `iid` | [`String`](scalars.md#string) | Deprecated in GitLab 15.8. Use work_item_iid instead. |
| `lastTestReportState` | [`TestReportState`](enums.md#testreportstate) | Creates a test report for the requirement with the given state. |
| `projectPath` | [`ID!`](scalars.md#id) | Full project path the requirement is associated with. |
| `state` | [`RequirementState`](enums.md#requirementstate) | State of the requirement. |
| `title` | [`String`](scalars.md#string) | Title of the requirement. |
| `workItemIid` | [`String`](scalars.md#string) | IID of the requirement work item to update. |

### `updateRequirement` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `requirement` | [`Requirement`](objects.md#requirement) | Requirement after mutation. |

## `updateSnippet`

**Input type:** `UpdateSnippetInput`

### `updateSnippet` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `blobActions` | [`[SnippetBlobActionInputType!]`](input_objects.md#snippetblobactioninputtype) | Actions to perform over the snippet repository and blobs. |
| `description` | [`String`](scalars.md#string) | Description of the snippet. |
| `id` | [`SnippetID!`](scalars.md#snippetid) | Global ID of the snippet to update. |
| `title` | [`String`](scalars.md#string) | Title of the snippet. |
| `visibilityLevel` | [`VisibilityLevelsEnum`](enums.md#visibilitylevelsenum) | Visibility level of the snippet. |

### `updateSnippet` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `snippet` | [`Snippet`](objects.md#snippet) | Snippet after mutation. |

## `updateTerraformStateProtectionRule`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.

Updates a protection rule for a Terraform state backend.

**Input type:** `UpdateTerraformStateProtectionRuleInput`

### `updateTerraformStateProtectionRule` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `allowedFrom` | [`TerraformStateProtectionRuleAllowedFrom`](enums.md#terraformstateprotectionruleallowedfrom) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.Restriction on the source of write requests. `ANYWHERE` allows all sources, `CI_ONLY` requires a CI job token, `CI_ON_PROTECTED_BRANCH_ONLY` requires a CI job on a protected branch. |
| `id` | [`TerraformStateProtectionRuleID!`](scalars.md#terraformstateprotectionruleid) | Global ID of the Terraform state protection rule to update. |
| `minimumAccessLevelForWrite` | [`TerraformStateProtectionRuleAccessLevel`](enums.md#terraformstateprotectionruleaccesslevel) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.Minimum GitLab access level required to perform write operations on the Terraform state. Valid values include `DEVELOPER`, `MAINTAINER`, `OWNER`, or `ADMIN`. |
| `stateName` | [`String`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.Terraform state name protected by the rule. |

### `updateTerraformStateProtectionRule` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `terraformStateProtectionRule` | [`TerraformStateProtectionRule`](objects.md#terraformstateprotectionrule) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.Terraform state protection rule after mutation. |

## `updateVirtualRegistriesSetting`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.5.

Updates or creates virtual registries settings for a root group.

**Input type:** `UpdateVirtualRegistriesSettingInput`

### `updateVirtualRegistriesSetting` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enabled` | [`Boolean`](scalars.md#boolean) | Enable or disable the virtual registries. |
| `fullPath` | [`ID!`](scalars.md#id) | Group path for the group virtual registries. |

### `updateVirtualRegistriesSetting` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `virtualRegistriesSetting` | [`VirtualRegistriesSetting`](objects.md#virtualregistriessetting) | Virtual registries settings after mutation. |

## `uploadCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.

Creates an upload (uploads a file to a project or group for use in Markdown).

**Input type:** `UploadCreateInput`

### `uploadCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `file` | [`Upload!`](scalars.md#upload) | File to upload. |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group with which the resource is associated. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project with which the resource is associated. |

### `uploadCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `alt` | [`String`](scalars.md#string) | Alt text for the uploaded file. Usually the name of the file. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `fullPath` | [`String`](scalars.md#string) | Full path to the file. |
| `markdown` | [`String`](scalars.md#string) | Markdown-formatted link to the file. |
| `upload` | [`FileUpload`](objects.md#fileupload) | Uploaded file. |
| `url` | [`String`](scalars.md#string) | URL to access the file. |

## `uploadDelete`

Deletes an upload.

**Input type:** `UploadDeleteInput`

### `uploadDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `filename` | [`String!`](scalars.md#string) | Upload filename. |
| `groupPath` | [`ID`](scalars.md#id) | Full path of the group with which the resource is associated. |
| `projectPath` | [`ID`](scalars.md#id) | Full path of the project with which the resource is associated. |
| `secret` | [`String!`](scalars.md#string) | Secret part of upload path. |

### `uploadDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `upload` | [`FileUpload`](objects.md#fileupload) | Deleted upload. |

## `upsertFlatUserCap`

Update the flat per-user budget caps for a subscription. Arguments that are not passed are left unchanged.

**Input type:** `UpsertFlatUserCapInput`

### `upsertFlatUserCap` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dailyCap` | [`Float`](scalars.md#float) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Default per-user budget cap per UTC calendar day, applied to all users. |
| `dailyCapEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether the default per-user daily budget cap is enabled. |
| `flatUserCap` | [`Float`](scalars.md#float) | Default per-user budget cap applied to all users. |
| `flatUserCapEnabled` | [`Boolean`](scalars.md#boolean) | Whether the flat per-user budget cap is enabled. |
| `namespacePath` | [`String`](scalars.md#string) | Path of the top-level group namespace. Omit for self-managed instance scope. |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Global ID of the organization. |

### `upsertFlatUserCap` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `dailyCap` | [`Float`](scalars.md#float) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Updated default per-user daily budget cap. |
| `dailyCapEnabled` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Indicates whether the default per-user daily budget cap is enabled. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `flatUserCap` | [`Float`](scalars.md#float) | Updated flat per-user budget cap. |
| `flatUserCapEnabled` | [`Boolean`](scalars.md#boolean) | Whether the flat per-user budget cap is enabled. |

## `upsertUserBudgetCapOverrides`

Bulk upsert per-user budget cap overrides.

**Input type:** `UpsertUserBudgetCapOverridesInput`

### `upsertUserBudgetCapOverrides` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespacePath` | [`String`](scalars.md#string) | Path of the top-level group namespace. Omit for self-managed instance scope. |
| `organizationId` | [`OrganizationsOrganizationID`](scalars.md#organizationsorganizationid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Global ID of the organization. |
| `overrides` | [`[BudgetCapUserOverrideInput!]!`](input_objects.md#budgetcapuseroverrideinput) | List of per-user budget cap overrides to upsert. |

### `upsertUserBudgetCapOverrides` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userOverrides` | [`[GitlabSubscriptionBudgetCapUserOverride!]`](objects.md#gitlabsubscriptionbudgetcapuseroverride) | Updated user budget cap overrides. |

## `userAchievementPrioritiesUpdate`

**Input type:** `UserAchievementPrioritiesUpdateInput`

### `userAchievementPrioritiesUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `userAchievementIds` | [`[AchievementsUserAchievementID!]!`](scalars.md#achievementsuserachievementid) | Global IDs of the user achievements being prioritized, ordered from highest to lowest priority. |

### `userAchievementPrioritiesUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userAchievements` | [`[UserAchievement!]!`](objects.md#userachievement) | Updated user achievements. |

## `userAchievementsDelete`

**Input type:** `UserAchievementsDeleteInput`

### `userAchievementsDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `userAchievementId` | [`AchievementsUserAchievementID!`](scalars.md#achievementsuserachievementid) | Global ID of the user achievement being deleted. |

### `userAchievementsDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userAchievement` | [`UserAchievement`](objects.md#userachievement) | Deleted user achievement. |

## `userAchievementsUpdate`

**Input type:** `UserAchievementsUpdateInput`

### `userAchievementsUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `awardMessage` | [`String`](scalars.md#string) | Message to associate with the awarded achievement. |
| `showOnProfile` | [`Boolean`](scalars.md#boolean) | Indicates whether or not the user achievement is visible on the profile. |
| `userAchievementId` | [`AchievementsUserAchievementID!`](scalars.md#achievementsuserachievementid) | Global ID of the user achievement being updated. |

### `userAchievementsUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userAchievement` | [`UserAchievement`](objects.md#userachievement) | Achievement award. |

## `userAddOnAssignmentBulkCreate`

**Input type:** `UserAddOnAssignmentBulkCreateInput`

### `userAddOnAssignmentBulkCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addOnPurchaseId` | [`GitlabSubscriptionsAddOnPurchaseID!`](scalars.md#gitlabsubscriptionsaddonpurchaseid) | Global ID of AddOnPurchase to be assigned to. |
| `userIds` | [`[UserID!]!`](scalars.md#userid) | Global IDs of user to be assigned. |

### `userAddOnAssignmentBulkCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addOnPurchase` | [`AddOnPurchase`](objects.md#addonpurchase) | AddOnPurchase state after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `users` | [`AddOnUserConnection`](objects.md#addonuserconnection) | Users who the add-on purchase was assigned to. This field is a [connection](objects.md#connections-and-pagination) and accepts the four standard pagination arguments: `before`, `after`, `first`, `last`. |

## `userAddOnAssignmentBulkRemove`

**Input type:** `UserAddOnAssignmentBulkRemoveInput`

### `userAddOnAssignmentBulkRemove` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addOnPurchaseId` | [`GitlabSubscriptionsAddOnPurchaseID!`](scalars.md#gitlabsubscriptionsaddonpurchaseid) | Global ID of AddOnPurchase to be unassigned from. |
| `userIds` | [`[UserID!]!`](scalars.md#userid) | Global IDs of user to be unassigned. |

### `userAddOnAssignmentBulkRemove` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addOnPurchase` | [`AddOnPurchase`](objects.md#addonpurchase) | AddOnPurchase state after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `users` | [`AddOnUserConnection`](objects.md#addonuserconnection) | Users who was unassigned from the add-on purchase. This field is a [connection](objects.md#connections-and-pagination) and accepts the four standard pagination arguments: `before`, `after`, `first`, `last`. |

## `userAddOnAssignmentCreate`

**Input type:** `UserAddOnAssignmentCreateInput`

### `userAddOnAssignmentCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addOnPurchaseId` | [`GitlabSubscriptionsAddOnPurchaseID!`](scalars.md#gitlabsubscriptionsaddonpurchaseid) | Global ID of AddOnPurchase to be assigned to. |
| `userId` | [`UserID!`](scalars.md#userid) | Global ID of user to be assigned. |

### `userAddOnAssignmentCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addOnPurchase` | [`AddOnPurchase`](objects.md#addonpurchase) | AddOnPurchase state after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `user` | [`AddOnUser`](objects.md#addonuser) | User who the add-on purchase was assigned to. |

## `userAddOnAssignmentRemove`

**Input type:** `UserAddOnAssignmentRemoveInput`

### `userAddOnAssignmentRemove` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addOnPurchaseId` | [`GitlabSubscriptionsAddOnPurchaseID!`](scalars.md#gitlabsubscriptionsaddonpurchaseid) | Global ID of AddOnPurchase assignment belongs to. |
| `userId` | [`UserID!`](scalars.md#userid) | Global ID of user whose assignment will be removed. |

### `userAddOnAssignmentRemove` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addOnPurchase` | [`AddOnPurchase`](objects.md#addonpurchase) | AddOnPurchase state after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `user` | [`AddOnUser`](objects.md#addonuser) | User that the add-on was removed from. |

## `userCalloutCreate`

**Input type:** `UserCalloutCreateInput`

### `userCalloutCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `featureName` | [`String!`](scalars.md#string) | Feature name you want to dismiss the callout for. |

### `userCalloutCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userCallout` | [`UserCallout!`](objects.md#usercallout) | User callout dismissed. |

## `userCalloutDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

**Input type:** `UserCalloutDeleteInput`

### `userCalloutDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `featureName` | [`String!`](scalars.md#string) | Feature name of the callout dismissal to delete. |

### `userCalloutDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userCallout` | [`UserCallout`](objects.md#usercallout) | User callout deleted. Null if the callout was not dismissed. |

## `userCustomAttributeSet`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.9.

Creates or updates a custom attribute on a user. Only available to admins.

**Input type:** `UserCustomAttributeSetInput`

### `userCustomAttributeSet` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `key` | [`String!`](scalars.md#string) | Key of the custom attribute. |
| `userId` | [`UserID!`](scalars.md#userid) | Global ID of the user. |
| `value` | [`String!`](scalars.md#string) | Value of the custom attribute. |

### `userCustomAttributeSet` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customAttribute` | [`CustomAttribute`](objects.md#customattribute) | Custom attribute after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `userGroupCalloutCreate`

**Input type:** `UserGroupCalloutCreateInput`

### `userGroupCalloutCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `featureName` | [`String!`](scalars.md#string) | Feature name you want to dismiss the callout for. |
| `groupId` | [`GroupID!`](scalars.md#groupid) | Group for the callout. |

### `userGroupCalloutCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userGroupCallout` | [`UserGroupCallout!`](objects.md#usergroupcallout) | User group callout dismissed. |

## `userPreferencesUpdate`

**Input type:** `UserPreferencesUpdateInput`

### `userPreferencesUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `duoDefaultNamespaceId` | [`Int`](scalars.md#int) | Default namespace context for Duo features when namespace can not be inferred. |
| `emojiSkinTone` | [`EmojiSkinTone`](enums.md#emojiskintone) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Default skin tone for emoji that have skin tone variants. |
| `extensionsMarketplaceOptInStatus` | [`ExtensionsMarketplaceOptInStatus`](enums.md#extensionsmarketplaceoptinstatus) | Status of the Web IDE Extension Marketplace opt-in for the user. |
| `firstDayOfWeek` | [`UserFirstDayOfWeek`](enums.md#userfirstdayofweek) | First day of the week in calendars and date pickers. Set to `null` to use the instance default. |
| `issuesSort` | [`IssueSort`](enums.md#issuesort) | Sort order for issue lists. |
| `knowledgeGraphGoverningNamespaceId` | [`Int`](scalars.md#int) | Governing and billing namespace for Orbit. |
| `mergeRequestDashboardListType` | [`MergeRequestsDashboardListType`](enums.md#mergerequestsdashboardlisttype) | Merge request dashboard list rendering type. |
| `mergeRequestDashboardShowDrafts` | [`Boolean`](scalars.md#boolean) | Show draft merge requests on the merge request dashboard. |
| `mergeRequestsSort` | [`MergeRequestSort`](enums.md#mergerequestsort) | Sort order for issue lists. |
| `orbitSettings` | [`JSON`](scalars.md#json) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.Orbit agent settings, e.g.: "{ enabled: false }". |
| `organizationGroupsProjectsDisplay` | [`OrganizationGroupProjectDisplay`](enums.md#organizationgroupprojectdisplay) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.Default list view for organization groups and projects. |
| `organizationGroupsProjectsSort` | [`OrganizationGroupProjectSort`](enums.md#organizationgroupprojectsort) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.2.Sort order for organization groups and projects. |
| `policyAdvancedEditor` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.8.Whether to use the advanced editor for security policies. |
| `projectsSort` | [`ProjectSort`](enums.md#projectsort) | Sort order for projects. |
| `sidebarNavigationMode` | [`SidebarNavigationMode`](enums.md#sidebarnavigationmode) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Navigation mode of the left sidebar. Applies only when the `hide_unpinned_sidebar_items` feature flag is enabled; otherwise the sidebar shows all navigation categories. |
| `useWorkItemsView` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 19.5. Work item view is always used. |
| `visibilityPipelineIdType` | [`VisibilityPipelineIdType`](enums.md#visibilitypipelineidtype) | Determines whether the pipeline list shows ID or IID. |
| `wikiUseAutoCommitMessage` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.Whether to skip the commit message modal and use the auto-generated commit message when saving changes to a wiki document. |
| `workItemsDisplaySettings` | [`JSON`](scalars.md#json) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.1.Display settings for the work item lists, e.g.: "{ shouldOpenItemsInSidePanel: false }". |

### `userPreferencesUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userPreferences` | [`UserPreferences`](objects.md#userpreferences) | User preferences after mutation. |

## `userSetNamespaceCommitEmail`

**Input type:** `UserSetNamespaceCommitEmailInput`

### `userSetNamespaceCommitEmail` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `emailId` | [`EmailID`](scalars.md#emailid) | ID of the email to set. |
| `namespaceId` | [`NamespaceID!`](scalars.md#namespaceid) | ID of the namespace to set the namespace commit email for. |

### `userSetNamespaceCommitEmail` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `namespaceCommitEmail` | [`NamespaceCommitEmail`](objects.md#namespacecommitemail) | User namespace commit email after mutation. |

## `valueStreamCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.6.

Creates a value stream.

**Input type:** `ValueStreamCreateInput`

### `valueStreamCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `name` | [`String!`](scalars.md#string) | Value stream name. |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace(project or group) the value stream is created in. |
| `setting` | [`ValueStreamSettingInput`](input_objects.md#valuestreamsettinginput) | Value stream configuration. |
| `stages` | [`[CreateValueStreamStageInput!]`](input_objects.md#createvaluestreamstageinput) | Value stream stages. |

### `valueStreamCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `valueStream` | [`ValueStream`](objects.md#valuestream) | Created value stream. |

## `valueStreamDestroy`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.6.

Destroy a value stream.

**Input type:** `ValueStreamDestroyInput`

### `valueStreamDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AnalyticsCycleAnalyticsValueStreamID!`](scalars.md#analyticscycleanalyticsvaluestreamid) | Global ID of the value stream to destroy. |

### `valueStreamDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `valueStream` | [`ValueStream`](objects.md#valuestream) | Value stream deleted after mutation. |

## `valueStreamUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.6.

Updates a value stream.

**Input type:** `ValueStreamUpdateInput`

### `valueStreamUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`AnalyticsCycleAnalyticsValueStreamID!`](scalars.md#analyticscycleanalyticsvaluestreamid) | Global ID of the value stream to update. |
| `name` | [`String`](scalars.md#string) | Value stream name. |
| `setting` | [`ValueStreamSettingInput`](input_objects.md#valuestreamsettinginput) | Value stream configuration. |
| `stages` | [`[UpdateValueStreamStageInput!]`](input_objects.md#updatevaluestreamstageinput) | Value stream stages. |

### `valueStreamUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `valueStream` | [`ValueStream`](objects.md#valuestream) | Updated value stream. |

## `verifiedNamespaceCreate`

Create a verified namespace and mark all child catalog resources with the passed verification level info.

**Input type:** `VerifiedNamespaceCreateInput`

### `verifiedNamespaceCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespacePath` | [`ID!`](scalars.md#id) | Root namespace path. |
| `verificationLevel` | [`CiCatalogResourceVerificationLevel!`](enums.md#cicatalogresourceverificationlevel) | Verification level for a root namespace. |

### `verifiedNamespaceCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `virtualRegistriesCleanupPolicyUpsert`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

Create or update virtual registries cleanup policy for a root group.

**Input type:** `VirtualRegistriesCleanupPolicyUpsertInput`

### `virtualRegistriesCleanupPolicyUpsert` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `cadence` | [`Int`](scalars.md#int) | Job cadence for the cleanup process. Allowed values are 1, 7, 14, 30, 90. Default is 7. |
| `enabled` | [`Boolean`](scalars.md#boolean) | Enable or disable the virtual registries cleanup policy. Default is `false`. |
| `fullPath` | [`ID!`](scalars.md#id) | Group path for the group virtual registries. |
| `keepNDaysAfterDownload` | [`Int`](scalars.md#int) | Keep packages for the period after download. Range is 1-365. Default is 30. |
| `notifyOnFailure` | [`Boolean`](scalars.md#boolean) | Whether to notify group owners when cleanup runs fail. Default is `false`. |
| `notifyOnSuccess` | [`Boolean`](scalars.md#boolean) | Whether to notify group owners when cleanup runs succeed. Default is `false`. |

### `virtualRegistriesCleanupPolicyUpsert` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `virtualRegistriesCleanupPolicy` | [`VirtualRegistryCleanupPolicy`](objects.md#virtualregistrycleanuppolicy) | Virtual registries cleanup policy after mutation. |

## `vulnerabilitiesArchive`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.

**Input type:** `VulnerabilitiesArchiveInput`

### `vulnerabilitiesArchive` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `date` | [`Date!`](scalars.md#date) | Last update date of vulnerabilities being archived. |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | ID of the project to attach the vulnerability to. |

### `vulnerabilitiesArchive` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `status` | [`String!`](scalars.md#string) | Status of the action. |

## `vulnerabilitiesCreateIssue`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.

**Input type:** `VulnerabilitiesCreateIssueInput`

### `vulnerabilitiesCreateIssue` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `project` | [`ProjectID!`](scalars.md#projectid) | ID of the project to attach the issue to. |
| `vulnerabilityIds` | [`[VulnerabilityID!]!`](scalars.md#vulnerabilityid) | IDs of vulnerabilities to link to the given issue. Up to 100 can be provided. |

### `vulnerabilitiesCreateIssue` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issue` | [`Issue`](objects.md#issue) | Issue created after mutation. |

## `vulnerabilitiesDismiss`

**Input type:** `VulnerabilitiesDismissInput`

### `vulnerabilitiesDismiss` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String`](scalars.md#string) | Comment why vulnerability was dismissed (maximum 50,000 characters). |
| `dismissalReason` | [`VulnerabilityDismissalReason`](enums.md#vulnerabilitydismissalreason) | Reason why vulnerability should be dismissed. |
| `vulnerabilityIds` | [`[VulnerabilityID!]!`](scalars.md#vulnerabilityid) | IDs of the vulnerabilities to be dismissed (maximum 100 entries). |

### `vulnerabilitiesDismiss` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerabilities` | [`[Vulnerability!]!`](objects.md#vulnerability) | Vulnerabilities after state change. |

## `vulnerabilitiesRemoveAllFromProject`

Remove all Vulnerabilities and related information from a given project. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/412602) in GitLab 16.7.

**Input type:** `VulnerabilitiesRemoveAllFromProjectInput`

### `vulnerabilitiesRemoveAllFromProject` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `projectIds` | [`[ProjectID!]!`](scalars.md#projectid) | IDs of project for which all Vulnerabilities should be removed. The deletion will happen in the background so the changes will not be visible immediately. |
| `resolvedOnDefaultBranch` | [`Boolean`](scalars.md#boolean) | When set as `true`, deletes only the vulnerabilities no longer detected. When set as `false`, deletes only the vulnerabilities still detected. |

### `vulnerabilitiesRemoveAllFromProject` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `projects` | [`[Project!]!`](objects.md#project) | Projects for which the deletion was scheduled. |

## `vulnerabilitiesSeverityOverride`

**Input type:** `vulnerabilitiesSeverityOverrideInput`

### `vulnerabilitiesSeverityOverride` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String!`](scalars.md#string) | Comment why vulnerability severity was changed. Cannot be blank (maximum 50,000 characters). |
| `severity` | [`VulnerabilitySeverity!`](enums.md#vulnerabilityseverity) | New severity value for the severities. |
| `vulnerabilityIds` | [`[VulnerabilityID!]!`](scalars.md#vulnerabilityid) | IDs of the vulnerabilities for which severity needs to be changed (maximum 100 entries). |

### `vulnerabilitiesSeverityOverride` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerabilities` | [`[Vulnerability!]!`](objects.md#vulnerability) | Vulnerabilities after severity change. |

## `vulnerabilityAutoRemediation`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.

Triggers automated remediation for a single vulnerability. Currently supports dependency (SCA) vulnerabilities, where a remediation merge request is created asynchronously when a fix is available; other report types return `UNSUPPORTED`.

**Input type:** `VulnerabilityAutoRemediationInput`

### `vulnerabilityAutoRemediation` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `vulnerabilityId` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | ID of the vulnerability to remediate. |

### `vulnerabilityAutoRemediation` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `status` | [`VulnerabilityAutoRemediationStatus`](enums.md#vulnerabilityautoremediationstatus) | Outcome of triggering auto-remediation. |

## `vulnerabilityConfirm`

**Input type:** `VulnerabilityConfirmInput`

### `vulnerabilityConfirm` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String`](scalars.md#string) | Comment why vulnerability was confirmed (maximum 50,000 characters). |
| `id` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | ID of the vulnerability to be confirmed. |

### `vulnerabilityConfirm` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerability` | [`Vulnerability`](objects.md#vulnerability) | Vulnerability after state change. |

## `vulnerabilityCreate`

**Input type:** `VulnerabilityCreateInput`

### `vulnerabilityCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `confirmedAt` | [`Time`](scalars.md#time) | Timestamp of when the vulnerability state changed to confirmed (defaults to creation time if status is `confirmed`). |  |
| `description` | [`String!`](scalars.md#string) | Long text section that describes the vulnerability in more detail. |  |
| `detectedAt` | [`Time`](scalars.md#time) | Timestamp of when the vulnerability was first detected (defaults to creation time). |  |
| `dismissedAt` | [`Time`](scalars.md#time) | Timestamp of when the vulnerability state changed to dismissed (defaults to creation time if status is `dismissed`). |  |
| `identifiers` | [`[VulnerabilityIdentifierInput!]!`](input_objects.md#vulnerabilityidentifierinput) | Array of CVE or CWE identifiers for the vulnerability. |  |
| `name` | [`String!`](scalars.md#string) | Name of the vulnerability. |  |
| `project` | [`ProjectID!`](scalars.md#projectid) | ID of the project to attach the vulnerability to. |  |
| `projectTrackedContext` | [`ProjectTrackedContextInput`](input_objects.md#projecttrackedcontextinput) | Tracked context to associate with the vulnerability. |  |
| `resolvedAt` | [`Time`](scalars.md#time) | Timestamp of when the vulnerability state changed to resolved (defaults to creation time if status is `resolved`). |  |
| `scanner` | [`VulnerabilityScannerInput!`](input_objects.md#vulnerabilityscannerinput) | Information about the scanner used to discover the vulnerability. |  |
| `severity` | [`VulnerabilitySeverity`](enums.md#vulnerabilityseverity) | Severity of the vulnerability (defaults to `unknown`). | `UNKNOWN` |
| `solution` | [`String`](scalars.md#string) | Instructions for how to fix the vulnerability. |  |
| `state` | [`VulnerabilityState`](enums.md#vulnerabilitystate) | State of the vulnerability (defaults to `detected`). | `DETECTED` |

### `vulnerabilityCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerability` | [`Vulnerability`](objects.md#vulnerability) | Vulnerability created. |

## `vulnerabilityDismiss`

**Input type:** `VulnerabilityDismissInput`

### `vulnerabilityDismiss` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String`](scalars.md#string) | Comment why vulnerability was dismissed (maximum 50,000 characters). |
| `dismissalReason` | [`VulnerabilityDismissalReason`](enums.md#vulnerabilitydismissalreason) | Reason why vulnerability should be dismissed. |
| `id` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | ID of the vulnerability to be dismissed. |

### `vulnerabilityDismiss` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerability` | [`Vulnerability`](objects.md#vulnerability) | Vulnerability after state change. |

## `vulnerabilityDismissFalsePositiveFlag`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.6.

Dismiss a vulnerability false positive flag.

**Input type:** `VulnerabilityDismissFalsePositiveFlagInput`

### `vulnerabilityDismissFalsePositiveFlag` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | ID of the vulnerability to dismiss false positive flag for. |

### `vulnerabilityDismissFalsePositiveFlag` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerability` | [`Vulnerability`](objects.md#vulnerability) | Vulnerability after dismissing false positive flag. |

## `vulnerabilityExternalIssueLinkCreate`

**Input type:** `VulnerabilityExternalIssueLinkCreateInput`

### `vulnerabilityExternalIssueLinkCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `externalTracker` | [`VulnerabilityExternalIssueLinkExternalTracker!`](enums.md#vulnerabilityexternalissuelinkexternaltracker) | External tracker type of the external issue link. |
| `id` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | ID of the vulnerability. |
| `linkType` | [`VulnerabilityExternalIssueLinkType!`](enums.md#vulnerabilityexternalissuelinktype) | Type of the external issue link. |

### `vulnerabilityExternalIssueLinkCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `externalIssueLink` | [`VulnerabilityExternalIssueLink`](objects.md#vulnerabilityexternalissuelink) | Created external issue link. |

## `vulnerabilityExternalIssueLinkDestroy`

**Input type:** `VulnerabilityExternalIssueLinkDestroyInput`

### `vulnerabilityExternalIssueLinkDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`VulnerabilitiesExternalIssueLinkID!`](scalars.md#vulnerabilitiesexternalissuelinkid) | Global ID of the vulnerability external issue link. |

### `vulnerabilityExternalIssueLinkDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `vulnerabilityIssueLinkCreate`

**Input type:** `VulnerabilityIssueLinkCreateInput`

### `vulnerabilityIssueLinkCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `issueId` | [`IssueID!`](scalars.md#issueid) | ID of the issue to link to. |
| `vulnerabilityIds` | [`[VulnerabilityID!]!`](scalars.md#vulnerabilityid) | IDs of vulnerabilities to link to the given issue. Up to 100 can be provided. |

### `vulnerabilityIssueLinkCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `issueLinks` | [`[VulnerabilityIssueLink!]`](objects.md#vulnerabilityissuelink) | Created issue links. |

## `vulnerabilityLinkMergeRequest`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.4.

Link a merge request to a vulnerability.

**Input type:** `VulnerabilityLinkMergeRequestInput`

### `vulnerabilityLinkMergeRequest` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `mergeRequestId` | [`MergeRequestID!`](scalars.md#mergerequestid) | ID of the merge request. |
| `readinessScore` | [`Float`](scalars.md#float) | Confidence rating representing the estimated accuracy of the fix in the AI generated merge request. Decimal value between 0 and 1, with 1 being the highest. |
| `vulnerabilityId` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | ID of the vulnerability. |

### `vulnerabilityLinkMergeRequest` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerability` | [`Vulnerability`](objects.md#vulnerability) | Updated vulnerability. |

## `vulnerabilityManagementBundleStartTrial`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.8.

Starts the Vulnerability Management Bundle trial of a top-level group on GitLab.com. Returns a resource-not-available error if the `vulnerability_management_bundle_trial` feature flag is disabled.

**Input type:** `VulnerabilityManagementBundleStartTrialInput`

### `vulnerabilityManagementBundleStartTrial` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group. |

### `vulnerabilityManagementBundleStartTrial` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `vulnerabilityResolve`

**Input type:** `VulnerabilityResolveInput`

### `vulnerabilityResolve` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String`](scalars.md#string) | Comment why vulnerability was resolved (maximum 50,000 characters). |
| `id` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | ID of the vulnerability to be resolved. |

### `vulnerabilityResolve` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerability` | [`Vulnerability`](objects.md#vulnerability) | Vulnerability after state change. |

## `vulnerabilityRevertToDetected`

**Input type:** `VulnerabilityRevertToDetectedInput`

### `vulnerabilityRevertToDetected` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `comment` | [`String`](scalars.md#string) | Comment why vulnerability was reverted to detected (maximum 50,000 characters). |
| `id` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | ID of the vulnerability to be reverted to detected. |

### `vulnerabilityRevertToDetected` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerability` | [`Vulnerability`](objects.md#vulnerability) | Vulnerability after state change. |

## `vulnerabilityUnlinkMergeRequest`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.5.

Unlink a merge request from a vulnerability.

**Input type:** `VulnerabilityUnlinkMergeRequestInput`

### `vulnerabilityUnlinkMergeRequest` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `mergeRequestId` | [`MergeRequestID!`](scalars.md#mergerequestid) | ID of the merge request. |
| `vulnerabilityId` | [`VulnerabilityID!`](scalars.md#vulnerabilityid) | ID of the vulnerability. |

### `vulnerabilityUnlinkMergeRequest` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `vulnerability` | [`Vulnerability`](objects.md#vulnerability) | Updated vulnerability. |

## `wikiPageCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

**Input type:** `WikiPageCreateInput`

### `wikiPageCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `content` | [`String!`](scalars.md#string) | Content of the wiki page. |  |
| `format` | [`WikiPageFormat`](enums.md#wikipageformat) | Format of the wiki page. | `MARKDOWN` |
| `namespaceId` | [`GroupID`](scalars.md#groupid) | Global ID of the group the wiki page belongs to. |  |
| `projectId` | [`ProjectID`](scalars.md#projectid) | Global ID of the project the wiki page belongs to. |  |
| `title` | [`String!`](scalars.md#string) | Title of the wiki page. |  |

### `wikiPageCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `wikiPage` | [`WikiPage`](objects.md#wikipage) | Wiki page after mutation. |

## `wikiPageDestroy`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

**Input type:** `WikiPageDestroyInput`

### `wikiPageDestroy` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `namespaceId` | [`GroupID`](scalars.md#groupid) | Global ID of the group the wiki page belongs to. |
| `projectId` | [`ProjectID`](scalars.md#projectid) | Global ID of the project the wiki page belongs to. |
| `slug` | [`String!`](scalars.md#string) | Slug of the wiki page. |

### `wikiPageDestroy` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `wikiPageSubscribe`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.1.

**Input type:** `WikiPageSubscribeInput`

### `wikiPageSubscribe` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WikiPageMetaID!`](scalars.md#wikipagemetaid) | Global ID of the wiki page meta record. |
| `subscribed` | [`Boolean!`](scalars.md#boolean) | Desired state of the subscription. |

### `wikiPageSubscribe` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `wikiPage` | [`WikiPage`](objects.md#wikipage) | Wiki page after mutation. |

## `wikiPageUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

**Input type:** `WikiPageUpdateInput`

### `wikiPageUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `content` | [`String`](scalars.md#string) | New content of the wiki page. |
| `format` | [`WikiPageFormat`](enums.md#wikipageformat) | New format of the wiki page. |
| `namespaceId` | [`GroupID`](scalars.md#groupid) | Global ID of the group the wiki page belongs to. |
| `projectId` | [`ProjectID`](scalars.md#projectid) | Global ID of the project the wiki page belongs to. |
| `slug` | [`String!`](scalars.md#string) | Slug of the wiki page. |
| `title` | [`String`](scalars.md#string) | New title of the wiki page. |

### `wikiPageUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `wikiPage` | [`WikiPage`](objects.md#wikipage) | Wiki page after mutation. |

## `workItemAddClosingMergeRequest`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.1.

Adds a closing merge request to a work item.

**Input type:** `WorkItemAddClosingMergeRequestInput`

### `workItemAddClosingMergeRequest` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `contextNamespacePath` | [`ID`](scalars.md#id) | Full path of the context namespace (project or group). Only project full paths are used to find a merge request using a short reference syntax like `!1`. Ignored for full references and URLs. Defaults to the namespace of the work item if not provided. |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |
| `mergeRequestReference` | [`String!`](scalars.md#string) | Merge request reference (short, full or URL). Example: `!1`, `project_full_path!1` or `https://gitlab.com/gitlab-org/gitlab/-/merge_requests/1`. |

### `workItemAddClosingMergeRequest` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `closingMergeRequest` | [`WorkItemClosingMergeRequest`](objects.md#workitemclosingmergerequest) | Closing merge request added to the work item. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Work item with new closing merge requests. |

## `workItemAddLinkedItems`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.3.

Add linked items to the work item.

**Input type:** `WorkItemAddLinkedItemsInput`

### `workItemAddLinkedItems` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |
| `linkType` | [`WorkItemRelatedLinkType`](enums.md#workitemrelatedlinktype) | Type of link. Defaults to `RELATED`. |
| `workItemsIds` | [`[WorkItemID!]!`](scalars.md#workitemid) | Global IDs of the items to link. Maximum number of IDs you can provide: 10. |

### `workItemAddLinkedItems` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `message` | [`String`](scalars.md#string) | Linked items update result message. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Updated work item. |

## `workItemAvailabilityToggle`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.11.

Enables or disables a work item type for a namespace.

**Input type:** `WorkItemAvailabilityToggleInput`

### `workItemAvailabilityToggle` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `action` | [`WorkItemAvailabilityAction!`](enums.md#workitemavailabilityaction) | Whether to enable or disable the work item type. |
| `fullPath` | [`ID!`](scalars.md#id) | Full path of the group or project. |
| `scope` | [`WorkItemAvailabilityScope!`](enums.md#workitemavailabilityscope) | Whether to apply to the namespace or propagate to all existing children. |
| `workItemTypeId` | [`WorkItemsTypeID!`](scalars.md#workitemstypeid) | Global ID of the work item type. |

### `workItemAvailabilityToggle` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItemType` | [`WorkItemType`](objects.md#workitemtype) | Work item type after the availability change. |

## `workItemBulkMove`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.

Moves work items between projects or groups.

**Input type:** `WorkItemBulkMoveInput`

### `workItemBulkMove` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `ids` | [`[WorkItemID!]!`](scalars.md#workitemid) | Global ID array of the work items that will be moved. IDs that the user can't move will be ignored. A max of 100 can be provided. |
| `sourceFullPath` | [`String!`](scalars.md#string) | Full path of the source namespace. For example, `gitlab-org/gitlab-foss`. |
| `targetFullPath` | [`String!`](scalars.md#string) | Full path of the target namespace. For example, `gitlab-org/gitlab-foss`. User paths are not supported. |

### `workItemBulkMove` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `movedWorkItemCount` | [`Int`](scalars.md#int) | Number of work items that were successfully moved. |

## `workItemBulkUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.4.

Allows updating several properties for a set of work items.

**Input type:** `WorkItemBulkUpdateInput`

### `workItemBulkUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneesWidget` | [`WorkItemWidgetAssigneesInput`](input_objects.md#workitemwidgetassigneesinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Input for assignees widget. |
| `confidential` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Sets the work item confidentiality. |
| `fullPath` | [`ID!`](scalars.md#id) | Full path of the project or group containing the work items that will be updated. User paths are not supported. |
| `healthStatusWidget` | [`WorkItemWidgetHealthStatusInput`](input_objects.md#workitemwidgethealthstatusinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Input for health status widget. |
| `hierarchyWidget` | [`WorkItemWidgetHierarchyCreateInput`](input_objects.md#workitemwidgethierarchycreateinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Input for hierarchy widget. |
| `ids` | [`[WorkItemID!]!`](scalars.md#workitemid) | Global ID array of the work items that will be updated. IDs that the user can't update will be ignored. A max of 100 can be provided. |
| `iterationWidget` | [`WorkItemWidgetIterationInput`](input_objects.md#workitemwidgetiterationinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Input for iteration widget. |
| `labelsWidget` | [`WorkItemWidgetLabelsUpdateInput`](input_objects.md#workitemwidgetlabelsupdateinput) | Input for labels widget. |
| `milestoneWidget` | [`WorkItemWidgetMilestoneInput`](input_objects.md#workitemwidgetmilestoneinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Input for milestone widget. |
| `stateEvent` | [`WorkItemStateEvent`](enums.md#workitemstateevent) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Close or reopen multiple work items at once. |
| `statusWidget` | [`WorkItemWidgetStatusInput`](input_objects.md#workitemwidgetstatusinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.Input for status widget. |
| `subscriptionEvent` | [`WorkItemSubscriptionEvent`](enums.md#workitemsubscriptionevent) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Subscribe or unsubscribe from the work items. |

### `workItemBulkUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `updatedWorkItemCount` | [`Int`](scalars.md#int) | Number of work items that were successfully updated. |

## `workItemConvert`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.11.

Converts the work item to a new type.

**Input type:** `WorkItemConvertInput`

### `workItemConvert` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |
| `workItemTypeId` | [`WorkItemsTypeID!`](scalars.md#workitemstypeid) | Global ID of the new work item type. |

### `workItemConvert` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Updated work item. |

## `workItemCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.1.

Creates a work item.

**Input type:** `WorkItemCreateInput`

### `workItemCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `agentPlanWidget` | [`WorkItemWidgetAgentPlanInput`](input_objects.md#workitemwidgetagentplaninput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.Input for agent plan widget. |
| `assigneesWidget` | [`WorkItemWidgetAssigneesInput`](input_objects.md#workitemwidgetassigneesinput) | Input for assignees widget. |
| `colorWidget` | [`WorkItemWidgetColorInput`](input_objects.md#workitemwidgetcolorinput) | Input for color widget. |
| `confidential` | [`Boolean`](scalars.md#boolean) | Sets the work item confidentiality. |
| `createSource` | [`String`](scalars.md#string) | Source which triggered the creation of the work item. Used only for tracking purposes. |
| `createdAt` | [`Time`](scalars.md#time) | Timestamp when the work item was created. Available only for admins and project owners. |
| `crmContactsWidget` | [`WorkItemWidgetCrmContactsCreateInput`](input_objects.md#workitemwidgetcrmcontactscreateinput) | Input for CRM contacts widget. |
| `customFieldsWidget` | [`[WorkItemWidgetCustomFieldValueInputType!]`](input_objects.md#workitemwidgetcustomfieldvalueinputtype) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.Input for custom fields widget. |
| `description` | [`String`](scalars.md#string) | Deprecated in GitLab 16.9. use description widget instead. |
| `descriptionWidget` | [`WorkItemWidgetDescriptionInput`](input_objects.md#workitemwidgetdescriptioninput) | Input for description widget. |
| `developmentWidget` | [`WorkItemWidgetDevelopmentCreateInput`](input_objects.md#workitemwidgetdevelopmentcreateinput) | Input for development widget. |
| `discussionsToResolve` | [`WorkItemResolveDiscussionsInput`](input_objects.md#workitemresolvediscussionsinput) | Information required to resolve discussions in a noteable, when the work item is created. |
| `escalationPolicyWidget` | [`WorkItemWidgetEscalationPolicyInput`](input_objects.md#workitemwidgetescalationpolicyinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Input for escalation policy widget. |
| `escalationStatusWidget` | [`WorkItemWidgetEscalationStatusInput`](input_objects.md#workitemwidgetescalationstatusinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Input for escalation status widget. |
| `healthStatusWidget` | [`WorkItemWidgetHealthStatusInput`](input_objects.md#workitemwidgethealthstatusinput) | Input for health status widget. |
| `hierarchyWidget` | [`WorkItemWidgetHierarchyCreateInput`](input_objects.md#workitemwidgethierarchycreateinput) | Input for hierarchy widget. |
| `iterationWidget` | [`WorkItemWidgetIterationInput`](input_objects.md#workitemwidgetiterationinput) | Iteration widget of the work item. |
| `labelsWidget` | [`WorkItemWidgetLabelsCreateInput`](input_objects.md#workitemwidgetlabelscreateinput) | Input for labels widget. |
| `linkedItemsWidget` | [`WorkItemWidgetLinkedItemsCreateInput`](input_objects.md#workitemwidgetlinkeditemscreateinput) | Input for linked items widget. |
| `milestoneWidget` | [`WorkItemWidgetMilestoneInput`](input_objects.md#workitemwidgetmilestoneinput) | Input for milestone widget. |
| `namespacePath` | [`ID`](scalars.md#id) | Full path of the namespace(project or group) the work item is created in. |
| `projectPath` | [`ID`](scalars.md#id) | Deprecated in GitLab 15.10. Please use namespacePath instead. That will cover for both projects and groups. |
| `severityWidget` | [`WorkItemWidgetSeverityInput`](input_objects.md#workitemwidgetseverityinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Input for severity widget. |
| `startAndDueDateWidget` | [`WorkItemWidgetStartAndDueDateUpdateInput`](input_objects.md#workitemwidgetstartandduedateupdateinput) | Input for start and due date widget. |
| `statusWidget` | [`WorkItemWidgetStatusInput`](input_objects.md#workitemwidgetstatusinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.Input for status widget. |
| `title` | [`String!`](scalars.md#string) | Title of the work item. |
| `vulnerabilityId` | [`VulnerabilityID`](scalars.md#vulnerabilityid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.9.Input for linking an existing vulnerability to created work item. |
| `weightWidget` | [`WorkItemWidgetWeightInput`](input_objects.md#workitemwidgetweightinput) | Input for weight widget. |
| `workItemTypeId` | [`WorkItemsTypeID!`](scalars.md#workitemstypeid) | Global ID of a work item type. |

### `workItemCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Created work item. |

## `workItemCreateFromTask`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.1.

Creates a work item from a task in another work item's description.

**Input type:** `WorkItemCreateFromTaskInput`

### `workItemCreateFromTask` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |
| `workItemData` | [`WorkItemConvertTaskInput!`](input_objects.md#workitemconverttaskinput) | Arguments necessary to convert a task into a work item. |

### `workItemCreateFromTask` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `newWorkItem` | [`WorkItem`](objects.md#workitem) | New work item created from task. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Updated work item. |

## `workItemDecisionArchive`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

Archives a resolved decision in the decision log of a work item. The decision is kept but marked as archived. Open decisions cannot be archived, and archiving cannot be undone.

**Input type:** `WorkItemDecisionArchiveInput`

### `workItemDecisionArchive` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemsDecisionID!`](scalars.md#workitemsdecisionid) | Global ID of the decision. |

### `workItemDecisionArchive` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `decision` | [`WorkItemDecision`](objects.md#workitemdecision) | Decision after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `workItemDecisionCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Records a decision in the decision log of a work item.

**Input type:** `WorkItemDecisionCreateInput`

### `workItemDecisionCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Context of the decision. |
| `discussionId` | [`DiscussionID`](scalars.md#discussionid) | Global ID of the originating discussion thread. |
| `options` | [`[WorkItemDecisionOptionInput!]`](input_objects.md#workitemdecisionoptioninput) | Candidate options of the decision. Maximum of 5 options. Incompatible with resolution. |
| `question` | [`String`](scalars.md#string) | Question being decided. Required unless resolution is provided. |
| `resolution` | [`WorkItemDecisionResolutionInput`](input_objects.md#workitemdecisionresolutioninput) | When present, records the decision as resolved at creation. Incompatible with options. |
| `sourceLink` | [`String`](scalars.md#string) | URL of the comment, discussion, or external resource that prompted the decision. |
| `workItemId` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |

### `workItemDecisionCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `decision` | [`WorkItemDecision`](objects.md#workitemdecision) | Decision after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `workItemDecisionDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

Deletes an open decision from the decision log of a work item. Resolved or archived decisions cannot be deleted; archive resolved decisions instead.

**Input type:** `WorkItemDecisionDeleteInput`

### `workItemDecisionDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemsDecisionID!`](scalars.md#workitemsdecisionid) | Global ID of the decision. |

### `workItemDecisionDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `decision` | [`WorkItemDecision`](objects.md#workitemdecision) | Deleted decision. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `workItemDecisionResolve`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Resolves a decision in the decision log of a work item.

**Input type:** `WorkItemDecisionResolveInput`

### `workItemDecisionResolve` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemsDecisionID!`](scalars.md#workitemsdecisionid) | Global ID of the decision. |
| `resolutionRationale` | [`String`](scalars.md#string) | Reasoning for the resolution. |
| `resolvingNoteId` | [`NoteID`](scalars.md#noteid) | Global ID of the comment that resolved the decision. |
| `selectedOptionContent` | [`String`](scalars.md#string) | Content of a custom option, added as the only selected option of the decision while every existing option is deselected. Incompatible with selectedOptionIds. |
| `selectedOptionIds` | [`[WorkItemsDecisionOptionID!]`](scalars.md#workitemsdecisionoptionid) | Global IDs of the selected options. Maximum of 5 options. |

### `workItemDecisionResolve` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `decision` | [`WorkItemDecision`](objects.md#workitemdecision) | Decision after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `workItemDecisionUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

Updates a decision in the decision log of a work item.

**Input type:** `WorkItemDecisionUpdateInput`

### `workItemDecisionUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Context of the decision. |
| `discussionId` | [`DiscussionID`](scalars.md#discussionid) | Global ID of the originating discussion thread. |
| `id` | [`WorkItemsDecisionID!`](scalars.md#workitemsdecisionid) | Global ID of the decision. |
| `options` | [`[WorkItemDecisionOptionUpdateInput!]`](input_objects.md#workitemdecisionoptionupdateinput) | Existing options of the decision to update. Maximum of 6 options. |
| `question` | [`String`](scalars.md#string) | Question being decided. |
| `resolutionRationale` | [`String`](scalars.md#string) | Reasoning for the resolution. Can only be updated on resolved decisions. |
| `resolvedById` | [`UserID`](scalars.md#userid) | Global ID of the user who resolved the decision. Can only be updated on resolved decisions. |
| `resolvingNoteId` | [`NoteID`](scalars.md#noteid) | Global ID of the comment that resolved the decision. Can only be updated on resolved decisions. |
| `selectedOptionContent` | [`String`](scalars.md#string) | Content of the selected option. Unless exactly one option is selected, a new selected option with this content is added and any selected options are deselected. Can only be updated on resolved decisions. |
| `sourceLink` | [`String`](scalars.md#string) | URL of the comment, discussion, or external resource that prompted the decision. |

### `workItemDecisionUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `decision` | [`WorkItemDecision`](objects.md#workitemdecision) | Decision after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `workItemDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.1.

Deletes a work item.

**Input type:** `WorkItemDeleteInput`

### `workItemDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |

### `workItemDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `namespace` | [`Namespace`](objects.md#namespace) | Namespace the deleted work item belonged to. |
| `project` | [`Project`](objects.md#project) | Deprecated in GitLab 16.9. Use `namespace`. |

## `workItemEnableAiPlanning`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Enables AI planning for a work item. Once enabled, AI planning cannot be disabled.

**Input type:** `WorkItemEnableAiPlanningInput`

### `workItemEnableAiPlanning` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |

### `workItemEnableAiPlanning` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Work item after mutation. |

## `workItemExport`

Deprecated in GitLab 18.0. Use WorkItemsCsvExport.

**Input type:** `WorkItemExportInput`

### `workItemExport` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeUsernames` | [`[String!]`](scalars.md#string) | Usernames of users assigned to the work item (maximum is 100 usernames). |
| `assigneeWildcardId` | [`AssigneeWildcardId`](enums.md#assigneewildcardid) | Filter by assignee wildcard. Incompatible with `assigneeUsernames`. |
| `authorUsername` | [`String`](scalars.md#string) | Filter work items by author username. |
| `closedAfter` | [`Time`](scalars.md#time) | Work items closed after the date. |
| `closedBefore` | [`Time`](scalars.md#time) | Work items closed before the date. |
| `confidential` | [`Boolean`](scalars.md#boolean) | Filter for confidential work items. If `false`, excludes confidential work items. If `true`, returns only confidential work items. |
| `createdAfter` | [`Time`](scalars.md#time) | Work items created after the timestamp. |
| `createdBefore` | [`Time`](scalars.md#time) | Work items created before the timestamp. |
| `crmContactId` | [`String`](scalars.md#string) | Filter by ID of CRM contact. |
| `crmOrganizationId` | [`String`](scalars.md#string) | Filter by ID of CRM contact organization. |
| `dueAfter` | [`Time`](scalars.md#time) | Work items due after the timestamp. |
| `dueBefore` | [`Time`](scalars.md#time) | Work items due before the timestamp. |
| `healthStatusFilter` | [`HealthStatusFilter`](enums.md#healthstatusfilter) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Health status of the work items, "none" and "any" values are supported. |
| `hierarchyFilters` | [`HierarchyFilterInput`](input_objects.md#hierarchyfilterinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.Filtering options related to the work item hierarchy. |
| `ids` | [`[WorkItemID!]`](scalars.md#workitemid) | Filter by global IDs of work items (maximum is 100 IDs). |
| `iids` | [`[String!]`](scalars.md#string) | List of IIDs of work items. For example, `["1", "2"]` (maximum is 100 IIDs). |
| `in` | [`[IssuableSearchableField!]`](enums.md#issuablesearchablefield) | Specify the fields to perform the search in. Defaults to `[TITLE, DESCRIPTION]`. Requires the `search` argument.'. |
| `includeDescendantWorkItems` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.Whether to include work items of descendant parents when filtering by parent_ids. |
| `iterationCadenceId` | [`[IterationsCadenceID!]`](scalars.md#iterationscadenceid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Filter by a list of iteration cadence IDs. |
| `iterationId` | [`[ID]`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.List of iteration Global IDs applied to the work items. |
| `iterationWildcardId` | [`IterationWildcardId`](enums.md#iterationwildcardid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Filter by iteration ID wildcard. |
| `labelName` | [`[String!]`](scalars.md#string) | Labels applied to the work item (maximum is 100 labels). |
| `milestoneTitle` | [`[String!]`](scalars.md#string) | Milestone applied to the work item (maximum is 100 milestones). |
| `milestoneWildcardId` | [`MilestoneWildcardId`](enums.md#milestonewildcardid) | Filter by milestone ID wildcard. Incompatible with `milestoneTitle`. |
| `myReactionEmoji` | [`String`](scalars.md#string) | Filter by reaction emoji applied by the current user. Wildcard values `NONE` and `ANY` are supported. |
| `not` | [`NegatedWorkItemFilterInput`](input_objects.md#negatedworkitemfilterinput) | Negated work item arguments. |
| `or` | [`UnionedWorkItemFilterInput`](input_objects.md#unionedworkitemfilterinput) | List of arguments with inclusive `OR`. |
| `parentIds` | [`[WorkItemID!]`](scalars.md#workitemid) | Filter work items by global IDs of their parent items (maximum is 100 IDs). |
| `parentWildcardId` | [`WorkItemParentWildcardId`](enums.md#workitemparentwildcardid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.5.Filter by parent ID wildcard. Incompatible with parentIds. |
| `projectPath` | [`ID!`](scalars.md#id) | Full project path. |
| `relativeDateFilters` | [`WorkItemRelativeDateFiltersInput`](input_objects.md#workitemrelativedatefiltersinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Date filters relative to today, in the instance time zone. Cannot be combined with the matching absolute argument, such as `createdAfter`. |
| `releaseTag` | [`[String!]`](scalars.md#string) | Release tag associated with the work item's milestone (maximum is 100 tags). Ignored when parent is a group. |
| `releaseTagWildcardId` | [`ReleaseTagWildcardId`](enums.md#releasetagwildcardid) | Filter by release tag wildcard. |
| `search` | [`String`](scalars.md#string) | Search query for title or description. |
| `selectedFields` | [`[AvailableExportFields!]`](enums.md#availableexportfields) | List of selected fields to be exported. Omit to export all available fields. |
| `state` | [`IssuableState`](enums.md#issuablestate) | Current state of the work item. |
| `status` | [`WorkItemWidgetStatusFilterInput`](input_objects.md#workitemwidgetstatusfilterinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.Filter by status. |
| `subscribed` | [`SubscriptionStatus`](enums.md#subscriptionstatus) | Work items the current user is subscribed to. |
| `types` | [`[IssueType!]`](enums.md#issuetype) | Filter work items by the given work item types. |
| `updatedAfter` | [`Time`](scalars.md#time) | Work items updated after the timestamp. |
| `updatedBefore` | [`Time`](scalars.md#time) | Work items updated before the timestamp. |
| `weight` | [`String`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Weight applied to the work item, "none" and "any" values are supported. |
| `weightWildcardId` | [`WeightWildcardId`](enums.md#weightwildcardid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Filter by weight ID wildcard. Incompatible with weight. |
| `workItemTypeIds` | [`[WorkItemsTypeID!]`](scalars.md#workitemstypeid) | Filter work items by work item type global IDs. |

### `workItemExport` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `message` | [`String`](scalars.md#string) | Export request result message. |

## `workItemGenerateWorkplan`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.3.

Generates a workplan for a work item asynchronously through a Duo Agent Platform flow. Available only when the `workplan` feature flag is enabled; returns an error otherwise.

**Input type:** `WorkItemGenerateWorkplanInput`

### `workItemGenerateWorkplan` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item to generate a workplan for. |

### `workItemGenerateWorkplan` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workflow` | [`DuoWorkflow`](objects.md#duoworkflow) | Duo Agent Platform workflow started to generate the workplan. |

## `workItemHierarchyAddChildrenItems`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.

Adds children to a given work item's hierarchy by Global ID.

**Input type:** `WorkItemHierarchyAddChildrenItemsInput`

### `workItemHierarchyAddChildrenItems` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `childrenIds` | [`[WorkItemID!]!`](scalars.md#workitemid) | Global IDs of child work items (maximum is 1000). When the `work_item_hierarchy_add_children_limits` feature flag is enabled, a request can add at most 50 child items. |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |

### `workItemHierarchyAddChildrenItems` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `addedChildren` | [`[WorkItem!]!`](objects.md#workitem) | Work items that were added as children. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `workItemRemoveLinkedItems`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.3.

Remove items linked to the work item.

**Input type:** `WorkItemRemoveLinkedItemsInput`

### `workItemRemoveLinkedItems` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |
| `workItemsIds` | [`[WorkItemID!]!`](scalars.md#workitemid) | Global IDs of the items to unlink. Maximum number of IDs you can provide: 10. |

### `workItemRemoveLinkedItems` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `message` | [`String`](scalars.md#string) | Linked items update result message. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Updated work item. |

## `workItemResolveWorkplanQuestions`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

Resolves every open question the workplan generation flow asked on a work item. Resumes the flow shortly after when the `workplan_auto_resume` feature flag is enabled, otherwise does not resume it. Plain flow comments are converted to resolvable threads first. Available only when the `workplan` feature flag is enabled; returns an error otherwise.

**Input type:** `WorkItemResolveWorkplanQuestionsInput`

### `workItemResolveWorkplanQuestions` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item whose workplan questions to resolve. |

### `workItemResolveWorkplanQuestions` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Work item after the questions were resolved. |

## `workItemResumeWorkplan`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.4.

Resumes a paused workplan generation flow that is awaiting input, sending the replies left on the questions the flow asked. Available only when the `workplan` feature flag is enabled; returns an error otherwise.

**Input type:** `WorkItemResumeWorkplanInput`

### `workItemResumeWorkplan` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item whose workplan generation to resume. |

### `workItemResumeWorkplan` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workflow` | [`DuoWorkflow`](objects.md#duoworkflow) | Duo Agent Platform workflow that was resumed. |

## `workItemSavedViewCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

Creates a saved view.

**Input type:** `WorkItemSavedViewCreateInput`

### `workItemSavedViewCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the saved view. |
| `displaySettings` | [`JSON!`](scalars.md#json) | Display settings associated with the saved view. |
| `filters` | [`WorkItemSavedViewFilterInput!`](input_objects.md#workitemsavedviewfilterinput) | Filters associated with the saved view. |
| `isPrivate` | [`Boolean`](scalars.md#boolean) | Whether the saved view is private. Default is true. |
| `name` | [`String!`](scalars.md#string) | Name of the saved view. |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace to create the saved view in. |
| `private` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 18.10. Replaced by `isPrivate` argument. |
| `sort` | [`WorkItemSort!`](enums.md#workitemsort) | Sort option associated with the saved view. |

### `workItemSavedViewCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedView` | [`WorkItemSavedViewType`](objects.md#workitemsavedviewtype) | Created saved view. |

## `workItemSavedViewDelete`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

Deletes a saved view.

**Input type:** `WorkItemSavedViewDeleteInput`

### `workItemSavedViewDelete` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemsSavedViewsSavedViewID!`](scalars.md#workitemssavedviewssavedviewid) | Global ID of the saved view. |

### `workItemSavedViewDelete` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedView` | [`WorkItemSavedViewType`](objects.md#workitemsavedviewtype) | Deleted saved view. |

## `workItemSavedViewReorder`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

Reorders a saved view for the current user.

**Input type:** `WorkItemSavedViewReorderInput`

### `workItemSavedViewReorder` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemsSavedViewsSavedViewID!`](scalars.md#workitemssavedviewssavedviewid) | Global ID of the saved view to be reordered. |
| `moveAfterId` | [`WorkItemsSavedViewsSavedViewID`](scalars.md#workitemssavedviewssavedviewid) | Global ID of a saved view that the reordered view should be placed after. |
| `moveBeforeId` | [`WorkItemsSavedViewsSavedViewID`](scalars.md#workitemssavedviewssavedviewid) | Global ID of a saved view that the reordered view should be placed before. |

### `workItemSavedViewReorder` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedView` | [`WorkItemSavedViewType`](objects.md#workitemsavedviewtype) | Reordered saved view. |

## `workItemSavedViewSubscribe`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

Subscribes the current user to a saved view.

**Input type:** `WorkItemSavedViewSubscribeInput`

### `workItemSavedViewSubscribe` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemsSavedViewsSavedViewID!`](scalars.md#workitemssavedviewssavedviewid) | Global ID of the saved view to subscribe to. |

### `workItemSavedViewSubscribe` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedView` | [`WorkItemSavedViewType`](objects.md#workitemsavedviewtype) | Subscribed saved view. |

## `workItemSavedViewUnsubscribe`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

Unsubscribes the current user from a saved view.

**Input type:** `WorkItemSavedViewUnsubscribeInput`

### `workItemSavedViewUnsubscribe` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemsSavedViewsSavedViewID!`](scalars.md#workitemssavedviewssavedviewid) | Global ID of the saved view to unsubscribe from. |

### `workItemSavedViewUnsubscribe` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedView` | [`WorkItemSavedViewType`](objects.md#workitemsavedviewtype) | Unsubscribed saved view. |

## `workItemSavedViewUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.

Updates a saved view.

**Input type:** `WorkItemSavedViewUpdateInput`

### `workItemSavedViewUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `description` | [`String`](scalars.md#string) | Description of the saved view. |
| `displaySettings` | [`JSON`](scalars.md#json) | Display settings associated with the saved view. |
| `filters` | [`WorkItemSavedViewFilterInput`](input_objects.md#workitemsavedviewfilterinput) | Filters associated with the saved view. |
| `id` | [`WorkItemsSavedViewsSavedViewID!`](scalars.md#workitemssavedviewssavedviewid) | Global ID of the saved view. |
| `isPrivate` | [`Boolean`](scalars.md#boolean) | Whether the saved view is private. |
| `name` | [`String`](scalars.md#string) | Name of the saved view. |
| `private` | [`Boolean`](scalars.md#boolean) | Deprecated in GitLab 18.10. Replaced by `isPrivate` argument. |
| `sort` | [`WorkItemSort`](enums.md#workitemsort) | Sorting option associated with the saved view. |

### `workItemSavedViewUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `savedView` | [`WorkItemSavedViewType`](objects.md#workitemsavedviewtype) | Updated saved view. |

## `workItemSendToSoftwareFactory`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Sends a work item to the Software Factory. Enables AI planning for the work item, then sets the triage status. With the `ai_catalog_dap_factories` feature flag enabled, the status comes from the enabled Software Factory version of the project. Otherwise, or without an enabled version, it comes from `.gitlab-dap-factory.yml` on the default branch. Once enabled, AI planning cannot be disabled. Available only when the `dap_software_factory` feature flag is enabled for the project or its top-level group.

**Input type:** `WorkItemSendToSoftwareFactoryInput`

### `workItemSendToSoftwareFactory` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |

### `workItemSendToSoftwareFactory` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Work item after mutation. |

## `workItemSettingsUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.

Updates work item settings for a root group or organization. Omit fullPath to update settings for the current organization.

**Input type:** `WorkItemSettingsUpdateInput`

### `workItemSettingsUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `customizableTypeVisibility` | [`Boolean`](scalars.md#boolean) | Whether namespace admins can configure per-type work item visibility. |
| `fullPath` | [`ID`](scalars.md#id) | Full path of the root group. Omit to use the current organization. |

### `workItemSettingsUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItemSettings` | [`WorkItemSettings`](objects.md#workitemsettings) | Work item settings after mutation. |

## `workItemSubscribe`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 16.3.

**Input type:** `WorkItemSubscribeInput`

### `workItemSubscribe` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |
| `subscribed` | [`Boolean!`](scalars.md#boolean) | Desired state of the subscription. |

### `workItemSubscribe` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Work item after mutation. |

## `workItemTypeCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `WorkItemTypeCreateInput`

### `workItemTypeCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `enabledByDefaultForNewNamespaces` | [`Boolean`](scalars.md#boolean) | Indicates the type is enabled by default for new child namespaces. |
| `fullPath` | [`String`](scalars.md#string) | Full path of the root group. |
| `iconName` | [`String!`](scalars.md#string) | Icon name for the work item type. Use the `workItemTypeIconDefinitions` query to retrieve the list of available icon names. |
| `name` | [`String!`](scalars.md#string) | Name for the work item type. |

### `workItemTypeCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItemType` | [`WorkItemType`](objects.md#workitemtype) | Work item type that was created. |

## `workItemTypeUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.10.

**Input type:** `WorkItemTypeUpdateInput`

### `workItemTypeUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `archive` | [`Boolean`](scalars.md#boolean) | Whether to archive the work item type. |
| `enabledByDefaultForNewNamespaces` | [`Boolean`](scalars.md#boolean) | Indicates the type is enabled by default for new child namespaces. |
| `fullPath` | [`String`](scalars.md#string) | Full path of the root group. |
| `iconName` | [`String`](scalars.md#string) | Icon name for the work item type. Use the `workItemTypeIconDefinitions` query to retrieve the list of available icon names. |
| `id` | [`WorkItemsTypeID!`](scalars.md#workitemstypeid) | Global ID of the work item type to update. |
| `name` | [`String`](scalars.md#string) | New name for the work item type. |

### `workItemTypeUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItemType` | [`WorkItemType`](objects.md#workitemtype) | Work item type that was updated. |

## `workItemUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.1.

Updates a work item by Global ID.

**Input type:** `WorkItemUpdateInput`

### `workItemUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `agentPlanWidget` | [`WorkItemWidgetAgentPlanInput`](input_objects.md#workitemwidgetagentplaninput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.0.Input for agent plan widget. |
| `assigneesWidget` | [`WorkItemWidgetAssigneesInput`](input_objects.md#workitemwidgetassigneesinput) | Input for assignees widget. |
| `awardEmojiWidget` | [`WorkItemWidgetAwardEmojiUpdateInput`](input_objects.md#workitemwidgetawardemojiupdateinput) | Input for emoji reactions widget. |
| `colorWidget` | [`WorkItemWidgetColorInput`](input_objects.md#workitemwidgetcolorinput) | Input for color widget. |
| `confidential` | [`Boolean`](scalars.md#boolean) | Sets the work item confidentiality. |
| `crmContactsWidget` | [`WorkItemWidgetCrmContactsUpdateInput`](input_objects.md#workitemwidgetcrmcontactsupdateinput) | Input for CRM contacts widget. |
| `currentUserTodosWidget` | [`WorkItemWidgetCurrentUserTodosInput`](input_objects.md#workitemwidgetcurrentusertodosinput) | Input for to-dos widget. |
| `customFieldsWidget` | [`[WorkItemWidgetCustomFieldValueInputType!]`](input_objects.md#workitemwidgetcustomfieldvalueinputtype) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.Input for custom fields widget. |
| `descriptionWidget` | [`WorkItemWidgetDescriptionInput`](input_objects.md#workitemwidgetdescriptioninput) | Input for description widget. |
| `escalationPolicyWidget` | [`WorkItemWidgetEscalationPolicyInput`](input_objects.md#workitemwidgetescalationpolicyinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Input for escalation policy widget. |
| `escalationStatusWidget` | [`WorkItemWidgetEscalationStatusInput`](input_objects.md#workitemwidgetescalationstatusinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Input for escalation status widget. |
| `healthStatusWidget` | [`WorkItemWidgetHealthStatusInput`](input_objects.md#workitemwidgethealthstatusinput) | Input for health status widget. |
| `hierarchyWidget` | [`WorkItemWidgetHierarchyUpdateInput`](input_objects.md#workitemwidgethierarchyupdateinput) | Input for hierarchy widget. |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item. |
| `iterationWidget` | [`WorkItemWidgetIterationInput`](input_objects.md#workitemwidgetiterationinput) | Input for iteration widget. |
| `labelsWidget` | [`WorkItemWidgetLabelsUpdateInput`](input_objects.md#workitemwidgetlabelsupdateinput) | Input for labels widget. |
| `lockVersion` | [`Int`](scalars.md#int) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.Value of `lockVersion` when the object was last read. If its title or description changed after that, updates that change the title or description fail and return the current object. If omitted, no check is performed. |
| `milestoneWidget` | [`WorkItemWidgetMilestoneInput`](input_objects.md#workitemwidgetmilestoneinput) | Input for milestone widget. |
| `moveAfterId` | [`WorkItemID`](scalars.md#workitemid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Global ID of a work item that should be placed after the work item. |
| `moveBeforeId` | [`WorkItemID`](scalars.md#workitemid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.2.Global ID of a work item that should be placed before the work item. |
| `notesWidget` | [`WorkItemWidgetNotesInput`](input_objects.md#workitemwidgetnotesinput) | Input for notes widget. |
| `notificationsWidget` | [`WorkItemWidgetNotificationsUpdateInput`](input_objects.md#workitemwidgetnotificationsupdateinput) | Input for notifications widget. |
| `progressWidget` | [`WorkItemWidgetProgressInput`](input_objects.md#workitemwidgetprogressinput) | Input for progress widget. |
| `severityWidget` | [`WorkItemWidgetSeverityInput`](input_objects.md#workitemwidgetseverityinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Input for severity widget. |
| `startAndDueDateWidget` | [`WorkItemWidgetStartAndDueDateUpdateInput`](input_objects.md#workitemwidgetstartandduedateupdateinput) | Input for start and due date widget. |
| `stateEvent` | [`WorkItemStateEvent`](enums.md#workitemstateevent) | Close or reopen a work item. |
| `statusWidget` | [`WorkItemWidgetStatusInput`](input_objects.md#workitemwidgetstatusinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.11.Input for status widget. |
| `timeTrackingWidget` | [`WorkItemWidgetTimeTrackingInput`](input_objects.md#workitemwidgettimetrackinginput) | Input for time tracking widget. |
| `title` | [`String`](scalars.md#string) | Title of the work item. |
| `verificationStatusWidget` | [`VerificationStatusInput`](input_objects.md#verificationstatusinput) | Input for verification status widget. |
| `weightWidget` | [`WorkItemWidgetWeightInput`](input_objects.md#workitemwidgetweightinput) | Input for weight widget. |

### `workItemUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Updated work item. |

## `workItemUserPreferenceUpdate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.10.

Create or Update user preferences for a work item type and namespace.

**Input type:** `WorkItemUserPreferenceUpdateInput`

### `workItemUserPreferenceUpdate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `displaySettings` | [`JSON`](scalars.md#json) | Display settings for the work item lists. |  |
| `namespacePath` | [`ID!`](scalars.md#id) | Full path of the namespace on which the preference is set. |  |
| `sort` | [`WorkItemSort`](enums.md#workitemsort) | Sort order for work item lists. | `CREATED_ASC` |
| `workItemTypeId` | [`WorkItemsTypeID`](scalars.md#workitemstypeid) | Global ID of a work item type. |  |

### `workItemUserPreferenceUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `userPreferences` | [`WorkItemTypesUserPreference`](objects.md#workitemtypesuserpreference) | User preferences. |

## `workItemsCsvExport`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 15.10.

**Input type:** `WorkItemsCsvExportInput`

### `workItemsCsvExport` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `assigneeUsernames` | [`[String!]`](scalars.md#string) | Usernames of users assigned to the work item (maximum is 100 usernames). |
| `assigneeWildcardId` | [`AssigneeWildcardId`](enums.md#assigneewildcardid) | Filter by assignee wildcard. Incompatible with `assigneeUsernames`. |
| `authorUsername` | [`String`](scalars.md#string) | Filter work items by author username. |
| `closedAfter` | [`Time`](scalars.md#time) | Work items closed after the date. |
| `closedBefore` | [`Time`](scalars.md#time) | Work items closed before the date. |
| `confidential` | [`Boolean`](scalars.md#boolean) | Filter for confidential work items. If `false`, excludes confidential work items. If `true`, returns only confidential work items. |
| `createdAfter` | [`Time`](scalars.md#time) | Work items created after the timestamp. |
| `createdBefore` | [`Time`](scalars.md#time) | Work items created before the timestamp. |
| `crmContactId` | [`String`](scalars.md#string) | Filter by ID of CRM contact. |
| `crmOrganizationId` | [`String`](scalars.md#string) | Filter by ID of CRM contact organization. |
| `dueAfter` | [`Time`](scalars.md#time) | Work items due after the timestamp. |
| `dueBefore` | [`Time`](scalars.md#time) | Work items due before the timestamp. |
| `healthStatusFilter` | [`HealthStatusFilter`](enums.md#healthstatusfilter) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Health status of the work items, "none" and "any" values are supported. |
| `hierarchyFilters` | [`HierarchyFilterInput`](input_objects.md#hierarchyfilterinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.Filtering options related to the work item hierarchy. |
| `ids` | [`[WorkItemID!]`](scalars.md#workitemid) | Filter by global IDs of work items (maximum is 100 IDs). |
| `iids` | [`[String!]`](scalars.md#string) | List of IIDs of work items. For example, `["1", "2"]` (maximum is 100 IIDs). |
| `in` | [`[IssuableSearchableField!]`](enums.md#issuablesearchablefield) | Specify the fields to perform the search in. Defaults to `[TITLE, DESCRIPTION]`. Requires the `search` argument.'. |
| `includeDescendantWorkItems` | [`Boolean`](scalars.md#boolean) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.Whether to include work items of descendant parents when filtering by parent_ids. |
| `iterationCadenceId` | [`[IterationsCadenceID!]`](scalars.md#iterationscadenceid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Filter by a list of iteration cadence IDs. |
| `iterationId` | [`[ID]`](scalars.md#id) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.List of iteration Global IDs applied to the work items. |
| `iterationWildcardId` | [`IterationWildcardId`](enums.md#iterationwildcardid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Filter by iteration ID wildcard. |
| `labelName` | [`[String!]`](scalars.md#string) | Labels applied to the work item (maximum is 100 labels). |
| `milestoneTitle` | [`[String!]`](scalars.md#string) | Milestone applied to the work item (maximum is 100 milestones). |
| `milestoneWildcardId` | [`MilestoneWildcardId`](enums.md#milestonewildcardid) | Filter by milestone ID wildcard. Incompatible with `milestoneTitle`. |
| `myReactionEmoji` | [`String`](scalars.md#string) | Filter by reaction emoji applied by the current user. Wildcard values `NONE` and `ANY` are supported. |
| `not` | [`NegatedWorkItemFilterInput`](input_objects.md#negatedworkitemfilterinput) | Negated work item arguments. |
| `or` | [`UnionedWorkItemFilterInput`](input_objects.md#unionedworkitemfilterinput) | List of arguments with inclusive `OR`. |
| `parentIds` | [`[WorkItemID!]`](scalars.md#workitemid) | Filter work items by global IDs of their parent items (maximum is 100 IDs). |
| `parentWildcardId` | [`WorkItemParentWildcardId`](enums.md#workitemparentwildcardid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.5.Filter by parent ID wildcard. Incompatible with parentIds. |
| `projectPath` | [`ID!`](scalars.md#id) | Full project path. |
| `relativeDateFilters` | [`WorkItemRelativeDateFiltersInput`](input_objects.md#workitemrelativedatefiltersinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.Date filters relative to today, in the instance time zone. Cannot be combined with the matching absolute argument, such as `createdAfter`. |
| `releaseTag` | [`[String!]`](scalars.md#string) | Release tag associated with the work item's milestone (maximum is 100 tags). Ignored when parent is a group. |
| `releaseTagWildcardId` | [`ReleaseTagWildcardId`](enums.md#releasetagwildcardid) | Filter by release tag wildcard. |
| `search` | [`String`](scalars.md#string) | Search query for title or description. |
| `selectedFields` | [`[AvailableExportFields!]`](enums.md#availableexportfields) | List of selected fields to be exported. Omit to export all available fields. |
| `state` | [`IssuableState`](enums.md#issuablestate) | Current state of the work item. |
| `status` | [`WorkItemWidgetStatusFilterInput`](input_objects.md#workitemwidgetstatusfilterinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.7.Filter by status. |
| `subscribed` | [`SubscriptionStatus`](enums.md#subscriptionstatus) | Work items the current user is subscribed to. |
| `types` | [`[IssueType!]`](enums.md#issuetype) | Filter work items by the given work item types. |
| `updatedAfter` | [`Time`](scalars.md#time) | Work items updated after the timestamp. |
| `updatedBefore` | [`Time`](scalars.md#time) | Work items updated before the timestamp. |
| `weight` | [`String`](scalars.md#string) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Weight applied to the work item, "none" and "any" values are supported. |
| `weightWildcardId` | [`WeightWildcardId`](enums.md#weightwildcardid) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.Filter by weight ID wildcard. Incompatible with weight. |
| `workItemTypeIds` | [`[WorkItemsTypeID!]`](scalars.md#workitemstypeid) | Filter work items by work item type global IDs. |

### `workItemsCsvExport` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `message` | [`String`](scalars.md#string) | Export request result message. |

## `workItemsCsvImport`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.2.

**Input type:** `WorkItemsCsvImportInput`

### `workItemsCsvImport` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `file` | [`Upload!`](scalars.md#upload) | CSV file to import work items from. |
| `projectPath` | [`ID!`](scalars.md#id) | Full project path. |

### `workItemsCsvImport` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `message` | [`String`](scalars.md#string) | Import request result message. |

## `workItemsHierarchyReorder`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 17.3.

Reorder a work item in the hierarchy tree.

**Input type:** `workItemsHierarchyReorderInput`

### `workItemsHierarchyReorder` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `adjacentWorkItemId` | [`WorkItemID`](scalars.md#workitemid) | ID of the work item to move next to. For example, the item above or below. |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item to be reordered. |
| `parentId` | [`WorkItemID`](scalars.md#workitemid) | Global ID of the new parent work item. |
| `relativePosition` | [`RelativePositionType`](enums.md#relativepositiontype) | Position relative to the adjacent work item. Valid values are `BEFORE` or `AFTER`. |

### `workItemsHierarchyReorder` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `adjacentWorkItem` | [`WorkItem`](objects.md#workitem) | Adjacent work item after mutation. |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `parentWorkItem` | [`WorkItem`](objects.md#workitem) | Work item's parent after mutation. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Work item after mutation. |

## `workItemsReorder`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.3.

Reorders a work item.

**Input type:** `workItemsReorderInput`

### `workItemsReorder` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `id` | [`WorkItemID!`](scalars.md#workitemid) | Global ID of the work item to be reordered. |
| `moveAfterId` | [`WorkItemID`](scalars.md#workitemid) | Global ID of a work item that should be placed after the work item. |
| `moveBeforeId` | [`WorkItemID`](scalars.md#workitemid) | Global ID of a work item that should be placed before the work item. |

### `workItemsReorder` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workItem` | [`WorkItem`](objects.md#workitem) | Work item after mutation. |

## `workforceSyncCreate`

- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Starts a sync of the workforce hierarchy of a group from its Workday integration. A sync that is already queued or running runs once more after it finishes. Available only on GitLab.com, and only if the `workday_integration` feature flag is enabled. Ultimate only.

**Input type:** `WorkforceSyncCreateInput`

### `workforceSyncCreate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `groupPath` | [`ID!`](scalars.md#id) | Full path of the top-level group to sync. |

### `workforceSyncCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |

## `workspaceCreate`

**Input type:** `WorkspaceCreateInput`

### `workspaceCreate` arguments {.no_toc}

| Name | Type | Description | Default |
| ---- | ---- | ----------- | ------- |
| `clusterAgentId` | [`ClustersAgentID!`](scalars.md#clustersagentid) | GlobalID of the cluster agent the created workspace will be associated with. |  |
| `desiredState` | [`String!`](scalars.md#string) | Desired state of the created workspace. |  |
| `devfilePath` | [`String`](scalars.md#string) | Project path containing the devfile used to configure the workspace. If not provided, the GitLab default devfile is used. | `null` |
| `devfileRef` | [`String`](scalars.md#string) | Deprecated in GitLab 17.8. Argument is renamed to project_ref. |  |
| `editor` | [`String`](scalars.md#string) | Deprecated in GitLab 17.5. Argument is not used. |  |
| `maxHoursBeforeTermination` | [`Int`](scalars.md#int) | Deprecated in GitLab 17.9. Field is not used. |  |
| `projectId` | [`ProjectID!`](scalars.md#projectid) | ID of the project that will provide the Devfile for the created workspace. |  |
| `projectRef` | [`String`](scalars.md#string) | Project repo git ref. |  |
| `variables` | [`[WorkspaceVariableInput!]`](input_objects.md#workspacevariableinput) | Deprecated in GitLab 18.0. Argument is renamed to workspace_variables. | `[]` |
| `workspaceVariables` | [`[WorkspaceVariableInput!]`](input_objects.md#workspacevariableinput) | Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 18.0.Variables to inject into the workspace. | `[]` |

### `workspaceCreate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workspace` | [`Workspace`](objects.md#workspace) | Created workspace. |

## `workspaceUpdate`

**Input type:** `WorkspaceUpdateInput`

### `workspaceUpdate` arguments {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `desiredState` | [`String!`](scalars.md#string) | Desired state of the created workspace. |
| `id` | [`RemoteDevelopmentWorkspaceID!`](scalars.md#remotedevelopmentworkspaceid) | Global ID of the workspace. |

### `workspaceUpdate` fields {.no_toc}

| Name | Type | Description |
| ---- | ---- | ----------- |
| `errors` | [`[String!]!`](scalars.md#string) | Errors encountered during the mutation. |
| `workspace` | [`Workspace`](objects.md#workspace) | Created workspace. |
