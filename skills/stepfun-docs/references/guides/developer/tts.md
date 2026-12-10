# 音频合成

阶跃星辰为开发者提供了语音互动模型，开发者可以使用阶跃星辰的语音互动模型来完成音频生成、[音色复刻](../../api-reference/audio/create-voice.md)、[语音识别](../../api-reference/audio/transcriptions.md)的能力，帮助开发者可以在自己的应用中除了实现标准的大模型的理解能力，还可以实现语音交互。

## 快速开始

### 快速生成一段音频

复制如下代码，您可以快速生成一段音频文件。

```bash theme={"theme":{"light":"light-plus","dark":"dark-plus"}}
curl --location 'https://api.stepfun.com/v1/audio/speech' \
--header 'Content-Type: application/json' \
--header "Authorization: Bearer $STEP_API_KEY" \
--data '{
    "model":"step-tts-mini",
    "input":"智能阶跃，十倍每一个人的可能",
    "voice":"cixingnansheng"
}'\
--output "step.mp3"
```

## 场景与官方音色推荐

阶跃星辰为开发者提供了八大场景数十种官方推荐音色，您可以在这里试听不同的音色，并在 API 当中调用。
但我们强烈建议您通过 [音色复刻](../../api-reference/audio/create-voice.md) 的能力，定制您的专属音色。我们的 TTS 模型具备业界领先的复刻性能，且复刻音色可 0 成本支持全部情绪、风格控制。

### 1. 自然对话场景

自然对话场景需要音色自然松弛、真人感强，适配日常聊天节奏，带来真实的交流体验。我们的 TTS 还原的不只是字面内容，更是人在说话时的最真实状态——笑声、咂嘴、迟疑、结巴、重复与改口等真人级口语表现，还能根据语义脉络自主推演情绪与语气的微妙变化。

