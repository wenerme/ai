# 模型下线与迁移

模型下线后停止提供调用服务。当前模型的能力与规格见[模型列表](list.md)。

## 下线模型

### 2026 年 10 月 10 日

`step-2x-large`、`step-image-edit-2`、`step-1x-edit` 均已停止提供调用服务。其中，`step-2x-large` 和 `step-image-edit-2` 于 2026 年 10 月 10 日下线，`step-1x-edit` 在此之前已停止服务。详见[图像模型下线公告](https://platform.stepfun.com/docs/zh/announcements/image-model-retirement.md)。

### 2026 年 7 月 8 日

| 下线模型 ID | 推荐替代模型 ID 或迁移说明 |
| - | - |
| `step-1-8k` | [`step-1o-turbo-vision`](vision.md) |
| `step-1-32k` | [`step-1o-turbo-vision`](vision.md) |
| `step-1v-8k` | [`step-1o-turbo-vision`](vision.md) |
| `step-1v-32k` | [`step-1o-turbo-vision`](vision.md) |
| `step-2-mini` | [`step-1o-turbo-vision`](vision.md) |
| `step-1o-vision-32k` | [`step-1o-turbo-vision`](vision.md) |
| `step-2-16k` | [`step-1o-turbo-vision`](vision.md) |
| `step-3` | [`step-3.7-flash`](step-3.7-flash.md) |
| `step-1x-medium` | 原推荐替代模型 `step-2x-large` 也已下线，参见[图像模型下线公告](https://platform.stepfun.com/docs/zh/announcements/image-model-retirement.md) |

## 迁移到替代模型

对于上表中提供推荐替代模型的调用：

1. 查阅对应模型文档，核对输入格式、参数与能力是否满足业务需求。
2. 将请求中的 `model` 字段替换为推荐替代模型的 ID。例如，将 `step-3` 替换为 `step-3.7-flash`。
3. 核对 [API 定价](../pricing/details.md)，并验证业务调用后再切换生产环境。

如需协助，请[联系我们](https://platform.stepfun.com/docs/zh/guides/contact-us.md)。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
