---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.fish.audio/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# List Models

> Get a list of all models

```bash cURL theme={null}
# Add --data self=true for your workspace's voices only.
curl --fail --get https://api.fish.audio/model \
  --header "Authorization: Bearer $FISH_API_KEY" \
  --data language=en \
  --data sort_by=score \
  --data page_size=10
```

```python Python theme={null}
from fishaudio import FishAudio

client = FishAudio()  # reads FISH_API_KEY

# Add self_only=True for your workspace's voices only.
page = client.voices.list(
    language="en", sort_by="score", page_size=10
)
for voice in page.items:
    print(voice.id, voice.title)
```

```typescript TypeScript theme={null}
import { FishAudioClient } from "fish-audio";

// Reads FISH_API_KEY from the environment.
const client = new FishAudioClient();

// Add self: true for your workspace's voices only.
const page = await client.voices.search({
  language: "en",
  sort_by: "score",
  page_size: 10,
});
for (const voice of page.items) {
  console.log(voice._id, voice.title);
}
```

```go Go theme={null}
package main

import (
	"context"
	"fmt"
	"log"

	"github.com/fishaudio/fish-audio-go"
)

func main() {
	client := fishaudio.NewClient() // reads FISH_API_KEY
	ctx := context.Background()
	// SelfOnly: true lists only your workspace's voices.
	params := &fishaudio.ListVoicesParams{
		Language: []string{"en"},
		SortBy:   "score",
		PageSize: 10,
	}
	page, err := client.Voices.List(ctx, params)
	if err != nil {
		log.Fatal(err)
	}
	for _, voice := range page.Items {
		fmt.Println(voice.ID, voice.Title)
	}
}
```

```json 200 theme={null}
{
  "max_offset": 1000,
  "accessible_upper_bound": 200,
  "window_limited": false,
  "total_is_exact": true,
  "total": 200,
  "items": [
    {
      "_id": "933563129e564b19a115bedd57b7406a",
      "type": "tts",
      "title": "Sarah",
      "description": "An engaged speaker. ",
      "cover_image": "coverimage/933563129e564b19a115bedd57b7406a/5b985e15f0",
      "train_mode": "fast",
      "state": "trained",
      "tags": [
        "female",
        "young",
        "conversational",
        "narration",
        "soft",
        "breathy",
        "intimate",
        "gentle",
        "sincere"
      ],
      "samples": [
        {
          "title": "Default Sample",
          "text": "When you're creating something new, there's this beautiful mix of wonder and fear. And it's overwhelming sometimes, and scary, but also incredibly magical. And even though the process isn't perfect, those moments of uncertainty make the whole journey more meaningful and real.",
          "task_id": "4e204945670c460c86fdab57512cb308",
          "audio": "https://platform.r2.fish.audio/task/4e204945670c460c86fdab57512cb308.mp3"
        }
      ],
      "created_at": "2025-08-09T07:42:04.474000Z",
      "updated_at": "2026-11-26T05:27:04.040000Z",
      "languages": [
        "en"
      ],
      "visibility": "public",
      "lock_visibility": true,
      "dmca_taken_down": false,
      "takedown_category": null,
      "default_text": "When you're creating something new, there's this beautiful mix of wonder and fear. It's overwhelming sometimes, and scary… [emphasis] but that's exactly where the magic happens.",
      "source": "voice_design",
      "licensed": false,
      "pvc_release_state": null,
      "pvc_notice_period_months": null,
      "pvc_released_at": null,
      "pvc_retire_requested_at": null,
      "pvc_retire_effective_at": null,
      "quality": null,
      "like_count": 9783,
      "mark_count": 2926,
      "shared_count": 3272,
      "task_count": 3033678,
      "unliked": false,
      "liked": false,
      "marked": false,
      "author": {
        "_id": "d8b0991f96b44e489422ca2ddf0bd31d",
        "nickname": "Fish Official",
        "avatar": "avatars/d8b0991f96b44e489422ca2ddf0bd31d"
      }
    }
  ],
  "has_more": true
}
```


## OpenAPI

````yaml get /model
openapi: 3.1.0
info:
  title: FishAudio OpenAPI
  version: '1'
servers:
  - description: Fish Audio API
    url: https://api.fish.audio
