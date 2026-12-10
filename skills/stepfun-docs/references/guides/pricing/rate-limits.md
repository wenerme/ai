# API 速率限制

API 的速率限制包括并发、每分钟请求数（RPM）和每分钟 Token 数（TPM）。

## 限制指标

| 指标 | 含义 |
| - | - |
| 并发 | 同时处理的请求数量 |
| RPM | 每分钟请求数量 |
| TPM | 每分钟 Token 数量 |

## 阶梯限速

按量付费 API 按账户累计充值金额分档限速，累计充值金额只统计现金充值，代金券不计入。[Step Plan](https://platform.stepfun.com/docs/zh/step-plan/overview.md) 用量由所订阅套餐的月度 Credit 额度管理，不按累计充值金额分档。资源达到容量上限时，我们可能临时调整各档限速。

## 个人账户

个人账户需先完成[实名认证](../../quickstart/overview.md)，档位按累计充值金额划分：

| 用户等级 | 累计充值金额 | 并发 | RPM | TPM |
| :-: | :- | :- | :- | :- |
| V0 | 不足 ¥100 | 5 | 100 | 2,000,000 |
| V1 | ¥100 – ¥499 | 20 | 400 | 8,000,000 |
| V2 | ¥500 – ¥1,999 | 30 | 600 | 12,000,000 |
| V3 | ¥2,000 – ¥9,999 | 40 | 800 | 16,000,000 |
| V4 | ¥10,000 及以上 | 130 | 2,600 | 50,000,000 |

## 企业账户

有关[企业认证](https://platform.stepfun.com/docs/zh/guides/organization/verification.md)账户的限速档位，请联系您的对接商务。企业预付费充值与累计充值金额的关系见[企业转账](https://platform.stepfun.com/docs/zh/guides/organization/recharge.md)。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
