# Text-to-Video

## OpenAPI Specification

```yaml
openapi: 3.0.1
info:
  title: ''
  description: ''
  version: 1.0.0
paths:
  /openapi/v2/video/text/generate:
    post:
      summary: Text-to-Video
      deprecated: false
      description: >-
        Generate a video from a text prompt. Select a supported model and use
        its parameter limits below.


        **V7 billing:** The rate depends on output resolution. You pay only for
        output seconds, with or without audio. See **Pricing > PixVerse API
        Pricing**.


        ## Request parameters


        | Parameter | Type | Required | Example | Description |

        | --- | --- | --- | --- | --- |

        | `model` | string | Yes | `v7` | Video generation model: v7, v6-max,
        c1, v6, v3.5, v4, v4.5, v5, v5-fast, v5.5, v5.6. Use the exact lowercase
        value. |

        | `prompt` | string | Yes | `A cinematic scene with natural motion.` |
        Describe the video to generate. |

        | `duration` | integer | Yes | `5` | Output duration in seconds; see the
        model-specific limits below. |

        | `quality` | string | Yes | `720p` | Output resolution; see the
        model-specific enums below. Use lowercase `2k` for V7. |

        | `aspect_ratio` | string | Yes | `16:9` | Output aspect ratio; select
        an enum supported by the chosen model below. |

        | `seed` | integer | No | `0` | Random seed; 0 selects a random seed. |

        | `webhook_id` | string | No | `your-webhook-id` | ID of a Webhook
        configured in the same account, not a callback URL. Omit when polling
        task status. |

        | `generate_audio_switch` | boolean | No | `true` | Generate audio with
        the video. See the settings by model below. |

        | `generate_multi_clip_switch` | boolean | No | `true` | Generate
        multiple clips in one video. See the settings by model below. |


        ## Model differences: output parameters


        | Model | Duration | Resolution | Aspect ratio |

        | --- | --- | --- | --- |

        | `v7` | 3–60 seconds | 480p, 720p, 1080p, `2k` (lowercase) | `16:9`,
        `9:16`, `4:3`, `3:4`, `1:1`, `2:3`, `3:2`, `21:9` |

        | `v6-max`, `c1`, `v6` | 1–15 seconds | 360p, 540p, 720p, 1080p |
        `16:9`, `9:16`, `4:3`, `3:4`, `1:1`, `2:3`, `3:2`, `21:9` |

        | `v5.6` | 5, 8, or 10 seconds | 360p, 540p, 720p, 1080p; 10 seconds is
        unavailable at 1080p | `16:9`, `9:16`, `4:3`, `3:4`, `1:1` |

        | `v5`, `v5-fast` | 5 or 8 seconds | 360p, 540p, 720p, 1080p | `16:9`,
        `9:16`, `4:3`, `3:4`, `1:1` |

        | `v5.5` | 5, 8, or 10 seconds; only 5 or 8 at 1080p | 360p, 540p, 720p,
        1080p | `16:9`, `9:16`, `4:3`, `3:4`, `1:1` |

        | `v3.5`, `v4`, `v4.5` | 5 or 8 seconds; only 5 at 1080p | 360p, 540p,
        720p, 1080p | `16:9`, `9:16`, `4:3`, `3:4`, `1:1` |


        ## Audio and multi-clip settings


        | Model | Generate audio | Generate multiple clips |

        | --- | --- | --- |

        | `v7` | Set `true` for audio | Describe the shot sequence in the prompt
        |

        | `v6-max`, `v6`, `v5.5` | On or off | On or off |

        | `c1` | On or off | Omit the switch and describe shots in the prompt |

        | `v5.6` | On or off | Off only |

        | `v5`, `v5-fast`, `v4.5`, `v4`, `v3.5` | Off only | Off only |


        For models other than V7, both switches default to `false`. Use `true`
        to enable a supported feature. For “Off only”, omit the field or set it
        to `false`.


        ## Video templates


        Use an active video template that supports text-to-video and the
        requested resolution. Follow the template’s duration settings.
        Multi-image templates are not supported. Omit `generate_audio_switch`
        and `generate_multi_clip_switch` or set both to `false`.


        | Parameter | Type | Required | Example | Description |

        | --- | --- | --- | --- | --- |

        | `template_id` | integer | No | `123456792` | ID of an active video
        template for text-to-video. Omit for standard generation. Not supported
        by v7 or v6-max. |


        ## Request flow


        1. Submit a request with your API key and a unique request trace ID.

        2. Use the returned video ID to query the generation result.

        3. Alternatively, provide a configured `webhook_id` to receive task
        notifications.


        ## Request examples


        ### Basic generation (V6 Max)


        A minimal request using the common text-to-video fields.


        ```json

        {
          "model": "v6-max",
          "prompt": "A cinematic shot of a city street at night.",
          "duration": 5,
          "quality": "720p",
          "aspect_ratio": "16:9"
        }

        ```




        ### Longer video at 2K (V7)


        Uses a 20-second duration and `2k` resolution, beyond the V6 Max/C1/V6
        ranges above.


        ```json

        {
          "model": "v7",
          "prompt": "A continuous cinematic shot follows a tram through a city at night, passing illuminated storefronts and arriving at a quiet station.",
          "duration": 20,
          "quality": "2k",
          "aspect_ratio": "16:9"
        }

        ```




        ### Multi-clip generation (V6)


        Uses `generate_multi_clip_switch` to request multiple clips.


        ```json

        {
          "model": "v6",
          "prompt": "Shot 1: A blue glass marble rolls across a clean white table in morning light. Shot 2: The camera follows as it reaches the edge and reflects the city skyline; cinematic lighting and realistic motion.",
          "duration": 5,
          "quality": "720p",
          "aspect_ratio": "16:9",
          "seed": 20260804,
          "generate_audio_switch": true,
          "generate_multi_clip_switch": true
        }

        ```




        ### Generate with audio (C1)


        Adds `generate_audio_switch` to request audio with the video.


        ```json

        {
          "model": "c1",
          "prompt": "A cinematic red paper airplane glides through a sunlit glass studio, banks gently around a white sculpture, then lands on a wooden table; smooth tracking camera and natural synchronized ambience.",
          "duration": 5,
          "quality": "720p",
          "aspect_ratio": "16:9",
          "seed": 20260803,
          "generate_audio_switch": true
        }

        ```


        ## V3.5, V4, V4.5 and V5: Sound Effects and Lip Sync


        For standard generation, use these fields only with `v3.5`, `v4`,
        `v4.5`, or `v5`. A compatible video template can also enable sound
        effects on other supported models. Templates do not extend lip sync to
        other models.


        | Parameter | Type | Required | Example | Description |

        | --- | --- | --- | --- | --- |

        | `sound_effect_switch` | boolean | No | `true` | Enable sound effects
        (default: false). For template requests, availability depends on the
        template. |

        | `sound_effect_content` | string | No | `Soft ambient wind` | Optional
        sound description when sound_effect_switch is true. Without a template,
        the limit is 2,048 characters after trimming leading and trailing
        whitespace. With sound effects enabled, a built-in template soundtrack
        takes priority. |

        | `lip_sync_switch` | boolean | No | `true` | Enable lip sync (default:
        false). When true, provide both TTS fields below. |

        | `lip_sync_tts_content` | string | Required when `lip_sync_switch=true`
        | `Welcome to PixVerse.` | Enter 1–120 characters after trimming leading
        and trailing whitespace. Internal spaces count. |

        | `lip_sync_tts_speaker_id` | string | Required when
        `lip_sync_switch=true` | `your-speaker-id` | A valid speaker ID from Get
        TTS Speaker List, passed as a string. |


        For new integrations, use the standalone Sound Effect or Lipsync
        endpoint. To generate audio with the video on supported models, use
        `generate_audio_switch` instead of `sound_effect_switch`.
      operationId: video_text_generate
      tags:
        - API /Core Capabilities
        - Core Capabilities
      parameters:
        - name: API-KEY
          in: header
          description: Your PixVerse API key.
          required: true
          example: your-api-key
          schema:
            type: string
        - name: Ai-trace-id
          in: header
          description: A unique UUID for this request.
          required: true
          example: 550e8400-e29b-41d4-a716-446655440000
          schema:
            type: string
            format: uuid
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                model:
                  type: string
                  description: >-
                    Video generation model: v7, v6-max, c1, v6, v3.5, v4, v4.5,
                    v5, v5-fast, v5.5, v5.6. Use the exact lowercase value.
                  enum:
                    - v7
                    - v6-max
                    - c1
                    - v6
                    - v3.5
                    - v4
                    - v4.5
                    - v5
                    - v5-fast
                    - v5.5
                    - v5.6
                  examples:
                    - v7
                prompt:
                  type: string
                  description: Describe the video to generate.
                  examples:
                    - A blue glass marble rolls across a clean white table.
                duration:
                  type: integer
                  description: >-
                    Output duration in seconds. V7: 1–60. V6 Max/C1/V6: 1–15.
                    Standard durations: V5.6/V5.5: 5, 8, or 10 (only 5 or 8 at
                    1080p); V5/V5 Fast: 5 or 8; V3.5/V4/V4.5: 5 or 8 (only 5 at
                    1080p).
                  examples:
                    - 5
                quality:
                  type: string
                  description: >-
                    Output resolution. V7: 480p, 720p, 1080p, 2k (lowercase).
                    Other listed models: 360p, 540p, 720p, 1080p under the
                    standard settings documented here.
                  examples:
                    - 720p
                aspect_ratio:
                  type: string
                  description: >-
                    Output aspect ratio. V7/V6 Max/C1/V6: 16:9, 9:16, 4:3, 3:4,
                    1:1, 2:3, 3:2, 21:9. Other listed models: 16:9, 9:16, 4:3,
                    3:4, 1:1.
                  enum:
                    - '16:9'
                    - '9:16'
                    - '4:3'
                    - '3:4'
                    - '1:1'
                    - '2:3'
                    - '3:2'
                    - '21:9'
                  examples:
                    - '16:9'
                seed:
                  type: integer
                  description: Random seed; 0 selects a random seed.
                  minimum: 0
                  maximum: 2147483647
                  examples:
                    - 0
                webhook_id:
                  type: string
                  description: >-
                    ID of a Webhook configured in the same account, not a
                    callback URL. Omit when polling task status.
                generate_audio_switch:
                  type: boolean
                  description: >-
                    Set true to generate audio on v7, v6-max, c1, v6, v5.6 or
                    v5.5. For other models and templates, omit this field or use
                    false. This switch does not control template soundtracks.
                generate_multi_clip_switch:
                  type: boolean
                  description: >-
                    Set true for multiple clips on v6-max, v6 or v5.5. For c1
                    and v7, describe shots in the prompt. For other models, omit
                    this field or use false. Omit it for templates or use false.
                template_id:
                  type: integer
                  format: int64
                  minimum: 1
                  description: >-
                    ID of an active video template for text-to-video. Omit for
                    standard generation. Not supported by v7 or v6-max.
                sound_effect_switch:
                  type: boolean
                  description: >-
                    Enable sound effects (default: false). For template
                    requests, availability depends on the template.
                sound_effect_content:
                  type: string
                  description: >-
                    Optional when sound_effect_switch is true. Without a
                    template, the limit is 2,048 characters after trimming
                    leading and trailing whitespace. A built-in template
                    soundtrack takes priority.
                lip_sync_switch:
                  type: boolean
                  description: >-
                    Enable lip sync (default: false). When true, provide both
                    TTS fields below.
                lip_sync_tts_content:
                  type: string
                  description: >-
                    Required for lip sync. Enter 1–120 characters after trimming
                    leading and trailing whitespace. Internal spaces count.
                lip_sync_tts_speaker_id:
                  type: string
                  description: >-
                    Required for lip sync. Pass a valid speaker ID from Get TTS
                    Speaker List as a string.
              required:
                - model
                - prompt
                - duration
                - quality
                - aspect_ratio
              additionalProperties: false
              x-apidog-orders:
                - model
                - prompt
                - duration
                - quality
                - aspect_ratio
                - seed
                - webhook_id
                - generate_audio_switch
                - generate_multi_clip_switch
                - template_id
                - sound_effect_switch
                - sound_effect_content
                - lip_sync_switch
                - lip_sync_tts_content
                - lip_sync_tts_speaker_id
              allOf:
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
                - type: string
            examples:
              text_v6_minimum:
                value:
                  model: v6-max
                  prompt: A cinematic shot of a city street at night.
                  duration: 5
                  quality: 720p
                  aspect_ratio: '16:9'
                summary: V6 Max basic text-to-video request
              text_v6_complete:
                value:
                  model: v6
                  prompt: >-
                    Shot 1: A blue glass marble rolls across a clean white table
                    in morning light. Shot 2: The camera follows as it reaches
                    the edge and reflects the city skyline; cinematic lighting
                    and realistic motion.
                  duration: 5
                  quality: 720p
                  aspect_ratio: '16:9'
                  seed: 20260804
                  generate_audio_switch: true
                  generate_multi_clip_switch: true
                summary: V6 multi-clip request
              text_c1_complete:
                value:
                  model: c1
                  prompt: >-
                    A cinematic red paper airplane glides through a sunlit glass
                    studio, banks gently around a white sculpture, then lands on
                    a wooden table; smooth tracking camera and natural
                    synchronized ambience.
                  duration: 5
                  quality: 720p
                  aspect_ratio: '16:9'
                  seed: 20260803
                  generate_audio_switch: true
                summary: C1 text-to-video with audio
      responses:
        '200':
          x-apidog-name: OK
          x-apidog-ordering: 0
          description: >-
            Request processed. ErrCode=0 indicates business success; a nonzero
            ErrCode indicates failure, even with HTTP 200.
          content:
            application/json:
              schema:
                type: object
                properties:
                  ErrCode:
                    type: integer
                    description: >-
                      Business result code. A nonzero code indicates a request
                      error even with HTTP 200.
                  ErrMsg:
                    type: string
                    description: Response message.
                  Resp:
                    type:
                      - object
                      - 'null'
                    properties:
                      video_id:
                        type: integer
                        description: Task ID. Poll GET /openapi/v2/video/result/{video_id}.
                        format: int64
                        minimum: 1
                        examples:
                          - 123456789
                      credits:
                        type: integer
                        description: Credits consumed by the task.
                    x-apidog-orders:
                      - video_id
                      - credits
                    description: >-
                      Required task information when ErrCode is 0, including
                      video_id. A task ID is not required for failed requests.
                  Error:
                    type: object
                    description: >-
                      Optional supplemental error details. Existing error
                      handling remains valid when this object is absent.
                    required:
                      - Type
                      - Message
                      - Param
                    additionalProperties: true
                    properties:
                      Type:
                        type: string
                        description: >-
                          A stable error type identifier. Allow unknown type
                          values.
                      Message:
                        type: string
                        description: >-
                          The cause of the error and a suggested action. Do not
                          match the complete message text for program logic.
                      Param:
                        type: object
                        description: >-
                          Details relevant to this error; {} when no reliable
                          details are available. All child fields are optional
                          and additional fields are allowed. Fields vary by
                          error and endpoint.
                        additionalProperties: true
                        properties:
                          Fields:
                            type: array
                            items:
                              type: string
                            description: Request fields related to the error.
                          AllowedValues:
                            type: array
                            items:
                              type: string
                            description: >-
                              Values supported for quality, aspect_ratio or
                              duration by the current rule. Duration values are
                              also strings. Omitted when the full set cannot be
                              determined.
                          RequiredField:
                            type: string
                            description: >-
                              Request field to use instead for template input
                              validation.
                          RequiredCount:
                            type: integer
                            description: >-
                              Number of inputs required by the selected
                              template.
                          Moderation:
                            type: object
                            additionalProperties: true
                            description: >-
                              Supplemental moderation information, when
                              available.
                            properties:
                              LabelName:
                                type: string
                                description: >-
                                  A readable moderation explanation, when
                                  available. Multiple explanations are separated
                                  by newlines; do not match this text for
                                  program logic.
                            x-apidog-orders:
                              - LabelName
                        x-apidog-orders:
                          - Fields
                          - AllowedValues
                          - RequiredField
                          - RequiredCount
                          - Moderation
                    x-apidog-orders:
                      - Type
                      - Message
                      - Param
                required:
                  - ErrCode
                  - ErrMsg
                additionalProperties: true
                x-apidog-orders:
                  - ErrCode
                  - ErrMsg
                  - Resp
                  - Error
                allOf:
                  - type: string
              examples:
                '3':
                  summary: FIELD_VALUE_INVALID
                  value:
                    ErrCode: 400017
                    ErrMsg: Invalid parameter
                    Resp: null
                    Error:
                      Type: FIELD_VALUE_INVALID
                      Message: >-
                        Field 'quality' has an unsupported value for
                        text-to-video generation. Allowed values: 360p, 540p,
                        720p, 1080p.
                      Param:
                        Fields:
                          - quality
                        AllowedValues:
                          - 360p
                          - 540p
                          - 720p
                          - 1080p
                accepted:
                  summary: Illustrative accepted task; poll to completion
                  value:
                    ErrCode: 0
                    ErrMsg: Success
                    Resp:
                      video_id: 123456789
                      credits: 10
                failure_multiclip_v56_reject:
                  summary: V5.6 multi-clip request rejected
                  value:
                    ErrCode: 400017
                    ErrMsg: >-
                      generate_multi_clip_switch is supported in model v5.5, v6
                      only.
                    Resp: null
                    Error:
                      Type: FIELD_VALUE_INVALID
                      Message: >-
                        Field 'model' has an unsupported value. Check the
                        allowed values and format for this endpoint.
                      Param:
                        Fields:
                          - model
                        AllowedValues:
                          - v5.5
                          - v6
          headers: {}
      security: []
      x-apidog-folder: API /Core Capabilities
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/772214/apis/api-13016634-run
components:
  schemas: {}
  securitySchemes: {}
servers:
  - url: https://app-api.pixverse.ai
    description: Prod Env
security: []

```
