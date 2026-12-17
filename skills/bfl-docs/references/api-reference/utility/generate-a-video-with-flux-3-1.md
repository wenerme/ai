---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bfl.ml/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Generate a video with FLUX 3.1

> Generate or edit videos with synchronized audio and Omni Reference using FLUX 3.1 Video.

```bash Multi-image reference theme={null}
curl --request POST \
  --url https://api.bfl.ai/v1/flux-3.1-video \
  --header "x-key: $BFL_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
  "prompt": "1970s 16mm Kodachrome street footage: the wooden fox traveler from image 1 trots along the rain-slicked French cobbled street from image 3 carrying the glowing brass lantern from image 2. Low handheld tracking shot, steady rainfall.",
  "references": [
    { "type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/36440e8bd0942d2b3c0eca0129e0a5ef90eca8f9-1455x1081.png" },
    { "type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/3be2ef7b50562eb11077e458ff05ca46d7f18780-1184x880.png" },
    { "type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/69da33a6e7376ec604a3ecd1ed37f7a0b284d0ff-1360x768.png" }
  ],
  "aspect_ratio": "16:9",
  "duration": 6,
  "resolution": "hd"
}'
```

```bash Multimodal (images + audio) theme={null}
curl --request POST \
  --url https://api.bfl.ai/v1/flux-3.1-video \
  --header "x-key: $BFL_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
  "prompt": "Eye level, 85mm, 24 fps: the boy from image 1 turns back on the temple steps as the courtyard from image 2 deepens to dusk blue and the lantern from image 3 glows at the gate. Slow push-in; use audio 1 as the piano score.",
  "references": [
    { "type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/eb1cad792d748272304d910859d5c269fdfe28cb-1920x1280.jpg" },
    { "type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/9c430e935abd2630efd2cd659976cb5d422e9dff-1280x1865.jpg" },
    { "type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/d60221eaf889e2cde49bb64f28b1e17d373b78eb-1280x1707.jpg" },
    { "type": "audio", "url": "https://cdn.sanity.io/files/2gpum2i6/production/e1af888c1c430fb3ca558b87917a405cdc555759.mp3" }
  ],
  "mode": "quality",
  "aspect_ratio": "16:9",
  "duration": 10
}'
```

```bash Motion transfer theme={null}
curl --request POST \
  --url https://api.bfl.ai/v1/flux-3.1-video \
  --header "x-key: $BFL_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
  "prompt": "Video 1 is the sprint and leap timing only, not its person or rooftops. The woman in the pink trouser suit from image 1 sprints across Paris zinc rooftops and leaps the gap between two buildings with the same timing as video 1. Handheld camera running behind her.",
  "references": [
    { "type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/5089f16df3258a8ddcf50ab8e876cf5da60b5aab-1280x853.jpg" },
    { "type": "video", "url": "https://cdn.sanity.io/files/2gpum2i6/production/14e332f15eb073507c8e55a8fdd2d4d8c93246f3.mp4" }
  ],
  "duration": 8
}'
```

```bash Video edit theme={null}
curl --request POST \
  --url https://api.bfl.ai/v1/flux-3.1-video \
  --header "x-key: $BFL_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
  "prompt": "Keep video 1'\''s camera, framing, lighting, and timing unchanged. Replace the man with a grey alien.",
  "references": [
    { "type": "video", "url": "https://cdn.sanity.io/files/2gpum2i6/production/b232fb9b5c5898316cc033808d38df13f837e1cf.mp4" }
  ],
  "duration": 8
}'
```

```bash Image to video theme={null}
curl --request POST \
  --url https://api.bfl.ai/v1/flux-3.1-video \
  --header "x-key: $BFL_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
  "prompt": "Animate the scene into a dark, atmospheric cinematic shot. A large black raven flies in from off screen and lands on the stone gargoyle, folding its wings and letting out a single low croak while a cold breeze ruffles its feathers.",
  "start_frame": "https://cdn.sanity.io/images/2gpum2i6/production/2343ed23ad734400b415bb3510e2675567690ef3-1948x1539.jpg",
  "duration": 6,
  "resolution": "hd"
}'
```

