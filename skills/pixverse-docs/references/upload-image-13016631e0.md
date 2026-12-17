# Upload Image

## OpenAPI Specification

```yaml
openapi: 3.0.1
info:
  title: ''
  description: ''
  version: 1.0.0
paths:
  /openapi/v2/image/upload:
    post:
      summary: Upload Image
      deprecated: false
      description: >-
        Upload an image for subsequent image or video requests.


        ### Request

        Use multipart/form-data. Provide either an image file in `image` or a
        publicly accessible `image_url`, not both. Let the client generate the
        multipart boundary. JPEG, PNG and WebP are supported; keep the image at
        or below 20 MB and each dimension within 10000 pixels. A URL must return
        an image MIME type, not application/octet-stream.


        V7: Each image must be at most 20 MB, with a long-to-short side ratio of
        at most 4:1. This applies to both files and URLs. Each V7 Fusion request
        supports up to 30 images.


        ### Workflow

        1. Upload the image using the account that will generate the result.

        2. Check the business result and retain `Resp.img_id`.

        3. Pass that ID to the downstream endpoint. Image-to-video takes one
        `img_id`; reference and template endpoints have their own input count
        and ordering rules.


        An uploaded image ID is not a generated task ID. Do not poll it with
        Query Task Status. Upload acceptance does not override downstream input
        limits.
      operationId: image_upload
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
          multipart/form-data:
            schema:
              type: object
              properties:
                image:
                  type: string
                  description: >-
                    Local image file. Provide either image or image_url, not
                    both. V7: Each image must be at most 20 MB, with a
                    long-to-short side ratio of at most 4:1.
                  format: binary
                  examples:
                    - ''
                  example: ''
                image_url:
                  type: string
                  description: >-
                    Public image URL. Provide either image_url or image, not
                    both. The URL must return image/jpeg, image/jpg, image/png,
                    or image/webp; application/octet-stream is not supported.
                    V7: Each image must be at most 20 MB, with a long-to-short
                    side ratio of at most 4:1.
                  format: uri
                  examples:
                    - https://example.com/media.mp4
                  example: https://example.com/image.png
            examples: {}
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
                    type: object
                    properties:
                      img_id:
                        type: integer
                        description: Uploaded image ID used by generation APIs.
                        format: int64
                        minimum: 1
                        examples:
                          - 123456789
                      img_url:
                        type: string
                        description: Uploaded image URL.
                        format: uri
                        examples:
                          - https://example.com/image.png
                    required:
                      - img_id
                      - img_url
                    x-apidog-orders:
                      - img_id
                      - img_url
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
                '2':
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
                success:
                  summary: Successful Example
                  value:
                    ErrCode: 0
                    ErrMsg: Success
                    Resp:
                      img_id: 123456789
                      img_url: https://example.com/image.png
          headers: {}
      security: []
      x-apidog-folder: API /Preparation
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/772214/apis/api-13016631-run
components:
  schemas: {}
  securitySchemes: {}
servers:
  - url: https://app-api.pixverse.ai
    description: Prod Env
security: []

```
