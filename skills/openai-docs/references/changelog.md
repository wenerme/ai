# Updates

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

## What's new






### Share live video in a voice session

Set `session.model` to `gpt-live-1.2` and [add video to your WebRTC connection](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#share-video). Ask the model a question about what’s on camera.





### Test an organization webhook

Use an Admin API key to [create an organization webhook endpoint](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/webhooks/methods/create) and [send a test event](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/webhooks/methods/test). Read `status_code` to check how your server responded.





### Check an agent’s work

In the Agents API public beta, [set a session outcome](https://developers.openai.com/api/docs/guides/agents-api/sessions/outcomes.md#set-an-outcome) with criteria the evaluator can check. Set `outcome.max_iterations` to `2` to allow one revision if the first verdict is `needs_revision`.





### GPT-6.3 Astra

Send a recording to the Responses API and ask what happened between two lines of dialogue. GPT-6.3 Astra can hear sounds a transcript leaves out. For video, add the `video_read` tool so the model can inspect individual frames.

[Start building with GPT-6.3 Astra →](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra.md)





### Find an interruption with audio understanding

Ask GPT-6.3 Astra what interrupted a speaker, then check the timestamp against the recording.

<details>
<summary>Try the audio request</summary>

1. Download the [sample MP3](https://developers.openai.com/audio/audio-understanding/clip.mp3) and [upload it](https://developers.openai.com/api/reference/resources/files/methods/create) with `purpose=user_data`. Copy the returned file ID.
2. Replace `file-abc123` with that ID and send this body to [`POST /v1/responses`](https://developers.openai.com/api/reference/resources/responses/methods/create):

```json
   {
     "model": "gpt-6.3-astra",
     "input": [
       {
         "role": "user",
         "content": [
           { "type": "input_audio", "file_id": "file-abc123" },
           {
             "type": "input_text",
             "text": "What sound interrupted the speaker? Give the time and describe what happened next."
           }
         ]
       }
     ]
   }
```

3. Read the answer in the assistant message. [Play the clip](https://developers.openai.com/api/docs/guides/audio-understanding.md#analyze-an-uploaded-recording) and check the timing: a doorbell rings about four seconds in, and the speaker pauses.

For a follow-up, reuse the file ID with a new question. [Delete the file](https://developers.openai.com/api/reference/resources/files/methods/delete) when you're done.

</details>





### Check the frames returned by video understanding

Find the first bounce in a tennis rally and check which frames GPT-6.3 Astra saw around that time.

<details>
<summary>Inspect a video request and its frames</summary>

1. Download the MP4 from the [video guide](https://developers.openai.com/api/docs/guides/tools-video-understanding.md#analyze-an-uploaded-video) and [upload it](https://developers.openai.com/api/reference/resources/files/methods/create) with `purpose=user_data`. The rally is AI-generated.
2. Replace `file-abc123` with the video file ID and send this body to [`POST /v1/responses`](https://developers.openai.com/api/reference/resources/responses/methods/create). Set `execution` to `server` on both the tool and the video reference.

```json
   {
     "model": "gpt-6.3-astra",
     "tools": [{ "type": "video_read", "execution": "server" }],
     "input": [
       {
         "role": "user",
         "content": [
           {
             "type": "input_video_reference",
             "execution": "server",
             "file_id": "file-abc123"
           },
           {
             "type": "input_text",
             "text": "Find the first visible bounce. Give its time and describe where the ball landed. If you can’t tell, say why."
           }
         ]
       }
     ]
   }
```

3. In `output`, find the `video_read_call` items. For each frame request, compare `start_seconds` and `end_seconds` with the bounce time in the answer. Match the call to its `video_read_call_output` by `call_id`. Look in `output.frames` on the result and read each frame’s `timestamp_seconds`. If the result is missing or contains only a diagnostic message, you can’t verify frame coverage.

A requested interval doesn't show which frames came back. If the bounce falls between samples, [ask for a closer look](https://developers.openai.com/api/docs/guides/tools-video-understanding.md#find-a-moment-in-a-long-video) and check the result against the clip. [Delete the file](https://developers.openai.com/api/reference/resources/files/methods/delete) when you're done.

</details>





### Test a tournament schedule with persistent reasoning

Ask GPT-6.3 Astra for a 28-match tennis schedule, then check that each player changes courts every round and never faces the same opponent twice.

<details>
<summary>Generate and check a schedule</summary>

1. In the [persistent reasoning beta](https://developers.openai.com/api/docs/guides/persistent-reasoning.md#using-persistent-reasoning), use the hosted `clock` tool and omit `reasoning.effort`. The only supported deadline is `24h`. The model can finish sooner, but it can also use more tokens than a standard request. [Compare costs](https://developers.openai.com/api/docs/guides/reasoning.md#controlling-costs) before running a longer task.
2. Send this body to [`POST /v1/responses`](https://developers.openai.com/api/reference/resources/responses/methods/create):

```json
   {
     "model": "gpt-6.3-astra",
     "background": true,
     "input": "Schedule eight players A through H for seven rounds of singles. Each player plays once per round and faces every opponent once. Each player must use all four courts, never the same court in consecutive rounds. Check your schedule. Return one row per round, with four pairs in court order, like AB CD EF GH.",
     "tools": [{ "type": "clock" }],
     "reasoning": { "experimental": { "persistent": { "deadline": "24h" } } }
   }
```

3. Save the response ID. While the status is `queued` or `in_progress`, [poll](https://developers.openai.com/api/docs/guides/background.md#polling-background-responses) with [`GET /v1/responses/{response_id}`](https://developers.openai.com/api/reference/resources/responses/methods/retrieve). If the [deadline expires](https://developers.openai.com/api/docs/guides/persistent-reasoning.md#handle-an-expired-deadline), check for `incomplete_details.reason` set to `reasoning_deadline_exceeded`.
4. When the status is `completed`, check the schedule in the assistant message. Each row should contain A through H exactly once. Sort the letters in each pair so `BA` and `AB` count as the same match. You should have 28 distinct pairs. Track each player’s court number by round. All four courts should appear, with no consecutive repeats.

</details>





### Set a monthly spend limit on one API key

Use the Admin API to set a $100 monthly limit on a test key without changing the production key in the same project.

<details>
<summary>Set the limit with the Admin API</summary>

1. Get the test key’s ID from [List project API keys](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/projects/subresources/api_keys/methods/list). Use the ID, not the secret key, in the URL.
2. With an [Admin API key](https://developers.openai.com/api/docs/guides/admin-apis.md) that can write project API keys, send this body to [`POST /v1/organization/projects/{project_id}/api_keys/{api_key_id}`](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/projects/subresources/api_keys/methods/update). Set `threshold_amount` in cents.

```json
   {
     "spend_limit": {
       "threshold_amount": 10000,
       "currency": "USD",
       "interval": "month"
     }
   }
```

3. Check that the returned key has `spend_limit.threshold_amount` set to `10000`. An `inactive` enforcement status means the key isn’t blocked, not that the limit is off.

When `spend_limit.enforcement.status` is `enforcing`, requests using the test key return HTTP 429 with `api_key_spend_limit_exceeded`. Enforcement can lag, so spending can exceed the limit. [Project and organization limits](https://developers.openai.com/api/docs/guides/spend-limits.md#understand-hard-limit-behavior) still apply to both keys.

You can also [set the limit in the dashboard](https://developers.openai.com/api/docs/guides/spend-limits.md?spend-limit-level=api-key#configure-a-spend-limit) or [restore traffic after a 429](https://developers.openai.com/api/docs/guides/spend-limits.md#restore-api-traffic).

</details>





### Choose a discounted completion window in the Responses API

Set `background_options.completion_window` to `8h` for a 40% discount on Standard token rates for a background request.

<details>
<summary>Submit and poll a background request</summary>

1. For a review that can wait until morning, send this body to [`POST /v1/responses`](https://developers.openai.com/api/reference/resources/responses/methods/create):

```json
   {
     "model": "gpt-6.3-astra",
     "input": "Review this Python function for edge cases: def mean(xs): return sum(xs) / len(xs)",
     "background": true,
     "background_options": { "completion_window": "8h" },
     "service_tier": "default"
   }
```

2. Save the returned `id`. While `status` is `queued` or `in_progress`, [poll](https://developers.openai.com/api/docs/guides/background.md#polling-background-responses) with [`GET /v1/responses/{response_id}`](https://developers.openai.com/api/reference/resources/responses/methods/retrieve) instead of submitting the review again.
3. When `status` is `completed`, read the review from `output`. Check whether the review identifies the division by zero when the list is empty. To skip polling, [subscribe to response webhooks](https://developers.openai.com/api/docs/guides/background.md#receive-results-with-webhooks).

Choose `2h` for a 30% discount. The window is a completion target, not a guarantee. Both options are in public beta on [supported models](https://developers.openai.com/api/docs/guides/background.md#use-discounted-completion-windows) and require Standard processing without streaming. See [window pricing](https://developers.openai.com/api/docs/pricing.md#background-completion-windows).

</details>





### Trace a spending spike to a project and API key

Compare request counts and token usage to tell whether your app sent more requests or used more tokens per request.

<details>
<summary>Compare two days of usage and costs</summary>

1. In [Organization analytics](https://platform.openai.com/settings/organization/analytics/usage), select the day spending rose and the preceding day. Use the same dates for spend and usage.
2. On **Usage**, select **All projects** and group by **Project**. Select the project with the increase, then use **Filters** to narrow the results by **Models** and **API keys**.
3. Compare the same model and key across both days. For example, if each day had 1,000 requests but input tokens rose from 2 million to 4 million, the average input per request doubled from 2,000 to 4,000 tokens. Check what your app added to the prompt or conversation history.

For API reporting, use the same `start_time` and `end_time` for the usage and cost requests and set `bucket_width` to `1d`.

- For [text generation usage](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/usage/methods/completions), set `group_by` to `["project_id", "api_key_id", "model"]`. Divide `input_tokens` by `num_model_requests` when the request count is nonzero. Compare the same group across days so a shift in traffic between models doesn’t look like longer prompts.
- For [organization costs](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/usage/methods/costs), set `group_by` to `["project_id", "api_key_id", "line_item"]`. Check the amounts for that model’s line items.

See [dashboard filters and reporting permissions](https://help.openai.com/en/articles/10478918-reviewing-api-usage-and-costs).

</details>





### Manage organization settings with the Admin API

Use an Admin API key to [read your organization’s settings](https://developers.openai.com/api/reference/resources/admin/subresources/organization/). Check who can create project and service account keys before you change either policy.





### Get notified when a project’s error rate rises

[Create a health alert](https://developers.openai.com/api/docs/guides/health-alerts.md#create-a-custom-alert) for one project. Choose **Error rate**, select HTTP 500, and set a 5% threshold over 15 minutes. Check who will receive the email.





### Break down API costs by line item

[Query the Costs API](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/usage/methods/costs) with `group_by` set to `["line_item"]`. Compare the returned amounts by model and token type where available.

<details>
<summary>Inspect one day’s charges</summary>

1. Use an Admin API key to call `GET /v1/organization/costs`. Set `start_time` to midnight UTC and `end_time` to the next midnight, both in Unix seconds.
2. In the day’s `results` array, find the `line_item` you want to investigate. Read `amount.value` and `amount.currency` together to see the charge.
3. Check `quantity` and `quantity_unit` to see what the charge covers. In the example response, the `gpt-6.3-astra, input_tokens` line shows a charge of $0.054 for 10,000 input tokens.

To see which projects contributed to that charge, pass the exact line item name in `line_items` and add `project_id` to `group_by`.

</details>





### Compare healthcare model configurations

Check [eligibility and supported models](https://help.openai.com/en/articles/20001656-healthcare-model-configurations-in-the-openai-api) for your organization. Web search for these configurations uses a dedicated index of medical sources.





### Test the latest ChatGPT snapshot

Run a set of saved prompts with [`chat-latest`](https://developers.openai.com/api/docs/models/chat-latest) and compare the results with your production model. Repeat the comparison when the snapshot changes.

## Changelog

Upcoming deprecations are listed on the [deprecations page](/api/docs/deprecations).

### December, 2026

#### Dec 21

Feature · Model: gpt-6.2-cyber · API: v1/responses

Organizations approved for [GPT-6.2 Cyber](https://developers.openai.com/api/docs/models/gpt-6.2-cyber) can use the Responses API to investigate vulnerabilities in code and binaries and verify patches. If you already use GPT-6 Cyber, [check access to the new model](https://developers.openai.com/api/docs/guides/daybreak.md#set-up-gpt-62-cyber) before switching.

#### Dec 18

Feature · Model: gpt-live-1.2 · API: v1/live/sessions

[GPT-Live-1.2](https://developers.openai.com/api/docs/models/gpt-live-1.2) accepts live video input during a voice conversation. Set `session.model` to `gpt-live-1.2` and [include video in your WebRTC offer](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#share-video) so callers can share their camera without restarting the call.

To use one of ten new [built-in voices](https://developers.openai.com/api/docs/guides/live-conversations.md#voice-options), set `session.audio.output.voice` when you create the session.

- `tanyang` and `bailin` for Mandarin Chinese
- `senda` and `lino` for Spanish (Spain)
- `yaz` and `orkun` for Turkish
- `sandeul` for Korean
- `aabha` for Indian English
- `yomna` and `nader` for Egyptian Arabic

With [Responses delegation](https://developers.openai.com/api/docs/guides/live-delegation.md#include-the-callers-audio), set `session.delegation.responses.include_input_audio` to `true` to send audio from the latest caller turn alongside the transcript.

Set [`session.speech_eagerness`](https://developers.openai.com/api/docs/guides/live-conversations.md#choose-when-to-start-a-reply) at startup to give callers more time to finish (`"low"`) or encourage earlier replies (`"high"`). Omit it to keep the default, `"medium"`.

#### Dec 15

Feature · API: v1/organization/webhook_endpoints · API: v1/organization/webhook_event_types

Use an Admin API key to [list the webhook event types available to your organization](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/webhooks/subresources/event_types/methods/list), [create an endpoint](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/webhooks/methods/create), and [send a test event](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/webhooks/methods/test). Check `status_code` to see how your server responded. The test can return `success: true` even if your server returned HTTP 500.

#### Dec 15

Update · API: v1/fine_tuning

The [self-serve fine-tuning API](https://developers.openai.com/api/docs/deprecations.md#update-to-openais-self-serve-fine-tuning) shut down. You can no longer create jobs or retrieve job history. Use [`GET /v1/models`](https://developers.openai.com/api/reference/resources/models/methods/list) to find fine-tuned models your project can access. You can still use each one for inference until its base model shuts down.

#### Dec 14

Feature · API: v1/agents/sessions/{session_id}/events

In the Agents API public beta, you can [set an outcome](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/subresources/events/methods/create) to have a separate evaluator check the agent’s work. Send `agent.session.input.set_outcome` with your criteria in `outcome.input`. With `outcome.max_iterations` set to `2`, the agent gets one revision and a second check if the first verdict is [`needs_revision`](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/subresources/events/methods/stream).

#### Dec 11

Feature · Model: gpt-6.3-astra · API: v1/responses · API: v1/chat/completions

[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) is available in the Responses API and Chat Completions for complex coding, visual design, and research. In the Responses API, you can [send audio directly](https://developers.openai.com/api/docs/guides/audio-understanding.md) and ask about speech or other sounds without transcribing the recording first.

See how to [migrate from GPT-6.2 Astra](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra.md#gpt-6.3-astra-migration-quickstart).

#### Dec 11

Feature · Model: gpt-6.3-astra · API: v1/responses

Use the [video understanding tool](https://developers.openai.com/api/docs/guides/tools-video-understanding.md) (`video_read`) in the Responses API to let GPT-6.3 Astra choose which parts of a video to inspect. It can revisit a segment to sample more frames or listen to the audio.

#### Dec 11

Feature · Model: gpt-6.3-astra · API: v1/responses

[Persistent reasoning](https://developers.openai.com/api/docs/guides/persistent-reasoning.md) is now in beta in the Responses API. Give GPT-6.3 Astra a goal and up to 24 hours per turn to use tools, check its work, and try another approach.

#### Dec 11

Feature · Model: gpt-6.3-astra-healthcare · Model: gpt-6.1-terra-healthcare · Model: gpt-6-luna-healthcare · API: v1/responses

[Eligible customers](https://help.openai.com/en/articles/20001656-healthcare-model-configurations-in-the-openai-api) can now use [Healthcare model configurations](https://developers.openai.com/api/docs/pricing.md#healthcare-model-configurations) for GPT-6.3 Astra, GPT-6.1 Terra, and GPT-6 Luna in the Responses API. When these models use [web search](https://developers.openai.com/api/docs/guides/tools-web-search.md), they search a dedicated index of medical sources.

#### Dec 11

Feature · API: v1/organization/text_watermarking · API: v1/organization/projects/{project_id}/text_watermarking

If your organization has access to text watermarking, you can now use an Admin API key to read and update which models watermark their output. Projects inherit the [organization default](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/text_watermarking/methods/update/) unless you [set a project override](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/projects/subresources/text_watermarking/methods/update/).

#### Dec 6

Update

Released [OpenAI Java SDK 5.0](https://github.com/openai/openai-java/releases/tag/v5.0.0) with improved extensibility, updated runtime dependencies, a standalone Responses API package, and removal of retired APIs.

#### Dec 4

Feature · API: v1/organization · API: v1/organization/service_tier_settings · API: v1/organization/api_key_settings

Use an Admin API key to [read](https://developers.openai.com/api/reference/resources/admin/subresources/organization/methods/retrieve) and [update](https://developers.openai.com/api/reference/resources/admin/subresources/organization/methods/update) your organization’s profile and settings. Set its display name and description, choose which [optional service tiers](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/service_tier_settings/methods/update) projects can use, and control creation of [user-owned project API keys and service account API keys](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/api_key_settings/methods/update).

Manage these settings through the Admin API, the [OpenAI CLI](https://github.com/openai/openai-cli), supported [OpenAI SDKs](https://developers.openai.com/api/docs/guides/admin-apis.md#use-an-admin-api-key-with-the-sdk), or the [OpenAI Terraform provider](https://github.com/openai/terraform-provider-openai).

#### Dec 3

Feature

Released [Health alerts](https://developers.openai.com/api/docs/guides/health-alerts.md) which allows platform users to get notified when certain metrics violate thresholds or when certain events are triggered, through the configured notification mechanisms.

#### Dec 2

Update

Released [OpenAI Go SDK 4.0](https://github.com/openai/openai-go/releases/tag/v4.0.0) with support for base64-encoded embeddings, improved request serialization, stronger authentication and webhook verification, and removal of retired APIs.

### November, 2026

#### Nov 24

Update · Model: chat-latest

Updated the **chat-latest** snapshot, which points to the latest model available in ChatGPT for Plus, Pro, Business and Enterprise users. We recommend leveraging the [GPT-6.2 model family](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra.md) for production API usage, but feel free to use this model to test the latest improvements for chat use cases. The underlying model snapshot will be regularly updated. Read more [here](https://developers.openai.com/api/docs/models/chat-latest).

#### Nov 24

Feature · Model: gpt-6.2-astra-healthcare · Model: gpt-6.2-sol-healthcare · Model: gpt-6-astra-healthcare · Model: gpt-6.1-sol-healthcare · API: v1/responses

Released [Healthcare model configurations](https://developers.openai.com/api/docs/pricing.md#healthcare-model-configurations) for the Responses API, pairing select OpenAI models with a harness tailored to clinical questions. When the model uses [web search](https://developers.openai.com/api/docs/guides/tools-web-search.md), it searches a dedicated index of medical sources.

#### Nov 21

Update

Released [OpenAI Ruby SDK 1.0](https://github.com/openai/openai-ruby/releases/tag/v1.0.0) with stronger compatibility guarantees, improved Responses API types, support for named graders, and removal of retired APIs.

#### Nov 19

Feature · Model: gpt-live-1.1 · API: v1/live/sessions

[GPT-Live-1.1](https://developers.openai.com/api/docs/models/gpt-live-1.1) improves pronunciation, accent consistency, and transcription in multilingual voice conversations. Use `gpt-live-1.1` in an existing Live session configuration and [describe in plain language when to delegate](https://developers.openai.com/api/docs/guides/live-prompting.md#recommended-prompt-structure) to your backend.

[Configure standby](https://developers.openai.com/api/docs/guides/live-conversations.md#configure-standby) for GPT-Live-1 and GPT-Live-1.1 WebRTC sessions to pause inference during inactivity and resume when someone speaks.

#### Nov 17

Feature · Model: gpt-6.2-astra · Model: gpt-6.2-sol · API: v1/responses · API: v1/chat/completions

Use [GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) for demanding reasoning and coding tasks, or [GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol) for everyday coding and agent workflows. Both models support the Responses API and Chat Completions. Tool calling requires the Responses API.

GPT-6.2 changes how the Responses API preserves reasoning when you edit a conversation’s prefix and how it handles the top-level `instructions` field. See the [GPT-6.2 migration guide](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra.md#migration-quickstart) for details and recommended updates to your integration.

#### Nov 17

Feature · Model: gpt-6.2-astra · Model: gpt-6.2-sol · Model: gpt-6.1-terra · Model: gpt-6-luna · API: v1/responses

Choose a two-hour or eight-hour [background completion window](https://developers.openai.com/api/docs/guides/background.md#use-discounted-completion-windows) in the Responses API public beta. Model token rates are 30% lower than Standard for the two-hour window and 40% lower for the eight-hour window.

New models will not support [Flex processing](https://developers.openai.com/api/docs/guides/flex-processing.md). Flex remains available on supported models while the beta winds down.

#### Nov 16

Feature · Model: omni-moderation-csam-latest · API: v1/moderations

Approved organizations can use the [OpenAI CSAM Image Classifier](https://developers.openai.com/api/docs/guides/csam-classifier.md) at no cost to help prioritize images for human review. The model returns separate signals for potential child sexual abuse material (CSAM) and potential AI-generated CSAM.

#### Nov 5

Feature · Model: gpt-6-cyber

Use [GPT-6 Cyber](https://developers.openai.com/api/docs/models/gpt-6-cyber) to investigate vulnerabilities, reproduce them in an authorized test environment, and verify fixes. See [Daybreak setup](https://developers.openai.com/api/docs/guides/daybreak.md#set-up-gpt-6-cyber) before sending your first request.

#### Nov 4

Feature · Model: gpt-image-2.6-sunburst · Model: gpt-image-2.6-flare · API: v1/images/generations · API: v1/images/edits

Released [GPT-Image-2.6 Sunburst](https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst) and [GPT-Image-2.6 Flare](https://developers.openai.com/api/docs/models/gpt-image-2.6-flare) for image generation and editing, with adjustable complexity, SVG generation, and animated GIF generation. Added markup-guided editing for supported GPT-Image-2.5 and GPT-Image-2.6 models.

See the [image generation guide](https://developers.openai.com/api/docs/guides/image-generation.md#gpt-image-26).

#### Nov 2

Feature · Model: gpt-live-1 · API: v1/live/sessions

Outbound SIP calling is now available to all organizations through the Live API. Connect GPT-Live to a phone number through your SIP provider. See the [SIP guide](https://developers.openai.com/api/docs/guides/voice-sip.md?api=live#place-an-outbound-call).

### October, 2026

#### Oct 30

Update · API: v1/agents · API: v1/agents/sessions

You can now [update the tools in an existing session](https://developers.openai.com/api/docs/guides/agents-api/configuration.md#update-settings-for-an-existing-session) in the Agents API public beta. Updates replace the full tool list. Function tools and MCP servers change on the next model call; built-in tools change by the next turn.

Context compaction now runs in the background by default. Set `compaction.async` to `false` for blocking compaction. Background compaction may increase token usage.

Added opt-in experimental time awareness. Set `experimental.time_awareness` to `true` to give the model periodic current-time reminders. It is disabled by default. See the [agent configuration reference](https://developers.openai.com/api/reference/resources/beta/subresources/agents/methods/create) for compaction and experimental settings.

#### Oct 30

Feature · API: v1/agents/sessions

Added automatic review for eligible Agents API projects. Set the session's `review` field to `"auto_review"` to have a model approve or deny supported tool and permission requests based on conversation intent and risk. See the [automatic review guide](https://developers.openai.com/api/docs/guides/agents-api/sessions/approvals.md) for supported requests, limitations, and additional token billing.

#### Oct 30

Feature · Model: gpt-6-rosalind

Released [GPT-6 Rosalind](https://developers.openai.com/api/docs/pricing.md#life-sciences-models), bringing specialized biological reasoning with scientific tool use to complex life sciences research. Access is available to organizations approved for Rosalind Research through the [trusted-access program](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research) for internal research by authorized users.

#### Oct 28

Feature

Eligible ChatGPT Pro and Business subscribers can now claim up to $500 per month in free API credits as a subscription benefit. Activate the benefit from ChatGPT or API Platform by linking an API organization you own. See [API credits for ChatGPT subscribers](https://developers.openai.com/api/docs/guides/chatgpt-api-credits.md) for credit amounts, eligibility, and how to claim.

#### Oct 26

Feature · Model: gpt-6.1-terra · API: v1/responses · API: v1/chat/completions

Released [GPT-6.1 Terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra), a fast, efficient model for visual reasoning, precise computer use, and clear, natural writing.

See the [GPT-6 guide](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra.md#gpt-61-terra) for prompting and migration guidance.

#### Oct 23

Feature · API: v1/agents/automations

Added [scheduled automations](https://developers.openai.com/api/docs/guides/agents-api/sessions/automations.md) to the Agents API public beta. Schedule one-time or recurring tasks in new or existing sessions. Enable the `automations` tool to let an agent schedule its own follow-ups in the current session.

#### Oct 22

Update · Model: gpt-6-luna · API: v1/decisions

The [Decisions API](https://developers.openai.com/api/docs/guides/decisions.md) is now generally available with `gpt-6-luna`. Cache shared input across requests for prompt-cache discounts, include images in individual question instructions, and pass structured data directly with `input_json`. Each request now supports up to 400 questions, increased from 200 in public beta. Review the [changes since public beta](https://developers.openai.com/api/docs/guides/decisions.md#whats-new).

#### Oct 21

Feature

You can now choose which service tiers projects can use in Platform settings. Organization settings can restrict service tiers for all projects. See [service tier errors](https://developers.openai.com/api/docs/guides/error-codes.md).

#### Oct 20

Feature · API: v1/responses

You can now choose 12-hour prompt caching in the API. 12-hour prompt caching keeps shared instructions, tools, and context cached longer to benefit from lower cached-input pricing, even when requests are hours apart. 12-hour cache writes cost 2.5x the input token price. Read more [here](https://developers.openai.com/api/docs/guides/prompt-caching.md).

#### Oct 16

Feature · Model: gpt-live-1 · API: v1/audio/voices · API: v1/live/sessions

Released [prompt-to-voice](https://developers.openai.com/api/docs/guides/custom-voices.md#create-a-voice-from-a-description) for all API customers. Create a custom voice from a text description through the API or voice Playground, then reuse it in GPT-Live sessions. Creating a prompt-generated voice is free; speech generation uses regular GPT-Live session billing.

Added nine [natural voices for GPT-Live](https://developers.openai.com/api/docs/guides/live-conversations.md#voice-options): Nuri, Juni, and Flitz (German); Brise and Sillage (French); Nira (Hindi); Harema and Shida (Japanese); and Noeul (Korean).

#### Oct 16

Feature · API: v1/agents

[OpenAI-hosted sandboxes](https://developers.openai.com/api/docs/guides/agents-api/environments/openai-hosted.md) in the Agents API now include the Artifact SDK and skills for creating and editing spreadsheets, presentations, and Word documents.

Added [Ultrafast mode](https://developers.openai.com/api/docs/guides/ultrafast-mode.md) to the Agents API. Set `agent.service_tier` to `ultrafast` with a supported model to reduce the time between generated tokens.

#### Oct 15

Feature · Model: gpt-live-1 · Model: gpt-6-luna · API: v1/live/sessions

Added native [Decisions integration in GPT-Live](https://developers.openai.com/api/docs/guides/decisions-voice.md). Your app can act while your user is speaking or react to what Live says. Let Live call Decisions directly through native delegation, or trigger decisions as input or output transcript deltas arrive.

#### Oct 9

Feature · API: v1/agents

You can now [pre-warm an OpenAI-hosted sandbox](https://developers.openai.com/api/docs/guides/agents-api/environments/prewarmed.md) before attaching it to an Agents API session. Prewarming improves latency by creating and configuring the sandbox before a user finishes sending their message. This means the user doesn't have to wait for all this work to complete.

OpenAI-hosted sandbox compute is now billed during active turns. You no longer pay for idle time between turns.

#### Oct 8

Feature · Model: gpt-6.1-sol · API: v1/responses

Added [Ultrafast mode](https://developers.openai.com/api/docs/guides/ultrafast-mode.md) for [GPT-6.1 Sol](https://developers.openai.com/api/docs/models/gpt-6.1-sol) in the Responses API. Use `gpt-6.1-sol` with `service_tier: "ultrafast"` to reduce the time between generated output tokens. It is available to all API users, subject to rate limits, with global processing and US and EU data residency. See [Ultrafast pricing](https://developers.openai.com/api/docs/pricing.md?latest-pricing=ultrafast).

#### Oct 7

Update · Model: chat-latest

Updated the **chat-latest** snapshot, which points to the latest model available in ChatGPT for Plus, Pro, Business and Enterprise users. We recommend leveraging the [GPT-6 model family](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra.md) for production API usage, but feel free to use this model to test the latest improvements for chat use cases. The underlying model snapshot will be regularly updated. Read more [here](https://developers.openai.com/api/docs/models/chat-latest).

#### Oct 6

Feature · Model: gpt-6-luna · API: v1/decisions

Released the [Decisions API](https://developers.openai.com/api/docs/guides/decisions.md) in beta with `gpt-6-luna`. Turn text and images into typed answers 10x faster than the Responses API.

#### Oct 6

Update

Simplified API usage tiers from five to three: Build, Launch, and Grow. Organizations automatically upgrade as total credit purchases reach tier minimums. See [usage tiers](https://developers.openai.com/api/docs/guides/rate-limits.md#usage-tiers) for monthly usage limits and how to view rate limits for each model.

#### Oct 5

Feature

Added an in-product flow for HIPAA compliance support in API [Organization settings > General](https://platform.openai.com/settings/organization/general). Admins of eligible organizations can now accept the standard Business Associate Agreement (BAA) and enable HIPAA compliance support for their organization. See the [Help Center](https://help.openai.com/en/articles/8660679-getting-a-business-associate-agreement-for-the-openai-api) for eligibility, covered services, and configuration requirements.

#### Oct 2

Feature · API: v1/agents/sessions

Added [item history for individual root-agent turns](https://developers.openai.com/api/docs/guides/agents-api/sessions/events.md#fetch-items-and-turns) in the Agents API public beta. Retrieve a turn's messages and tool calls without listing the entire session's history.

### September, 2026

#### Sep 29

Feature

Added [computer use](https://developers.openai.com/api/docs/guides/agents-api/tools/computer-use.md) to the Agents API. Agents can complete tasks in an OpenAI-hosted browser, with website access approvals and sign-in handled by your application.

#### Sep 29

Feature · Model: gpt-6.1-sol · API: v1/responses · API: v1/chat/completions

Released [GPT-6.1 Sol](https://developers.openai.com/api/docs/models/gpt-6.1-sol) (`gpt-6.1-sol`) for complex coding and professional work at a lower cost than GPT-6 Astra.

Standard pricing per 1M tokens for prompts with up to 272K input tokens is $2 input, $0.10 cached input, $2.50 cache write, and $10 output.

GPT-6.1 Sol also supports [Multi-agent](https://developers.openai.com/api/docs/guides/responses-multi-agent.md) in beta. Let the model delegate work to subagents in a Responses API request.

Use the Responses API for tool calling. See [GPT-6 model guidance](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra.md#gpt-61-sol) for reasoning settings and [pricing](https://developers.openai.com/api/docs/pricing.md) for available processing tiers.

#### Sep 29

Feature · Model: gpt-6-astra · API: v1/responses

Added [Ultrafast mode](https://developers.openai.com/api/docs/guides/ultrafast-mode.md) for GPT-6 Astra in the Responses API. Use `gpt-6-astra` with `service_tier: "ultrafast"` to reduce the time between generated output tokens. It is available to API customers, subject to rate limits, with global processing and US data residency. EU and other regional inference residency aren't supported. See [Ultrafast pricing](https://developers.openai.com/api/docs/pricing.md?latest-pricing=ultrafast).

#### Sep 25

Fix · Model: gpt-6-sol · Model: gpt-6-luna

Fixed a bug in image encoding that degraded image understanding in [GPT-6 Sol](https://developers.openai.com/api/docs/models/gpt-6-sol) and [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna). This update improves results on visual tasks in the API and Codex, including computer use.

If your use cases involve image inputs, we recommend rerunning your evaluations and retrying workflows affected by the issue.

#### Sep 22

Feature · Model: gpt-6-sol · Model: gpt-6-luna · API: v1/responses · API: v1/chat/completions

Released [GPT-6 Sol](https://developers.openai.com/api/docs/models/gpt-6-sol) (`gpt-6-sol`) and [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna) (`gpt-6-luna`).

These reasoning models accept text and image inputs and generate text through the Responses and Chat Completions APIs.

Standard pricing per 1M tokens for prompts with up to 272K input tokens:

- GPT-6 Sol: $2 input, $0.20 cached input, and $10 output.
- GPT-6 Luna: $0.10 input, $0.01 cached input, and $0.50 output.

Compare capabilities in the [model catalog](https://developers.openai.com/api/docs/models), and see [pricing](https://developers.openai.com/api/docs/pricing.md) for cache writes, longer prompts, and other processing tiers.

#### Sep 15

Feature

Added API key creation governance controls at the organization and project levels. Administrators can allow only service-account keys, allow only user-owned project keys, or disable all new API key creation. Organization restrictions take precedence over project settings, and existing API keys are unaffected. See [production best practices](https://developers.openai.com/api/docs/guides/production-best-practices.md#api-keys) for details.

#### Sep 10

Feature

You can now set expiration dates when creating project API keys. Administrators can also enforce a maximum key lifetime at the organization or project level in Platform settings, requiring newly created keys to expire within the configured limit. See [production best practices](https://developers.openai.com/api/docs/guides/production-best-practices.md#api-keys) for guidance on key expiration and rotation.

#### Sep 10

Feature

Released the [Agents API](https://developers.openai.com/api/docs/guides/agents-api/overview.md) in public beta. Build agents with a managed Codex harness while OpenAI handles session orchestration, context compaction, and recovery.

Use durable sessions to continue work across turns, stream progress, and connect your own tools and MCP servers. Run agents in OpenAI-hosted sandboxes or connect a sandbox from your own infrastructure or a supported provider.

Start with the [Agents API quickstart](https://developers.openai.com/api/docs/guides/agents-api/quickstart.md).

#### Sep 10

Feature · Model: gpt-live-1 · API: v1/live/sessions

[GPT-Live-1](https://developers.openai.com/api/docs/models/gpt-live-1) is now generally available in the API. Build full-duplex voice conversations that can continue while a backend model or agent handles reasoning and tools.

Use Responses delegation with an OpenAI model, or client delegation to connect your own backend. Voice sessions cost $0.05 per minute, billed per second; backend model and tool usage is charged separately.

Start with [GPT-Live](https://developers.openai.com/api/docs/guides/live.md), [prompting](https://developers.openai.com/api/docs/guides/live-prompting.md), and [migration guidance](https://developers.openai.com/api/docs/guides/live-migration.md). See [pricing](https://developers.openai.com/api/docs/pricing.md) for details.

#### Sep 8

Feature · API: v1/responses

[Prompt Cache Diagnostics](https://developers.openai.com/api/docs/guides/prompt-caching/diagnostics.md) is now generally available in the Responses API for GPT-5.6 and later supported models.

Compare cache reuse against a previous response, identify reasons for cache misses, and follow troubleshooting guidance to improve cache reuse.

#### Sep 8

Feature · Model: gpt-image-2.5-sunburst · Model: gpt-image-2.5-flare · API: v1/images · API: v1/responses

Released [GPT-Image-2.5 Sunburst](https://developers.openai.com/api/docs/models/gpt-image-2.5-sunburst) and [GPT-Image-2.5 Flare](https://developers.openai.com/api/docs/models/gpt-image-2.5-flare) for image generation and editing through the Image API and the Responses API image generation tool.

Use Sunburst for workflows where editing precision matters most, or Flare for fast, high-quality everyday image generation. Both models support the new `xhigh` and `max` quality settings and use GPT Image 2 token rates. See the [image generation guide](https://developers.openai.com/api/docs/guides/image-generation.md) and [pricing](https://developers.openai.com/api/docs/pricing.md#image-generation).

#### Sep 8

Feature · Model: gpt-rosalind-research

GPT-Rosalind (`gpt-rosalind-research`) is now generally available through the [trusted-access program](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research) for approved internal life sciences research.

Standard pricing is $5 per 1M input tokens, $0.50 per 1M cached input tokens, and $25 per 1M output tokens. Billing begins on October 5, 2026. See [pricing](https://developers.openai.com/api/docs/pricing.md) for details.

#### Sep 3

Feature · Model: gpt-6-astra · API: v1/responses · API: v1/chat/completions

Released [GPT-6 Astra](https://developers.openai.com/api/docs/models/gpt-6-astra), our most capable model, built for the hardest end-to-end work.

Use GPT-6 Astra for reasoning, coding, computer use, research, and document creation. It combines these capabilities to carry complex tasks from an initial request to a finished result, using the context and tools you provide.

Key changes to consider when migrating:

- GPT-6 Astra does not support the `none` reasoning effort level.
- GPT-6 Astra does not support custom `temperature` or `top_p` values or log probabilities (`logprobs`).
- Tool calling requires the Responses API. If you use tools with Chat Completions, follow the [Responses migration guide](https://developers.openai.com/api/docs/guides/migrate-to-responses.md).
- [Misalignment monitoring](https://developers.openai.com/api/docs/guides/safety-checks/misalignment-monitoring.md) asynchronously checks for potential issues during agent work in supported Responses API requests. Checks can trigger safety alerts or stop a conversation for review.

Start with [Using GPT-6 Astra](https://developers.openai.com/api/docs/guides/latest-model/gpt-6-astra.md) for capabilities, prompting, and migration guidance. Explore [computer use](https://developers.openai.com/api/docs/guides/tools-computer-use.md) for browser and desktop workflows, and see [pricing](https://developers.openai.com/api/docs/pricing.md) for available inference tiers.

#### Sep 3

Feature · API: v1/responses

Added new controls for long-running work with GPT-6 Astra in the Responses API:

- [Async tool calling](https://developers.openai.com/api/docs/guides/async-tool-calling.md): Let the model continue working while your application runs function or custom tools, then return results as they become available.
- [Mid-turn steering](https://developers.openai.com/api/docs/guides/steering.md): Send additional instructions while a response is in progress over WebSockets, so the model can incorporate corrections or changing requirements.
- [Change reasoning effort mid-conversation](https://developers.openai.com/api/docs/guides/reasoning.md#change-reasoning-mid-conversation): Increase effort for difficult work or reduce it for routine follow-ups while preserving the cached prompt prefix.

#### Sep 2

Update

Updated API errors so applications can distinguish traffic that increases too quickly from temporary model overload.

Traffic that increases too quickly can return a `429` error with the `slow_down` code. Temporary model overload returns a `503` error with the `server_is_overloaded` code. Both responses may include `Retry-After`. When the header is present, wait at least as long as it specifies before retrying. If it's missing, use exponential backoff. See the [error codes guide](https://developers.openai.com/api/docs/guides/error-codes.md) and [rate limits guide](https://developers.openai.com/api/docs/guides/rate-limits.md).

#### Sep 1

Update

Connections to `api.openai.com` can now use IPv6.

### August, 2026

#### Aug 29

Feature

[Mutual TLS (mTLS)](https://developers.openai.com/api/docs/guides/mutual-tls.md) and [X.509 workload identity federation](https://developers.openai.com/api/docs/guides/workload-identity-federation/x509.md) are now generally available for the OpenAI API. Configure certificates and X.509 identity providers directly in the [Platform console](https://platform.openai.com/settings/organization/security), with access controlled by your organization's roles and permissions.

#### Aug 26

Update · Model: whisper-1 · Model: gpt-4o-transcribe · Model: gpt-4o-mini-transcribe · Model: gpt-4o-transcribe-diarize · API: v1/audio/transcriptions · API: v1/realtime

Announced the deprecation of `whisper-1`, `gpt-4o-transcribe`, `gpt-4o-mini-transcribe`, and `gpt-4o-transcribe-diarize`. These models will shut down on February 26, 2027. Migrate to [`gpt-live-transcribe`](https://developers.openai.com/api/docs/models/gpt-live-transcribe) or [`gpt-transcribe`](https://developers.openai.com/api/docs/models/gpt-transcribe). See the [transcription guide](https://developers.openai.com/api/docs/guides/transcription.md) and [deprecations page](https://developers.openai.com/api/docs/deprecations.md).

The Assistants API shut down on August 26, 2026. Migrate to the Responses API and Conversations API using the [migration guide](https://developers.openai.com/api/docs/assistants/migration.md).

#### Aug 21

Feature

API customers can now select regional processing for an individual request by using a prefixed domain with an API key from a project having Global geography. Existing eligibility, data retention control, endpoint, and model support requirements continue to apply. Learn more in the [data controls guide](https://developers.openai.com/api/docs/guides/data-residency.md#select-a-processing-region-per-request).

#### Aug 21

Update · Model: gpt-5.6-sol

GPT-5.6 Sol now costs $4 per million input tokens and $20 per million output tokens, representing 20% lower input pricing and 33% lower output pricing. GPT-5.6 Sol’s promotional pricing is available at least through November 21, 2026. See [pricing details](https://developers.openai.com/api/docs/pricing.md).

#### Aug 20

Feature

Released the [Prompt Caching dashboard](https://platform.openai.com/usage?usage_section=prompt-caching) on the OpenAI API platform. Track your cache hit rate over time, cache reads per write, and the breakdown of cache-read, cache-write, and uncached tokens to understand your caching efficiency and identify opportunities to improve. Filter metrics by model and service tier.

#### Aug 20

Update · Model: gpt-image-2 · Model: gpt-image-2-2026-04-21 · API: v1/images/generations · API: v1/images/edits · API: v1/responses

Transparent backgrounds are now available in preview for `gpt-image-2` and `gpt-image-2-2026-04-21` in the Images API and the Responses API image generation tool. Set `background` to `transparent` and use `png` or `webp` output; `jpeg` does not support transparent backgrounds. Learn more in the [image generation guide](https://developers.openai.com/api/docs/guides/image-generation.md#customize-image-output).

#### Aug 13

Announcement

Announced Ultrafast mode, a new API service tier for GPT-5.6 Sol that runs up to 14x faster than Standard processing. Available in limited preview to select customers. Sign up to receive updates on Ultrafast mode [here](https://openai.com/form/ultrafast/).

#### Aug 7

Feature · Model: gpt-5.6-cyber · Model: gpt-daybreak-red-latest · Model: gpt-daybreak-blue-latest · API: v1/responses

Daybreak now offers two access tiers for approved defenders: Daybreak Blue and Daybreak Red. Use them to move from security findings to validated fixes in explicitly authorized engagements.

Start with Daybreak Blue for most defensive security work. It provides access to general-purpose models such as GPT-5.6 Sol for vulnerability discovery, secure code review, detection engineering, incident response, malware analysis, and patch validation. Read more [here](https://developers.openai.com/api/docs/models/gpt-daybreak-blue-latest).

Daybreak Red provides separately approved access to purpose-trained models such as [GPT-5.6 Cyber](https://developers.openai.com/api/docs/models/gpt-5.6-cyber) for authorized vulnerability reproduction, exploit validation, penetration testing, red teaming, and complex system analysis.

These models require separate approval and provisioning. You can apply to join the Daybreak program [here](https://openai.com/daybreak/). More details on pricing [here](https://developers.openai.com/api/docs/pricing.md).

#### Aug 6

Update · Model: chat-latest

Updated the **chat-latest** snapshot, which points to the latest model available in ChatGPT for Plus and Pro users. We recommend leveraging [GPT-5.6 Sol](https://developers.openai.com/api/docs/models/gpt-5.6-sol) for production API usage, but feel free to use this model to test the latest improvements for chat use cases. The underlying model snapshot will be regularly updated. Read more [here](https://developers.openai.com/api/docs/models/chat-latest).

#### Aug 5

Update · Model: gpt-5.6-sol · Model: gpt-5.6-terra · Model: gpt-5.6-luna

Fast mode now supports long-context requests for GPT-5.6 Sol, GPT-5.6 Terra, and GPT-5.6 Luna. As of today, long-context prompts exceeding 272K tokens can run in [Fast mode](https://developers.openai.com/api/docs/guides/fast-mode.md), delivering speeds up to 2.5× faster than the Standard tier. See [pricing details](https://developers.openai.com/api/docs/pricing.md).

#### Aug 4

Feature

Customers can now filter and group data by API key in the [Usage and Costs dashboards](https://platform.openai.com/settings/organization/usage). The Usage API (for example, [completion usage](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/usage/methods/completions)) and [Costs API](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/usage/methods/costs) also support the API key dimension for programmatic reporting and analysis.

### July, 2026

#### Jul 30

Update · Model: gpt-5.6-sol · Model: gpt-5.6-terra · Model: gpt-5.6-luna · API: v1/responses · API: v1/chat/completions

Starting July 30, GPT-5.6 Luna costs 80% less, while GPT-5.6 Terra costs 20% less. See [pricing details](https://developers.openai.com/api/docs/pricing.md).

We're also introducing [Fast mode](https://developers.openai.com/api/docs/guides/fast-mode.md) in the API, which replaces our Priority Processing offering. For GPT-5.6 Sol, Fast mode now delivers up to 2.5× faster speeds than standard processing at twice the price. This change is backward compatible: requests tagged priority will automatically use Fast mode.

#### Jul 29

Feature

Released the official [OpenAI Terraform provider](https://developers.openai.com/api/docs/guides/terraform.md) for managing OpenAI API Platform resources as infrastructure as code.

Provision and manage projects, users, groups, roles, access assignments, service accounts, certificates, invitations, and project-level rate limits. Use standard Terraform workflows to review and apply changes, import existing resources, and detect and reconcile configuration drift. Install the provider from the [Terraform Registry](https://registry.terraform.io/providers/openai/openai/latest).

#### Jul 28

Feature · Model: gpt-transcribe · Model: gpt-live-transcribe · API: v1/audio/transcriptions · API: v1/realtime

Released [GPT-Transcribe](https://developers.openai.com/api/docs/models/gpt-transcribe) for accurate file transcription and final transcripts of committed Realtime turns, along with [GPT-Live-Transcribe](https://developers.openai.com/api/docs/models/gpt-live-transcribe) for low-latency streaming transcription.

Both models support free-form transcription context, keyword hints, and multiple expected input languages. Compare supported outputs and workflows in the [transcription guide](https://developers.openai.com/api/docs/guides/transcription.md).

#### Jul 22

Feature

Added hard spend limits for organizations and projects on the OpenAI API platform. Set a monthly cap that causes affected API requests to return a `429` error when tracked spend reaches the limit. Use spend alerts for notification before traffic is interrupted. Read more in the [spend limits guide](https://developers.openai.com/api/docs/guides/spend-limits.md).

#### Jul 9

Feature · Model: gpt-5.6-sol · Model: gpt-5.6-terra · Model: gpt-5.6-luna · API: v1/responses · API: v1/chat/completions · API: v1/batches

Released the [GPT-5.6 model family](https://developers.openai.com/api/docs/guides/latest-model/gpt-5.6.md), including GPT-5.6 Sol for frontier capability, GPT-5.6 Terra for a balance of intelligence and cost, and GPT-5.6 Luna for efficient, high-volume workloads. The `gpt-5.6` alias routes requests to `gpt-5.6-sol`.

GPT-5.6 adds [Programmatic Tool Calling](https://developers.openai.com/api/docs/guides/tools-programmatic-tool-calling.md), [explicit prompt caching controls](https://developers.openai.com/api/docs/guides/prompt-caching.md), [persisted reasoning, `max` reasoning effort, and Pro mode](https://developers.openai.com/api/docs/guides/reasoning.md), and [Multi-agent orchestration in beta for the Responses API](https://developers.openai.com/api/docs/guides/responses-multi-agent.md). GPT-5.6 also accepts images at their original dimensions with `original` or `auto` image detail.

#### Jul 6

Feature · Model: gpt-realtime-2.1 · Model: gpt-realtime-2.1-mini · API: v1/realtime

Released [GPT-Realtime-2.1](https://developers.openai.com/api/docs/models/gpt-realtime-2.1), an updated realtime reasoning model with improved alphanumeric recognition, silence and noise handling, and interruption behavior. Also released [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini), a faster, lower-cost distilled reasoning model for realtime voice applications.

### June, 2026

#### Jun 24

Update · Model: chat-latest

Updated the `chat-latest` snapshot, which points to the latest Instant model currently used in ChatGPT. We recommend leveraging [GPT-5.5](https://developers.openai.com/api/docs/models/gpt-5.5) for production API usage, but feel free to use this model to test the latest improvements for chat use cases. The underlying model snapshot will be regularly updated. Read more [here](https://developers.openai.com/api/docs/models/chat-latest).

#### Jun 23

Feature

Released the Safety Usage Dashboard on the OpenAI API platform. The Safety dashboard shows blocked Responses requests based on `safety_identifier` values sent on requests to identify end users. Visit the [Safety dashboard](https://platform.openai.com/usage/safety).

#### Jun 9

Feature · API: v1/responses

Web search can now return image results alongside regular text results. Use image search when your application needs current or web-grounded visuals, such as product photos, landmarks, places, events, or visual references. Read more in the [web search guide](https://developers.openai.com/api/docs/guides/tools-web-search.md).

#### Jun 5

Update

Released a redesigned navigation for the OpenAI API platform, visit [here](https://platform.openai.com/login).

#### Jun 4

Feature · Model: omni-moderation-latest · API: v1/responses · API: v1/chat/completions

Added moderation scores to the Responses API and Chat Completions API. Pass a `moderation` object in a generation request to receive moderation results for both the model input and generated output in the same response.

Learn more in the [Moderation guide](https://developers.openai.com/api/docs/guides/moderation.md#moderate-generated-content).

#### Jun 3

Update

Announced the deprecation of reusable prompt objects, the Evals platform, and Agent Builder. See the [deprecations page](https://developers.openai.com/api/docs/deprecations.md) for shutdown timelines and migration guidance.

#### Jun 2

Update

Starting June 2, 2026, eligible container sessions will be billed per minute with a 5-minute minimum, instead of being billed at the full 20-minute session rate. The underlying per-minute rate will remain the same.

This update is intended to make billing more granular for shorter sessions and will lower effective cost for customers.

You can find current built-in tool pricing in our [API pricing docs](https://developers.openai.com/api/docs/pricing.md#built-in-tools).

#### Jun 1

Feature · Model: gpt-5.4 · Model: gpt-5.5 · API: v1/responses

OpenAI models are now available in Amazon Bedrock through an OpenAI-compatible Responses API endpoint. Supported models and features vary by AWS Region. [Learn more](https://developers.openai.com/api/docs/guides/amazon-bedrock.md).

### May, 2026

#### May 29

Update · API: v1/responses · API: v1/chat/completions · API: v1/batches

For organizations without ZDR enabled, `prompt_cache_retention` now defaults to `24h` instead of `in_memory`, enabling extended prompt caching by default. [Learn more](https://developers.openai.com/api/docs/guides/prompt-caching.md#extended-prompt-cache-retention).

#### May 28

Update · Model: chat-latest

Released `chat-latest` snapshot which points to the latest Instant model currently used in ChatGPT. We recommend leveraging [GPT-5.5](https://developers.openai.com/api/docs/models/gpt-5.5) for production API usage, but feel free to use this model to test the latest improvements for chat use cases. The underlying model snapshot will be regularly updated. Read more [here](https://developers.openai.com/api/docs/models/chat-latest).

#### May 26

Feature

Released [workload identity federation](https://developers.openai.com/api/docs/guides/workload-identity-federation.md). Trusted workloads can exchange externally issued identity tokens for short-lived OpenAI access tokens without storing long-lived API keys.

#### May 26

Update

Added new [Admin API](https://developers.openai.com/api/docs/guides/admin-apis.md) capabilities for managing spend alerts, model allowlists, data retention settings, and hosted tool permissions, plus querying granular billing line items.

#### May 19

Feature

Released [Secure MCP Tunnel](https://developers.openai.com/api/docs/guides/secure-mcp-tunnels.md) for enterprise customers. Secure MCP Tunnel lets supported OpenAI products including ChatGPT web, Codex, Responses API, and AgentKit connect to private or on-prem MCP servers through a customer-hosted `tunnel-client` without exposing those servers to the public internet.

#### May 19

Update

You can now manage multiple IP allowlists and apply each one at the project level or across the whole organization. To configure them, go to [Settings > Security > IP allowlist](https://platform.openai.com/settings/organization/security/ip-allowlist).

#### May 12

Update · Model: dall-e-2 · Model: dall-e-3 · API: v1/realtime

Deprecated DALL·E model snapshots and the Realtime API Beta.

DALL·E model snapshots `dall-e-2` and `dall-e-3` were deprecated and removed from the API on May 12, 2026. See the [image generation guide](https://developers.openai.com/api/docs/guides/image-generation.md) for supported models.

The Realtime API Beta was deprecated and removed from the API on May 12, 2026. If you are still using the beta interface, migrate to the released Realtime API. See [the migration guide](https://developers.openai.com/api/docs/guides/realtime.md#beta-to-ga-migration) and the full [deprecations page](https://developers.openai.com/api/docs/deprecations.md).

#### May 11

Feature · API: v1/responses

Added `return_token_budget` for the Responses API [web search tool](https://developers.openai.com/api/docs/guides/tools-web-search.md#run-longer-web-research). Use it to opt in to longer GPT-5+ reasoning web search runs for high-effort research and evaluation workloads.

#### May 7

Feature · Model: gpt-realtime-2 · Model: gpt-realtime-translate · Model: gpt-realtime-whisper · API: v1/realtime · API: v1/realtime/translations · API: v1/realtime/transcription_sessions

Released [GPT-Realtime-2](https://developers.openai.com/api/docs/models/gpt-realtime-2), a new realtime voice model with configurable reasoning for speech-to-speech agents, along with [GPT-Realtime-Translate](https://developers.openai.com/api/docs/models/gpt-realtime-translate) for streaming speech translation and [GPT-Realtime-Whisper](https://developers.openai.com/api/docs/models/gpt-realtime-whisper) for streaming speech-to-text.

Updated the [Realtime and audio guide](https://developers.openai.com/api/docs/guides/realtime.md), added a dedicated [Realtime translation guide](https://developers.openai.com/api/docs/guides/realtime-translation.md), refreshed [Realtime transcription](https://developers.openai.com/api/docs/guides/realtime-transcription.md) for streaming transcripts, and moved realtime prompting guidance into [Using realtime models](https://developers.openai.com/api/docs/guides/voice-prompting.md).

#### May 7

Feature

Released the [OpenAI Developers plugin for Codex](https://developers.openai.com/learn/developers-codex-plugin). This helps you build AI applications and agents in Codex with OpenAI Platform access and OpenAI API setup guidance.

#### May 6

Update

The updated Agents SDK is now available in TypeScript, with support for sandbox agents and an open-source harness built in. Learn more [here](https://developers.openai.com/api/docs/guides/agents.md).

#### May 5

Update · Model: chat-latest

Released `chat-latest` snapshot which points to the latest Instant model currently used in ChatGPT. We recommend leveraging [GPT-5.5](https://developers.openai.com/api/docs/guides/latest-model/gpt-5.5.md) for production API usage, but feel free to use this model to test our latest improvements for chat use cases. The underlying model snapshot will be regularly updated. Read more [here](https://developers.openai.com/api/docs/models/chat-latest).

#### May 4

Update

Admin APIs are now supported in the OpenAI SDKs for Node, Python, Go, Ruby, and Java. See the [Admin APIs guide](https://developers.openai.com/api/docs/guides/admin-apis.md) for setup instructions and examples.

### April, 2026

#### Apr 24

Feature · Model: gpt-5.5 · Model: gpt-5.5-pro · API: v1/responses · API: v1/chat/completions · API: v1/batches

Released [GPT-5.5](https://developers.openai.com/api/docs/models/gpt-5.5), a new frontier model for complex professional work, to the Chat Completions and Responses API, and released [GPT-5.5 Pro](https://developers.openai.com/api/docs/models/gpt-5.5-pro) for Responses API requests for tougher problems that benefit from more compute.

GPT-5.5 supports a 1M token context window, image input, structured outputs, function calling, prompt caching, Batch, tool search, built-in computer use, hosted shell, apply patch, Skills, MCP, and web search. Key updates include:
- Reasoning effort now defaults to `medium`.
- When `image_detail` is unset or set to `auto`, the model now uses [original behavior](https://developers.openai.com/api/docs/guides/latest-model/gpt-5.5.md#behavioral-changes).
- Caching for GPT-5.5 only works with extended prompt caching. In-memory prompt caching is not supported.
Learn more [here](https://developers.openai.com/api/docs/guides/latest-model/gpt-5.5.md#behavioral-changes).

#### Apr 22

Update · Model: o3-deep-research · Model: o3-deep-research-2025-06-26 · Model: o4-mini-deep-research · Model: o4-mini-deep-research-2025-06-26 · API: v1/responses

Deprecated `o3-deep-research` and `o4-mini-deep-research`, including their June 26, 2025 snapshots. These models are scheduled to shut down on July 23, 2026. See the [deprecation notice](https://developers.openai.com/api/docs/deprecations.md#2026-04-22-legacy-gpt-model-snapshots-july-2026-shutdown).

#### Apr 21

Feature · Model: gpt-image-2 · API: v1/images/generations · API: v1/images/edits · API: v1/batches

Released [GPT Image 2](https://developers.openai.com/api/docs/models/gpt-image-2), a state-of-the-art image generation model for image generation and editing. GPT Image 2 supports flexible image sizes, high-fidelity image inputs, token-based image pricing, and Batch API support with a 50% discount.

#### Apr 15

Update

Updated the [Agents SDK](https://developers.openai.com/api/docs/guides/agents.md) with new capabilities, including:
- running agents in controlled sandboxes;
- inspecting and customizing the open-source harness; and
- controlling when memories are created and where they're stored.

### March, 2026

#### Mar 17

Feature · Model: gpt-5.4-mini · Model: gpt-5.4-nano · API: v1/responses · API: v1/chat/completions

Released [GPT-5.4 mini](https://developers.openai.com/api/docs/models/gpt-5.4-mini) and [GPT-5.4 nano](https://developers.openai.com/api/docs/models/gpt-5.4-nano) to the Chat Completions and Responses API. GPT-5.4 mini brings GPT-5.4-class capabilities to a faster, more efficient model for high-volume workloads, while GPT-5.4 nano is optimized for simple high-volume tasks where speed and cost matter most.

GPT-5.4 mini supports [tool search](https://developers.openai.com/api/docs/guides/tools-tool-search.md), built-in [computer use](https://developers.openai.com/api/docs/guides/tools-computer-use.md), and [compaction](https://developers.openai.com/api/docs/guides/compaction.md). GPT-5.4 nano supports compaction, but does not support tool search or computer use.

#### Mar 16

Update · Model: gpt-5.3-chat-latest

Updated the [gpt-5.3-chat-latest](https://developers.openai.com/api/docs/models/gpt-5.3-chat-latest) slug to point to the latest model currently used in ChatGPT.

#### Mar 13

Fix · Model: gpt-5.4 · API: v1/responses · API: v1/chat/completions

Updated our image encoder to fix a small bug with `input_image` inputs in GPT-5.4. Some image understanding use cases may now see improved quality. No action is required.

#### Mar 12

Feature · Model: sora-2 · Model: sora-2-pro · API: v1/videos · API: v1/videos/characters · API: v1/videos/extensions · API: v1/batches

Expanded the Sora API with reusable character references, longer generations up to `20` seconds, `1080p` output for `sora-2-pro`, video extensions, and Batch API support for `POST /v1/videos`. `1080p` generations on `sora-2-pro` are billed at `$0.70` per second.

#### Mar 12

Update · Model: sora-2 · Model: sora-2-pro · API: v1/videos/edits · API: v1/videos/{video_id}/remix

Added `POST /v1/videos/edits` for editing existing videos. This will replace `POST /v1/videos/{video_id}/remix`, which will be deprecated in `6` months.

#### Mar 5

Feature · Model: gpt-5.4 · Model: gpt-5.4-pro · API: v1/responses · API: v1/chat/completions

Released [GPT-5.4](https://developers.openai.com/api/docs/models/gpt-5.4), our newest frontier model for professional work, to the Chat Completions and Responses API, and released [GPT-5.4 Pro](https://developers.openai.com/api/docs/models/gpt-5.4-pro) to the Responses API for tougher problems that benefit from more compute.

Also released:
- [Tool search](https://developers.openai.com/api/docs/guides/tools-tool-search.md) in the Responses API, which lets models defer large tool surfaces until runtime to reduce token usage, preserve cache performance, and improve latency.
- Built-in [Computer use](https://developers.openai.com/api/docs/guides/tools-computer-use.md) support in GPT-5.4 through the Responses API `computer` tool for screenshot-based UI interaction.
- A 1M token context window and native [Compaction](https://developers.openai.com/api/docs/guides/compaction.md) support for longer-running agent workflows.

#### Mar 3

Feature · Model: gpt-5.3-chat-latest · API: v1/chat/completions · API: v1/responses

Released `gpt-5.3-chat-latest` to the Chat Completions and Responses API. This model points to the GPT-5.3 Instant snapshot currently used in ChatGPT. Read more [here](https://developers.openai.com/api/docs/models/gpt-5.3-chat-latest).

### February, 2026

#### Feb 24

Feature · API: v1/responses

Expanded `input_file` support in the Responses API to accept more document, presentation, spreadsheet, code, and text file types. Learn more [here](https://developers.openai.com/api/docs/guides/file-inputs.md).

#### Feb 24

Feature · API: v1/responses

Released `phase` to the Responses API. It labels an assistant message as intermediate commentary (`commentary`) or the final answer (`final_answer`). Read more [here](https://developers.openai.com/api/docs/%3Chttps://developers.openai.com/api/reference/resources/responses/methods/create#(resource)%20responses%20%3E%20(model)%20easy_input_message%20%3E%20(schema)%20%3E%20(property)%20phase>).

#### Feb 24

Feature · Model: gpt-5.3-codex · API: v1/responses

Released `gpt-5.3-codex` to the Responses API. Read more [here](https://developers.openai.com/api/docs/models/gpt-5.3-codex).

#### Feb 23

Feature · API: v1/responses

Launched WebSocket mode for the Responses API. Learn more [here](https://developers.openai.com/api/docs/guides/websocket-mode.md).

#### Feb 23

Feature · Model: gpt-realtime-1.5 · Model: gpt-audio-1.5 · API: v1/realtime · API: v1/chat/completions

Released [GPT-Realtime-1.5](https://developers.openai.com/api/docs/models/gpt-realtime-1.5) to the Realtime API.

Released `gpt-audio-1.5` to the Chat Completions API. Read more [here](https://developers.openai.com/api/docs/models/gpt-audio-1.5).

#### Feb 10

Feature · Model: gpt-image-1.5 · Model: gpt-image-1 · Model: gpt-image-1-mini · Model: chatgpt-image-latest · API: v1/batches

[Batch API](https://developers.openai.com/api/docs/guides/batch.md) is now supported for GPT Image models: `gpt-image-1.5`, `chatgpt-image-latest`, `gpt-image-1`, and `gpt-image-1-mini`.

#### Feb 10

Update · Model: gpt-5.2-chat-latest

Updated the [gpt-5.2-chat-latest](https://developers.openai.com/api/docs/models/gpt-5.2-chat-latest) slug to point to the latest model currently used in ChatGPT.

#### Feb 10

Feature · API: v1/responses

Launched [server-side compaction](https://developers.openai.com/api/docs/guides/compaction.md#server-side-compaction) in the Responses API.

#### Feb 10

Feature · API: v1/responses

Launched support for [Skills](https://developers.openai.com/api/docs/guides/tools-skills.md) in the Responses API. We support Skills across both local execution and hosted container-based execution.

#### Feb 10

Feature · API: v1/responses

Launched a new [Hosted Shell](https://developers.openai.com/api/docs/guides/tools-shell.md#hosted-shell-quickstart) tool, as well as support for networking in containers.

#### Feb 9

Feature · Model: gpt-image-1.5 · Model: gpt-image-1 · Model: gpt-image-1-mini · Model: chatgpt-image-latest · API: v1/images/edits

Added support for `application/json` requests on `/v1/images/edits` for GPT image models. JSON requests use `images` (and optional `mask`) with `image_url` or `file_id` references instead of multipart uploads.

#### Feb 3

Update · Model: gpt-5.2 · Model: gpt-5.2-codex

We have optimized our inference stack for API customers and [GPT-5.2](https://platform.openai.com/docs/models/gpt-5.2) and [GPT-5.2-Codex](https://platform.openai.com/docs/models/gpt-5.2-codex) now run ~40% faster. Model and model weights are unchanged.

### January, 2026

#### Jan 15

Announcement

Announced [Open Responses](https://www.openresponses.org/): an open-source spec for building multi-provider, interoperable LLM interfaces built on top of the original OpenAI Responses API.

#### Jan 14

Feature · Model: gpt-5.2-codex · API: v1/responses

Released `gpt-5.2-codex` to the Responses API. GPT-5.2-Codex is a version of GPT-5.2 optimized for agentic coding tasks in Codex or similar environments. Read more [here](https://platform.openai.com/docs/models/gpt-5.2-codex).

#### Jan 13

Feature · API: v1/realtime

Added dedicated SIP IP ranges for Realtime API. `sip.api.openai.com` does GeoIP routing, and will direct SIP traffic to the closest region. [Learn more](https://developers.openai.com/api/docs/guides/voice-sip.md?voice-api=realtime#dedicated-sip-ip-ranges).

#### Jan 13

Update · Model: gpt-realtime-mini · Model: gpt-audio-mini

Updated the [`gpt-realtime-mini`](https://developers.openai.com/api/docs/models/gpt-realtime-mini) and [`gpt-audio-mini`](https://platform.openai.com/docs/models/gpt-audio-mini) slugs to point to the 2025-12-15 snapshots. If you need the previous model snapshots, use `gpt-realtime-mini-2025-10-06` and `gpt-audio-mini-2025-10-06`.

#### Jan 13

Update · Model: sora-2

Updated the [sora-2](https://platform.openai.com/docs/models/sora-2) slug to point to `sora-2-2025-12-08`. If you need the previous model snapshot, use `sora-2-2025-10-06`.

#### Jan 13

Update · Model: gpt-4o-mini-tts · Model: gpt-4o-mini-transcribe

Updated the `gpt-4o-mini-tts` and `gpt-4o-mini-transcribe` slugs to point to the `2025-12-15` snapshots. If you need the previous model snapshots, use `gpt-4o-mini-tts-2025-03-20` and `gpt-4o-mini-transcribe-2025-03-20`. We currently recomend using `gpt-4o-mini-transcribe` over `gpt-4o-transcribe` for the best results.

#### Jan 9

Fix · Model: gpt-image-1.5 · Model: chatgpt-image-latest

Fixed an issue where `gpt-image-1.5` and `chatgpt-image-latest` were incorrectly using high fidelity for image edits through `/v1/images/edits`, even when `fidelity` was explicitly set to `low` (the default).

### December, 2025

#### Dec 19

Update · Model: gpt-image-1.5 · Model: chatgpt-image-latest

Added `gpt-image-1.5` and `chatgpt-image-latest` to the Responses API image generation tool.

#### Dec 16

Feature · Model: gpt-image-1.5 · Model: chatgpt-image-latest

Released [gpt-image-1.5](https://platform.openai.com/docs/models/gpt-image-1.5) and [chatgpt-image-latest](https://platform.openai.com/docs/models/chatgpt-image-latest), our latest and most advanced models for image generation. Read more [here](https://platform.openai.com/docs/guides/image-generation).

#### Dec 15

Feature · Model: gpt-realtime-mini · Model: gpt-audio-mini · Model: gpt-4o-mini-transcribe · Model: gpt-4o-mini-tts

Released four new dated audio snapshots. These updates deliver reliability, quality, and voice fidelity improvements for real-time, voice-driven applications. Read more [here](https://developers.openai.com/blog/updates-audio-models).
- gpt-realtime-mini-2025-12-15
- gpt-audio-mini-2025-12-15
- gpt-4o-mini-transcribe-2025-12-15
- gpt-4o-mini-tts-2025-12-15

This launch also includes support for [Custom voices](https://platform.openai.com/docs/guides/text-to-speech#custom-voices) for eligible customers.

#### Dec 11

Feature · Model: gpt-5.2 · Model: gpt-5.2-chat-latest · API: v1/responses · API: v1/chat/completions

Released [GPT-5.2](https://platform.openai.com/docs/models/gpt-5.2), the newest flagship model in the GPT-5 model family. GPT-5.2 shows improvements over the previous GPT-5.1 in:
- General intelligence
- Instruction following
- Accuracy and token efficiency
- Multimodality—especially vision
- Code generation—especially front-end UI creation
- Tool calling and context management in the API
- Spreadsheet understanding and creation.

What's new in 5.2 is a new xhigh reasoning effort level, concise reasoning summaries, and new context management using compaction.

#### Dec 11

Feature · API: v1/responses/compact

Released [client-side compaction](https://platform.openai.com/docs/guides/conversation-state#compaction-advanced). For long-running conversations with the Responses API, you can use the `/responses/compact` endpoint to shrink the context you send with each turn.

#### Dec 4

Feature · Model: gpt-5.1-codex-max · API: v1/responses

Released `gpt-5.1-codex-max` to the Responses API. GPT-5.1-Codex is our most intelligent coding model optimized for long-horizon, agentic coding tasks. Read more [here](https://platform.openai.com/docs/models/gpt-5.1-codex-max).

### November, 2025

#### Nov 20

Feature · API: v1/realtime

Added support for DTMF key presses in the Realtime API. You can now receive DTMF events while using a Realtime sideband connection. See [`input_audio_buffer.dtmf_event_received`](https://developers.openai.com/api/reference/resources/realtime/server-events#input_audio_buffer.dtmf_event_received) for more information.

#### Nov 13

Feature · Model: gpt-5.1 · Model: gpt-5.1-codex · Model: gpt-5.1-chat-latest · Model: gpt-5.1-codex-mini · API: v1/responses · API: v1/chat/completions

Released [GPT-5.1](https://developers.openai.com/api/docs/models/gpt-5.1), the newest flagship model in the GPT-5 model family. GPT-5.1 is trained to be especially proficient in:

- Steerability and faster responses when less thinking's required
- Code generation and coding use cases
- Agentic workflows

Note that GPT-5.1 defaults to a new `none` reasoning setting for faster responses when less thinking's required—different from the previous `medium` default setting in GPT-5.

#### Nov 13

Feature

Released [enhanced role-based access controls (RBAC)](https://platform.openai.com/docs/guides/rbac#page-top). Role-based access control (RBAC) lets you decide who can do what across your organization and projects—both through the API and in the Dashboard.

#### Nov 13

Feature · Model: gpt-5.1-codex · Model: gpt-5.1-codex-mini · API: v1/responses

Released `gpt-5.1-codex` and `gpt-5.1-codex-mini` to the Responses API. GPT-5.1-Codex is a version of GPT-5.1 optimized for agentic coding tasks in Codex or similar environments. Read more [here](https://platform.openai.com/docs/models/gpt-5.1-codex).

#### Nov 13

Feature

Released [extended prompt cache retention](https://platform.openai.com/docs/guides/prompt-caching#extended-prompt-cache-retention). Extended prompt cache retention keeps cached prefixes active for longer, up to a maximum of 24 hours. Extended Prompt Caching works by offloading the key/value tensors to GPU-local storage when memory is full, significantly increasing the storage capacity available for caching.

### October, 2025

#### Oct 29

Feature · Model: gpt-oss-safeguard-120b · Model: gpt-oss-safeguard-20b

gpt-oss-safeguard-120b and gpt-oss-safeguard-20b are safety reasoning models built-upon gpt-oss. Read more [here](https://huggingface.co/collections/openai/gpt-oss-safeguard).

#### Oct 24

Feature

Released [Enterprise Key Management (EKM)](https://platform.openai.com/docs/guides/your-data#enterprise-key-management-ekm). Enterprise Key Management (EKM) allows you to encrypt your customer content at OpenAI using keys managed by your own external Key Management System (KMS).

#### Oct 24

Feature

Released [UK data residency](https://developers.openai.com/api/docs/guides/data-residency.md).

#### Oct 6

Feature · Model: gpt-5-pro · Model: gpt-realtime-mini · Model: gpt-audio-mini · Model: gpt-image-1-mini · Model: sora-2 · Model: sora-2-pro · API: v1/responses · API: v1/batches · API: v1/chat/completions · API: v1/videos · API: v1/realtime · API: v1/images/generations

Released several new features at [OpenAI DevDay](https://openai.com/devday/):

Released [GPT-5 pro](https://developers.openai.com/api/docs/models/gpt-5-pro), a version of [GPT-5](https://developers.openai.com/api/docs/models/gpt-5) that uses more compute to think harder and provide consistently better answers.

Released [GPT-Realtime mini](https://developers.openai.com/api/docs/models/gpt-realtime-mini) and [gpt-audio-mini](https://developers.openai.com/api/docs/models/gpt-audio-mini) for more cost-efficient speech to speech performance.

Released [gpt-image-1-mini](https://developers.openai.com/api/docs/models/gpt-image-1-mini) for more cost-efficient image generation and editing.

Launched `v1/videos` for rich, detailed, and dynamic video generation and remixing with our latest [Sora 2](https://developers.openai.com/api/docs/models/sora-2) and [Sora 2 Pro](https://developers.openai.com/api/docs/models/sora-2-pro) models.

Launched [Agent Builder](https://developers.openai.com/api/docs/guides/agent-builder.md) for visually creating custom multi-agent workflows.

Launched [ChatKit](https://developers.openai.com/api/docs/guides/chatkit.md), an embeddable chat interface for deploying agents.

Released [Trace Evals, Datasets, and Prompt Optimization tools](https://developers.openai.com/api/docs/guides/agent-evals.md).

[Evals](https://developers.openai.com/api/docs/guides/evals.md): Released Third-Party Model Support.

Launched [Service health dashboard](https://platform.openai.com/settings/organization/service-health).

#### Oct 1

Feature

Released [IP allowlist](https://platform.openai.com/settings/organization/security/ip-allowlist). IP allowlisting restricts API access to only the IP addresses or ranges you specify.

### September, 2025

#### Sep 26

Feature · API: v1/responses

Added support for image and file as a [tool call output](https://developers.openai.com/api/docs/guides/function-calling.md#how-it-works) in Responses API.

#### Sep 23

Feature · Model: gpt-5-codex · API: v1/responses

Launched special-purpose model [gpt-5-codex](https://developers.openai.com/api/docs/models/gpt-5-codex), built and optimized for use with the [Codex CLI](https://github.com/openai/codex).

### August, 2025

#### Aug 28

Feature · API: v1/realtime

The OpenAI Realtime API is now generally available. Learn more [in our Realtime API guide](https://developers.openai.com/api/docs/guides/realtime.md).

#### Aug 21

Feature · API: v1/responses

Added support for [connectors](https://developers.openai.com/api/docs/guides/tools-connectors-mcp.md) to the Responses API. Connectors are OpenAI-maintained MCP wrappers for popular services like Google apps, Dropbox, and more that can be used to give model read access to data stored in those services.

#### Aug 20

Feature · API: v1/conversations · API: v1/responses · API: v1/assistants

Released the Conversations API, which allows you to create and manage long-running conversations with the Responses API. See the [migration guide](https://developers.openai.com/api/docs/assistants/migration.md) to see a side-by-side comparison and learn how to migrate from an Assistants API integration to Responses and Conversations.

#### Aug 7

Feature · API: v1/chat/completions · API: v1/responses

Released GPT-5 family of models in the API, including [`gpt-5`](https://developers.openai.com/api/docs/models/gpt-5), [`gpt-5-mini`](https://developers.openai.com/api/docs/models/gpt-5-mini), and [`gpt-5-nano`](https://developers.openai.com/api/docs/models/gpt-5-nano).

Introduced the `minimal` [reasoning effort](https://developers.openai.com/api/docs/guides/reasoning.md) value to optimize for fast responses in GPT-5 models (which support reasoning).

Introduced `custom` [tool call](https://developers.openai.com/api/docs/guides/function-calling.md#custom-tools) type, which allows for freeform inputs to and outputs from the model when tool calling.

### June, 2025

#### Jun 27

Feature

Launched support for [Priority processing](https://platform.openai.com/docs/guides/priority-processing). Priority processing delivers significantly lower and more consistent latency compared to Standard processing while keeping pay-as-you-go flexibility.

#### Jun 24

Feature · Model: o3-deep-research · Model: o3-deep-research-2025-06-26 · Model: o4-mini-deep-research · Model: o4-mini-deep-research-2025-06-26 · API: v1/responses

Released [o3-deep-research](https://developers.openai.com/api/docs/models/o3-deep-research) and [o4-mini-deep-research](https://developers.openai.com/api/docs/models/o4-mini-deep-research), deep research variants of our o-series reasoning models optimized for deep analysis and research tasks. Learn more in the [deep research guide](https://developers.openai.com/api/docs/guides/tools-web-search.md?api-mode=responses#run-longer-web-research).

Added support for async event handling with [webhooks](https://developers.openai.com/api/docs/guides/webhooks.md). [Reduced and simplified pricing](https://developers.openai.com/api/docs/pricing.md) for the web search tool. Added support for the [web search tool](https://developers.openai.com/api/docs/guides/tools-web-search.md).

#### Jun 13

Feature · API: v1/responses

[New reusable prompts](https://platform.openai.com/chat/edit) are now available in the dashboard and [Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create). Via API, you can now reference templates created in the dashboard via the `prompt` parameter (with a prompt `id`, optional `version`) and supply dynamic `variables` that can include strings, images, or file inputs. Reusable prompts are not available in Chat Completions. [Learn more](https://developers.openai.com/api/docs/guides/text.md?api-mode=responses#reusable-prompts).

#### Jun 10

Feature · Model: o3-pro · API: v1/responses · API: v1/batches

Released [o3-pro](https://developers.openai.com/api/docs/models/o3-pro), a version of the [o3](https://developers.openai.com/api/docs/models/o3) reasoning model that uses more compute to answer hard problems with better reasoning and consistency. [Prices for the o3 model have also been reduced](https://developers.openai.com/api/docs/pricing.md) for all API requests, including batch and flex processing.

#### Jun 4

Feature · API: v1/fine_tuning

Added fine-tuning support with [direct preference optimization](https://developers.openai.com/api/docs/guides/model-optimization.md#fine-tuning-methods) for the models `gpt-4.1-2025-04-14`, `gpt-4.1-mini-2025-04-14`, and `gpt-4.1-nano-2025-04-14`.

#### Jun 3

Feature · API: v1/chat/completions · API: v1/realtime

New model snapshots available for [gpt-4o-audio-preview](https://developers.openai.com/api/docs/models/gpt-4o-audio-preview) and [gpt-4o-realtime-preview](https://developers.openai.com/api/docs/models/gpt-4o-realtime-preview). Released [Agents SDK for TypeScript](https://openai.github.io/openai-agents-js).

### May, 2025

#### May 20

Feature · API: v1/responses

Added support for new built-in tools in the Responses API, including [remote MCP servers](https://developers.openai.com/api/docs/guides/tools-connectors-mcp.md) and [code interpreter](https://developers.openai.com/api/docs/guides/tools-code-interpreter.md). [Learn more about tools](https://developers.openai.com/api/docs/guides/tools.md).

#### May 20

Feature · API: v1/responses · API: v1/chat/completions

Added support for using `strict` mode for tool schemas when using parallel tool calling with non-fine-tuned models.
Added new [schema features](https://developers.openai.com/api/docs/guides/structured-outputs.md?api-mode=responses#supported-schemas), including string validation for `email` and other patterns and specifying ranges for numbers and arrays.

#### May 15

Feature · Model: codex-mini-latest · API: v1/responses · API: v1/chat/completions

Launched [codex-mini-latest](https://developers.openai.com/api/docs/models/codex-mini-latest) in the API, optimized for use with the [Codex CLI](https://github.com/openai/codex).

#### May 7

Feature · API: v1/fine-tuning · API: v1/responses · API: v1/chat/completions

Launched support for [reinforcement fine-tuning](https://developers.openai.com/api/docs/deprecations.md#update-to-openais-self-serve-fine-tuning). Learn about available [fine-tuning methods](https://developers.openai.com/api/docs/guides/model-optimization.md). [gpt-4.1-nano](https://developers.openai.com/api/docs/models/gpt-4.1-nano) is now available for fine-tuning.

### April, 2025

#### Apr 30

Feature

Launched support for [Enhanced API Budget Alerts & Auto-recharge Limits](https://platform.openai.com/settings/organization/limits).

#### Apr 23

Feature · API: v1/images/generations · API: v1/images/edits

Added a new image generation model, `gpt-image-1`. This model sets a new standard for image generation, with improved quality and instruction following.

Updated the Image Generation and Edit endpoints to support new parameters specific to the `gpt-image-1` model.

#### Apr 16

Feature · API: v1/chat/completions · API: v1/responses

Added two new o-series reasoning models, `o3` and `o4-mini`. They set a new standard for math, science, and coding, visual reasoning tasks, and technical writing.

Launched Codex, our code generation CLI tool.

#### Apr 14

Feature · Model: gpt-4.1 · Model: gpt-4.1-mini · Model: gpt-4.1-nano · API: v1/responses · API: v1/chat/completions · API: v1/fine_tuning

Added [`gpt-4.1`](https://developers.openai.com/api/docs/models/gpt-4.1), [`gpt-4.1-mini`](https://developers.openai.com/api/docs/models/gpt-4.1-mini), and [`gpt-4.1-nano`](https://developers.openai.com/api/docs/models/gpt-4.1-nano) models to the API. These new models feature improved instruction following, coding, and a larger context window (up to 1M tokens). `gpt-4.1` and `gpt-4.1-mini` are available for supervised fine-tuning. Announced deprecation of [`gpt-4.5-preview`](https://developers.openai.com/api/docs/deprecations.md).

### March, 2025

#### Mar 20

Update · API: v1/audio

Added `gpt-4o-mini-tts`, `gpt-4o-transcribe`, `gpt-4o-mini-transcribe`, and `whisper-1` models to the Audio API.

#### Mar 19

Feature · Model: o1-pro · API: v1/responses · API: v1/batches

Released [o1-pro](https://developers.openai.com/api/docs/models/o1-pro), a version of the [o1](https://developers.openai.com/api/docs/models/o1) reasoning model that uses more compute to answer hard problems with better reasoning and consistency.

#### Mar 11

Feature · Model: gpt-4o-search-preview · Model: gpt-4o-mini-search-preview · Model: computer-use-preview · API: v1/chat/completions · API: v1/assistants · API: v1/responses

Released several new models and tools and a new API for agentic workflows:
  - Released the [Responses API](https://developers.openai.com/api/docs/guides/migrate-to-responses.md), a new API for creating and using agents and tools.
  - Released a set of built-in tools for the Responses API: [web search](https://developers.openai.com/api/docs/guides/tools-web-search.md), [file search](https://developers.openai.com/api/docs/guides/tools-file-search.md), and [computer use](https://developers.openai.com/api/docs/guides/tools-computer-use.md).
  - Released the [Agents SDK](https://developers.openai.com/api/docs/guides/agents.md), an orchestration framework for designing, building, and deploying agents.
  - Announced new models: `gpt-4o-search-preview`, `gpt-4o-mini-search-preview`, `computer-use-preview`.
  - Announced plans to bring all [Assistants API](https://developers.openai.com/api/docs/assistants/migration.md) features to the easier to use [Responses API](https://developers.openai.com/api/docs/guides/migrate-to-responses.md), with an anticipated sunset date for Assistants in 2026 (after achieving full feature parity).

#### Mar 3

Feature · API: v1/fine_tuning/jobs

Added `metadata` field support to fine-tuning jobs.

### February, 2025

#### Feb 27

Feature · Model: GPT-4.5 · API: v1/chat/completions · API: v1/assistants · API: v1/batches

Released a research preview of [GPT-4.5](https://developers.openai.com/api/docs/models/gpt-4.5-preview)—our largest and most capable chat model yet. GPT-4.5's high "EQ" and understanding of user intent make it better at creative tasks and agentic planning.

#### Feb 25

Feature

Launched the [API Usage Dashboard Update](https://help.openai.com/en/articles/10478918-api-usage-dashboard). This update addresses requests for additional data filters, such as project selection, date picker, and fine-grained intervals. There’s also better support for viewing usage across different products and service tiers.

#### Feb 5

Feature

Introducing data residency in Europe. Read more [here](https://developers.openai.com/api/docs/guides/data-residency.md).

### January, 2025

#### Jan 31

Feature · Model: o3-mini · Model: o3-mini-2025-01-31 · API: v1/chat/completions

Launched [o3-mini](https://developers.openai.com/api/docs/models/o3-mini), a new small reasoning model that is optimized for science, math, and coding tasks.

#### Jan 21

Feature · Model: o1

Expanded access to [o1 model](https://platform.openai.com/docs/models/o1). The o1 series of models are trained with reinforcement learning to perform complex reasoning.

### December, 2024

#### Dec 18

Feature

Customers can now rotate Admin API keys programmatically. [Create a new key](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/admin_api_keys/methods/create), switch to it, and [delete the old key](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/admin_api_keys/methods/delete).

Updated [Admin API Invites](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/invites/methods/create), enabling customers to programmatically invite users to projects at the same time they are invited to organizations.

#### Dec 17

Feature · Model: o1 · Model: gpt-4o · Model: gpt-4o-mini · API: v1/fine_tuning · API: v1/chat/completions · API: v1/realtime

Added new models for [o1](https://developers.openai.com/api/docs/models/o1), [gpt-4o-realtime](https://developers.openai.com/api/docs/models/gpt-4o-realtime-preview), [gpt-4o-audio](https://developers.openai.com/api/docs/models/gpt-4o-audio-preview) and [more](https://developers.openai.com/api/docs/models).

Added WebRTC connection method for the [Realtime API](https://developers.openai.com/api/docs/guides/realtime.md).

Added [`reasoning_effort` parameter](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create#%28resource%29%20chat.completions%20%3E%20%28method%29%20create%20%3E%20%28params%29%200.non_streaming%20%3E%20%28param%29%20reasoning_effort%20%3E%20%28schema%29) for o1 models.

Added [`developer` message role](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create#%28resource%29%20chat.completions%20%3E%20%28model%29%20chat_completion_developer_message_param%20%3E%20%28schema%29%20%3E%20%28property%29%20role) for the o1 model. Note that o1-preview and o1-mini do not support system or developer messages.

Launched Preference Fine-tuning using [Direct Preference Optimization (DPO)](https://developers.openai.com/api/docs/guides/model-optimization.md#fine-tuning-methods).

Launched beta SDKs for Go and Java. [Learn more](https://developers.openai.com/api/docs/libraries.md).

Added [Realtime API](https://developers.openai.com/api/docs/guides/realtime.md) support in the [Python SDK](https://github.com/openai/openai-python).

#### Dec 4

Feature

Launched the Usage API to query activity and spending across OpenAI APIs, including [completion usage](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/usage/methods/completions) and [costs](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/usage/methods/costs).

### November, 2024

#### Nov 20

Update · API: v1/chat/completions

Released [gpt-4o-2024-11-20](https://developers.openai.com/api/docs/models/gpt-4o), our newest model in the gpt-4o series.

#### Nov 4

Feature · API: v1/chat/completions

Released [Predicted Outputs](https://developers.openai.com/api/docs/guides/predicted-outputs.md), which greatly reduces latency for model responses where much of the response is known ahead of time. This is most common when regenerating the content of documents and code files with only minor changes.

### October, 2024

#### Oct 30

Feature · Model: gpt-4o-realtime-preview · Model: gpt-4o-audio-preview · API: v1/chat/completions

Added five new voice types in the [Realtime API](https://developers.openai.com/api/docs/guides/realtime.md) and [Chat Completions API](https://developers.openai.com/api/docs/guides/audio.md).

#### Oct 17

Feature · Model: gpt-4o-audio-preview · API: v1/chat/completions

Released [new `gpt-4o-audio-preview` model](https://developers.openai.com/api/docs/guides/audio.md) for chat completions, which supports both audio inputs and outputs. Uses the same underlying model as the [Realtime API](https://developers.openai.com/api/docs/guides/realtime.md).

#### Oct 1

Feature · API: v1/realtime · API: v1/chat/completions · API: v1/fine_tuning

Released several new features at [OpenAI DevDay in San Francisco](https://openai.com/devday/):

[Realtime API](https://developers.openai.com/api/docs/guides/realtime.md): Build fast speech-to-speech experiences into your applications using a WebSockets interface.

[Model distillation](https://developers.openai.com/api/docs/guides/supervised-fine-tuning.md#distilling-from-a-larger-model): Platform for fine-tuning cost-efficient models with your outputs from a large frontier model.

[Image fine-tuning](https://developers.openai.com/api/docs/guides/vision-fine-tuning.md): Fine-tune GPT-4o with images and text to improve vision capabilities.

[Evals](https://developers.openai.com/api/docs/guides/evals.md): Create and run custom evaluations to measure model performance on specific tasks.

[Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching.md): Discounts and faster processing times on recently seen input tokens.

[Generate in playground](https://platform.openai.com/chat/edit): Easily generate prompts, function definitions, and structured output schemas in the playground using the Generate button.

### September, 2024

#### Sep 26

Feature · Model: omni-moderation-latest · API: v1/moderations

Released [new `omni-moderation-latest` moderation model](https://developers.openai.com/api/docs/guides/moderation.md), which supports both images and text (for some categories), supports two new text-only harm categories, and has more accurate scores.

#### Sep 12

Feature · Model: o1-preview · Model: o1-mini · API: v1/chat/completions

Released [o1-preview and o1-mini](https://developers.openai.com/api/docs/guides/reasoning.md), new large language models trained with reinforcement learning to perform complex reasoning tasks.

### August, 2024

#### Aug 29

Feature · API: v1/assistants

Assistants API now supports including file search results used by the file search tool, and customizing ranking behavior.

#### Aug 20

Feature · Model: gpt-4o · API: v1/fine_tuning

GA release for [`gpt-4o-2024-08-06` fine-tuning](https://developers.openai.com/api/docs/guides/model-optimization.md)—all API users can now fine-tune the latest GPT-4o model.

#### Aug 15

Update · Model: gpt-4o · API: v1/chat/completions

Released [dynamic model for `chatgpt-4o-latest`](https://developers.openai.com/api/docs/models/chatgpt-4o-latest)—this model will point to the latest GPT-4o model used by ChatGPT.

#### Aug 6

Update

Launched [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs.md)—model outputs now reliably adhere to developer supplied JSON Schemas.

Released [gpt-4o-2024-08-06](https://developers.openai.com/api/docs/models/gpt-4o), our newest model in the gpt-4o series.

#### Aug 1

Update

Launched [Admin and Audit Log APIs](https://developers.openai.com/api/reference/overview), allowing customers to programmatically administer their organization and monitor changes using the audit logs. Audit logging must be enabled within [settings](https://platform.openai.com/settings/organization/general).

### July, 2024

#### Jul 24

Update

Launched [self-serve SSO configuration](https://help.openai.com/en/articles/9641482-api-platform-single-sign-on-sso-integration-for-existing-enterprise-customers), allowing Enterprise customers on custom and unlimited billing to set up authentication against their desired IDP.

#### Jul 23

Update

Launched [fine-tuning for GPT-4o mini](https://developers.openai.com/api/docs/guides/model-optimization.md), enabling even higher performance for specific use cases.

#### Jul 18

Update

Released [GPT-4o mini](https://developers.openai.com/api/docs/models/gpt-4o-mini), our affordable an intelligent small model for fast, lightweight tasks.

#### Jul 17

Update

Released [Uploads](https://developers.openai.com/api/reference/resources/uploads/methods/create) to upload large files in multiple parts.

### June, 2024

#### Jun 6

Update

[Parallel function calling](https://developers.openai.com/api/docs/guides/function-calling.md#parallel-function-calling) can be disabled in Chat Completions and the Assistants API by passing `parallel_tool_calls=false`.

[.NET SDK](https://developers.openai.com/api/docs/libraries.md#dotnet-library) launched in Beta.

#### Jun 3

Update

Added support for file search customizations.

### May, 2024

#### May 15

Update

Added support for [archiving projects](https://platform.openai.com/settings/organization/projects) . Only organization owners can access this functionality.

Added support for [setting cost limits](https://platform.openai.com/settings/organization/general) on a per-project basis for pay as you go customers.

#### May 13

Update

Released [GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o) in the API. GPT-4o is our fastest and most affordable flagship model.

#### May 9

Update

Added support for [image inputs to the Assistants API.](https://developers.openai.com/api/docs/assistants/migration.md)

#### May 7

Update

Added support for [fine-tuned models to the Batch API](https://developers.openai.com/api/docs/guides/batch.md#model-availability) .

#### May 6

Update

Added the `stream_options: {"include_usage": true}` parameter to the [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create#%28resource%29%20chat.completions%20%3E%20%28method%29%20create%20%3E%20%28params%29%200.non_streaming%20%3E%20%28param%29%20stream_options%20%3E%20%28schema%29%20%2B%20%28resource%29%20chat.completions%20%3E%20%28model%29%20chat_completion_stream_options%20%3E%20%28schema%29%20%3E%20%28property%29%20include_usage) and [Completions](https://developers.openai.com/api/reference/resources/completions/methods/create#%28resource%29%20completions%20%3E%20%28method%29%20create%20%3E%20%28params%29%200.non_streaming%20%3E%20%28param%29%20stream_options%20%3E%20%28schema%29%20%2B%20%28resource%29%20chat.completions%20%3E%20%28model%29%20chat_completion_stream_options%20%3E%20%28schema%29%20%3E%20%28property%29%20include_usage) APIs. Setting this gives developers access to usage stats when using streaming.

#### May 2

Update

Added [a new endpoint](https://developers.openai.com/api/reference/resources/beta/subresources/threads/subresources/messages/methods/delete) to delete a message from a thread in the Assistants API.

### April, 2024

#### Apr 29

Update

Added a new [function calling option `tool_choice: "required"`](https://developers.openai.com/api/docs/guides/function-calling.md#tool-choice) to the Chat Completions and Assistants APIs.

Added a [guide for the Batch API](https://developers.openai.com/api/docs/guides/batch.md) and Batch API support for [embeddings models](https://developers.openai.com/api/docs/guides/batch.md#model-availability)

#### Apr 17

Update

Introduced a [series of updates to the Assistants API](https://developers.openai.com/api/docs/assistants/migration.md) , including a new file search tool allowing up to 10,000 files per assistant, new token controls, and support for tool choice.

#### Apr 16

Update

Introduced [project based hierarchy](https://platform.openai.com/settings/organization/general) for organizing work by projects, including the ability to create [API keys](https://developers.openai.com/api/reference/overview) and manage rate and cost limits on a per-project basis (cost limits available only for Enterprise customers).

#### Apr 15

Update

Released [Batch API](https://developers.openai.com/api/docs/guides/batch.md)

#### Apr 9

Update

Released [GPT-4 Turbo with Vision](https://developers.openai.com/api/docs/models/gpt-4-turbo) in general availability in the API

#### Apr 4

Update

Added support for [seed](https://developers.openai.com/api/reference/resources/fine_tuning/subresources/jobs/methods/create#%28resource%29%20fine_tuning.jobs%20%3E%20%28method%29%20create%20%3E%20%28params%29%200%20%3E%20%28param%29%20seed%20%3E%20%28schema%29) in the fine-tuning API

Added support for [checkpoints](https://developers.openai.com/api/reference/resources/fine_tuning/subresources/jobs/subresources/checkpoints/methods/list) in the fine-tuning API

Added support for [adding Messages when creating a Run](https://developers.openai.com/api/reference/resources/beta/subresources/threads/subresources/runs/methods/create#runs-createrun-additional_messages) in the Assistants API

#### Apr 1

Update

Added support for [filtering Messages by run_id](https://developers.openai.com/api/reference/resources/beta/subresources/threads/subresources/messages/methods/list#messages-listmessages-run_id) in the Assistants API

### March, 2024

#### Mar 29

Update

Added support for [temperature](https://developers.openai.com/api/reference/resources/beta/subresources/threads/subresources/runs/methods/create#runs-createrun-temperature) and [assistant message creation](https://developers.openai.com/api/reference/resources/beta/subresources/threads/subresources/messages/methods/create#messages-createmessage-role) in the Assistants API

#### Mar 14

Update

Added support for [streaming](https://developers.openai.com/api/docs/assistants/migration.md) in the Assistants API

### February, 2024

#### Feb 9

Update

Added [`timestamp_granularities` parameter](https://developers.openai.com/api/docs/guides/speech-to-text.md#timestamps) to the Audio API

#### Feb 1

Update

Released [gpt-3.5-turbo-0125, an updated GPT-3.5 Turbo model](https://developers.openai.com/api/docs/models/gpt-3.5-turbo)

### January, 2024

#### Jan 25

Update

Released embedding V3 models and an updated GPT-4 Turbo preview

Added [`dimensions` parameter](https://developers.openai.com/api/reference/resources/embeddings/methods/create#embeddings-create-dimensions) to the Embeddings API

### December, 2023

#### Dec 20

Update

Added [`additional_instructions` parameter](https://developers.openai.com/api/reference/resources/beta/subresources/threads/subresources/runs/methods/create#runs-createrun-additional_instructions) to run creation in the Assistants API

#### Dec 15

Update

Added [`logprobs`](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create#%28resource%29%20chat.completions%20%3E%20%28method%29%20create%20%3E%20%28params%29%200.non_streaming%20%3E%20%28param%29%20logprobs%20%3E%20%28schema%29) and [`top_logprobs`](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create#%28resource%29%20chat.completions%20%3E%20%28method%29%20create%20%3E%20%28params%29%200.non_streaming%20%3E%20%28param%29%20top_logprobs%20%3E%20%28schema%29) parameters to the Chat Completions API

#### Dec 14

Update

Changed [function parameters](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create#%28resource%29%20chat.completions%20%3E%20%28model%29%20chat_completion_function_tool%20%3E%20%28schema%29%20%3E%20%28property%29%20function%20%2B%20%28resource%29%20%24shared%20%3E%20%28model%29%20function_definition%20%3E%20%28schema%29%20%3E%20%28property%29%20parameters) argument on a tool call to be optional

### November, 2023

#### Nov 30

Update

Released [OpenAI Deno SDK](https://deno.land/x/openai)

#### Nov 6

Update

Released [GPT-4 Turbo preview](https://developers.openai.com/api/docs/models/gpt-4-turbo), [updated GPT-3.5 Turbo](https://developers.openai.com/api/docs/models/gpt-3.5-turbo), [GPT-4 Turbo with Vision](https://developers.openai.com/api/docs/guides/images-vision.md), [Assistants API](https://developers.openai.com/api/docs/assistants/migration.md), [DALL·E 3 in the API](https://developers.openai.com/api/docs/models/dall-e-3), and [text-to-speech API](https://developers.openai.com/api/docs/guides/text-to-speech.md)

Deprecated the Chat Completions `functions` parameter [in favor of `tools`](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create#%28resource%29%20chat.completions%20%3E%20%28method%29%20create%20%3E%20%28params%29%200.non_streaming%20%3E%20%28param%29%20tools%20%3E%20%28schema%29)

Released [OpenAI Python SDK V1.0](https://developers.openai.com/api/docs/libraries.md#python-library)

### October, 2023

#### Oct 16

Update

Added [`encoding_format` parameter](https://developers.openai.com/api/reference/resources/embeddings/methods/create#embeddings-create-encoding_format) to the Embeddings API

Added `max_tokens` to the [Moderation models](https://developers.openai.com/api/docs/models/text-moderation-latest)

#### Oct 6

Update

Added [function calling support](https://developers.openai.com/api/docs/guides/supervised-fine-tuning.md#formatting-your-data) to the Fine-tuning API
