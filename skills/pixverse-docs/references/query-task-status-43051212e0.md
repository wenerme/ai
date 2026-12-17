# Query Task Status

## OpenAPI Specification

```yaml
openapi: 3.0.1
info:
  title: ''
  description: ''
  version: 1.0.0
paths:
  /openapi/v2/video/result/{video_id}:
    get:
      summary: Query Task Status
      deprecated: false
      description: >-
        Retrieve the status and result of a video generation task using the
        `video_id` returned by a generation endpoint.


        ### Workflow

        1. Submit a generation request and check its business result.

        2. Retain the returned `video_id`; do not substitute an uploaded
        `img_id` or `media_id`.

        3. Query this endpoint approximately every 3-5 seconds while the task is
        generating.

        4. Stop polling when a terminal state is returned.


        ### Status handling

        - `5`: generating; continue polling.

        - `1`: generation completed; read the returned result URL and confirm it
        is accessible.

        - `7`: moderation failure; stop polling and handle the rejection.

        - `8`: generation failure; stop polling and handle the failure.


        HTTP 200 alone does not mean that generation succeeded. Handle
        request-level `ErrCode` separately from the generation status. Use the
        billing records to check deductions or refunds rather than inferring
        them from a task state. For image generation tasks, use Get Image
        Generation Result instead.
      operationId: video_result_video_id_
      tags:
        - API /Preparation
        - Preparation
      parameters:
        - name: video_id
          in: path
          description: Resp.video_id returned by task creation.
          required: true
          example: 0
          schema:
            type: integer
            description: Task ID.
            format: int64
            minimum: 1
            examples:
              - 123456789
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
      responses:
        '200':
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
                    type: object
                    properties:
                      id:
                        type: integer
                        description: Video task ID.
                        format: int64
                        minimum: 1
                        examples:
                          - 123456789
                      status:
                        type: integer
                        description: >-
                          1 completed; 5 processing; 7 moderation failed; 8
                          generation failed.
                        enum:
                          - 1
                          - 5
                          - 7
                          - 8
                      url:
                        type: string
                        description: >-
                          Output URL. Do not treat it as ready before status=1,
                          even if a URL is already present.
                      prompt:
                        type: string
                        description: Task prompt.
                      negative_prompt:
                        type: string
                        description: Negative prompt.
                      outputWidth:
                        type: integer
                        description: Output width; may be 0 while processing.
                      outputHeight:
                        type: integer
                        description: Output height; may be 0 while processing.
                      resolution_ratio:
                        type: integer
                        description: Service resolution field.
                      seed:
                        type: integer
                        description: Generation seed.
                      size:
                        type: integer
                        description: >-
                          Service size field; do not infer file bytes without a
                          documented unit.
                      style:
                        type: string
                        description: Style identifier.
                      create_time:
                        type: string
                        description: Task creation timestamp.
                        format: date-time
                      modify_time:
                        type: string
                        description: Last update timestamp.
                        format: date-time
                      quality:
                        type: string
                        description: Output quality.
                      duration:
                        type: integer
                        description: >-
                          Service task duration. For derived capabilities this
                          is not necessarily the duration of the final media
                          file.
                      aspect_ratio:
                        type: string
                        description: Task aspect ratio.
                      has_audio:
                        type: boolean
                        description: Whether the result includes audio.
                      credits:
                        type: integer
                        description: Credits consumed by the task.
                      path:
                        type: string
                      customer_paths:
                        type: object
                        properties: {}
                        additionalProperties: true
                        description: >-
                          Optional capability-specific metadata; its keys are
                          not a stable cross-capability contract.
                        x-apidog-orders: []
                        nullable: true
                    required:
                      - id
                      - status
                    x-apidog-orders:
                      - id
                      - status
                      - url
                      - prompt
                      - negative_prompt
                      - outputWidth
                      - outputHeight
                      - resolution_ratio
                      - seed
                      - size
                      - style
                      - create_time
                      - modify_time
                      - quality
                      - duration
                      - aspect_ratio
                      - has_audio
                      - credits
                      - path
                      - customer_paths
                    nullable: true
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
              examples:
                processing:
                  summary: Successful Example
                  value:
                    ErrCode: 0
                    ErrMsg: Success
                    Resp:
                      id: 1000000000000003
                      prompt: >-
                        A small blue ceramic cup on a plain wooden table. Static
                        camera, soft daylight.
                      negative_prompt: ''
                      resolution_ratio: 0
                      url: https://media.example.com/example.mp4
                      path: >-
                        pixverse/mp4/media/web/ori/a7304fda-1392-4021-9dfa-ba5db1fbad32_seed1892644351.mp4
                      size: 1
                      seed: 1892644351
                      status: 1
                      style: ''
                      create_time: '2026-10-23T04:03:03Z'
                      modify_time: '2026-10-23T04:03:22Z'
                      outputWidth: 640
                      outputHeight: 640
                      quality: 360p
                      duration: 1
                      aspect_ratio: '1:1'
                      has_audio: false
                      credits: 5
                      customer_paths:
                        ext_info: null
                        agent_info: null
                        cameo_id_list: null
                        duration_type: ''
                        thinking_type: auto
                        caption_switch: false
                        fusion_id_list: null
                        model_evaluator: ''
                        use_api_gen_image: false
                completed:
                  summary: Bad Example
                  value:
                    ErrCode: 10004
                    ErrMsg: apiKey is empty
                    Error:
                      Type: API_KEY_REQUIRED
                      Message: >-
                        The required 'API-KEY' header is missing or empty.
                        Provide your API key in this header.
                      Param:
                        Fields:
                          - API-KEY
          headers: {}
          x-apidog-name: ''
      security: []
      x-apidog-folder: API /Preparation
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/772214/apis/api-43051212-run
components:
  schemas: {}
  securitySchemes: {}
servers:
  - url: https://app-api.pixverse.ai
    description: Prod Env
security: []

```