security: []
tags: []
paths:
  /model:
    get:
      tags:
        - Model
      summary: List Models
      parameters:
        - in: query
          name: page_size
          description: Page size
          required: false
          schema:
            default: 10
            maximum: 100
            minimum: 1
            title: Page Size
            type: integer
          deprecated: false
        - in: query
          name: page_number
          description: Page number
          required: false
          schema:
            default: 1
            minimum: 1
            title: Page Number
            type: integer
          deprecated: false
        - in: query
          name: title
          description: >-
            Search term. Matches the voice title, description and tags; with
            self, the title only.
          required: false
          schema:
            anyOf:
              - type: string
              - type: 'null'
            default: null
            title: Title
          deprecated: false
        - in: query
          name: tag
          description: Tag to filter models
          required: false
          schema:
            anyOf:
              - items:
                  type: string
                type: array
              - type: string
              - type: 'null'
            default: null
            title: Tag
          deprecated: false
        - in: query
          name: self
          description: If True, return models owned by the active workspace
          required: false
          schema:
            default: false
            title: Self
            type: boolean
          deprecated: false
        - in: query
          name: author_id
          description: Author ID to filter public models; ignored if self is True
          required: false
          schema:
            anyOf:
              - type: string
              - type: 'null'
            default: null
            title: Author Id
          deprecated: false
        - in: query
          name: language
          description: >-
            Language to filter models. Repeatable; a voice in any of the given
            languages is returned.
          required: false
          schema:
            anyOf:
              - items:
                  type: string
                type: array
              - type: string
              - type: 'null'
            default: null
            title: Language
          deprecated: false
        - in: query
          name: title_language
          description: Title language to filter models
          required: false
          schema:
            anyOf:
              - items:
                  type: string
                type: array
              - type: string
              - type: 'null'
            default: null
            title: Title Language
          deprecated: false
        - in: query
          name: visibility
          description: Visibility to filter workspace models; ignored unless self is True
          required: false
          schema:
            anyOf:
              - enum:
                  - public
                  - private
                  - unlist
                type: string
              - type: 'null'
            default: null
            title: Visibility
          deprecated: false
        - in: query
          name: licensed
          description: >-
            If True, only voices licensed by Fish Audio (rights secured from the
            voice owner) are returned; ignored if self is True
          required: false
          schema:
            default: false
            title: Licensed
            type: boolean
          deprecated: false
        - in: query
          name: source
          description: >-
            Filter by how a voice was made: pvc (professional voice clone),
            licensed, voice_design (AI-designed from a text description), or
            normal (everything else). Repeatable; a voice matching any value is
            returned. Combines with the other filters; ignored if self is True.
            With the default sort_by=score and no title, the results are the 200
            top-ranked matches; sort by created_at or task_count to page past
            them.
          required: false
          schema:
            anyOf:
              - items:
                  enum:
                    - pvc
                    - licensed
                    - voice_design
                    - normal
                  type: string
                type: array
              - enum:
                  - pvc
                  - licensed
                  - voice_design
                  - normal
                type: string
              - type: 'null'
            default: null
            title: Source
          deprecated: false
        - in: query
          name: sort_by
          description: ''
          required: false
          schema:
            default: score
            enum:
              - score
              - task_count
              - created_at
            title: Sort By
            type: string
          deprecated: false
      responses:
        '200':
          description: Request fulfilled, document follows
          headers: {}
          content:
            application/json:
              schema:
                properties:
                  max_offset:
                    anyOf:
                      - type: integer
                      - type: 'null'
                    default: null
                    description: >-
                      A page must start at a zero-based item offset below this
                      value. A page that starts at or past it comes back with no
                      items. `null` when the list sets no such limit.
                    title: Max Offset
                  accessible_upper_bound:
                    anyOf:
                      - type: integer
                      - type: 'null'
                    default: null
                    description: >-
                      The most items you can reach by paging with this page
                      size. The last allowed page can end past `max_offset`.
                      `null` when the list sets no such limit.
                    title: Accessible Upper Bound
                  window_limited:
                    default: false
                    description: >-
                      `true` when the requested page starts at or past
                      `max_offset`, or when the list found more items past the
                      last page you can reach. A list that does not count every
                      item may report this only on its last reachable page. To
                      reach the rest, narrow the query with a filter or search
                      where the list offers one.
                    title: Window Limited
                    type: boolean
                  total_is_exact:
                    default: true
                    description: >-
                      `true` when `total` is the exact number of items in this
                      result. When `false`, `total` is only a paging hint: use
                      `has_more` to decide whether to request another page, and
                      do not show `total` as a count.
                    title: Total Is Exact
                    type: boolean
                  total:
                    description: >-
                      Number of items in this result when `total_is_exact` is
                      `true` (a search may keep only its best matches).
                      Otherwise only a paging hint that can be capped, a minimum
                      or a placeholder; do not show it as a count.
                    title: Total
                    type: integer
                  items:
                    items:
                      $ref: '#/components/schemas/ModelEntity'
                    title: Items
                    type: array
                  has_more:
                    anyOf:
                      - type: boolean
                      - type: 'null'
                    default: null
                    description: >-
                      Whether you can request the next page. `false` on the last
                      page paging can reach, even when more items exist (see
                      `window_limited`). `null` when the list does not report
                      it.
                    title: Has More
                required:
                  - total
                  - items
                type: object
      security:
        - BearerAuth: []
