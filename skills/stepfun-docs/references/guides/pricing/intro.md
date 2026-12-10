# 计费概述

开放平台提供 API 按量付费和 Step Plan 订阅两种计费方式。按量付费根据调用用量计算费用，Step Plan 订阅按套餐发放月度 Credit 额度。

## 计费方式

| 计费方式 | 费用计算 | 详细规则 |
| - | - | - |
| API 按量付费 | 根据模型或能力的实际用量与对应单价计算费用 | [API 定价](details.md) |
| Step Plan 订阅 | 按套餐支付订阅费，每月获得对应的 Credit 额度；额度用尽后可购买加油包 | [Step Plan 套餐](https://platform.stepfun.com/docs/zh/step-plan/pricing.md#套餐档位) |

## API 计费单位

| 计费项 | 计量方式 |
| - | - |
| 模型输入与输出 | 按 Token 计量，输入与输出分别计费；支持缓存的模型区分缓存命中与未命中的输入价格 |
| 部分语音能力 | 按字符数或音频时长计量 |
| 搜索与存储等增值能力 | 按调用次数或存储量与存储时长计量 |

每个计费项的费用为用量乘以对应单价，各项费用相加得到调用费用。各模型和能力的计费单位与单价见 [API 定价](details.md)。调用量还受并发、每分钟请求数（RPM）和每分钟 Token 数（TPM）的限制，具体配额见 [API 速率限制](rate-limits.md)。

## API 费用归属

按量付费调用的费用由 API Key 所属的账户承担。

| API Key 类型 | 费用归属 | 相关操作 |
| - | - | - |
| 个人 API Key | 从个人账户额度中扣减 | [创建 API Key](https://platform.stepfun.com/docs/zh/quickstart/create-api-key) |
| 组织项目 API Key | 从组织资金池扣减，由组织成员共用；扣减顺序与额度上限见[计费与额度](https://platform.stepfun.com/docs/zh/guides/organization/credits.md) | [开通后付费](https://platform.stepfun.com/docs/zh/guides/organization/subscribe.md)、[项目管理](https://platform.stepfun.com/docs/zh/guides/organization/projects.md) |


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
