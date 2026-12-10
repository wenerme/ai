# 获取文件内容

获取指定文件的内容（仅支持 purpose 为 file-extract 的文件获取内容）

## 请求地址

`GET https://api.stepfun.com/v1/files/{file_id}/content`

## 路径参数

* `file_id` `string` ***required***

  文件的唯一标识 id

## 请求响应

返回文件解析后的纯文本内容。

## 示例

> [tab] python
>
> ```python theme={"theme":{"light":"light-plus","dark":"dark-plus"}}
> from openai import OpenAI
>
> client = OpenAI(api_key="YOUR_STEP_API_KEY", base_url="https://api.stepfun.com/v1")
>
> content = client.files.content("file-abc123")
> ```

> [tab] js
>
> ```js theme={"theme":{"light":"light-plus","dark":"dark-plus"}}
> import OpenAI from "openai";
>
> const openai = new OpenAI({
>     apiKey: "YOUR_STEP_API_KEY",
>     baseURL: "https://api.stepfun.com/v1"
> });
>
> async function main() {
>     const file = await openai.files.content("file-abc123");
>
>     console.log(file);
> }
>
> main();
> ```

> [tab] curl
>
> ```bash theme={"theme":{"light":"light-plus","dark":"dark-plus"}}
> curl https://api.stepfun.com/v1/files/file-abc123/content \
>   -H "Authorization: Bearer $STEP_API_KEY"
> ```

```text filename="返回" theme={"theme":{"light":"light-plus","dark":"dark-plus"}}
文件内容
```


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