components:
  schemas:
    ModelEntity:
      properties:
        _id:
          title: Id
          type: string
        type:
          enum:
            - svc
            - tts
          title: Type
          type: string
        title:
          title: Title
          type: string
        description:
          default: ''
          title: Description
          type: string
        cover_image:
          default: ''
          title: Cover Image
          type: string
        train_mode:
          default: full
          enum:
            - fast
            - full
          title: Train Mode
          type: string
        state:
          enum:
            - created
            - training
            - trained
            - failed
          title: State
          type: string
        tags:
          items:
            type: string
          title: Tags
          type: array
        samples:
          default: []
          items:
            $ref: '#/components/schemas/SampleEntity'
          title: Samples
          type: array
        created_at:
          format: date-time
          title: Created At
          type: string
        updated_at:
          format: date-time
          title: Updated At
          type: string
        languages:
          default: []
          items:
            type: string
          title: Languages
          type: array
        visibility:
          enum:
            - public
            - unlist
            - private
          title: Visibility
          type: string
        lock_visibility:
          default: false
          title: Lock Visibility
          type: boolean
        dmca_taken_down:
          anyOf:
            - type: boolean
            - type: 'null'
          default: false
          title: Dmca Taken Down
        takedown_category:
          anyOf:
            - enum:
                - dmca
                - policy
              type: string
            - type: 'null'
          default: null
          title: Takedown Category
        default_text:
          default: ''
          title: Default Text
          type: string
        source:
          anyOf:
            - type: string
            - type: 'null'
          default: null
          title: Source
        licensed:
          default: false
          title: Licensed
          type: boolean
        pvc_release_state:
          anyOf:
            - enum:
                - released
                - retiring
              type: string
            - type: 'null'
          default: null
          title: Pvc Release State
        pvc_notice_period_months:
          anyOf:
            - type: integer
            - type: 'null'
          default: null
          title: Pvc Notice Period Months
        pvc_released_at:
          anyOf:
            - format: date-time
              type: string
            - type: 'null'
          default: null
          title: Pvc Released At
        pvc_retire_requested_at:
          anyOf:
            - format: date-time
              type: string
            - type: 'null'
          default: null
          title: Pvc Retire Requested At
        pvc_retire_effective_at:
          anyOf:
            - format: date-time
              type: string
            - type: 'null'
          default: null
          title: Pvc Retire Effective At
        quality:
          anyOf:
            - $ref: '#/components/schemas/ModelQualityEntity'
            - type: 'null'
          default: null
        like_count:
          title: Like Count
          type: integer
        mark_count:
          title: Mark Count
          type: integer
        shared_count:
          title: Shared Count
          type: integer
        task_count:
          title: Task Count
          type: integer
        unliked:
          default: false
          title: Unliked
          type: boolean
        liked:
          default: false
          title: Liked
          type: boolean
        marked:
          default: false
          title: Marked
          type: boolean
        author:
          $ref: '#/components/schemas/AuthorEntity'
      required:
        - _id
        - type
        - title
        - state
        - tags
        - created_at
        - updated_at
        - visibility
        - like_count
        - mark_count
        - shared_count
        - task_count
        - author
      title: ModelEntity
      type: object
    SampleEntity:
      properties:
        title:
          title: Title
          type: string
        text:
          title: Text
          type: string
        task_id:
          title: Task Id
          type: string
        audio:
          title: Audio
          type: string
      required:
        - title
        - text
        - task_id
        - audio
      title: SampleEntity
      type: object
    ModelQualityEntity:
      properties:
        audios:
          items:
            $ref: '#/components/schemas/ModelAudioQualityEntity'
          title: Audios
          type: array
        created_at:
          format: date-time
          title: Created At
          type: string
        updated_at:
          format: date-time
          title: Updated At
          type: string
      required:
        - created_at
        - updated_at
      title: ModelQualityEntity
      type: object
    AuthorEntity:
      properties:
        _id:
          title: Id
          type: string
        nickname:
          title: Nickname
          type: string
        avatar:
          title: Avatar
          type: string
      required:
        - _id
        - nickname
        - avatar
      title: AuthorEntity
      type: object
    ModelAudioQualityEntity:
      properties:
        filename:
          title: Filename
          type: string
        duration_ms:
          title: Duration Ms
          type: number
        language:
          default: unknown
          title: Language
          type: string
        quality:
          additionalProperties:
            type: number
          title: Quality
          type: object
        quality_passed:
          default: false
          title: Quality Passed
          type: boolean
        quality_reason:
          default: ''
          title: Quality Reason
          type: string
      required:
        - filename
        - duration_ms
      title: ModelAudioQualityEntity
      type: object
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
