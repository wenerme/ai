# Get Account Balance

## OpenAPI Specification

```yaml
openapi: 3.0.1
info:
  title: ''
  description: ''
  version: 1.0.0
paths:
  /openapi/v2/account/balance:
    get:
      summary: Get Account Balance
      deprecated: false
      description: >-
        Return the credit balance of the account authenticated by API-KEY. This
        read-only request does not create a generation task.


        ### Response fields

        - `Resp.account_id`: account associated with the key.

        - `Resp.credit_monthly`: remaining monthly credits.

        - `Resp.credit_package`: remaining package credits.


        Credit balances are not currency amounts. Use Usage Deduction Query for
        individual deductions and refunds; the balance response is a current
        snapshot, not an itemized billing history. Check `ErrCode` even when
        HTTP status is 200.


        ### Request

        Send GET with API-KEY and a new Ai-trace-id header. No request body is
        required.
      operationId: account_balance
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
      responses:
        '200':
          x-apidog-name: Success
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
                      account_id:
                        type: integer
                        description: Account ID.
                        format: int64
                        minimum: 1
                        examples:
                          - 123456789
                      credit_monthly:
                        type: integer
                        description: Remaining monthly credits.
                      credit_package:
                        type: integer
                        description: Remaining package credits.
                    x-apidog-orders:
                      - account_id
                      - credit_monthly
                      - credit_package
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
                    ErrMsg: success
                    Resp:
                      account_id: 1000000000000161
                      credit_monthly: 0
                      credit_package: 10000
          headers: {}
      security: []
      x-apidog-folder: API /Preparation
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/772214/apis/api-13778057-run
components:
  schemas: {}
  securitySchemes: {}
servers:
  - url: https://app-api.pixverse.ai
    description: Prod Env
security: []

```