```bash Text to video theme={null}
curl --request POST \
  --url https://api.bfl.ai/v1/flux-3.1-video \
  --header "x-key: $BFL_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
  "prompt": "Lush hand-painted gouache storybook animation at golden hour: a wooden harbor pier overlooking turquoise water and hillside cottages, painted sailboats bobbing gently in amber reflections as swallows wheel across the warm sky.",
  "aspect_ratio": "16:9",
  "duration": 6,
  "resolution": "hd"
}'
```

```bash Fast mode theme={null}
curl --request POST \
  --url https://api.bfl.ai/v1/flux-3.1-video \
  --header "x-key: $BFL_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
  "prompt": "A brass clockwork fox spins playfully on a felt miniature stage under a warm tungsten spotlight, stop-motion on twos.",
  "mode": "fast",
  "aspect_ratio": "16:9",
  "duration": 5,
  "resolution": "hd"
}'
```


## OpenAPI

````yaml https://api.bfl.ai/openapi.json POST /v1/flux-3.1-video
openapi: 3.1.0
info:
  title: BFL API
  description: Authorize with an API key from your user profile.
  version: 0.0.1
servers:
  - url: https://api.bfl.ai
    description: BFL API
security: []
tags:
  - name: Models
    description: >-
      Generation task endpoints. These endpoints allow you to submit generation
      tasks.
  - name: Utility
    description: >-
      These utility endpoints allow you to check the results of submitted tasks
      and to manage your finetunes.
paths:
  /v1/flux-3.1-video:
    post:
      tags:
        - Models
      summary: Generate a video with FLUX 3.1.
      description: >-
        Submits a video generation task to FLUX 3.1. The task follows from the
        inputs: text to video with no media, image to video with `start_frame`,
        or reference to video with `references` (images, videos and audio); not
        both. `mode` is fast or quality.
      operationId: flux_3_1_video_v1_flux_3_1_video_post
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/Flux31VideoInputs'
      responses:
        '200':
          description: Successful Response
          content:
            application/json:
              schema:
                anyOf:
                  - $ref: '#/components/schemas/AsyncResponse'
                  - $ref: '#/components/schemas/AsyncWebhookResponse'
                title: Response Flux 3 1 Video V1 Flux 3 1 Video Post
        '422':
          description: Validation Error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/HTTPValidationError'
      security:
        - APIKeyHeader: []
