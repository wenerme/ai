# Cancel Task

```
POST /ent/v2/tasks/{id}/cancel
```

## Response Body

Success example

Failure example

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
| `id` | `string` | Required | Task ID, returned upon successful creation by the create task API；Example: `your_task_id_here` |

## Request example

```shell
curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
{
    "id": "your_task_id_here"
}' https://api.vidu.com/ent/v2/tasks/{your_id}/cancel
```

## Response

### 200 OK

```json
{}
```

### 200 OK

```json
{
    "code": 400,
    "reason": "BadRequest",
    "message": "task state is scheduled, can not cancel",
    "metadata": {
        "trace_id": "04e5c2fe159ff7c574acd0424e78c35f"
    }
}
```

## Cancel Task API

> Returns an empty value if the task is canceled successfully; returns an error code if cancellation fails. For details, see: Error Codes
