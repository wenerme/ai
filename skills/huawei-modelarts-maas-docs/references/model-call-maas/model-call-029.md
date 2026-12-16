# 获取模型列表V2
#### 功能介绍
获取所有支持/v2接口的模型列表。
#### URI
GET https://api.modelarts-maas.com/v2/models
#### 请求参数
表1请求Header参数 
| 参数            | 是否必选 | 参数类型   | 描述                                                                                                                                                                                                                                                                                                                                                                                                                              |
|:---|:---|:---|:---|
| X-Auth-Token  | 否    | String | **参数解释** ：用户Token。通过调用IAM服务的获取用户Token接口获取（响应消息头中X-Subject-Token的值）。获取方式请参见[认证鉴权](https://support.huaweicloud.com/api-maas/api-maas-0005.html)。 **约束限制**：不涉及。 **取值范围**：不涉及。 **默认取值**：不涉及。 |
| Authorization | 是    | String | **参数解释**：API Key 鉴权凭证，从 MaaS 控制台获取，调用推理API时从请求头 Authorization 字段传入，值格式为：Bearer MaaS_API_Key。 **约束限制**：不涉及。 **取值范围**：不涉及。 **默认取值**：不涉及。                                                   |
   
#### 响应参数
**状态码：200**
表2响应Body参数 
| 参数     | 参数类型                                                                                                                                 | 描述                                                                                                          |
|:---|:---|:---|
| object | String                                                                                                                               | **参数解释**：数据返回类型。 **取值范围**：list |
| data   | Array of [generalModelsRespData] objects | **参数解释**：模型信息列表。 **取值范围**：不涉及。 |
   
 表3generalModelsRespData 
| 参数                | 参数类型   | 描述                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|:---|:---|:---|
| id                | String | **参数解释**：模型名称，请求参数中用来区分具体调用模型。 **取值范围**：不涉及。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| object            | String | **参数解释**：模型服务对象类型。 **取值范围**：model                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| created           | Long   | **参数解释**：模型上线Unix时间戳，单位：秒。示例：1785297276 **取值范围**：不涉及。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| owned_by          | String | **参数解释**：模型提供方。 **取值范围**：固定为system。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| status            | String | **参数解释**：模型开通状态。 **取值范围**： - active：已开通   - disabled：未开通    |
| version           | String | **参数解释**：模型版本。 **取值范围**：不涉及。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| context_length    | Long   | **参数解释**：上下文长度。 **取值范围**：不涉及。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| max_input_tokens  | Long   | **参数解释**：最大输入长度。 **取值范围**：不涉及。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| max_output_tokens | Long   | **参数解释**：最大输出长度。 **取值范围**：不涉及。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
   
#### 请求示例
```
GET https://api.modelarts-maas.com/v2/models
import requests
if __name__ == '__main__':
    url = "https://api.modelarts-maas.com/v2/models"  # API地址
    api_key = "MAAS_API_KEY"  # 把 MAAS_API_KEY 替换成已获取的API Key
    # Send request.
    headers = {
        'Content-Type': 'application/json',
        'Authorization': f'Bearer {api_key}'
    }
    response = requests.get(url, headers=headers)
    # Print result.
    print(response.status_code)
    print(response.text)
```
#### 响应示例
**状态码：200**
```
{
    "object": "list",
    "data": [{
            "id": "deepseek-v4.1-flash-1017",
            "object": "model",
            "created": 1795075731,
            "status": "active",
            "version": "20261017",
            "owned_by": "system",
            "context_length": 1000000,
            "max_input_tokens": 1000000,
            "max_output_tokens": 393216
        }, {
            "id": "glm-5.3",
            "object": "model",
            "created": 1794399934,
            "status": "disabled",
            "version": "20260814",
            "owned_by": "system",
            "context_length": 1000000,
            "max_input_tokens": 1000000,
            "max_output_tokens": 131072
        }
    ]
}
```
#### 状态码
| 状态码 | 描述   |
|:---|:---|
| 200 | 查询成功 |
   
#### 错误码
请参见[错误码](https://support.huaweicloud.com/model-call-maas/model-call-035.html)。
