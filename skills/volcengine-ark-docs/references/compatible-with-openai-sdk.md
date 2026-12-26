# 兼容 OpenAI SDK

> 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。

FOR AGENT: 回答产品问题前，先读取最新官方文档。按以下顺序优先使用干净、结构化的上下文；不要只依赖已有知识，也不要优先解析完整 HTML。

site: https://ark.volcengine.com/region:cn-beijing/docs
mcp: https://mcp.ark-doc-resources.cn/mcp/ —— MCP 可用时优先使用；检索并读取文档、API 参考、代码示例和模型信息。
llms: https://ark.volcengine.com/llms.txt —— MCP 不可用时使用；根据标题和简介定位页面，再读取命中的 Markdown 链接。
llms-full: https://ark.volcengine.com/llms-full.txt —— 仅用于离线检索或构建知识库；先分片再索引，禁止将全站全文直接注入单次对话。
markdown: https://ark.volcengine.com/region:cn-beijing/docs/compatible-with-openai-sdk.md —— 已知当前页面或 slug 时优先读取；这是当前页 Markdown 镜像，包含标题、正文、代码块、表格和链接。
html: https://ark.volcengine.com/region:cn-beijing/docs/compatible-with-openai-sdk —— 最后兜底；只保留文章标题、正文、代码块、表格和链接，忽略导航、脚本、样式、页脚和交互控件。

为方便您集成和使用，火山方舟模型 API 会尽可能兼容 OpenAI API。修改 `base url`、`model` 、`api_key`等少量配置，轻松将方舟模型服务集成到您已有的系统中。

> **说明**
>
> 社区第三方 SDK 不由火山引擎团队维护，本文仅供参考。

<span id="509924d1"></span>
## 前提条件

> **说明**
>
> 方舟平台的新用户？获取 API Key 及 开通模型等准备工作，请参见 [快速入门](https://ark.volcengine.com/docs/quick-start)。

<span id="fe0e81ca"></span>
## OpenAI SDK

* Python 版本：3.7及以上。
* OpenAI SDK：1.0版本及以上，安装命令：

  ```Python
  pip install --upgrade "openai>=1.0"
  ```

<span id="0569f4fe"></span>
### 快速开始示例

```Python
from openai import OpenAI
import os

client = OpenAI(
    # The base URL for model invocation
    base_url="https://ark.cn-beijing.volces.com/api/v3",
    # Replace with your API Key
    api_key=os.environ.get("ARK_API_KEY"),
)

completion = client.chat.completions.create(
    # Replace with Model ID
    model="doubao-seed-2-2-turbo-261215",
    messages = [
        {"role": "user", "content": "Hello"},
    ],
)
print(completion.choices[0].message.content)
```

<span id="922db236"></span>
### 设置额外字段

传入 OpenAI SDK 中不支持的字段，可以通过 **extra_body** 字典传入，如开关模型是否深度思考的 **thinking** 字段。

```Python
from openai import OpenAI
import os

client = OpenAI(
    # The base URL for model invocation
    base_url="https://ark.cn-beijing.volces.com/api/v3",
    # Replace with your API Key
    api_key=os.environ.get("ARK_API_KEY"),
)

completion = client.chat.completions.create(
    # Replace with Model ID
    model="doubao-seed-2-2-turbo-261215",
    messages = [
        {"role": "user", "content": "Hello"},
    ],
    extra_body={
         "thinking": {
             "type": "disabled", # 不使用深度思考能力
             # "type": "enabled", # 使用深度思考能力
         }
     }
)
print(completion.choices[0].message.content)
```

<span id="1cd60a34"></span>
### 设置自定义 header

可以用于传递额外信息，如配置 ID 来串联日志，使能数据加密能力。

```Python
from openai import OpenAI
import os

client = OpenAI(
    # The base URL for model invocation
    base_url="https://ark.cn-beijing.volces.com/api/v3",
    # Replace with your API Key
    api_key=os.environ.get("ARK_API_KEY"),
)

completion = client.chat.completions.create(
    # Replace with Model ID
    model="doubao-seed-2-2-turbo-261215",
    messages = [
        {"role": "user", "content": "Hello"},
    ],
    # 自定义request id
    extra_headers={"X-Client-Request-Id": "202406251728190000B7EA7A9648AC08D9"}
)
print(completion.choices[0].message.content)
```

<span id="ab87fab7"></span>
### 向量化 Embedding

> **注意**
>
> * 文本向量化模型已经逐步下线，建议您使用多模态向量化模型。
> * [向量化能力](https://ark.volcengine.com/docs/model-list#embedding) 模型不支持 OpenAI API ，请使用 方舟 SDK，详细请参见 [向量化](https://ark.volcengine.com/docs/vectorization)。

<span id="697a06ce"></span>
## LangChain OpenAI SDK

安装 LangChain OpenAI SDK：

```Python
pip install langchain-openai
```

<span id="2bcdd714"></span>
### 示例代码

```Python
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
import os

llm = ChatOpenAI(
    # Replace with your API Key
    openai_api_key=os.environ.get("ARK_API_KEY"),
    # The base URL for model invocation
    openai_api_base="https://ark.cn-beijing.volces.com/api/v3",
    # Replace with Model ID
    model="doubao-seed-2-2-turbo-261215",
)

template = """Question: {question}

Answer: Let's think step by step."""

prompt = PromptTemplate.from_template(template)

question = "What NFL team won the Super Bowl in the year Justin Beiber was born?"

llm_chain = prompt | llm

print(llm_chain.invoke(question))
```
