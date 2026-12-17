---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# GLM-OCR

## 概览

GLM-OCR  是一款轻量级的专业 OCR 模型，参数仅为0.9B，但多项能力达到了SOTA水平，以 “小尺寸、高精度” 实现文档解析能力新标杆。其核心要点如下：

* **性能 SOTA**：在模型发布时以 94.62 分登顶 OmniDocBench V1.5，并在表格、公式等多项主流文档理解基准中取得当前最佳表现；
* **针对真实业务场景优化**：在代码文档、复杂表格、印章等复杂场景中表现稳定且精度领先，即使在版式复杂、字体多样或图文混排情况下，识别准确度依旧出色；
* **高效高性价比**：仅 0.9B 参数规模，支持 VLLM 和 SGLang 部署，显著降低推理延迟与算力开销,成本约为传统 OCR 方案的 1/10。

> [card] 输入模态
>
> * PDF、图片（JPG、PNG）
> * 单图 ≤ 10 MB，PDF ≤ 50 MB
> * 最大支持 100 页

> [card] 输出模态
>
> 文本、图片链接、md 文档

> [card] 支持的语言
>
> 中文、英文、法语、西班牙语、俄罗斯语、德语、日语、韩语等……

> [!TIP]
>
> GLM-OCR 价格详情请前往[价格界面](https://open.bigmodel.cn/pricing)

## 能力支持

> [card] [结构化输出](../../capabilities/struct-output.md)
>
> 返回符合预定义格式的 JSON 数据

> [card] 文档解析
>
> 高精度的文档信息识别能力

## 推荐场景

> [accordion] 通用文本识别
>
> GLM-OCR 支持照片、截图、扫描件、文档输入，能够识别手写体、印章、代码等特殊文字，可广泛应用于教育、科研、办公等场景。

> [accordion] 复杂表格解析
>
> 针对合并单元格、多层表头等复杂结构，模型能精准理解并直接输出 HTML 代码。无需二次制表，识别结果即可用于网页展示或数据处理，大幅提升表格录入与转换效率。

> [accordion] 批量处理与RAG支持
>
> GLM-OCR 支持大批量文档的识别与解析，其高精度的识别能力和规整的输出格式，可为检索增强生成（RAG）提供坚实基础。

## 详细介绍

### 1. 性能SOTA、精准干活儿

得益于自研 CogViT 视觉编码器与深度场景优化，GLM-OCR 实现了“小尺寸，高精度”。
GLM-OCR 参数量仅 0.9B，但模型发布时在权威文档解析榜单 OmniDocBench V1.5 中以 94.6 分取得SOTA。在文本、公式、表格识别及信息抽取四大细分领域的表现优于多款OCR专项模型，性能接近 Gemini-3-Pro 。

![Description](https://cdn.bigmodel.cn/markdown/1770049137241img_v3_02uh_8e984807-871e-45eb-8ea2-706fb275cf3g.png?attname=img_v3_02uh_8e984807-871e-45eb-8ea2-706fb275cf3g.png)

除了公开榜单，我们还针对真实业务中的六大核心场景进行了内部测评。结果显示，在模型发布时GLM-OCR 在代码文档、真实场景表格、手写体、多语言、印章识别、票据提取等维度均取得显著优势。

![Description](https://cdn.bigmodel.cn/markdown/1770049153590img_v3_02uh_b3aff49e-f980-4bf4-9dfb-20c7bbce04bg.png?attname=img_v3_02uh_b3aff49e-f980-4bf4-9dfb-20c7bbce04bg.png)

### 2. 更快、更便宜

速度方面，我们对比了在相同硬件环境与测试条件下（单副本，单并发），分别以图像文件和 PDF 文件为输入，不同 OCR 方法完成解析并导出 Markdown 文件的速度差异。结果显示，GLM-OCR 处理 PDF 文档的吞吐量达 1.86 页/秒，图片达 0.67 张/秒，速度显著优于同类模型。

![Description](https://cdn.bigmodel.cn/markdown/1770038561894img_v3_02uh_e883d08f-9ebf-4438-90e0-ab741438ff6g.png?attname=img_v3_02uh_e883d08f-9ebf-4438-90e0-ab741438ff6g.png)

> [!NOTE]
>
> 提示：实际性能受文件质量、网络及并发数影响，建议以实际接入测试为准。

> [!TIP]
>
> **想要更快？** 推荐以下用法：
>
> * 使用图片传入替代文件上传
> * 多页 PDF 拆页并行调用

价格方面，API输入输出同价，仅需 0.2 元/百万Tokens。1 元即可处理约 2000 张 A4 大小扫描图片或 200 份 10 页简单排版 PDF，成本约为传统 OCR 方案的 1/10。

## 应用示例

> [tab] 手写字识别
>
> > [card] 输入
> >
> > ![Description](https://cdn.bigmodel.cn/markdown/1770033643596image.png?attname=image.png)\\
>
> > [card] 输出
> >
> > 六国灭亡了，天下统一了，蜀地的山秃了，阿房宫建成了。 它覆盖三百多里地，遮蔽天日。阿房宫从骊山北边建起，折而向西，一直通向咸阳。

> [tab] 表格识别
>
> > [card] 输入
> >
> > ![Description](https://cdn.bigmodel.cn/markdown/1770033857500image.png?attname=image.png)
>
> > [card] 输出
> >
> > ![Description](https://cdn.bigmodel.cn/markdown/1770033891518image.png?attname=image.png)

## 使用资源

> [card] [体验中心](https://www.bigmodel.cn/trialcenter/modeltrial/visual?modelCode=glm-ocr)
>
> 快速测试模型在业务场景上的效果

> [card] [接口文档](../../../../api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%A1%A3%E8%A7%A3%E6%9E%90.md)
>
> API 调用方式

## 调用示例

以下是完整的调用示例，帮助您快速上手 GLM-OCR 模型。

> [tab] cURL
>
> ```bash theme={null}
> curl --location --request POST 'https://open.bigmodel.cn/api/paas/v4/layout_parsing' \
> --header "Authorization: ${ZHIPU_API_KEY}" \
> --header 'Content-Type: application/json' \
> --data-raw '{
>   "model": "glm-ocr",
>   "file": "https://cdn.bigmodel.cn/static/logo/introduction.png"
> }'
> ```

> [tab] Python
>
> **安装 SDK**
>
> ```bash theme={null}
> # 安装最新版本
> pip install zai-sdk
> # 或指定版本
> pip install zai-sdk==0.2.3
> ```
>
> **验证安装**
>
> ```python theme={null}
> import zai
> print(zai.__version__)
> ```
>
> **基础调用**
>
> ```python theme={null}
> from zai import ZhipuAiClient
>
> # 初始化客户端
> client = ZhipuAiClient(api_key="YOUR_API_KEY")
>
> image_url = "https://cdn.bigmodel.cn/static/logo/introduction.png"
>
> # 调用布局解析 API
> response = client.layout_parsing.create(
>     model="glm-ocr",
>     file=image_url
> )
>
> # 输出结果
> print(response)
> ```

> [tab] Java
>
> **安装 SDK**
>
> **Maven**
>
> ```xml theme={null}
> <dependency>
>   <groupId>ai.z.openapi</groupId>
>   <artifactId>zai-sdk</artifactId>
>   <version>0.3.5</version>
> </dependency>
> ```
>
> **Gradle (Groovy)**
>
> ```groovy theme={null}
> implementation 'ai.z.openapi:zai-sdk:0.3.5'
> ```
>
> **基础调用**
>
> ```java theme={null}
> import ai.z.openapi.ZhipuAiClient;
> import ai.z.openapi.service.layoutparsing.LayoutParsingCreateParams;
> import ai.z.openapi.service.layoutparsing.LayoutParsingResponse;
> import ai.z.openapi.service.layoutparsing.LayoutParsingResult;
>
> public class LayoutParsing {
>     public static void main(String[] args) {
>         // 初始化客户端
>         ZhipuAiClient client = ZhipuAiClient.builder()
>             .ofZHIPU()
>             .apiKey("YOUR_API_KEY")
>             .build();
>
>         String model = "glm-ocr";
>         String file = "https://cdn.bigmodel.cn/static/logo/introduction.png";
>
>         // 创建布局解析请求
>         LayoutParsingCreateParams params = LayoutParsingCreateParams.builder()
>             .model(model)
>             .file(file)
>             .build();
>
>         // 发送请求
>         LayoutParsingResponse response = client.layoutParsing().layoutParsing(params);
>
>         // 处理响应
>         if (response.isSuccess()) {
>             System.out.println("解析结果: " + response.getData());
>         } else {
>             System.err.println("错误: " + response.getMsg());
>         }
>     }
> }
> ```


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
