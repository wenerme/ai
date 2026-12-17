# Usage Deduction Query

## OpenAPI Specification

```yaml
openapi: 3.0.1
info:
  title: ''
  description: ''
  version: 1.0.0
paths:
  /openapi/v2/account/billing/usage-detail:
    post:
      summary: Usage Deduction Query
      deprecated: false
      description: >-
        Retrieve account usage deduction records with time filtering and cursor
        pagination. This is a billing query, not a generation request.


        ### First page

        Provide both start_time and end_time in UTC. An empty body is invalid.
        The start must not be later than the end, and the range must not exceed
        30 days. Follow the first-page request structure below.


        ### Following pages

        Pass the preceding next_cursor unchanged. The server reuses the original
        filters; do not change them between pages. Stop when `has_more` is
        false. Do not treat the cursor as a page number or construct it
        manually.


        ### Interpretation

        Use the returned records to distinguish deductions and refunds. A
        successful generation submission, a failed task and a current credit
        balance are not substitutes for actual billing records. Check `ErrCode`
        before processing records, and preserve record identifiers when
        reconciling usage.
      operationId: account_billing_usage_detail
      tags:
        - API /Preparation
        - Preparation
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
                start_time:
                  type: string
                  description: >-
                    UTC+0 time in YYYY-MM-DD HH:mm:ss format. Required on the
                    first page when cursor is absent or empty.
                  pattern: ^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$
                  examples:
                    - '2026-08-26 00:00:00'
                end_time:
                  type: string
                  description: >-
                    UTC+0 time in YYYY-MM-DD HH:mm:ss format. Required on the
                    first page when cursor is absent or empty.
                  pattern: ^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$
                  examples:
                    - '2026-08-26 23:59:59'
                creation_type:
                  type: array
                  description: >-
                    Filter by generation type. An empty array selects all types.
                    Examples include text_to_video, image_to_video,
                    image_to_image, transition, fusion, and lip_sync.
                  items:
                    type: string
                    description: Capability identifier.
                credits_status:
                  type: string
                  description: >-
                    Filter credit records by consumption (consume) or refund
                    (refund).
                  enum:
                    - consume
                    - refund
                limit:
                  type: integer
                  description: Maximum records per page.
                  minimum: 1
                  maximum: 100
                  examples:
                    - 20
                cursor:
                  type: string
                  description: >-
                    Pass next_cursor from the previous response unchanged. When
                    provided, the original query filters are reused and other
                    filter parameters in this request are ignored. Omit on the
                    first page.
              oneOf:
                - properties:
                    cursor:
                      type: string
                      maxLength: 0
                    start_time:
                      type: string
                      description: >-
                        UTC+0 time in YYYY-MM-DD HH:mm:ss format. Required on
                        the first page when cursor is absent or empty.
                      pattern: ^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$
                      examples:
                        - '2026-08-26 00:00:00'
                    end_time:
                      type: string
                      description: >-
                        UTC+0 time in YYYY-MM-DD HH:mm:ss format. Required on
                        the first page when cursor is absent or empty.
                      pattern: ^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$
                      examples:
                        - '2026-08-26 23:59:59'
                  x-apidog-orders:
                    - start_time
                    - end_time
                    - cursor
                  type: object
                  required:
                    - start_time
                    - end_time
                - required:
                    - cursor
                  properties:
                    cursor:
                      type: string
                      minLength: 1
                  x-apidog-orders:
                    - cursor
                  type: object
              x-apidog-orders:
                - start_time
                - end_time
                - creation_type
                - credits_status
                - limit
                - cursor
            examples:
              firstPage:
                value:
                  start_time: '2026-08-26 00:00:00'
                  end_time: '2026-08-26 23:59:59'
                  limit: 20
                summary: 'First page: both UTC times are required'
              filtered:
                value:
                  start_time: '2026-08-26 00:00:00'
                  end_time: '2026-08-26 23:59:59'
                  creation_type:
                    - text_to_video
                  credits_status: consume
                  limit: 20
                summary: Filtered first page
              nextPage:
                value:
                  cursor: replace-with-next-cursor
                summary: 'Next page: replace with the previous response cursor'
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
                      items:
                        type: array
                        description: Usage records for this page.
                        items:
                          type: object
                          properties:
                            record_id:
                              type: string
                              description: Usage record ID.
                            api_key_name:
                              type: string
                              description: Name of the API key associated with the record.
                            video_id:
                              type: string
                              description: Associated video ID, or null.
                              nullable: true
                            image_id:
                              type: string
                              description: Associated image ID, or null.
                              nullable: true
                            creation_type:
                              type: string
                              description: >-
                                Capability identifier. Accept new values as the
                                service evolves.
                            credits_status:
                              type: string
                              description: Consumption or refund.
                              enum:
                                - consume
                                - refund
                            credits_source:
                              type: string
                              description: Credit source, for example package or monthly.
                            credits:
                              type: integer
                              description: >-
                                Signed credit delta. Consumption is negative;
                                refunds are positive.
                            created_at:
                              type: string
                              description: Record time in UTC+0, YYYY-MM-DD HH:mm:ss.
                            model:
                              type: string
                              description: >-
                                Model identifier; may be empty for capabilities
                                without a user-selected model.
                            quality:
                              type: string
                              description: Output quality.
                            billing_duration:
                              type: integer
                              description: Billing duration recorded by the service.
                            sound_effect_switch:
                              type: boolean
                              description: Sound effect option recorded for this request.
                            lip_sync_switch:
                              type: boolean
                              description: Lipsync option.
                            generate_multi_shot_clip_switch:
                              type: boolean
                              description: Multi-shot generation option.
                            generate_audio_switch:
                              type: boolean
                              description: Native audio generation option.
                          x-apidog-orders:
                            - record_id
                            - api_key_name
                            - video_id
                            - image_id
                            - creation_type
                            - credits_status
                            - credits_source
                            - credits
                            - created_at
                            - model
                            - quality
                            - billing_duration
                            - sound_effect_switch
                            - lip_sync_switch
                            - generate_multi_shot_clip_switch
                            - generate_audio_switch
                      next_cursor:
                        type: string
                        description: >-
                          Pass this value as cursor to retrieve the next page
                          when has_more is true.
                      has_more:
                        type: boolean
                        description: Whether another page is available.
                    required:
                      - items
                      - next_cursor
                      - has_more
                    x-apidog-orders:
                      - items
                      - next_cursor
                      - has_more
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
                empty:
                  summary: Successful query with no matching records
                  value:
                    ErrCode: 0
                    ErrMsg: Success
                    Resp:
                      items: []
                      next_cursor: ''
                      has_more: false
                records:
                  summary: Illustrative records; not real account usage
                  value:
                    ErrCode: 0
                    ErrMsg: Success
                    Resp:
                      items:
                        - record_id: '123456789'
                          api_key_name: Example API key
                          video_id: '123456789'
                          image_id: null
                          creation_type: text_to_video
                          credits_status: consume
                          credits_source: package
                          credits: -5
                          created_at: '2026-08-26 12:00:00'
                          model: v6
                          quality: 360p
                          billing_duration: 1
                          sound_effect_switch: false
                          lip_sync_switch: false
                          generate_multi_shot_clip_switch: false
                          generate_audio_switch: false
                      next_cursor: ''
                      has_more: false
                missingTimes:
                  summary: Observed business error for an empty request
                  value:
                    ErrCode: 400017
                    ErrMsg: start_time is required when cursor is empty
          headers: {}
          x-apidog-name: ''
      security: []
      x-apidog-folder: API /Preparation
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/772214/apis/api-43051211-run
components:
  schemas: {}
  securitySchemes: {}
servers:
  - url: https://app-api.pixverse.ai
    description: Prod Env
security: []

```
