# Error Codes

| Error Code | Error Message | Error Description |
| --- | --- | --- |
| BadRequest | bad request | Invalid request |
| FieldLacking | field is missing or empty: `{{.fields}}` | Missing field(s); see the error message for the specific field(s) |
| FieldUnwanted | unwanted field: `{{.fields}}` | Certain fields should not be provided; see the error message for the specific field(s) |
| FieldItemCountOutOfRange | field item count out of range: `{{.fields}}` | Field exceeds the allowed limit |
| PageSizeOutOfRange | page size out of range | Invalid image size. Requirements: the image size must be under 50MB, only jpg/jpeg/png/webp formats are supported, the image aspect ratio must be less than 1:4 or 4:1, and for the dance effect the aspect ratio must be between 1:1.2 and 1:2 |
| ImageDownloadFailure | image download failure | Failed to download the user's image URL; please check that the link is valid |
| OperationInProcess | operation in process, please retry later | The request is being processed |
| TaskPromptPolicyViolation | prompt policy violation | The prompt triggered content moderation/risk control |
| ImageFormatInvalid | invalid image format | The image format does not meet the requirements |
| AuditSubmitIllegal | submit is illegal | The input did not pass security review |
| CreditInsufficient | insufficient credits | Insufficient credits |
| CreationPolicyViolation | creation policy violation | The generated content triggered risk control |
| ModelUnavailable | model unavailable | The requested model is unavailable; the task call failed. Please check the model type and retry |
| UserCancelled | user cancelled | The user manually terminated task execution |
| FieldInvalid | invalid field: `{{.fields}}` | The input parameter failed validation |
| ImageCheckBodyJointsFailed | Image Check Body Joins Failed | Body detection failed for the input image; please re-upload |
| ImageCheckFaceFailed | mage Check Face Failed | Face detection failed for the input image; please re-upload |
| ImageObjectsUndetected | Image BodyJoins or Face Too Much Occlusion | The body or face in the input image is too occluded; please re-upload |
| Unauthorized | unauthorized | Not authenticated |
| Forbidden | forbidden | The request lacks permission |
| TaskNotFound | task not found | Task ID not found |
| CreationNotFound | creation not found | Creation ID not found |
| NotFound | not found | The requested resource does not exist |
| Conflict | resource conflict | Resource primary key conflict |
| QuotaExceeded | quota exceeded | Concurrency limit exceeded. Please contact sales |
| TooManyRequests | too many requests | Requests are too frequent |
| SystemThrottling | system is throttling | Resource limit exceeded |
| Canceled | request canceled by client | The request was canceled |
| InternalServiceFailure | internal service failure | Internal server error; please retry later or contact customer support |
| Unknown | unknown | Unknown cause |
| FaceDetectFailure | face detect failure | Face detection failed |
| VideoDownloadFailure | video download failure | Video download failed |
| VideoFormatInvalid | video format invalid | Invalid video format |
| FaceDetectNotPass | face detect not pass | Face detection did not pass |
| PhotoAuditNotPass | photo audit not pass | Review did not pass |
| NoFaceDetected | no face detected | No face detected |
| MultiFaceDetected | multi face detected | Multi-person detection failed |
| AuditFailed | audit failed | Review failed |
| ImageSizeInvalid | image size invalid | Image size too large or too small |