| 推荐模型 | 推荐音色 | Voice-id | 合成示例 |
| :- | :- | :- | :- |
| `stepaudio-3-tts` | 清隽女声 | qingjuannvsheng | [这个天气真的太差了，我哪儿都不想去了都。](https://platform.stepfun.com/docs/audio/natural-chat/qingjuannvsheng.wav) |
| `stepaudio-3-tts` | 轻熟女声 | qingshunvsheng | [我最近记性是真不行了，昨天想跟你说那个电影来着，就那个，主角是叫，叫什么来着，周星……哦不对不对，是沈腾，沈腾演的那个，哎呀真的是名字到嘴边了就是说不出来。](https://platform.stepfun.com/docs/audio/natural-chat/qingshunvsheng.wav) |
| `stepaudio-3-tts` | 甜润女声 | tianrunnvsheng | [我跟你说，那家咖啡店，就…地铁口出来右转，啊不对，左转。他那手冲真好喝。](https://platform.stepfun.com/docs/audio/natural-chat/tianrunnvsheng.wav) |
| `stepaudio-3-tts` | Lisa | Lisa | [Don’t wait up for me. I can head back on my own. It’s dark out, remember to get some rest early.](https://platform.stepfun.com/docs/audio/natural-chat/Lisa.wav) |
| `stepaudio-3-tts` | Nick | Nick | [Hey. Hey, look at me — you don't have to explain any of it tonight. We can talk tomorrow.](https://platform.stepfun.com/docs/audio/natural-chat/Nick.wav) |

### 2. 营销场景

营销场景需要音色具有感染力、说服力和亲和力，能够有效传递产品价值并激发购买欲望。我们的 TTS 特色在于能够给出饱满的情绪，给用户以信任感和专业度，让营销内容更具吸引力。

| 推荐模型 | 推荐音色 | Voice-id | 合成示例 |
| :- | :- | :- | :- |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 活力轻快 | livelybreezy-female | [我们的在线课程帮助数千人实现了职业突破，下一个成功的就是您！](https://static-openapi.stepfun.com/static/platform-docs/resource/1764227859773_6r0lga.wav) [精致的设计，贴心的细节，让每一件产品都成为您生活中的艺术品。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764227873237_xbptdq.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 正派青年 | zhengpaiqingnian | [限时优惠仅剩最后3天！现在购买即可享受买一送一超值福利，错过不再有！](https://static-openapi.stepfun.com/static/platform-docs/resource/1764227897199_sz9mse.wav) [想象一下，每天清晨被温暖的阳光唤醒，我们的智能窗帘为您开启美好的一天。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764227907908_w73z24.wav) |

### 3. 客服场景（电话催收等）

客服场景需要音色亲切、耐心、专业，能够有效安抚用户情绪并提供清晰解决方案。我们提供两种类型的客服音色，我们的 TTS音质突出、情绪饱满、真人感强，前四个推荐音色非常适合电话场景。

| 推荐模型 | 推荐音色 | Voice-id | 合成示例 |
| :- | :- | :- | :- |
| `stepaudio-2.5-tts` / `step-tts-2` | 爽快男声 | shuangkuainansheng | [【催收场景】您好，请问是张先生吗？这里是催债公司客服，关于您账户尾号1788的款项，想跟您做个温馨提醒，目前已经逾期5天了。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232419372_cjweb4.wav) [感谢您的来电，我是客服专员张明，工号2087，请问怎么称呼您？](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232431616_d45kct.wav) [关于您查询的账单问题，我这边可以看到具体明细，现在为您详细说明。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232439733_ucrkox.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` | 干练女声 | ganliannvsheng | [【催收场景】孙女士，这次逾期可能会对您的个人信用记录产生负面影响，我们希望能协助您避免这个问题。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232450294_e3wqt8.wav) [您好，欢迎致电客户服务中心，我是您的专属客服李静，很高兴为您服务。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232467535_p2pu4n.wav) [请您提供一下手机号码和身份证后四位，我来为您核实账户信息。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232485079_rarrcy.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` | 亲和女声 | qinhenvsheng | [【催收场景】如果目前全额还款有压力，我们可以先安排处理一部分，比如先还3万元，剩余部分我们再协商一个方案，您看可以吗？](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232648658_g46auz.wav) [听到您的情况我很关切，请相信我们会尽全力帮助您。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232658059_p1hw59.wav) [这个情况确实比较特殊，请允许我请示主管后给您回电解答。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232666804_uxi2nq.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` | 活力女声 | huolinvsheng | [【催收场景】“您说‘马上处理’具体是指今天下午几点前呢？我需要记录一个确切的时间点，以便后续为您跟进服务。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232752142_umr3gn.wav) [很高兴能为您解决问题，祝您有美好的一天，再见！](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232784129_7y8d7t.wav) [我们的服务时间是早8点到晚10点，欢迎再次来电。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232765549_zhtxfv.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 气质温婉 | elegantgentle-female | [您的满意是我们最大的追求，感谢您选择我们的服务。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232963968_2lpzrh.wav) [我完全理解您的情况，让我们一起来看看如何最好地解决这个问题。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764232975950_nb22zj.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 活力轻快 | livelybreezy-female | [您的满意是我们最大的追求，感谢您选择我们的服务。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233092953_7uj9hs.wav) [我完全理解您的情况，让我们一起来看看如何最好地解决这个问题。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233081037_2uelez.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 温柔男声 | wenrounansheng | [非常理解您的心情，我们会尽快为您解决这个问题。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233106756_zi400x.wav) [您的订单已经处理完成，预计明天下午就能送达，请您注意查收。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233116023_vvny08.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 经典女声 | jingdiannvsheng | [您的满意是我们最大的追求，感谢您选择我们的服务。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233202847_b14wof.wav) [我完全理解您的情况，让我们一起来看看如何最好地解决这个问题。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233185685_fx2jym.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 温柔熟女 | wenroushunv | [您的满意是我们最大的追求，感谢您选择我们的服务。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233217617_grbf54.wav) [我完全理解您的情况，让我们一起来看看如何最好地解决这个问题。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233227812_ca92c6.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 甜美女声 | tianmeinvsheng | [您的满意是我们最大的追求，感谢您选择我们的服务。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233448772_4id5xn.wav) [我完全理解您的情况，让我们一起来看看如何最好地解决这个问题。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233457923_qdn6vq.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 清纯少女 | qingchunshaonv | [您的满意是我们最大的追求，感谢您选择我们的服务。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233506642_dd78q1.wav) [我完全理解您的情况，让我们一起来看看如何最好地解决这个问题。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233498003_buc059.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 元气男声 | yuanqinansheng | [非常理解您的心情，我们会尽快为您解决这个问题。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233516928_rpphje.wav) [您的订单已经处理完成，预计明天下午就能送达，请您注意查收。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764233522624_r33ce3.wav) |

### 4. 有声书场景

有声书需要音色富有表现力、感染力，能够生动展现不同角色和情节氛围。我们的 TTS 特色在于细腻的情感表达和多变的语音风格，让听众沉浸于故事世界。

| 推荐模型 | 推荐音色 | Voice-id | 合成示例 |
| :- | :- | :- | :- |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 儒雅男士 | ruyananshi | [“老人的眼中闪烁着智慧的光芒，缓缓道出那个埋藏千年的秘密。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231706722_cerhao.wav) [“狂风呼啸，海浪拍打着船舷，水手们紧紧抓住缆绳，与命运抗争。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231727050_6znwwg.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 温柔女声 | wenrounvsheng | [“魔法森林中，精灵们跳着轻盈的舞蹈，星光为她们点亮前路。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231734698_puka7d.wav) [她轻轻抚摸着那本旧日记，泪水模糊了字迹，回忆如潮水般涌来。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231740416_syoeyy.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 温柔公子 | wenrougongzi | [“月光洒在古老的城堡上，远处传来狼群的嚎叫，令人不寒而栗。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231762453_68oj6b.wav) [“他深吸一口气，推开了那扇尘封已久的大门，命运的齿轮开始转动。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231771111_0r0h3f.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 磁性男声 | cixingnansheng | [月光洒在古老的城堡上，远处传来狼群的嚎叫，令人不寒而栗。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231784986_xvr1ij.wav) [“他深吸一口气，推开了那扇尘封已久的大门，命运的齿轮开始转动。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231791652_9d9uy1.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 元气少女 | yuanqishaonv | [“花园里的玫瑰在晨露中绽放，散发着淡淡的香气，宛如少女的脸颊。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231810865_xiz5jk.wav) [“她轻轻抚摸着那本旧日记，泪水模糊了字迹，回忆如潮水般涌来。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231820537_fz8979.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 正派青年 | zhengpaiqingnian | [“月光洒在古老的城堡上，远处传来狼群的嚎叫，令人不寒而栗。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231834824_31a18s.wav) [“他深吸一口气，推开了那扇尘封已久的大门，命运的齿轮开始转动。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231842616_3y3jsx.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 元气男声 | yuanqinansheng | [“老人的眼中闪烁着智慧的光芒，缓缓道出那个埋藏千年的秘密。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231882851_ha2oe6.wav) [“狂风呼啸，海浪拍打着船舷，水手们紧紧抓住缆绳，与命运抗争。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231889066_vty0d3.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 播音男声 | boyinnansheng | [“月光洒在古老的城堡上，远处传来狼群的嚎叫，令人不寒而栗。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231898586_yvqsfk.wav) [“他深吸一口气，推开了那扇尘封久的大门，命运的齿轮开始转动。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231903863_n0rq6k.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 深沉男音 | shenchennanyin | [“月光洒在古老的城堡上，远处传来狼群的嚎叫，令人不寒而栗。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231909638_diuypc.wav) [“他深吸一口气，推开了那扇尘封已久的大门，命运的齿轮开始转动。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764231916499_zk19wv.wav) |

### 5. 情感陪伴场景

情感陪伴需要音色温暖、柔和、富有同理心，能够给予用户心理慰藉和支持。我们的 TTS 特色在于细腻的音色温柔动听，情绪感染力强，可为您的用户营造出安全、舒适的交流氛围。

| 推荐模型 | 推荐音色 | Voice-id | 合成示例 |
| :- | :- | :- | :- |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 气质温婉 | elegantgentle-female | [“我在这里陪着你，无论快乐还是忧伤，我们都一起面对。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230170888_rpysp8.wav) [“你的坚强让我感动，但也要记得适时地让自己休息一下。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230185710_01rt1x.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 活力轻快 | livelybreezy-female | [“生活中总会有不如意的时候，但美好的事物永远值得期待。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230220618_qbsx4o.wav) [“说出来会好受一些，我永远是你忠实的听众和朋友。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230236362_tfyy2l.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 温柔男声 | wenrounansheng | [“今天过得怎么样？如果有什么心事，我很愿意倾听。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230277656_1jj8at.wav) [“每个人都会有感到迷茫的时候，这很正常，你并不孤单。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230256668_9lhgua.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 温柔公子 | wenrougongzi | [“深呼吸，放松心情，我相信你有能力面对任何挑战。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230295150_t7wi3h.wav) [“你的感受很重要，感谢你愿意与我分享内心的想法。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230307812_0gi9a8.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 经典女声 | jingdiannvsheng | [“我在这里陪着你，无论快乐还是忧伤，我们都一起面对。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230324896_hhowz6.wav) [“你的坚强让我感动，但也要记得适时地让自己休息一下。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230343351_k3vj3k.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 亲切女声 | qinqienvsheng | [早上好呀，今天天气真不错，适合出去走走。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230361427_d9rn3n.wav) [观众朋友们，大家好！欢迎收看今天的新闻播报。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764230377953_9uheoc.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 甜美女声 | tianmeinvsheng | [“生活中总会有不如意的时候，但美好的事物永远值得期待。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229581488_9bjx0x.wav) [“说出来会好受一些，我永远是你忠实的听众和朋友。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229591698_yk6d1a.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 磁性男声 | cixingnansheng | [“今天过得怎么样？如果有什么心事，我很愿意倾听。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229600823_8hr2u3.wav) [“每个人都会有感到迷茫的时候，这很正常，你并不孤单。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229613085_i8q5vt.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 元气少女 | yuanqishaonv | [“我在这里陪着你，无论快乐还是忧伤，我们都一起面对。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229624319_gy96i6.wav) [“你的坚强让我感动，但也要记得适时地让自己休息一下。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229636363_rl7puv.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 邻家姐姐 | linjiajiejie | [“生活中总会有不如意的时候，但美好的事物永远值得期待。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229893983_biv5nz.wav) [“说出来会好受一些，我永远是你忠实的听众和朋友。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229906559_3bkhy1.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 儒雅男士 | ruyananshi | [“今天过得怎么样？如果有什么心事，我很愿意倾听。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229965580_i9iwog.wav) [“每个人都会有感到迷茫的时候，这很正常，你并不孤单。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229990027_178cz8.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 深沉男音 | shenchennanyin | [“深呼吸，放松心情，我相信你有能力面对任何挑战。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229487791_a43xpe.wav) [“你的感受很重要，感谢你愿意与我分享内心的想法。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229478620_pgi8xr.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 温柔女声 | wenrounvsheng | [“我在这里陪着你，无论快乐还是忧伤，我们都一起面对。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229464183_kpaxa8.wav) [“你的坚强让我感动，但也要记得适时地让自己休息一下。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229454546_dxzd93.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 软萌女声 | ruanmengnvsheng | [“生活中总会有不如意的时候，但美好的事物永远值得期待。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229441268_p9xrn8.wav) [“说出来会好受一些，我永远是你忠实的听众和朋友。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229433217_mzc9eo.wav) |

### 6. 语音助手场景

语音助手需要音色清晰、自然、高效，能够准确理解并响应用户指令。我们的 TTS 特色在于韵律自然，情绪饱满，让您的语音助手既专业又亲切。

| 推荐模型 | 推荐音色 | Voice-id | 合成示例 |
| :- | :- | :- | :- |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 气质温婉 | elegantgentle-female | [“您要查询的航班信息已经找到，需要我为您详细说明吗？”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228832095_29ybp3.wav) [“已为您设置明天早上7点的闹钟，祝您晚安。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228840760_7lfeif.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 活力轻快 | livelybreezy-female | [正在搜索您需要的资料，找到3个相关结果，现在为您展示。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228850379_g5udri.wav) [今天北京天气晴朗，气温25度，适合外出活动。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228867575_iogyx5.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 清纯少女 | qingchunshaonv | [“您要查询的航班信息已经找到，需要我为您详细说明吗？”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228890474_009vob.wav) [“电量不足，建议连接充电器，以保持最佳使用体验。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228880711_uo1s1z.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 元气少女 | yuanqishaonv | [“新消息来自张经理：‘项目方案已通过，辛苦了！’”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228956977_jkgzvk.wav) [“正在搜索您需要的资料，找到3个相关结果，现在为您展示。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228942094_6cgojl.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 邻家姐姐 | linjiajiejie | [“您要查询的航班信息已经找到，需要我为您详细说明吗？”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228982358_2c8eqk.wav) [“电量不足，建议连接充电器，以保持最佳使用体验。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228972645_kzl33n.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 儒雅男士 | ruyananshi | [“已为您设置明天早上7点的闹钟，祝您晚安。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229029290_58c9et.wav) [“今天北京天气晴朗，气温25度，适合外出活动。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229015620_qu5naz.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 机灵少女 | jilingshaonv | [“新消息来自张经理：‘项目方案已通过，辛苦了！’”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229042857_sbtid3.wav) [“正在搜索您需要的资料，找到3个相关结果，现在为您展示。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229055562_gz7tjs.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 软萌女声 | ruanmengnvsheng | [“您要查询的航班信息已经找到，需要我为您详细说明吗？”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229191918_0u5rmk.wav) [“电量不足，建议连接充电器，以保持最佳使用体验。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229207559_ifljss.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 邻家妹妹 | linjiameimei | [“新消息来自张经理：‘项目方案已通过，辛苦了！’”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229220926_vubdhb.wav) [“正在搜索您需要的资料，找到3个相关结果，现在为您展示。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229230493_3vr4dl.wav) |
| `stepaudio-3-tts` / `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 知性姐姐 | zhixingjiejie | [“您要查询的航班信息已经找到，需要我为您详细说明吗？”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229251134_r2dv2t.wav) [“电量不足，建议连接充电器，以保持最佳使用体验。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764229242754_6j194i.wav) |

### 7. 视频配音场景

视频配音需要音色富有表现力、节奏感和画面感，能够与视频内容完美融合。我们的 TTS 特色在于精准的情绪表达和语音节奏控制，增强您视频的感染力。

| 推荐模型 | 推荐音色 | Voice-id | 合成示例 |
| :- | :- | :- | :- |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 邻家姐姐 | linjiajiejie | [“细腻的手工，精致的工艺，每一件作品都承载着匠人的心血与智慧。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228368225_q6vf14.wav) [“美食是文化的载体，味蕾的记忆，让我们开启这段舌尖上的旅程。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228358790_54hsjm.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 邻家妹妹 | linjiameimei | [“在这个快节奏的时代，偶尔慢下来，发现生活中被忽略的美好。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228406946_msnk7y.wav) [“爱与温暖，成长与蜕变，这是一个关于家庭和梦想的动人故事。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228422631_jv0wae.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 青年大学生 | qingniandaxuesheng | [最近在研究一个新课题，感觉超有挑战性，你要一起来研究吗？](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228453152_11xqp7.wav) [从12月1日起，全区将全面应用医保刷脸支付，这一举措将进一步提升医保服务的便捷性。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228437723_owq9wd.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 软萌女声 | ruanmengnvsheng | [“时尚不仅是外在的装扮，更是内心态度的表达和个性的宣言。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228469573_c9d14l.wav) [“在这个快节奏的时代，偶尔慢下来，发现生活中被忽略的美好。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228481762_npxp0m.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 优雅女声 | youyanvsheng | [“在这个快节奏的时代，偶尔慢下来，发现生活中被忽略的美好。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228538767_2lkmyq.wav) [“爱与温暖，成长与蜕变，这是一个关于家庭和梦想的动人故事。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228548744_a6t35v.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 冷艳御姐 | lengyanyujie | [“细腻的手工，精致的工艺，每一件作品都承载着匠人的心血与智慧。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228563074_mkfaxu.wav) [“美食是文化的载体，味蕾的记忆，让我们开启这段舌尖上的旅程。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228577493_12hmg5.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 知性姐姐 | zhixingjiejie | [“从概念到现实，这款产品的诞生经历了数百个日夜的精心打磨。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228598185_j5cgak.wav) [“穿越云海，俯瞰大地，这是只属于勇者的视觉盛宴和心灵震撼。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228588844_rylx9j.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 爽快姐姐 | shuangkuaijiejie | [这个项目我来负责，保证完成得漂漂亮亮！](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228610601_8ca7fa.wav) [从12月1日起，全区将全面应用医保刷脸支付，这一举措将进一步提升医保服务的便捷性。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228620326_6f4lyx.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 文静学姐 | wenjingxuejie | [这本书的见解很独特，值得一读。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228640932_1hg09k.wav) [近期有报道显示，出租车霸占公交车泊位的现象时有发生，这给乘客上下车带来了安全隐患。](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228632403_m8zdxc.wav) |

### 8. 教育与培训场景

教培场景需要音色清晰、准确、有启发性，能够有效传递知识并激发学习兴趣。我们的 TTS 特色在于能把握教师在不同情绪下的声音特点。

| 推荐模型 | 推荐音色 | Voice-id | 合成示例 |
| :- | :- | :- | :- |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 气质温婉 | elegantgentle-female | [“英语中的现在完成时表示过去发生但与现在有关联的动作或状态。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228058073_102wb4.wav) [“让我们一起朗读这首古诗，感受诗人笔下的明月和思乡之情。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228049743_8dc93a.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 温柔男声 | wenrounansheng | [“今天我们学习勾股定理：直角三角形的两条直角边的平方和等于斜边的平方。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228096723_naf04h.wav) [“请注意这个发音要点：舌尖要轻抵上齿龈，发出清晰的辅音。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228085782_awotak.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 活力轻快 | livelybreezy-female | [“光合作用是植物将光能转化为化学能的重要过程，让我们详细了解。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228115572_zfgvsz.wav) [“绘画时要注意透视原理，近大远小，让画面更有立体感。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228129774_s17gwn.wav) |
| `stepaudio-2.5-tts` / `step-tts-2` / `step-tts-mini` | 温柔熟女 | wenroushunv | [“英语中的现在完成时表示过去发生但与现在有关联的动作或状态。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228171350_vs3v5a.wav) [“让我们一起朗读这首古诗，感受诗人笔下的明月和思乡之情。”](https://static-openapi.stepfun.com/static/platform-docs/resource/1764228180145_lct34k.wav) |

## 官方音色清单

| **中文名** | **Voice ID** | **支持模型** | **推荐场景** |
| - | - | - | - |
| 轻熟女声 | qingshunvsheng | `stepaudio-3-tts` | 语音助手、客服与业务办理、视频配音、口播（解说、新闻）、自然对话 |
| 甜润女声 | tianrunnvsheng | `stepaudio-3-tts` | 语音助手、客服与业务办理、视频配音、自然对话 |
| 清隽女声 | qingjuannvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、客服与业务办理、视频配音、口播（解说、新闻）、自然对话 |
| 小跃 | xiaoyue | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、客服与业务办理、教育与培训、情感陪伴、视频配音、电台/播客 |
| 气质温婉 | elegantgentle-female | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini` | 客服与业务办理、口播（解说、新闻）、教育与培训、情感陪伴 |
| 活力轻快 | livelybreezy-female | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini` | 情感陪伴、教育与培训、营销 |
| 自信男声 | zixinnansheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2` | 有声书、情感陪伴、教育与培训、营销、语音助手 |
| 温柔熟女 | wenroushunv | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 客服与业务办理、口播（解说、新闻）、教育与培训、语音助手、自然对话 |
| 经典女声 | jingdiannvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 客服与业务办理、情感陪伴 |
| 甜美女声 | tianmeinvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 情感陪伴、客服与业务办理、语音助手 |
| 银河精灵 | yinhejingling | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-vivid` | 客服与业务办理、语音助手 |
| 清纯少女 | qingchunshaonv | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 客服与业务办理、语音助手 |
| 温和小宇 | dushexiaoyu | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-vivid` | 口播（解说、新闻）、情感陪伴、客服与业务办理、教育与培训 |
| 温柔男声 | wenrounansheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 口播（解说、新闻）、情感陪伴、客服与业务办理、教育与培训 |
| 温柔公子 | wenrougongzi | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 情感陪伴、有声书、视频配音、电台/播客 |
| 奶声团子 | naishengtuanzi | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、情感陪伴、有声书 |
| 文秀小哲 | wenxiuxiaozhe | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、有声书、视频配音、口播（解说、新闻） |
| 沉稳小砚 | chenwenxiaoyan | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、有声书 |
| 软萌仔仔 | ruanmengzaizai | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、有声书 |
| 朝气小多 | zhaoqixiaoduo | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、自然对话 |
| 播音男声 | boyinnansheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 有声书、口播（解说、新闻） |
| 机灵少女 | jilingshaonv | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 语音助手、口播（解说、新闻）、有声书 |
| 邻家妹妹 | linjiameimei | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 视频配音、口播（解说、新闻）、语音助手 |
| 软萌女声 | ruanmengnvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 情感陪伴、语音助手、视频配音、有声书 |
| 元气少女 | yuanqishaonv | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 情感陪伴、语音助手 |
| 冷艳御姐 | lengyanyujie | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 视频配音、有声书 |
| 亲切女声 | qinqienvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 口播（解说、新闻）、情感陪伴、语音助手、有声书 |
| 温柔女声 | wenrounvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 有声书、情感陪伴 |
| 优雅女声 | youyanvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 视频配音、有声书 |
| 磁性男声 | cixingnansheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 有声书、情感陪伴 |
| 正派青年 | zhengpaiqingnian | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 营销、有声书 |
| 青年大学生 | qingniandaxuesheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 口播（解说、新闻）、有声书 |
| 儒雅男士 | ruyananshi | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 情感陪伴、有声书、口播（解说、新闻） |
| 深沉男音 | shenchennanyin | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 情感陪伴、有声书 |
| 元气男声 | yuanqinansheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 有声书、口播（解说、新闻） |
| 知性姐姐 | zhixingjiejie | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 视频配音、口播（解说、新闻）、语音助手、有声书、情感陪伴 |
| 爽快姐姐 | shuangkuaijiejie | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 口播（解说、新闻）、语音助手 |
| 田菲菲 | tianfeifei | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 情感陪伴、有声书、视频配音 |
| 小鱼儿 | xiaoyuer | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 情感陪伴、有声书、视频配音 |
| 苏烬言 | sujinyan | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 视频配音、电台/播客 |
| 邻家姐姐 | linjiajiejie | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 口播（解说、新闻）、情感陪伴、语音助手、视频配音 |
| 文静学姐 | wenjingxuejie | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini`、`step-tts-vivid` | 口播（解说、新闻）、语音助手 |
| 爽快男声 | shuangkuainansheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-vivid` | 客服与业务办理、语音助手、口播（解说、新闻） |
| 活力女声 | huolinvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-vivid` | 客服与业务办理、语音助手 |
| 亲和女声 | qinhenvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-vivid` | 客服与业务办理、语音助手 |
| 干练女声 | ganliannvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-vivid` | 客服与业务办理、语音助手 |
| 小琪 | xiaoqi | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 口播（解说、新闻）、视频配音 |
| 沪上阿姐 | shanghaifemale | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 口播（解说、新闻）、视频配音 |
| 沪地阿哥 | shanghaimale | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 口播（解说、新闻）、视频配音 |
| Lisa | Lisa | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、有声书、视频配音、口播（解说、新闻）、自然对话 |
| Nick | Nick | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、有声书、视频配音、口播（解说、新闻）、自然对话 |
| Julian | velvet-youth | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、有声书、视频配音、口播（解说、新闻）、自然对话 |
| Jake | Jake | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、有声书、视频配音、口播（解说、新闻）、自然对话 |
| Dacey | Dacey | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、有声书、视频配音、口播（解说、新闻）、自然对话 |
| Eira | candid-girl | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、有声书、视频配音、口播（解说、新闻）、自然对话 |
| Jasper | noble-cast | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 语音助手、有声书、视频配音、口播（解说、新闻）、自然对话 |
| Rhys | vibrant-youth | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2` | 有声书、视频配音、语音助手 |
| Chloe | lively-girl | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2` | 有声书、视频配音、语音助手 |
| Owen | soft-spoken-gentleman | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2` | 情感陪伴、有声书 |
| Gideon | magnetic-voiced-male | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2` | 有声书、视频配音 |
| Zoe | energeticconfident-female | `stepaudio-3-tts`、`stepaudio-2.5-tts`、`step-tts-2`、`step-tts-mini` | 客服与业务办理、语音助手 |
| Clara | yingwennvsheng | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 有声书、视频配音、语音助手 |
| Elias | yingwennansheng | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 有声书、视频配音、语音助手 |
| Ethan | Ethan | `stepaudio-3-tts` | 有声书、视频配音、口播（解说、新闻） |
| Edward | Edward | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 纪录片配音、有声书 |
| Emily | Emily | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 纪录片配音、有声书 |
| Kaye | Kaye | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 纪录片配音、有声书 |
| Matthew | Matthew | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 纪录片配音、有声书 |
| Elowen | soft-girl | `stepaudio-3-tts`、`stepaudio-2.5-tts` | 有声书、电台/播客、自然对话 |
| Alfie | Alfie | `stepaudio-3-tts` | 语音助手、有声书、口播（解说、新闻） |

## 音色标签

音色标签支持语速演绎风格、情绪和语言三种选项；其中情绪类型的标签需要放置在 `voice_label.emotion` 字段中、语速演绎风格需放置在 `voice_label.style` 字段中。他们具体的支持情况如下表所示：

| **序号** | **标签名称** | **标签类型** | **step-tts-2支持情况** | **step-tts-mini 支持情况** |
| - | - | - | - | - |
| 1 | 高兴 | 情绪 | √ | √ |
| 2 | 非常高兴 | 情绪 | √ | √ |
| 3 | 悲伤 | 情绪 | √ | √ |
| 4 | 生气 | 情绪 | √ | √ |
| 5 | 非常生气 | 情绪 | √ | √ |
| 6 | 撒娇 | 情绪 | √ | √ |
| 7 | 慢速 | 语速风格 | √ | √ |
| 8 | 极慢 | 语速风格 | √ | √ |
| 9 | 快速 | 语速风格 | √ | √ |
| 10 | 极快 | 语速风格 | √ | √ |
| 11 | 恐惧 | 情绪 | √ | √ |
| 12 | 惊讶 | 情绪 | √ | √ |
| 13 | 兴奋 | 情绪 | √ | √ |
| 14 | 钦佩 | 情绪 | √ | √ |
| 15 | 困惑 | 情绪 | √ | √ |
| 16 | 冷漠 | 演绎风格 | √ | √ |
| 17 | 尴尬 | 演绎风格 | √ | √ |
| 18 | 沮丧 | 演绎风格 | √ | √ |
| 19 | 骄傲 | 演绎风格 | √ | |
| 20 | 温柔 | 演绎风格 | √ | |
| 21 | 甜美 | 演绎风格 | √ | |
| 22 | 豪爽 | 演绎风格 | √ | |
| 23 | 严肃 | 演绎风格 | √ | |
| 24 | 傲慢 | 演绎风格 | √ | |
| 25 | 老年 | 演绎风格 | √ | |
| 26 | 吼叫 | 演绎风格 | √ | |
| 27 | 阴阳怪气 | 演绎风格 | √ | |
| 28 | 磕巴 | 演绎风格 | √ | |

## 输出格式

阶跃星辰 TTS 模型 支持 wav、mp3、flac、opus 和 pcm 格式的音频输出，默认为 mp3格式，您可以根据自己的实际情况选择合适的音频格式进行使用。

## 输出语言

阶跃星辰 TTS 模型支持输出中文、英文，中英混合和日语音频。

## FAQ

**我是否拥有创造出来的音频？**

是的，您创造出来的音频归您所有。但建议在产品上向用户说明相关音频由 AI 生成，以便于用户感知相关音频为 AI 生成。

**如何调整生成的音频的音量?**

您可以在调用生成 API 时，传入 volume 参数，可选值为 0.1\~2.0 ，代表着将音量缩小至 10% \~ 增大至 200%（两倍音量）。

**如何调整生成的音频的语速**
您可以在调用生成 API 时，传入 speed 参数，可选值为 0.5-2 ，代表着将语速降速为之前的一半 \~ 提速至两倍。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