components:
  schemas:
    Flux31VideoInputs:
      properties:
        user:
          anyOf:
            - type: string
              maxLength: 256
              minLength: 1
              pattern: ^[^\x00]*$
            - type: 'null'
          title: User
          description: Opaque identifier for the end user supplied by the calling platform.
        prompt:
          type: string
          title: Prompt
          description: Free-form prompt describing the video.
        mode:
          type: string
          enum:
            - fast
            - quality
          title: Mode
          description: Speed and quality trade-off.
          default: quality
        start_frame:
          anyOf:
            - type: string
            - type: 'null'
          title: Start Frame
          description: >-
            Image to video: the first frame of the video, an http(s) URL or
            base64. Cannot be sent together with `references`.
        references:
          anyOf:
            - items:
                $ref: '#/components/schemas/Flux31VideoReference'
              type: array
            - type: 'null'
          title: References
          description: >-
            Reference to video: 1 to 8 references, each {type: image | video |
            audio, url (http(s)) or base64}; image and audio up to 20 MB, video
            up to 50 MB. Labelled IMAGE_n / VIDEO_n / AUDIO_n by their order
            within a type, for the prompt to refer to. Cannot be sent together
            with `start_frame`.
        aspect_ratio:
          anyOf:
            - type: string
              enum:
                - '21:9'
                - '2:1'
                - '16:9'
                - '4:3'
                - '1:1'
                - '3:4'
                - '9:16'
                - '9:21'
            - type: string
              const: auto
          title: Aspect Ratio
          description: >-
            Output aspect ratio. `auto` lets the harness choose from the prompt
            and any inputs.
          default: auto
        duration:
          anyOf:
            - type: integer
              maximum: 20
              minimum: 5
            - type: string
              const: auto
          title: Duration
          description: >-
            Video duration in whole seconds, 5 to 20. `auto` lets the harness
            choose from the prompt and any inputs.
          default: auto
        resolution:
          type: string
          enum:
            - hd
            - fhd
            - qhd
            - uhd
          title: Resolution
          description: >-
            Video resolution class: `hd`, or `fhd`/`qhd`/`uhd` for a
            higher-resolution result finished by the video upsampler.
          default: hd
        version:
          type: string
          const: latest
          title: Version
          description: Endpoint version. `latest` serves the current release.
          default: latest
        safety_tolerance:
          type: integer
          maximum: 6
          minimum: 0
          title: Safety Tolerance
          description: >-
            Harm moderation tolerance from 0 to 6, with 0 the strictest. Without
            an approved organization moderation policy the maximum is 4.
          default: 2
          examples:
            - 2
        webhook_url:
          anyOf:
            - type: string
              maxLength: 2083
              minLength: 1
              format: uri
            - type: 'null'
          title: Webhook Url
          description: URL to receive webhook notifications
        webhook_secret:
          anyOf:
            - type: string
            - type: 'null'
          title: Webhook Secret
          description: Sent back as the X-Webhook-Secret header of the webhook call.
      additionalProperties: false
      type: object
      required:
        - prompt
      title: Flux31VideoInputs
      description: |-
        One body for every task: text to video with no media, image to video
        with `start_frame`, or reference to video with `references` (not both).
    AsyncResponse:
      properties:
        id:
          type: string
          title: Id
        polling_url:
          type: string
          title: Polling Url
        cost:
          anyOf:
            - type: number
            - type: 'null'
          title: Cost
          description: Cost in credits for this request
        input_mp:
          anyOf:
            - type: number
            - type: 'null'
          title: Input Mp
          description: Input megapixels (2 decimal places)
        output_mp:
          anyOf:
            - type: number
            - type: 'null'
          title: Output Mp
          description: Output megapixels (2 decimal places)
      type: object
      required:
        - id
        - polling_url
      title: AsyncResponse
    AsyncWebhookResponse:
      properties:
        id:
          type: string
          title: Id
        status:
          type: string
          title: Status
        webhook_url:
          type: string
          title: Webhook Url
        cost:
          anyOf:
            - type: number
            - type: 'null'
          title: Cost
          description: Cost in credits for this request
        input_mp:
          anyOf:
            - type: number
            - type: 'null'
          title: Input Mp
          description: Input megapixels (2 decimal places)
        output_mp:
          anyOf:
            - type: number
            - type: 'null'
          title: Output Mp
          description: Output megapixels (2 decimal places)
      type: object
      required:
        - id
        - status
        - webhook_url
      title: AsyncWebhookResponse
    HTTPValidationError:
      properties:
        detail:
          items:
            $ref: '#/components/schemas/ValidationError'
          type: array
          title: Detail
      type: object
      title: HTTPValidationError
    Flux31VideoReference:
      properties:
        type:
          type: string
          enum:
            - image
            - video
            - audio
          title: Type
          description: image, video or audio.
        url:
          anyOf:
            - type: string
            - type: 'null'
          title: Url
          description: Public http(s) URL; set this or base64.
        base64:
          anyOf:
            - type: string
            - type: 'null'
          title: Base64
          description: >-
            Raw base64 or a data URI; set this or url. An audio data URI's mime
            type sets the file format (raw base64 audio is read as wav).
      additionalProperties: false
      type: object
      required:
        - type
      title: Flux31VideoReference
      description: |-
        One reference, labelled IMAGE_n / VIDEO_n / AUDIO_n by its order
        among the references of its type.
    ValidationError:
      properties:
        loc:
          items:
            anyOf:
              - type: string
              - type: integer
          type: array
          title: Location
        msg:
          type: string
          title: Message
        type:
          type: string
          title: Error Type
      type: object
      required:
        - loc
        - msg
        - type
      title: ValidationError
  securitySchemes:
    APIKeyHeader:
      type: apiKey
      in: header
      name: x-key

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
