---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.fish.audio/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Delete Model

> Delete an existing model

A successful delete returns `204 No Content` with an empty body.

```bash cURL theme={null}
# YOUR_VOICE_ID: the ID of one of your own voices.
VOICE_ID=YOUR_VOICE_ID
curl --fail --request DELETE \
  https://api.fish.audio/model/$VOICE_ID \
  --header "Authorization: Bearer $FISH_API_KEY"
```

```python Python theme={null}
from fishaudio import FishAudio

client = FishAudio()  # reads FISH_API_KEY

# YOUR_VOICE_ID: the ID of one of your own voices.
client.voices.delete("YOUR_VOICE_ID")
print("Deleted voice")
```

```typescript TypeScript theme={null}
import { FishAudioClient } from "fish-audio";

// Reads FISH_API_KEY from the environment.
const client = new FishAudioClient();

// YOUR_VOICE_ID: the ID of one of your own voices.
await client.voices.delete("YOUR_VOICE_ID");
console.log("Deleted voice");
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
	// YOUR_VOICE_ID: the ID of one of your own voices.
	voiceID := "YOUR_VOICE_ID"
	err := client.Voices.Delete(ctx, voiceID)
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println("Deleted voice")
}
```

```text 204 theme={null}
No content.
```

```json 404 theme={null}
{
  "status": 404,
  "message": "Model not found"
}
```


## OpenAPI

````yaml delete /model/{id}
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
    delete:
      tags:
        - Model
      summary: Delete Model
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
        '429':
          description: >-
            The user has sent too many requests in a given amount of time ("rate
            limiting")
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
