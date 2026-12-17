# Image-to-Video and Video Templates

## OpenAPI Specification

```yaml
openapi: 3.0.1
info:
  title: ''
  description: ''
  version: 1.0.0
paths:
  /openapi/v2/video/img/generate:
    post:
      summary: Image-to-Video and Video Templates
      deprecated: false
      description: >-
        Generate a video from one uploaded image, or create a template-based
        video.


        **V7 image-to-video billing:** The rate depends on output resolution.
        You pay only for output seconds, with or without audio. See **Pricing >
        PixVerse API Pricing**.


        ## Request parameters


        | Parameter | Type | Required | Example | Description |

        | --- | --- | --- | --- | --- |

        | `model` | string | Yes | `v7` | Video generation model: v7, v6-max,
        c1, v6, v3.5, v4, v4.5, v5, v5-fast, v5.5, v5.6. Use the exact lowercase
        value. |

        | `prompt` | string | By model / mode | `A cinematic scene with natural
        motion.` | Generation prompt. Optional for ordinary V7 image-to-video;
        required for other ordinary image-to-video models. Template requests
        follow the selected template requirements. |

        | `duration` | integer | Yes | `5` | Output duration in seconds; see the
        model-specific limits below. Templates follow the selected template
        requirements. |

        | `quality` | string | Yes | `720p` | Output resolution; see the
        model-specific enums below. Use lowercase `2k` for V7. Templates follow
        the selected template requirements. |

        | `seed` | integer | No | `0` | Random seed; 0 selects a random seed. |

        | `webhook_id` | string | No | `your-webhook-id` | ID of a Webhook
        configured in the same account, not a callback URL. Omit when polling
        task status. |

        | `img_id` | integer | Conditional | `123456789` | Required for ordinary
        image-to-video: one img_id returned by Upload Image. For V7, the output
        aspect ratio follows the image; omit aspect_ratio. Templates use img_id
        or img_ids as required by the selected template. V7: The input image
        must not exceed 20 MB. Its longer side must be no more than 4 times the
        shorter side (4:1 maximum). |

        | `img_ids` | array | Conditional | `[123456789,123456790]` | Ordered
        uploaded image IDs for multi-image templates only. Not an alternative to
        img_id for ordinary image-to-video. Image count and order are determined
        by the template. |

        | `template_id` | integer | No | `123456792` | Current template ID
        returned by Get Effect Template List. Omit for ordinary image-to-video.
        Follow the template requirements for model, duration, resolution, and
        image inputs. |

        | `generate_audio_switch` | boolean | No | `true` | Generate audio with
        the video. See the settings by model below. |

        | `generate_multi_clip_switch` | boolean | No | `true` | Generate
        multiple clips in one video. See the settings by model below. |


        ## Model differences: output parameters


        | Model | Duration | Resolution |

        | --- | --- | --- |

        | `v7` | 3–60 seconds | 480p, 720p, 1080p, `2k` (lowercase) |

        | `v6-max`, `c1`, `v6` | 1–15 seconds | 360p, 540p, 720p, 1080p |

        | `v5.5`, `v5.6` | 5, 8, or 10 seconds | 360p, 540p, 720p, 1080p; 10
        seconds is unavailable at 1080p |

        | `v3.5`, `v4`, `v4.5` | 5 or 8 seconds | 360p, 540p, 720p, 1080p; 8
        seconds is unavailable at 1080p |

        | `v5`, `v5-fast` | 5 or 8 seconds | 360p, 540p, 720p, 1080p |


        Do not send `aspect_ratio` to this endpoint. Ordinary image-to-video
        uses one `img_id`; `img_ids` is reserved for multi-image templates.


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


        Get a current `template_id` from the template list. Follow that
        template's supported model, duration, resolution, and image
        requirements. Provide `img_id` for a single-image template or ordered
        `img_ids` for a multi-image template. V7 and V6 Max do not support
        templates.


        For template requests, omit `generate_audio_switch` and
        `generate_multi_clip_switch` or set both to `false`. Template background
        music and separate sound effects are controlled independently.


        ## Request flow


        1. Upload the image and obtain its `img_id`.

        2. Submit the generation request with your API key and a unique request
        trace ID.

        3. Query the generation result using the returned video ID, or receive a
        notification through your configured Webhook.


        ## Request examples


        Replace example image IDs with IDs returned by Upload Image. Template
        IDs must come from the current template list.


        ### Single image with a prompt (V6 Max)


        The prompt describes the desired motion.


        ```json

        {
          "model": "v6-max",
          "img_id": 123456789,
          "prompt": "The subject moves naturally as the camera slowly follows.",
          "duration": 5,
          "quality": "720p"
        }

        ```




        ### Single image without a prompt (V7)


        V7 allows the prompt to be omitted for ordinary image-to-video.


        ```json

        {
          "model": "v7",
          "img_id": 123456789,
          "duration": 5,
          "quality": "720p"
        }

        ```




        ### Template-based generation (V6)


        Replace the template ID and adjust model, duration, resolution, image
        count and order to match that template.


        ```json

        {
          "model": "v6",
          "img_id": 123456791,
          "template_id": 123456792,
          "prompt": "",
          "duration": 5,
          "quality": "720p"
        }

        ```




        ### Generate with audio (V6)


        Adds `generate_audio_switch` to request audio with the video.


        ```json

        {
          "model": "v6",
          "img_id": 123456791,
          "prompt": "Make the subject walk forward slowly, natural motion, cinematic lighting.",
          "duration": 5,
          "quality": "720p",
          "seed": 0,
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
      operationId: video_img_generate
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
                  description: >-
                    Generation prompt. Optional for ordinary V7 image-to-video;
                    required for other ordinary image-to-video models. Template
                    requests follow the selected template requirements.
                  examples:
                    - The camera slowly moves closer to the subject.
                duration:
                  type: integer
                  description: >-
                    Output duration in seconds. V7: 1–60. V6 Max/C1/V6: 1–15.
                    V5.5/V5.6: 5, 8, or 10 (10 seconds unavailable at 1080p).
                    V3.5/V4/V4.5: 5 or 8 (8 seconds unavailable at 1080p). V5/V5
                    Fast: 5 or 8. Templates follow their own requirements.
                  examples:
                    - 5
                quality:
                  type: string
                  description: >-
                    Output resolution. V7: 480p, 720p, 1080p, or 2k (lowercase).
                    Earlier listed models: 360p, 540p, 720p, or 1080p, subject
                    to duration restrictions. Templates follow their own
                    requirements.
                  examples:
                    - 720p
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
                img_id:
                  type: integer
                  format: int64
                  minimum: 1
                  description: >-
                    Required for ordinary image-to-video: one img_id returned by
                    Upload Image. For V7, the output aspect ratio follows the
                    image; omit aspect_ratio. Templates use img_id or img_ids as
                    required by the selected template. V7: The input image must
                    not exceed 20 MB. Its longer side must be no more than 4
                    times the shorter side (4:1 maximum).
                  examples:
                    - 123456789
                img_ids:
                  type: array
                  description: >-
                    Ordered uploaded image IDs for multi-image templates only.
                    Not an alternative to img_id for ordinary image-to-video.
                    Image count and order are determined by the template.
                  items:
                    type: integer
                    format: int64
                    minimum: 1
                  minItems: 1
                template_id:
                  type: integer
                  format: int64
                  minimum: 1
                  description: >-
                    ID of an active video template for image-to-video. Omit for
                    standard generation. Not supported by v7 or v6-max.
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
                - duration
                - quality
              additionalProperties: false
              x-apidog-orders:
                - model
                - prompt
                - duration
                - quality
                - seed
                - webhook_id
                - img_id
                - img_ids
                - template_id
                - generate_audio_switch
                - generate_multi_clip_switch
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
            examples:
              image_v7_minimum:
                value:
                  model: v7
                  img_id: 123456789
                  duration: 5
                  quality: 720p
                summary: V7 single image without a prompt (replace img_id)
              image_v6_complete:
                value:
                  model: v6
                  img_id: 123456791
                  prompt: >-
                    Make the subject walk forward slowly, natural motion,
                    cinematic lighting.
                  duration: 5
                  quality: 720p
                  seed: 0
                  generate_audio_switch: true
                summary: V6 image-to-video with audio (replace img_id)
              template_minimum_complete:
                value:
                  model: v6
                  img_id: 123456791
                  template_id: 123456792
                  prompt: ''
                  duration: 5
                  quality: 720p
                summary: >-
                  Template request (replace IDs and follow template
                  requirements)
      responses:
        '200':
          x-apidog-name: OK
          x-apidog-ordering: 0
          description: Successful response.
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
                '2':
                  summary: Bad Example
                  value:
                    ErrCode: 400017
                    ErrMsg: Invalid parameter
                    Resp: null
                    Error:
                      Type: FIELD_VALUE_INVALID
                      Message: >-
                        Field 'quality' has an unsupported value for
                        image-to-video generation. Allowed values: 360p, 540p,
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
                    ErrMsg: success
                    Resp:
                      video_id: 1000000000000008
                      credits: 5
          headers: {}
      security: []
      x-apidog-folder: API /Core Capabilities
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/772214/apis/api-13016633-run
components:
  schemas: {}
  securitySchemes: {}
servers:
  - url: https://app-api.pixverse.ai
    description: Prod Env
security: []

```
