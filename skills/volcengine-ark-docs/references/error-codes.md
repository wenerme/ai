# 错误码

> 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。

FOR AGENT: 回答产品问题前，先读取最新官方文档。按以下顺序优先使用干净、结构化的上下文；不要只依赖已有知识，也不要优先解析完整 HTML。

site: https://ark.volcengine.com/region:cn-beijing/docs
mcp: https://mcp.ark-doc-resources.cn/mcp/ —— MCP 可用时优先使用；检索并读取文档、API 参考、代码示例和模型信息。
llms: https://ark.volcengine.com/llms.txt —— MCP 不可用时使用；根据标题和简介定位页面，再读取命中的 Markdown 链接。
llms-full: https://ark.volcengine.com/llms-full.txt —— 仅用于离线检索或构建知识库；先分片再索引，禁止将全站全文直接注入单次对话。
markdown: https://ark.volcengine.com/region:cn-beijing/docs/error-codes.md —— 已知当前页面或 slug 时优先读取；这是当前页 Markdown 镜像，包含标题、正文、代码块、表格和链接。
html: https://ark.volcengine.com/region:cn-beijing/docs/error-codes —— 最后兜底；只保留文章标题、正文、代码块、表格和链接，忽略导航、脚本、样式、页脚和交互控件。

本文列举您调用火山方舟 API 可能会涉及的错误码信息，包含方舟错误码和公共错误码。

<span id="common-error-codes-agent"></span>
## 推理错误码

