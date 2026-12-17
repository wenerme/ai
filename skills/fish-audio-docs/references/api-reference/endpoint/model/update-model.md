---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.fish.audio/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Update Model

> Update an existing model



## OpenAPI

````yaml patch /model/{id}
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
    patch:
      tags:
        - Model
      summary: Update Model
      parameters:
        - in: path
          name: id
          description: ''
          required: true
          schema:
            title: Id
            type: string
          deprecated: false
      requestBody:
        required: true
        content:
          application/json:
            schema:
              properties:
                title:
                  anyOf:
                    - type: string
                    - type: 'null'
                  default: null
                  title: Title
                description:
                  anyOf:
                    - type: string
                    - type: 'null'
                  default: null
                  title: Description
                cover_image:
                  anyOf:
                    - format: binary
                      type: string
                    - type: 'null'
                  default: null
                  title: Cover Image
                visibility:
                  anyOf:
                    - enum:
                        - public
                        - private
                        - unlist
                      type: string
                    - type: 'null'
                  default: null
                  title: Visibility
                tags:
                  anyOf:
                    - items:
                        type: string
                      type: array
                    - type: string
                    - type: 'null'
                  default: null
                  title: Tags
              type: object
          application/x-www-form-urlencoded:
            schema:
              properties:
                title:
                  anyOf:
                    - type: string
                    - type: 'null'
                  default: null
                  title: Title
                description:
                  anyOf:
                    - type: string
                    - type: 'null'
                  default: null
                  title: Description
                cover_image:
                  anyOf:
                    - format: binary
                      type: string
                    - type: 'null'
                  default: null
                  title: Cover Image
                visibility:
                  anyOf:
                    - enum:
                        - public
                        - private
                        - unlist
                      type: string
                    - type: 'null'
                  default: null
                  title: Visibility
                tags:
                  anyOf:
                    - items:
                        type: string
                      type: array
                    - type: string
                    - type: 'null'
                  default: null
                  title: Tags
              type: object
          multipart/form-data:
            schema:
              properties:
                title:
                  anyOf:
                    - type: string
                    - type: 'null'
                  default: null
                  title: Title
                description:
                  anyOf:
                    - type: string
                    - type: 'null'
                  default: null
                  title: Description
                cover_image:
                  anyOf:
                    - format: binary
                      type: string
                    - type: 'null'
                  default: null
                  title: Cover Image
                visibility:
                  anyOf:
                    - enum:
                        - public
                        - private
                        - unlist
                      type: string
                    - type: 'null'
                  default: null
                  title: Visibility
                tags:
                  anyOf:
                    - items:
                        type: string
                      type: array
                    - type: string
                    - type: 'null'
                  default: null
                  title: Tags
              type: object
          application/msgpack:
            schema:
              properties:
                title:
                  anyOf:
                    - type: string
                    - type: 'null'
                  default: null
                  title: Title
                description:
                  anyOf:
                    - type: string
                    - type: 'null'
                  default: null
                  title: Description
                cover_image:
                  anyOf:
                    - format: binary
                      type: string
                    - type: 'null'
                  default: null
                  title: Cover Image
                visibility:
                  anyOf:
                    - enum:
                        - public
                        - private
                        - unlist
                      type: string
                    - type: 'null'
                  default: null
                  title: Visibility
                tags:
                  anyOf:
                    - items:
                        type: string
                      type: array
                    - type: string
                    - type: 'null'
                  default: null
                  title: Tags
              type: object
      responses:
        '200':
          description: Request fulfilled, document follows
          headers: {}
        '401':
          description: No permission -- see authorization schemes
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
        '503':
          description: The server cannot process the request due to a high load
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
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
