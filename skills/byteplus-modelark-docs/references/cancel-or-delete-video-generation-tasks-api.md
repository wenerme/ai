# Cancel or delete a video generation task

> The complete documentation index is available at [llms.txt](https://ai.byteplus.com/ark/llms.txt). Append `.md` to any documentation page URL to get its Markdown version.

`DELETE https://ark.ap-southeast.bytepluses.com/api/v3/contents/generations/tasks/{id}`

Cancels a queued video generation task, or deletes a video generation task record.

## Authentication

This API supports the following authentication method(s). For details, see [Base URL and authentication](https://ai.byteplus.com/docs/base-url-and-authentication).

* API Key authentication. Go to the [API Key Management](https://ai.byteplus.com/ark/region:ap-southeast-1/apiKey) page. Obtain a long-lived API key.

---

<span id="request-parameters"></span>
## Request parameters

### Path parameters

**id** `string` `Required` | Task ID

The ID of the video generation task to be canceled or deleted.

Operation performed by the `DELETE` API varies depending on the status of the video generation task:

| **Task status** | **Supports DELETE** | **Operation description** | **Post-DELETE task status** |
| --- | --- | --- | --- |
| `queued` | Yes | The task is removed from the queue and its status is updated to `cancelled`. | `cancelled` |
| `running` | No | \- | \- |
| `succeeded` | Yes | The video generation task record is deleted and will no longer be queryable. | \- |
| `failed` | Yes | The video generation task record is deleted and will no longer be queryable. | \- |
| `cancelled` | Yes | The video generation task record is deleted and will no longer be queryable. | \- |
| `expired` | Yes | The video generation task record is deleted and will no longer be queryable. | \- |

## Response parameters
This API has no response-specific parameters. On success the HTTP status is `200` and the response `Result` is an empty object `{}`.


## Code samples

## Default

### cURL

#### Request

```bash
# Replace <TASK_ID> with the ID acquired from "Create Video Generation Task".

curl -X DELETE "https://ark.ap-southeast.bytepluses.com/api/v3/contents/generations/tasks/<TASK_ID>" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY"
```
#### Response

```
{}
```

### Python


#### Request

```python
import os
from arkruntime import Ark

client = Ark(
    api_key=os.environ.get("ARK_API_KEY"),
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
)

if __name__ == "__main__":
    try:
        client.content_generation.tasks.delete(
            task_id="<TASK_ID>",
        )
    except Exception as e:
        print(f"failed to delete task: {e}")
```

#### Response

```
{}
```

### Go


#### Request

```go
package main

import (
	"context"
	"fmt"
	"os"

	"github.com/volcengine/ark-runtime-go/arkruntime"
)

func main() {
	client := arkruntime.NewClientWithApiKey(
		os.Getenv("ARK_API_KEY"),
		arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
	)
	ctx := context.Background()

	req := "<TASK_ID>"
	err := client.DeleteContentGenerationTask(ctx, req)
	if err != nil {
		fmt.Printf("delete content generation task error: %v\n", err)
		return
	}
}
```

#### Response

```
{}
```

### Java


#### Request

```java
package com.ark.sample;

import com.volcengine.ark.runtime.models.content_generation.*;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.volcengine.ark.runtime.service.ArkService;
import java.util.concurrent.TimeUnit;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

public class Sample {

    static String apiKey = System.getenv("ARK_API_KEY");

    static ConnectionPool connectionPool = new ConnectionPool(5, 1, TimeUnit.SECONDS);
    static Dispatcher dispatcher = new Dispatcher();
    static ArkService service =
            ArkService.builder()
                    .dispatcher(dispatcher)
                    .connectionPool(connectionPool)
                    .apiKey(apiKey)
                    .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                    .build();

    public static void main(String[] args) throws JsonProcessingException {

        String req =
                "<TASK_ID>";

        service.deleteContentGenerationTask(req);

        service.shutdownExecutor();
    }
}
```

#### Response

```
{}
```