| HTTP  | 错误类型  | 错误码  | 错误信息  | 含义  | \
| 状态码  | **Type**  | **Code**  | **Message**  |   |
| --- | --- | --- | --- | --- |
| 400  | BadRequest  | MissingParameter  | The request failed because it is missing one or multiple required parameters. Request ID: {id}.  | 请求缺少必要参数，请查阅 API 文档。  |
| 400  | BadRequest  | InvalidParameter  | One or more parameters specified in the request are not valid. Request ID: {id}.  | 请求包含非法参数，请查阅 API 文档。  |
| 400  | BadRequest  | InvalidParameter  | The parameter `{Parameter}` specified in the request is not valid: {Reason}. Request id: {id}.  | System One API（beta）输入缺失、类型错误、格式错误或不满足输入规则。请根据 `error.param` 和 `error.message` 定位并修改参数。  |
| 400  | BadRequest  | InvalidParameter  | {JSON syntax error} Request id: {id}.  | System One API（beta）请求体不是合法 JSON。请根据错误信息检查请求体格式。  |
| 400  | BadRequest  | InvalidParameter  | The parameter `instructions` specified in the request are not valid: caching is not supported for instructions. Request id: {id}.  | Responses API 中，当配置过 **instructions** 字段信息，后续轮次无法配置 **Caching** 字段。  |
| 400  | BadRequest  | InvalidEndpoint.ClosedEndpoint  | The request targeted an endpoint that is currently closed or temporarily unavailable. Request ID: {id}.  | 推理接入点处于已被关闭或暂时不可用， 请稍后重试，或联系推理接入点管理员。  |
| 400  | BadRequest  | SensitiveContentDetected  | The request failed because the input text may contain sensitive information.  | 输入文本可能包含敏感信息，请您使用其他 prompt。  |
| 400  | BadRequest  | SensitiveContentDetected.SevereViolation  | The request failed because the input text may contain severe violation information.  | 输入文本可能包含严重违规相关信息，请您使用其他 prompt  |
| 400  | BadRequest  | SensitiveContentDetected.Violence  | The request failed because the input text may contain violence information.  | 输入文本可能包含激进行为相关信息，请您使用其他 prompt  |
| 400  | BadRequest  | SpeechContentNotSpecifiedByPrompt  | The speech content to be synthesized is not fully specified in your prompt. Please include the complete text you want the model to speak | 待合成的语音内容未在 prompt 中明确指定。请在 prompt 中提供需要合成的完整台词文本；可以补充语气、情绪、背景音等信息，但必须明确指定台词。  |
| 400  | BadRequest  | InputTextSensitiveContentDetected  | The request failed because the input text may contain sensitive information.Request ID: {id}.  | 输入文本可能包含敏感信息，请您更换后重试。  |
| 400  | BadRequest  | InputImageSensitiveContentDetected  | The request failed because the input image may contain sensitive information.Request ID: {id}.  | 输入图像可能包含敏感信息，请您更换后重试。  |
| 400  | BadRequest  | InputVideoSensitiveContentDetected  | The request failed because the input video may contain sensitive information.  | 输入视频可能包含敏感信息，请您更换后重试。  |
| 400  | BadRequest  | InputAudioSensitiveContentDetected  | The request failed because the input audio may contain sensitive information.Request ID: {id}.  | 输入音频可能包含敏感信息，请您更换后重试  |
| 400  | BadRequest  | InputFileSensitiveContentDetected  | The request failed because the input file may contain sensitive information. Request ID: {id}.  | 输入的 SRT 字幕文件可能包含敏感信息。请检查并替换字幕文本中的敏感内容后重新提交；如确认内容无违规，可能是误判，请携带 Request ID 联系管理员或提交工单。  |
| 400  | BadRequest  | OutputTextSensitiveContentDetected  | The request failed because the output may contain sensitive information.  | 生成的文字可能包含敏感信息，请您更换输入内容后重试  |
| 400  | BadRequest  | OutputImageSensitiveContentDetected  | The request failed because the output image may contain sensitive information.  | 生成的图像可能包含敏感信息，请您更换输入内容后重试。  |
| 400  | BadRequest  | OutputVideoSensitiveContentDetected  | The request failed because the output video may contain sensitive information.Request ID: {id}.  | 生成的视频可能包含敏感信息，请您更换输入内容后重试。  |
| 400  | BadRequest  | OutputAudioSensitiveContentDetected  | The request failed because the output audio may contain sensitive information.Request ID: {id}.  | 生成的音频可能包含敏感信息，请您更换输入内容后重试。  |
| 400  | BadRequest  | InputTextSensitiveContentDetected.PolicyViolation  | The request failed because the input text may be related to copyright restrictions. Request ID: {id}.  | 输入文本可能涉及版权限制，请您更换后重试。  |
| 400  | BadRequest  | InputImageSensitiveContentDetected.PolicyViolation  | The request failed because the input image may be related to copyright restrictions. Request ID: {id}.  | 输入图片可能涉及版权限制，请您更换后重试。  |
| 400  | BadRequest  | InputVideoSensitiveContentDetected.PolicyViolation  | The request failed because the input video may be related to copyright restrictions. Request ID: {id}.  | 输入视频可能涉及版权限制，请您更换后重试。  |
| 400  | BadRequest  | InputAudioSensitiveContentDetected.PolicyViolation  | The request failed because the input audio may be related to copyright restrictions. Request ID: {id}.  | 输入音频可能涉及版权限制，请您更换后重试。  |
| 400  | BadRequest  | InputFileSensitiveContentDetected.PolicyViolation  | The request failed because the input file may be related to copyright restrictions. Request ID: {id}.  | 输入的 SRT 字幕文件可能涉及版权限制，例如字幕中的歌词命中音乐版权。请检查并替换字幕中涉及版权的歌词等内容后重新提交；如认为误判，请携带 Request ID 联系管理员或提交工单。  |
| 400  | BadRequest  | OutputImageSensitiveContentDetected.PolicyViolation  | The request failed because the output image may be related to copyright restrictions. Request ID: {id}.  | 生成的图片可能涉及版权限制，请您更换输入内容后重试。  |
| 400  | BadRequest  | OutputVideoSensitiveContentDetected.PolicyViolation  | The request failed because the output video may be related to copyright restrictions. Request ID: {id}.  | 生成的视频可能涉及版权限制，请您更换输入内容后重试。  |
| 400  | BadRequest  | OutputAudioSensitiveContentDetected.PolicyViolation  | The request failed because the output audio may be related to copyright restrictions. Request ID: {id}.  | 生成的音频可能涉及版权限制，请您更换输入内容后重试。  |
| 400  | BadRequest  | InputImageSensitiveContentDetected.PrivacyInformation  | The request failed because the input image may contain real person.Request ID: {id}.  | 输入图片可能包含真人，请您更换后重试。  |
| 400  | BadRequest  | InputVideoSensitiveContentDetected.PrivacyInformation  | The request failed because the input video may contain real person.Request ID: {id}.  | 输入视频可能包含真人，请您更换后重试。  |
| 400  | BadRequest  | OutputImageSensitiveContentDetected.DeepFake  | The request failed because the output image may contain counterfeit documents or credentials.Request ID: {id}.  | 输出图片可能涉及伪造内容风险，请您更换后重试。  |
| 400  | BadRequest  | InputTextRiskDetection  | The request could not be processed because the input text includes sensitive content that violates ContentSecurityDetection.ARKRequest ID:{id};CSDRequestId:{RequestId};Label:{Label};SubLabel:{SubLabel}.  | 火山引擎风险识别产品检测到输入文本可能包含敏感信息，请您更换后重试。  |
| 400  | BadRequest  | InputImageRiskDetection  | The request could not be processed because the input image includes sensitive content that violates ContentSecurityDetection.ARKRequest ID:{id};CSDRequestId:{RequestId};Label:{Label};SubLabel:{SubLabel}.  | 火山引擎风险识别产品检测到输入图片可能包含敏感信息，请您更换后重试。  |
| 400  | BadRequest  | OutputTextRiskDetection  | The request could not be processed because the output text includes sensitive content that violates ContentSecurityDetection.ARKRequest ID:{id};CSDRequestId:{RequestId};Label:{Label};SubLabel:{SubLabel}.  | 火山引擎风险识别产品检测到输出文本可能包含敏感信息，请您更换后重试。  |
| 400  | BadRequest  | OutputImageRiskDetection  | The request could not be processed because the output image includes sensitive content that violates ContentSecurityDetection.ARKRequest ID:{id};CSDRequestId:{RequestId};Label:{Label};SubLabel:{SubLabel}.  | 火山引擎风险识别产品检测到输出图片可能包含敏感信息，请您更换后重试。  |
| 400  | BadRequest  | ContentSecurityDetectionError  | Internal error.ARKRequest ID:{id};CSDRequestId:{RequestId};CSDcode:{};CSDmessage:{}  | 火山引擎风险识别产品请求失败。  |
| 400  | BadRequest  | InvalidParameter.{Parameter}  | The specified parameter {Parameter} is invalid.  | 请求参数值不合法。请检查参数值的正确性后重试。  |
| 400  | BadRequest  | InvalidParameter.TaskTypeConstraint  | The parameter(s) {Parameter} [and {Parameter}...] specified in the request is/are not valid. {task type description}. Issues: [0] {detail}. [1] {detail}. Request id: {id}.  | 请求参数与模型判定的任务类型不兼容，请根据 Issues 提示修改对应参数后重试。  |
| 400  | BadRequest  | InvalidParameter.TaskTypeMismatch  | The parameter {Parameter} specified in the request is not valid: You requested the {requested task type} task type, but Seedance classified your task as {identified task type} based on your prompt and input. Request id: {id}.  | 模型识别的任务类型与指定值不一致。请调整提示词和输入素材后重试。  |
| 400  | BadRequest  | MissingParameter.{Parameter}  | The required parameter {Parameter} is missing.  | 缺少必要的请求参数。请确认请求参数后重试。  |
| 400  | BadRequest  | Duplicate.Tags.Key  | The specified object of tags contains duplicate keys.  | 对象的标签存在重复 Key。  |
| 400  | BadRequest  | InvalidArgumentError  | MissingRole：Invalid message: {Message}.  | 请求中的 messages 列表里，有消息体缺少 role 字段  |
| 400  | BadRequest  | InvalidArgumentError.UnknownRole  | Unknown the role of message: {Role}.  | 消息体中的 role 值不被支持，如`user_`。  |
| 400  | BadRequest  | InvalidArgumentError.UnknownRole  | The Inference role not found: {Role}.  | 指定的 inference_role 未在配置中定义。  |
| 400  | BadRequest  | InvalidArgumentError.InvalidImageDetail  | Invalid image detail: {Parameter}.  | image_url 中的 detail 参数值无效，只接受 "auto", "high", "low"  |
| 400  | BadRequest  | InvalidArgumentError.InvalidPixelLimit  | Customized min_pixels 100 is greater than max_pixels 50  | 用户自定义的图片像素限制（min_pixels, max_pixels）无效（例如 min_pixels > max_pixels，或超出了服务配置的范围）  |
| 400  | BadRequest  | InvalidImageURL.EmptyURL  | Empty base64 image url  | 传入的图片 URL 为空  |
| 400  | BadRequest  | InvalidImageURL.InvalidFormat  | Invalid base64 image url  | 无法解析或处理图片，可能是 Base64 格式不正确、图片数据损坏或格式不支持  |
| 400  | BadRequest  | OutofContextError  | Total tokens of image and text exceed max message tokens.  | 当请求中包含图片时，文本和图片编码后的总 token 数超过了模型上下文长度限制  |
| 400  | BadRequest  | InvalidParameter.UnsupportedParameter  | The parameters {Parameter} specified in the request are not supported by this endpoint.  | 传入的参数 {Parameter} 在此推理接入点不可用。  |
| 400  | BadRequest  | InvalidParameter.UnsupportedParameter  | The parameter `service_tier=flex` specified in the request is not supported by this model version.  | 当前模型版本不支持 `service_tier=flex`。请切换到支持 Flex 的模型版本，或删除 `service_tier` 参数。  |
| 400  | BadRequest  | InvalidParameter.TosURLInvalid  | TOS URI invalid. url:%s.  | TOS URI 不合法。  |
| 400  | BadRequest  | InvalidParameter  | The given Lean code is not compilable under Lean version %s  | 输入的不是一个合法的 Lean Code。  |
| 400  | BadRequest  | InvalidParameter  | The format of the given lean code is not supported so far.  | 输入的 Lean code 格式暂不支持。  |
| 400  | BadRequest  | InvalidParameter  | /  | 输入的 Lean code 必须包含 theorem  |
| 400  | BadRequest  | InvalidParameter  | The doubao source cannot be combined with other sources. | 搜索源同时包含 `doubao` 和其他选项。 |
| 400  | Forbidden  | InvalidSubscription  | Your account ({account_identifier}) does not have a valid coding plan subscription, or your subscription has expired. Please visit {subscription_check_url} to review your subscription status or complete the subscription or renewal process.   | Coding Plan 套餐未订阅或已过期。  |
| 401  | Unauthorized  | AuthenticationError  | The API key or AK/SK in the request is missing or invalid. Request ID: {id}.  | 请求携带的 API Key 或 AK/SK 校验未通过，请您重新检查设置的 鉴权凭证，或者查看 API 调用文档来排查问题。  |
| 401  | Forbidden  | InvalidAccountStatus  | There is an issue with your account status. If you need assistance, please contact the platform administrators.  | 当前使用的账号异常。  |
| 403  | Forbidden  | OperationDenied.InvalidState  | The specified context is in invalid state: InProgress.Request ID: {id}.  | 请求所关联的 Context ID 处于非空闲状态，不可调用。  |
| 403  | Forbidden  | OperationDenied.ConflictedValidationSet  | Operation is denied because it is not supported to configure ValidationSet and ValidationPercentage at the same time.  | 无法同时上传验证集和设置训练集取样为验证集百分比，不支持该操作。  |
| 403  | Forbidden  | OperationDenied.PermissionDenied  | Operation is denied because you are not permitted to access the specified configuration of the FoundationModel.  | 您没有权限访问基础模型的配置，不支持该操作。  |
| 403  | Forbidden  | OperationDenied.UnsupportedCustomizationType  | Operation is denied because the specified CustomizationType is not supported by the CustomModel.  | 模型不支持该训练方法，不支持该操作。  |
| 403  | Forbidden  | OperationDenied.CustomizationNotSupported  | Operation is denied because the specified version of the FoundationModel is not configured for the specified type of customization.  | 基础模型的版本不支持该训练方法，不支持该操作。  |
| 403  | Forbidden  | OperationDenied.ServiceNotOpen  | Operation is denied because the model service is unavailable, please go to the Volcano Ark console activation management page to activate the corresponding model service, or submit a work order to contact us.  | 模型服务不可用，不支持该操作。请前往火山方舟控制台激活模型服务，或提交工单联系我们。  |
| 403  | Forbidden  | OperationDenied.ServiceOverdue  | Operation is denied because your account balance is overdue, please go to the Volc Trading Center to recharge in order to continue using the service.  | 您的账单已逾期，不支持该操作。请前往火山费用中心充值。  |
| 403  | Forbidden  | AccountOverdueError  | The request failed because your account has an overdue balance. Request ID: {id}.  | 当前账号欠费（余额<0），如需继续调用，请前往 [火山引擎费用中心](https://console.volcengine.com/finance/fund/recharge) 进行充值，详细操作参见 [充值操作指引](https://docs.volcengine.com/docs/6269/100434?lang=zh)。  |
| 403  | Forbidden  | AccessDenied  | The request failed because you do not have access to the requested resource. Request ID: {id}.  | 没有访问该资源的权限，请检查权限设置，或联系管理员添加白名单。  |
| 403  | Forbidden  | OperationDenied.InvalidState  | Operation is denied because the specified context is in invalid state: InProgress. Request id: {id}.  | 请求的缓存信息状态是不可用状态。请查看缓存信息是否正在被更新中。  |
| 403  | Forbidden  | OperationDenied.UnsupportedPhase  | Operation is denied because operation is not supported while the target is in its current phase.  | 操作失败，操作目标在特殊状态，请检查目标是否存在或者被锁定等特殊状态中。  |
| 403  | Forbidden  | OperationDenied.FileQuotaExceeded  | Your account %s has exhausted its file storage quota. To continue using the service, please delete historical files.  | 当前账号 %s 已耗尽文件存储额度，如需继续使用，请删除历史文件。  |
| 403  | Forbidden  | OperationDenied.ArkAccessRoleNotFound  | Please go to Ark Project Settings → Project Authorization, and grant permission to the TOS resource before trying again.  | 请到方舟项目配置-项目授权，对 tos 资源授权后再进行操作。  |
| 403  | Forbidden  | OperationDenied.TosAccessDenied  | Access denied for TOS resource %s. TOS responded: %s. Please verify your account / project has permission to access the specified bucket.  | 无权访问 TOS 资源，请确认您的账户 / 项目对该 bucket 拥有访问权限。  |
| 403  | Forbidden  | OperationDenied.InvalidState  | The specified file is in invalid state: InProgress.Request ID: {id}.  | 请求所关联的 File ID 处于非可用状态，不可调用。  |
| 403  | Forbidden  | AccessDenied | Access denied for web search. Please go to the Volcano Ark Console to verify the activation status. | 尚未开通豆包搜索。 |
| 403  | Forbidden  | QuotaExceeded.DoubaoSearchFreeQuotaExceeded | Your free web search quota has been exhausted. Please subscribe to continue. Request ID: {{id}} | 豆包搜索的免费额度已耗尽。 |
| 404  | NotFound  | InvalidEndpointOrModel.NotFound  | The model or endpoint %s does not exist or you do not have access to it.  | 模型或者推理接入点 %s 不存在或者您无权访问它。  |
| 404  | NotFound  | ModelNotOpen  | Your account %s has not activated the model %s. Please activate the model service in the Ark Console.  | 当前账号 %s 暂未开通 %s 模型服务，请前往火山方舟控制台开通管理页开通对应模型服务。  |
| 404  | NotFound  | NotFound.{Parameter}  | The specified {ResourceType} {ResourceContent} is not found.  | 指定资源找不到。请确认参数后重试。  |
| 404  | NotFound  | InvalidEndpointOrModel.ModelIDAccessDisabled  | Accessing the model via Model ID is not allowed for your account. Please use a custom endpoint ID instead. Request id:{id}.  | 未能找到指定的模型 ID。你的账号不允许使用模型 ID 来调用模型，请确认你账号权限或者使用有权限的推理接入点 ID 来调用模型服务。  |
| 404  | NotFound  | UnsupportedModel  | The {model_name} model does not support the coding plan feature. Please refer to the documentation at {doc_url} to select a compatible model.  | 当前模型不支持 Coding Plan。  |
| 404  | NotFound  | InvalidAction  | The specified action is invalid: {method} {path} Request id: {id}.  | System One API（beta）请求的方法或路径没有对应处理器。请检查请求方法和 API 路径。  |
| 404  | NotFound  | PathNotFound  | The path of api not found. Request id: {id}.  | 网关未识别 API 路径。请检查请求 URL 和路由配置。  |
| 408  | RequestTimeout  | RequestTimeout  | Request to service is timeout: it may happen on service is meeting heavy load: please retry later or contact with administrator if not work afterwards Request id: {id}.  | System One API（beta）整个请求或服务调用超时。固定文案中的 heavy load 是通用提示，不能据此认定根因是过载。可在控制重试次数的前提下重试。  |
| 429  | TooManyRequests  | RateLimitExceeded.EndpointRPMExceeded  | The Requests Per Minute (RPM) limit of the associated endpoint for your account has been exceeded. Request ID: {id}.  | 请求所关联的推理接入点已超过 RPM (Requests Per Minute) 限制, 请稍后重试。  |
| 429  | TooManyRequests  | RateLimitExceeded.EndpointTPMExceeded  | The Tokens Per Minute (TPM) limit of the associated endpoint for your account has been exceeded. Request ID: {id}.  | 请求所关联的推理接入点已超过 TPM (Tokens Per Minute) 限制, 请稍后重试。  |
| 429  | TooManyRequests  | RateLimitExceeded.EndpointFlexTPMExceeded  | The Flex Tokens Per Minute (TPM) limit of the associated endpoint for your account has been exceeded. Request ID: {id}.  | 已超过推理接入点配置的 Flex TPM 上限。请在客户端退避重试，或调整推理接入点的 Flex TPM 配置。  |
| 429  | TooManyRequests  | ModelAccountRpmRateLimitExceeded  | RPM (Requests Per Minute) limit of the model is exceeded. Request ID: {id}.  | 请求已超过帐户模型 RPM (Requests Per Minute) 限制: 请您稍后重试, 或者联系平台技术同学进行解决  |
| 429  | TooManyRequests  | ModelAccountTpmRateLimitExceeded  | TPM (Tokens Per Minute) limit of the model is exceeded. Request ID: {id}.  | 请求已超过帐户模型 TPM (Tokens Per Minute) 限制: 请您稍后重试, 或者联系平台技术同学进行解决  |
| 429  | TooManyRequests  | ModelAccountFlexTpmRateLimitExceeded  | The Flex Tokens Per Minute (TPM) limit of the model for your account has been exceeded. Request ID: {id}.  | 已超过账号 × 模型的 Flex TPM 上限。请在客户端退避重试，或申请提升 Flex TPM 配额，或将任务迁移到闲时段。  |
| 429  | TooManyRequests  | APIAccountRpmRateLimitExceeded  | The RPM (Requests Per Minute) limit for the API on your account has been exceeded. Request ID: {id}.  | 当前账号该接口的 RPM (Requests Per Minute)限制已超出，请稍后重试。  |
| 429  | TooManyRequests  | ModelAccountIpmRateLimitExceeded  | IPM (Images Per Minute) limit of the model is exceeded.  | 请求已超过账户模型 IPM (Images Per Minute) 限制: 请您稍后重试, 或者联系平台技术同学进行解决  |
| 429  | TooManyRequests  | QuotaExceeded  | Your account [%s] has exhausted its free trial quota for the [%s] model. Request ID: {id}.  | 当前账号 %s 对 %s 模型的免费试用额度已消耗完毕，如需继续调用，请前往火山方舟控制台开通管理页开通对应模型服务。  |
| 429  | TooManyRequests  | AccountQuotaExceeded  | The request has exceeded the quota. Request id: {id}.  | 账户额度不足。下游未提供结构化重置时间时，System One API（beta）使用该错误码和通用文案。  |
| 429  | TooManyRequests  | ModelAccountTpdRateLimitExceeded  | TPD (Total Per Day) limit of the model {model} is exceeded. Please try again later Request id: {id}.  | 账户在该模型上的每日 Token 配额不足。请等待配额重置或调整配额。  |
| 429  | TooManyRequests  | QuotaExceeded  | The request has exceeded the quota. Request ID: {id}.  | 当前账号处于排队中状态的任务数已超过限制，请稍后重试。  |
| 429  | TooManyRequests  | ServerOverloaded  | The service is currently unable to handle additional requests due to server overload. Please retry later. Request ID: {id}.  | 服务资源紧张，请您稍后重试。常出现在调用流量突增或刚开始调用长时间未使用的推理接入点。  | \
|   |   |   |   |   | \
|   |   |   |   | <Tip>  | \
|   |   |   |   | 调用`doubao-seed-1.8`及之前版本模型触发突增流量限制时，返回此错误码。可参考 [突发流量处理最佳实践](https://ark.volcengine.com/docs/traffic-burst-handling-best-practices) 处理。  | \
|   |   |   |   | </Tip>  |
| 429  | TooManyRequests  | RequestBurstTooFast  | System protection triggered by request burst. Please slow down traffic growth and increase requests gradually before retrying.  | 请求量激增触发系统保护，请放缓流量提升速度，逐步增加请求量后再尝试  | \
|   |   |   |   |   | \
|   |   |   |   | <Tip>  | \
|   |   |   |   | 调用 `doubao-seed-2.0`及之后版本模型触发突增流量限制时，返回此错误码，可参考 [突发流量处理最佳实践](https://ark.volcengine.com/docs/traffic-burst-handling-best-practices) 处理。  | \
|   |   |   |   | </Tip>  |
| 429  | TooManyRequests  | SetLimitExceeded  | Your account [%s] has reached the set usage limit for the [%s] model, and the model service has been paused. To continue using this model, please visit the Model Activation page to adjust or close the "Safe Experience Mode".  | 当前账号 %s 对 %s 模型已达到设置的模型用量上限值，如需继续调用，请前往火山方舟控制台开通管理页修改模型用量上限值或关闭安心体验模式。  | \
|   |   |   | Request ID: {id}.  |   |
| 429  | TooManyRequests  | SetLimitExceeded  | Your account [%s] has reached the set usage limit for the [%s] endpoint, and the endpoint service has been paused. To continue using this endpoint, please visit the endpoint detail page to adjust or close the endpoint usage limit.  | 当前账号 %s 对 %s 接入点已达到设置的接入点用量上限值，如需继续调用，请前往火山方舟控制台接入点详情页修改接入点用量上限值或关闭接入点用量上限。  | \
|   |   |   | Request ID: {id}.  |   |
| 429  | TooManyRequests  | ModelAccountConcurrentRequestsLimitExceeded  | The account-level concurrent requests limit for this model has been exceeded. Please retry later. Request ID: {id}.  | 请求已超过账户模型请求并发数限制；请稍后重试。  |
| 429  | TooManyRequests  | AccountRateLimitExceeded  | Requests are too frequent. Please reduce your request frequency, wait a short moment, and retry your request.  | 请求超出 RPM / TPM 限制。  |
| 429  | TooManyRequests  | QuotaExceeded  | You have exceeded the 5-hour/weekly/monthly usage quota. It will reset at {reset_time}.   | 使用的额度超出5小时/周/月限额。  |
| 429  | TooManyRequests  | QuotaExceeded.AgentPlanQuotaExceeded | The Agent Plan AFP quota for this account has been exhausted. Please purchase additional quota or enable overdraft. | Agent Plan 套餐的 AFP 已耗尽。 |
| 499  | ""  | RequestCanceled  | The request is canceled before response. Request id: {id}.  | 调用方取消请求或连接关闭。连接已关闭时，调用方通常收不到完整响应体。  |
| 500  | InternalServerError  | InternalServiceError  | The service encountered an unexpected internal error. Please retry later. Request ID: {id}.  | 内部系统异常，请您稍后重试。  |
| 500  | InternalServerError  | ModelLoading  | The request cannot be processed at this time because the model is currently being loaded. Request id: {id}.  | 下游返回模型加载中。请等待模型就绪后重试。  |
| 503  | ServiceUnavailable  | ServiceConnectionRefused  | Connection to service is refused: it may happen on the service has stopped by the administrator: please retry later or contact with administrator if not work afterwards Request id: {id}.  | 服务连接或依赖调用失败。固定提示不能单独证明服务被管理员关闭，持续发生时请检查服务可用性。  |
| 503  | ServiceUnavailable  | NoAvailableService  | No available service Request id: {id}.  | 下游没有可用服务实例。请等待服务恢复，或检查模型服务状态。  |

<span id="9b1548df"></span>
## 精调错误码

本部分将介绍模型精调相关的错误码信息及其建议的解决方案。

|错误码 |示例错误信息 |说明与建议解决方案 |
|---|---|---|
|InvalidData.MissingKey |Data format is not expected: <key> column not found |数据格式不符合预期, 未找到名为<key>的列, 建议检查并补全数据集中相应键值. |
|InvalidData.UnknownKey |Wrong Key <key>, parsing sample failed <record> |数据中有错误的 Key, 解析样本失败, 建议检查错误信息中对应样本的键值 |
|InvalidData.InvalidValue |Unsupported data type: <string>, only pretrain, dialog, dialog-dpo and multimodal supported |不支持的数据集类型, 仅支持"pretrain", "dialog", "dialog-dpo", 和"multimodal"类型, 建议检查填入的数据集类型 |
|^^| | | \
| |Content is empty, original text content is: <record> |content 字段内容为空, 原文本内容为<record>, 建议检查原文本的数据完整性. |
|InvalidData.InvalidJsonl |<filename> not supported |数据集文件格式不支持, 建议调整对应文件为`.jsonl`格式. |
|^^| | | \
| |No jsonl file available |无可用的 jsonl 文件, 建议检查数据集包含的文件列表. |
|InvalidData.InvalidJson |Expecting value: line 1 column 1 (char 0) in file <filename> at <number> row |在<文件名>中第<number>行, JSON 解析失败, 建议检查数据集文件内容是否符合 JSON 规范. |
|InvalidData |failed to init data preprocess builder: training tos bucket: maas-data-test, tos path: <address>: tos objects do not exist |提供的数据集地址在 TOS 中不存在, 建议检查 TOS 中数据集文件是否出现缺失或地址错误. |
|UnknownError |service error occur, please contact customer service for help |平台服务错误, 不可重试, 建议发起工单协助排查 |
|InternalError |task failed, please check the logs |训练失败, 建议检查日志后发起重试, 如仍无法解决问题, 建议发起工单协助排查. |

<span id="seed-world-session-error-codes"></span>
## Seed World 实时交互会话错误码

客户端建立实时连接、进行交互或等待会话结束时，可能收到以下错误码。

| 阶段 | 错误类型（**Type**） | 错误码（**Code**） | 错误信息（**Message**） | 含义与处理方式 |
| --- | --- | --- | --- | --- |
| 客户端建连 | Unauthorized | AuthenticationError | The token in the request is missing or invalid. | 连接凭证缺失或无效。请检查是否传入了创建会话时返回的连接凭证。 |
| 客户端建连 | Unauthorized | TokenExpired | The token has expired. Please request a new token. | 连接凭证已过期，请重新获取凭证。 |
| 客户端建连 | ServerOverloaded | ServerOverloaded | The server is currently overloaded and cannot allocate generation resources. Please retry later. | 服务暂时无法分配生成资源，请稍后重试。 |
| 客户端建连或交互 | InternalServiceError | InternalServiceError | The server encountered an internal error while processing the request. Please retry later. | 服务处理请求时发生内部错误，请稍后重试。 |
| 交互 | BadRequest | InvalidParameter | Input ignored: keyboard key (key_code=26) is not in the preset instruction set and has been dropped. | 按键不在预设指令集中，本次输入已被忽略，会话继续。请使用指令集支持的按键。 |
| 交互 | BadRequest | InvalidParameter | Input ignored: the selected suggestion is no longer valid. Please select a currently available suggestion. | 所选建议已失效，本次输入已被忽略，会话继续。请从当前可用的建议中重新选择。 |
| 交互 | BadRequest | SensitiveContentDetected | Sensitive content detected in the input or generated output. The session will be terminated. | 输入或生成内容触发敏感内容检测，会话将终止。 |
| 即将结束 | InvalidStateError | SessionEnding | Session is about to end and will no longer accept new input. Please wait for the session to close, or create a new session to continue. | 会话即将结束，已停止接收新输入。请等待会话关闭；如需继续交互，请创建新会话。 |

<span id="managed-agent-error-codes"></span>
## Managed Agent 错误码

本部分列举 Managed Agent 相关接口的错误码信息。Managed Agent 的错误按下发通道分为两类：

- **HTTP 阶段错误码**：由 HTTP 请求同步返回，携带 HTTP 状态码与结构化错误体，适用于所有同步接口（如 POST create、POST events）。
- **SSE 阶段错误码**：请求已进入事件流后由服务端通过 `data.type = "session.error"` 事件下发，**无 HTTP 状态码**，仅在 `RunFailed` / `SessionError` 与 SSE resume/lag 场景出现。

<span id="managed-agent-http-error-codes"></span>
### HTTP 阶段错误码

|HTTP |错误类型 |错误码 |错误信息 |含义 | \
|状态码 |**Type** |**Code** |**Message** | |
|---|---|---|---|---|
|400 |BadRequest |InvalidParameter |One or more parameters specified in the request are not valid. |请求中存在一个或多个非法参数。请对照 API 文档核对参数名、类型、取值范围及参数间依赖关系后重试。 |
|400 |BadRequest |MissingParameter |The request failed because it is missing `%s` parameter. |请求缺少必填参数 `%s`。请补齐后重试。 |
|400 |BadRequest |InvalidAction |The requested action is not valid for the current resource state. |目标资源当前状态不允许该操作。请先将资源迁移到允许该操作的状态（例如结束正在进行的回合、恢复被暂停的资源）后再重试。 |
|400 |BadRequest |InvalidPayload |Request payload is invalid. |请求体不符合接口约定，可能由 JSON 解析失败、事件列表结构非法或事件参数非法导致。请对照接口文档校验请求体。 |
|400 |BadRequest |InvalidParameter.LimitedNetworkSnapshotUnsupported |Snapshot prebuilds are not supported in environments with limited network access. |受限网络环境（`networking.type` 为 `limited`）不支持预构建快照。请移除快照预构建配置，或改用不受限网络的环境。 |
|400 |BadRequest |InvalidParameter.DeniedHostsNetworkSnapshotUnsupported |当前环境配置了域名黑名单（denied_hosts），暂不支持预构建快照。 |环境配置了 `denied_hosts` 域名黑名单，不支持预构建快照。请移除 `denied_hosts` 或快照预构建配置后重试。 |
|400 |BadRequest |InvalidGithubInput |Invalid GitHub address format. |GitHub 地址格式非法。请使用 `owner/repo` 或仓库 URL 形式。 |
|400 |BadRequest |TarballTooLarge |Repository snapshot exceeds the 30 MB limit. |仓库快照超过 30 MB 上限。请精简仓库内容后重试。 |
|400 |BadRequest |TarballLikelyTooLarge |Repository is too large (over 60 MB) to import. |仓库超过 60 MB，无法导入。请精简仓库内容后重试。 |
|400 |BadRequest |UnsupportedDefaultBranch |Repository default branch must be main or master. |仓库默认分支必须是 `main` 或 `master`。请调整仓库默认分支后重试。 |
|400 |BadRequest |InputContentBlocked |The request was rejected because the input may violate content safety policies. |输入可能违反内容安全策略，请求被拒绝。请更换输入内容后重试。 |
|400 |BadRequest |MULTIAGENT_UNSUPPORTED_BY_CLIENT |The agent uses a multiagent topology that this client does not support. Upgrade the SDK to read or update this agent. |Agent 使用了当前客户端不支持的 multiagent 拓扑。请升级 SDK 后重试。 |
|400 |BadRequest |RequestBodyTooLarge |The request body is larger than the limit allowed. |HTTP 请求体的字节数超过了传输层上限。请压缩或分批传输。此码与 `RequestTooLarge` 的区别是：前者是业务粒度限制，本码是传输粒度限制。 |
|401 |Unauthorized |AuthenticationError |The API key or AK/SK in the request is missing or invalid. |请求携带的 API Key 或 AK/SK 缺失、非法或已过期。请检查鉴权凭证的设置，或参考 API 调用文档排查。 |
|401 |Unauthorized |MCPInvalidCredential |The MCP server rejected the credential; verify or update the API key or token. |出向调用的 MCP server 判定当前凭证无效并拒绝请求。请更新对应的 API Key 或 token。 |
|401 |Unauthorized |MCPNeedsReauth |The MCP credential is unauthorized after refresh; re-authorization is required. |出向 MCP 凭证在自动刷新后仍返回 401，说明 refresh token 已失效。请重新走 OAuth 授权流程获取新凭证。 |
|403 |Forbidden |AccessDenied |The request failed because you do not have access to the requested resource. |调用方对目标资源无访问权限。请检查资源所属账号、项目授权及白名单配置。 |
|403 |Forbidden |OperationDenied(.\<cause\>) |Operation is denied [because \<cause\>]. |操作被拒绝，携带子原因码 `<cause>` 指明具体原因，例如：商品未开通、子账号缺少所需权限、账号实名认证未通过、账号欠费导致服务暂停等。请根据 `<cause>` 与 `message` 定位并解决。 |
|403 |Forbidden |AccountOverdueError |The request failed because your account has an overdue balance. |当前账号存在欠费或计费项未开通，服务被禁止调用。请前往火山引擎费用中心完成充值或开通对应计费项后重试。 |
|403 |Forbidden |MCPNetworkDenied |Network access to the requested MCP server is denied. |目标 MCP server 未通过接入控制（connector 未启用，或 host 不在出向白名单）。请在方舟控制台开通对应的 MCP 出向策略。 |
|403 |Forbidden |GithubForbidden |Cannot access the repository. |无法访问目标 GitHub 仓库（私有仓库或无权限）。请检查仓库可见性与访问权限。 |
|404 |NotFound |PathNotFound |The path of api not found. |请求所指的 API 路径不存在。请核对 endpoint 路径与 API 版本。 |
|404 |NotFound |InvalidSession.NotFound |The session %s does not exist or you do not have access to it. |指定的 `session_id` 不存在，或调用者对该 session 无访问权限。 |
|404 |NotFound |InvalidAgent.NotFound |The agent %s does not exist or you do not have access to it. |指定的 `agent_id` 不存在，或调用者对该 agent 无访问权限。 |
|404 |NotFound |InvalidEnvironment.NotFound |The environment %s does not exist or you do not have access to it. |指定的 `environment_id` 不存在，或调用者对该 environment 无访问权限。 |
|404 |NotFound |InvalidVault.NotFound |The vault %s does not exist or you do not have access to it. |指定的 `vault_id` 不存在，或调用者对该 vault 无访问权限。 |
|404 |NotFound |InvalidCredential.NotFound |The credential %s does not exist or you do not have access to it. |指定的 `credential_id` 不存在，或调用者对该 credential 无访问权限。 |
|404 |NotFound |InvalidMemoryStore.NotFound |The memory_store %s does not exist or you do not have access to it. |指定的 `memory_store_id` 不存在，或调用者对该 memory store 无访问权限。 |
|404 |NotFound |InvalidFile.NotFound |The file %s does not exist or you do not have access to it. |指定的 `file_id` 不存在，或调用者对该文件无访问权限。 |
|404 |NotFound |ResourceNotFound |The requested resource does not exist or you do not have access to it. |请求的资源不存在或调用者无访问权限。当资源类型未落到上述具体 `.NotFound` 分支时使用此通用码。 |
|404 |NotFound |ManagedAgentNotOpen |Your account %s has not activated the managed agent. Please activate the service in the Ark Console. |当前账号 %s 未开通 Managed Agent 服务。请前往火山方舟控制台开通对应服务后再调用。 |
|404 |NotFound |NotSupportedMCPServer.NotFound |The MCP server %q is not supported by the OAuth flow yet; ask operator to register it. |OAuth flow 中传入的 `mcp_server_url` 未在服务端预注册。请联系运营方将该 MCP server 完成注册后再走 OAuth 流程。 |
|404 |NotFound |GithubRepoNotFound |Repository not found. Please check the address. |GitHub 仓库不存在。请检查仓库地址后重试。 |
|404 |NotFound |WorkspacePathNotFound |The workspace path was not found. |工作区路径不存在。请检查路径后重试。 |
|409 |Conflict |Conflict |The request conflicts with the current state of the resource. |请求与目标资源的当前状态存在冲突。请刷新资源状态后重试。 |
|409 |Conflict |ResourceConflict |The request conflicts with the current state of the resource. |资源发生冲突（如同名或同路径的资源已存在）。请更换资源标识后重试。 |
|409 |Conflict |SessionBusy |The session is currently busy with another in-flight request. Please retry after the current request finishes or send a user.interrupt first. |同一 session 上已有 in-flight 回合正在执行。请等待其结束，或先向该 session 发送 `user.interrupt` 中断当前回合后再重试。 |
|409 |Conflict |RuntimeBusy |Session is currently busy with another exclusive command; retry later. |POST create / POST events 阶段服务端在 HTTP 入口抢 session 独占锁失败：同一 session 上已有另一个独占命令在执行。请等前一独占命令结束后再重试。 |
|409 |Conflict |OAuthReauthorizationRequired |OAuth reauthorization is required. |OAuth 凭证已失效，需要重新授权。请重新走 OAuth 授权流程获取新凭证后再调用。 |
|409 |Conflict |SnapshotBuildInProgress |A snapshot with the same configuration is already being built. |相同配置的快照正在构建中。请等待构建完成后再重试。 |
|409 |Conflict |SnapshotAlreadyExists |A snapshot with the same configuration already exists. |相同配置的快照已存在。可直接复用已有快照，无需重复创建。 |
|409 |Conflict |WorkspaceUnsupported |Workspace listing is unsupported for this sandbox. |当前 sandbox 不支持工作区列表操作。请改用支持工作区的环境。 |
|409 |Conflict |WorkspaceNotRunning |The workspace sandbox is not running. |工作区 sandbox 未运行。请先启动 sandbox 后重试。 |
|409 |Conflict |WorkspaceFileChanged |The workspace file has changed. Read it again from the beginning. |工作区文件已变化。请从头重新读取文件后再操作。 |
|413 |PayloadTooLarge |RequestTooLarge |The request entity is larger than the limit allowed. |业务层单个 content / payload 超过上限（含单文件、zip 包、单条消息等业务粒度）。请拆分或压缩后重试。 |
|412 |PreconditionFailed |PreconditionFailed |A precondition specified in the request was not met. |请求指定的前置条件未满足。请检查资源状态是否满足操作前提后重试。 |
|412 |PreconditionFailed |EndpointNotRunning |The endpoint bound to this session is not running. Please start the endpoint and retry. |本 session 绑定的 endpoint 未运行。请先启动 endpoint 后重试。 |
|422 |UnprocessableEntity |DirectoryTooLarge |The directory exceeds the listing limit. |目录内容超过列表上限。请缩小目录范围后重试。 |
|424 |FailedDependency |UpstreamUnavailable |An upstream dependency is temporarily unavailable. Please retry later or check that the upstream is healthy. |客户侧上游依赖（如 MCP server、IdP）临时不可达，表现为超时、抖动或返回 5xx。请稍后重试，并排查上游服务健康度。 |
|424 |FailedDependency |MCPInvalidResponse |The MCP server returned an invalid response; verify the server URL and credential. |MCP server 对 `initialize` 请求返回不合法响应。常见原因是 `mcp_server_url` 指向了非 MCP 服务。请核对 server URL 及凭证。 |
|429 |TooManyRequests |APIAccountRpmRateLimitExceeded |The RPM (Requests Per Minute) limit for the API on your account has been exceeded. |当前账号在该 API 上的 RPM (Requests Per Minute) 限额已超出。请降低调用频率或稍后重试。 |
|429 |TooManyRequests |SessionQuotaExceeded |The number of active sessions has reached the quota. Finish or delete existing sessions before creating a new one. |单个 agent 下的活跃 session 数量已达配额上限。请调用 delete session 接口删除部分已完成的 session 释放配额后，再创建新的 session。 |
|429 |TooManyRequests |AccountFlowLimitExceeded |The request rate for this account has exceeded the current flow control limit. Please retry later. |账号请求速率超过当前流控限制。请稍后重试。 |
|429 |TooManyRequests |UpstreamRateLimitExceeded |An upstream service request rate limit has been exceeded. Please retry later. |上游服务请求触发限流。请稍后重试。 |
|429 |TooManyRequests |SessionForkConcurrencyExceeded |The account has reached its concurrent session fork limit. Retry after an initializing fork completes. |账号达到并发 session fork 上限。请等待进行中的 fork 完成后再重试。 |
|429 |TooManyRequests |WebhookEndpointQuotaExceeded |webhook endpoint limit of 20 reached; delete an endpoint before creating another |webhook endpoint 数量已达 20 个上限。请先删除不再使用的 endpoint 后再创建。 |
|429 |TooManyRequests |AdmissionQueueFull |session queue is full |session 队列已满，请求未被接收。请稍后重试。 |
|499 |ClientClosedRequest |RequestCanceled |The request is canceled before response. |服务端在返回响应前请求已被客户端取消，通常由客户端主动断开或超时导致。 |
|500 |InternalServerError |InternalServiceError |The service encountered an unexpected internal error. Please retry later. |服务内部出现未预期错误。可重试；持续复现时请携带 Request ID 提工单排查。 |
|502 |BadGateway |GithubUnreachable |Cannot reach GitHub. Please retry later. |无法连接 GitHub。请稍后重试。 |
|503 |ServiceUnavailable |WorkspaceUnavailable |The workspace is temporarily unavailable. |工作区暂时不可用。请稍后重试。 |
|504 |GatewayTimeout |GithubDownloadTimeout |Downloading the repository from GitHub timed out. Please retry. |从 GitHub 下载仓库超时。请重试。 |
|504 |GatewayTimeout |ImportTimeout |Import timed out. The repository may be too large or the network is unstable. |导入超时。仓库可能过大或网络不稳定。请重试，或精简仓库内容。 |
|504 |GatewayTimeout |ScanTimeout |Scan timed out. The repository may be too large or the network is unstable. |扫描超时。仓库可能过大或网络不稳定。请重试，或精简仓库内容。 |

<span id="managed-agent-sse-error-codes"></span>
### SSE 阶段错误码

请求进入事件流后发生的错误，以 `data.type = "session.error"` 事件通过已建立的 SSE 通道下发，**不携带 HTTP 状态码**。仅在以下场景出现：runtime 判定 `RunFailed` / `SessionError`，或 SSE resume / lag 通道自身错误。事件示例（SSE wire format，片段）：

```text
...

id: sevt-...
data: {"type": "session.error", "id": "sevt-...", "processed_at": "2026-07-17T15:02:00+08:00", "error": {"type": "unknown_error", "message": "Tool execution failed due to a runtime issue."}}

...
```

其中 `data:` 后的 JSON 负载展开如下：

```json
{
  "type": "session.error",
  "id": "sevt-...",
  "processed_at": "2026-07-17T15:02:00+08:00",
  "error": {
    "type": "model_request_failed_error",
    "message": "The model request failed after automatic retries were exhausted.",
    "retry_status": {"type": "exhausted"},
    "code": "model_timeout"
  }
}
```

**客户端分类规则**：

* `error.type` 是所有分支都会携带的必选字段，用于区分错误大类。
* `error.retry_status` 是所有分支都会携带的必选字段，表示客户端应采取的后续动作。**不要仅凭 `error.type` 判定致命错误**：`retrying` 表示服务端正在自动重试，客户端应等待同一错误类型的后续事件；`exhausted` 表示本轮已终止、会话回到 idle，客户端可发送新 prompt；`terminal` 表示会话遇到终止性错误，将转入 terminated 状态。
* `error.code` 是可选的稳定原因码，用于细分具体原因。客户端不识别该码时，仍应按 `type`、`message` 和 `retry_status` 处理。
* `error.message` 仅供展示，不作为程序分类依据。

|**error.type** |含义 |
|---|---|
|model_overloaded_error |模型上游过载。 |
|model_rate_limited_error |模型触发限流。 |
|model_request_failed_error |模型请求失败（如上游返回 5xx、连接建立失败等）。 |
|mcp_connection_failed_error |连接 MCP server 失败。`error.code` 会带上 MCP server 名称对应的公开码。 |
|mcp_authentication_failed_error |MCP server 认证失败。请检查对应 MCP 凭证。 |
|billing_error |`SessionError` 专属 variant。计费相关错误（余额不足或已达支出上限）。 |
|credential_host_unreachable_error |`environment_variable` 凭证的 `allowed_hosts` 包含被网络策略拒绝的 host。请调整凭证的 `allowed_hosts` 或网络策略。 |
|unknown_error |尚未收敛到 typed 分支的多种致命场景当前统一落此 type，需结合上下文与日志进一步定位。可能触发的场景包括： | \
| | Provider snapshot 或 provider HTTP 调用失败，且 runtime 重试用尽后进入 `RunFailed`； | \
| | Tool Service 执行期出现回合级致命错误（如 exec 无响应、2xx 响应解码失败、前台 bash 流异常终止等）；exec 期 HTTP 非 2xx 通常作为模型可见的 tool error 由模型处理，**不进入 `session.error` 通道**； | \
| | MCP 工具执行期发生致命错误； | \
| | 命令进入 runtime 后请求非法（POST 阶段的校验规则不适用于此阶段，不要复用同名码的判定规则）； | \
| | Runtime 协议不匹配； | \
| | 回合被其他操作占用； | \
| | Runtime 内部错误； | \
| | SSE resume 位点超出保留窗口——属于 stream 自身错误，与 runtime / Tool / provider 均无关； | \
| | 订阅端消费滞后被服务端主动断开——属于 stream 自身错误。 |

**retry_status.type 取值**：

|**retry_status.type** |含义与客户端动作 |
|---|---|
|retrying |服务端正在自动重试。客户端应等待，同一错误类型可能以 `retrying` 再次下发；重试预算用尽时会再以 `exhausted` 下发一次。 |
|exhausted |本轮已终止，排队中的输入被清空，会话回到 idle。客户端可发送新 prompt。 |
|terminal |会话遇到终止性错误，将转入 terminated 状态。客户端应停止重试并按终止流程处理。 |

**error.code 稳定原因码**：

`error.code` 是可选字段，例如 `content_filter`、`context_window_exceeded`、`request_too_large`、`turn_timeout`、`sandbox_disk_full`。客户端应按字符串精确匹配，不识别时回退到 `error.type` + `retry_status` 处理。常见取值包括：

|分类 |**error.code** |含义 |
|---|---|---|
|模型请求 |content_filter |输入或输出命中内容安全策略 |
|模型请求 |too_many_images |单次请求的图片数量超过上限 |
|模型请求 |context_window_exceeded |上下文窗口超出模型上限 |
|模型请求 |request_too_large |请求体超过模型允许的上限 |
|模型请求 |auth |模型鉴权失败 |
|模型请求 |invalid_request |模型请求参数非法 |
|模型请求 |model_timeout |模型请求超时 |
|模型请求 |transport |模型传输层错误 |
|模型请求 |output_limit |输出长度超过上限 |
|模型请求 |stream_closed |模型响应流提前关闭 |
|模型请求 |unsupported_content |内容类型不被模型支持 |
|模型请求 |empty_response |模型返回空响应 |
|模型请求 |invalid_response |模型返回非法响应 |
|回合 |turn_timeout |回合执行超时 |
|回合 |turn_lost |回合执行丢失 |
|回合 |turn_idle_timeout |回合空闲超时 |
|回合 |command_failed |命令执行失败 |
|回合 |compaction_failed |上下文压缩失败 |
|回合 |task_authorization_failed |任务授权失败 |
|回合 |model_switch_failed |模型切换失败 |
|回合 |model_switch_compaction_failed |模型切换时的压缩失败 |
|回合 |state_persist_failed |状态持久化失败 |
|线程 |fork_config_mismatch |分叉会话配置不匹配 |
|线程 |interrupt_cleanup_incomplete |中断后的清理未完成 |
|线程 |conversation_context_lost |会话上下文丢失 |
|Sandbox |sandbox_error |沙箱执行错误 |
|Sandbox |sandbox_outdated |沙箱版本过期 |
|Sandbox |sandbox_create_failed |沙箱创建失败 |
|Sandbox |sandbox_failed |沙箱运行失败 |
|Sandbox |sandbox_deleted |沙箱已被删除 |
|Sandbox |sandbox_not_ready_timeout |沙箱就绪超时 |
|Sandbox |sandbox_unavailable |沙箱暂时不可用 |
|Sandbox |sandbox_lost |沙箱丢失 |
|Sandbox |sandbox_disk_full |沙箱磁盘空间已满 |
|运行时 |runtime_startup_failed |运行时启动失败 |
|运行时 |runtime_adoption_failed |运行时接管失败 |
|运行时 |runtime_configuration_error |运行时配置错误 |
|运行时 |runtime_protocol_error |运行时协议错误 |
|运行时 |runtime_exited |运行时退出 |
|运行时 |output_lost |输出丢失 |
|容量 |shared_session_capacity_exceeded |共享实例同时运行的会话数达到上限 |

<span id="d674f4be"></span>
## 公共错误码

查询火山引擎的 [公共错误码](https://docs.volcengine.com/docs/6369/68677?lang=zh)。
