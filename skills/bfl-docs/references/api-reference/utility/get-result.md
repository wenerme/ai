---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bfl.ml/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Get Result

> An endpoint for getting generation task result.



## OpenAPI

````yaml https://api.bfl.ai/openapi.json get /v1/get_result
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
  /v1/get_result:
    get:
      tags:
        - Utility
      summary: Get Result
      description: An endpoint for getting generation task result.
      operationId: get_result_v1_get_result_get
      parameters:
        - name: id
          in: query
          required: true
          schema:
            type: string
            title: Id
      responses:
        '200':
          description: Successful Response
          content:
            application/json:
              schema:
                anyOf:
                  - $ref: '#/components/schemas/SettledCostResultResponse'
                  - $ref: '#/components/schemas/ResultResponse'
                title: Response Get Result V1 Get Result Get
        '422':
          description: Validation Error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/HTTPValidationError'
components:
  schemas:
    SettledCostResultResponse:
      properties:
        id:
          type: string
          title: Id
          description: Task id for retrieving result
        status:
          $ref: '#/components/schemas/StatusResponse'
        result:
          anyOf:
            - {}
            - type: 'null'
          title: Result
          description: >-
            Successful media results containing sample or samples include
            upsampled_prompt (string or null when unavailable), except Cards.
            Polling and completion webhooks use the same prompt contract. Each
            endpoint's existing prompt value or omission is preserved; the two
            fields may match. Cards v1/v2 retain their JSON string in prompt
            without upsampled_prompt. Non-media results and pending, failed or
            moderated responses retain their existing formats.
        progress:
          anyOf:
            - type: number
            - type: 'null'
          title: Progress
        details:
          anyOf:
            - additionalProperties: true
              type: object
            - type: 'null'
          title: Details
        preview:
          anyOf:
            - additionalProperties: true
              type: object
            - type: 'null'
          title: Preview
        cost:
          type: number
          title: Cost
          description: Settled cost in credits for this request
      type: object
      required:
        - id
        - status
        - cost
      title: SettledCostResultResponse
    ResultResponse:
      properties:
        id:
          type: string
          title: Id
          description: Task id for retrieving result
        status:
          $ref: '#/components/schemas/StatusResponse'
        result:
          anyOf:
            - {}
            - type: 'null'
          title: Result
          description: >-
            Successful media results containing sample or samples include
            upsampled_prompt (string or null when unavailable), except Cards.
            Polling and completion webhooks use the same prompt contract. Each
            endpoint's existing prompt value or omission is preserved; the two
            fields may match. Cards v1/v2 retain their JSON string in prompt
            without upsampled_prompt. Non-media results and pending, failed or
            moderated responses retain their existing formats.
        progress:
          anyOf:
            - type: number
            - type: 'null'
          title: Progress
        details:
          anyOf:
            - additionalProperties: true
              type: object
            - type: 'null'
          title: Details
        preview:
          anyOf:
            - additionalProperties: true
              type: object
            - type: 'null'
          title: Preview
      type: object
      required:
        - id
        - status
      title: ResultResponse
    HTTPValidationError:
      properties:
        detail:
          items:
            $ref: '#/components/schemas/ValidationError'
          type: array
          title: Detail
      type: object
      title: HTTPValidationError
    StatusResponse:
      type: string
      enum:
        - Task not found
        - Pending
        - Reasoning
        - Generating
        - Request Moderated
        - Content Moderated
        - No Card Generated
        - Ready
        - Error
      title: StatusResponse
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

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
