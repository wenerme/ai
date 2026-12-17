---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.fish.audio/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Get Model

> Get details of a specific model

```bash cURL theme={null}
# Sarah is a public voice from the Voice Library.
VOICE_ID=933563129e564b19a115bedd57b7406a
curl --fail https://api.fish.audio/model/$VOICE_ID \
  --header "Authorization: Bearer $FISH_API_KEY"
```

```python Python theme={null}
from fishaudio import FishAudio

client = FishAudio()  # reads FISH_API_KEY

# Sarah is a public voice from the Voice Library.
voice_id = "933563129e564b19a115bedd57b7406a"
voice = client.voices.get(voice_id)
print(voice.title, voice.state, voice.languages)
```

```typescript TypeScript theme={null}
import { FishAudioClient } from "fish-audio";

// Reads FISH_API_KEY from the environment.
const client = new FishAudioClient();

// Sarah is a public voice from the Voice Library.
const voiceId = "933563129e564b19a115bedd57b7406a";
const voice = await client.voices.get(voiceId);
console.log(voice.title, voice.state, voice.languages);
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
	// Sarah is a public voice from the Voice Library.
	voiceID := "933563129e564b19a115bedd57b7406a"
	voice, err := client.Voices.Get(ctx, voiceID)
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println(voice.Title, voice.State, voice.Languages)
}
```

```json 200 theme={null}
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
      "audio": "https://…r2.cloudflarestorage.com/fish-platform-data/task/4e204945670c460c86fdab57512cb308.mp3?X-Amz-Expires=3600&…"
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
  "task_count": 3033649,
  "unliked": false,
  "liked": false,
  "marked": false,
  "author": {
    "_id": "d8b0991f96b44e489422ca2ddf0bd31d",
    "nickname": "Fish Official",
    "avatar": "avatars/d8b0991f96b44e489422ca2ddf0bd31d"
  }
}
```

```json 404 theme={null}
{
  "status": 404,
  "message": "Model not found"
}
```


## OpenAPI

````yaml get /model/{id}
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
  /model/{id}:
    get:
      tags:
        - Model
      summary: Get Model
      parameters:
        - in: path
          name: id
          description: ''
          required: true
          schema:
            title: Id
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
                type: object
        '403':
          description: Request forbidden -- authorization will not help
          headers: {}
          content:
            application/json:
              schema:
                properties:
                  status:
                    title: Status
                    type: integer
                  message:
                    title: Message
                    type: string
                  reason:
                    anyOf:
                      - type: string
                      - type: 'null'
                    default: null
                    title: Reason
                required:
                  - status
                  - message
                type: object
        '404':
          description: Nothing matches the given URI
          headers: {}
          content:
            application/json:
              schema:
                properties:
                  status:
                    title: Status
                    type: integer
                  message:
                    title: Message
                    type: string
                  reason:
                    anyOf:
                      - type: string
                      - type: 'null'
                    default: null
                    title: Reason
                required:
                  - status
                  - message
                type: object
      security:
        - BearerAuth: []
components:
  schemas:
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
