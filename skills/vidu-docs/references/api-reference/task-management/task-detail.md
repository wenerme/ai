# Query Task Details

```
GET /ent/v2/tasks/{id}/creations
```

## Headers

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `Authorization` | `string` | Required | Replace `{your api key}` with your token；Example: `Token {your api key}` |

## Path parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | The ID of the task, taken from the path.；Example: `{your_id}` |

## Body parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Task ID, returned on successful creation by the create task endpoint |

## Request example

```shell
curl -X GET -H "Authorization: Token {your_api_key}" https://api.vidu.com/ent/v2/tasks/{your_id}/creations
```

## Response

### 200 OK

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Optional | Task ID |
| `state` | `string` | Optional | Processing status Possible values: `created` Created successfully `queueing` Task queued `processing` Task processing `success` Task succeeded `failed` Task failed |
| `err_code` | `string` | Optional | Error code, see the error code table for details |
| `credits` | `integer` | Optional | Number of credits consumed by this task, unit: credits |
| `payload` | `string` | Optional | Passthrough parameter provided when this task was invoked |
| `bgm` | `boolean` | Optional | Whether this task invocation used BGM |
| `off_peak` | `boolean` | Optional | Whether this task invocation used off-peak mode |
| `creations` | `array` | Optional | Creation results |
| ↳ `id` | `string` | Optional | Creation ID, used to identify different creations |
| ↳ `url` | `string` | Optional | Creation URL, valid for 24 hours |
| ↳ `cover_url` | `string` | Optional | Creation cover image, valid for 24 hours |
| ↳ `watermarked_url` | `string` | Optional | Watermarked creation URL, valid for 24 hours |

```json
{
  "id":"your_task_id",
  "state": "success",
  "err_code": "",
  "credits": 4,
  "payload": "",
  "creations": [
    {
      "id": "your_creations_id",
      "url": "your_generated_results_url",
      "cover_url": "your_generated_results_cover_url",
      "watermarked_url": "your_generated_results_watermarked_url"
    }
  ]
}
```
