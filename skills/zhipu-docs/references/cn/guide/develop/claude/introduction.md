---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Claude API 兼容

智谱提供与 Claude API 兼容的接口，这意味着您可以使用现有的 Anthropic SDK 代码，只需要简单修改 API 密钥和基础 URL，就能无缝切换到智谱的模型服务。

### 核心优势

> [card] 零学习成本
>
> 如果您已经熟悉 Anthropic SDK，可以立即上手使用

> [card] 快速迁移
>
> 现有 Claude 应用如 Claude Code 等可以快速迁移到智谱平台

> [card] 极速访问
>
> 无障碍极速访问智谱模型的强大能力

> [card] 持续更新
>
> 跟随 Anthropic SDK 更新，保持最新功能支持

> [!WARNING]
>
> 某些场景下智谱与 Claude 接口仍存在差异，但不影响整体兼容性。

## 从 Claude 迁移至智谱

如果您已经在使用 Claude API，迁移到智谱非常简单。

* 替换您访问的 **base\_url** 为 `https://open.bigmodel.cn/api/anthropic`
* 在 [智谱开放平台](https://bigmodel.cn/usercenter/proj-mgmt/apikeys) 申请您的 `api_key`
* 调用时使用智谱模型编码即可

```python theme={null}
# 原来的 Claude 代码
import anthropic

client = anthropic.Anthropic(
    base_url="your-base-url",
    api_key="YOUR_API_KEY",
)

# 迁移到智谱，只需要修改三个地方
client = anthropic.Anthropic(
    api_key="YOUR_API_KEY",  # 替换为智谱 API Key
    base_url="https://open.bigmodel.cn/api/anthropic"  # 配置智谱 base_url
)

# 模型编码使用 智谱模型，其他代码保持不变
message = client.messages.create(
    model="glm-5.4",  # 使用智谱模型
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hello!"}]
)
```

## 详细步骤

### 获取 API Key

1. 访问 [智谱开放平台](https://bigmodel.cn)
2. 注册并登录您的账户
3. 在 [API Keys](https://bigmodel.cn/usercenter/proj-mgmt/apikeys) 管理页面创建 API Key
4. 复制您的 API Key 以供使用

> [!TIP]
>
> 建议将 API Key 设置为环境变量：`export ANTHROPIC_API_KEY=YOUR_API_KEY` 替代硬编码到代码中，以提高安全性。

### 代码示例

> [tab] cURL
>
> ```bash theme={null}
> curl https://open.bigmodel.cn/api/anthropic/v1/messages \
>      --header "x-api-key: ${ZHIPU_API_KEY}" \
>      --header "content-type: application/json" \
>      --data \
> '{
>     "model": "glm-5.4",
>     "max_tokens": 1024,
>     "stream": true,
>     "messages": [
>         {"role": "user", "content": "Hello, ZHIPU"}
>     ]
> }'
> ```

> [tab] Python
>
> **安装 SDK**
>
> ```bash theme={null}
> pip install anthropic
> ```
>
> 详细安装可参考 [Anthropic SDK 官方文档](https://docs.anthropic.com/en/api/client-sdks)
>
> **调用示例**
>
> ```python theme={null}
> import anthropic
>
> client = anthropic.Anthropic(
>     api_key="YOUR_API_KEY",
>     base_url="https://open.bigmodel.cn/api/anthropic"
> )
>
> message = client.messages.create(
>     model="glm-5.4",
>     max_tokens=1024,
>     messages=[
>         {"role": "user", "content": "Hello, ZHIPU"}
>     ]
> )
> print(message.content)
> ```

> [tab] TypeScript
>
> **安装 SDK**
>
> ```bash theme={null}
> npm install @anthropic-ai/sdk
> ```
>
> 详细安装可参考 [Anthropic SDK 官方文档](https://docs.anthropic.com/en/api/client-sdks)
>
> **调用示例**
>
> ```typescript theme={null}
> import Anthropic from '@anthropic-ai/sdk';
>
> const anthropic = new Anthropic({
>   apiKey: 'YOUR_API_KEY',
>   baseURL: 'https://open.bigmodel.cn/api/anthropic',
> });
>
> const msg = await anthropic.messages.create({
>   model: 'glm-5.2',
>   max_tokens: 1024,
>   messages: [{ role: 'user', content: 'Hello, ZHIPU' }],
> });
> console.log(msg);
> ```

> [tab] Java
>
> **安装 SDK**
>
> Maven:
>
> ```xml theme={null}
> <dependency>
>     <groupId>com.anthropic</groupId>
>     <artifactId>anthropic-java</artifactId>
>     <version>2.6.0</version>
> </dependency>
> ```
>
> Gradle:
>
> ```gradle theme={null}
> implementation 'com.anthropic:anthropic-java:2.6.0'
> ```
>
> 详细安装可参考 [Anthropic SDK 官方文档](https://docs.anthropic.com/en/api/client-sdks)
>
> **调用示例**
>
> ```java theme={null}
>   import com.anthropic.client.*;
>   import com.anthropic.models.*;
>
>   public class Chat {
>       public static void main(String[] args) {
>           AnthropicClient client = AnthropicOkHttpClient.builder()
>               .apiKey("your_zhipuai_api_key")
>               .baseUrl("https://open.bigmodel.cn/api/anthropic")
>               .build();
>           MessageCreateParams params = MessageCreateParams.builder()
>               .model("glm-5.4")
>               .maxTokens(1024)
>               .addUserMessage("Hello, ZHIPU")
>               .build();
>           Message message = client.messages().create(params);
>           System.out.println(message);
>       }
>   }
> ```

## 更多资源

> [card] [畅玩 Claude Code](https://docs.bigmodel.cn/cn/guide/develop/claude)
>
> Claude Code 接入智谱随心畅玩

> [card] [智谱 API 文档](../../../api/introduction.md)
>
> 查看智谱完整的 API 文档

> [card] [Claude 官方文档](https://docs.anthropic.com/en/api/messages)
>
> 参考 Claude 官方文档了解更多

> [!NOTE]
>
> 智谱致力于保持与 Claude API 的兼容性，如果您在迁移过程中遇到任何问题，请联系我们的[技术支持团队](https://bigmodel.cn/usercenter/worker-order-mgmt/create)。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
