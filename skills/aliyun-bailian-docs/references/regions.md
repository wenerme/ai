# 地域和服务部署范围

> 调用百炼前，根据数据存储位置和推理范围的要求确定地域与服务部署范围，再选择该地域的接入域名。





export function rkbCreateAskAIController(doc) {
  // Adapter for the current RKB native assistant. No messages are submitted.
  const win = doc.defaultView;
  const drafts = new WeakMap();
  const listeners = new Set();
  const resets = new Set();
  const iconListeners = new Set();
  let lastEntry, siteIcon = '';
  let observer, pending, available = false, opening = false;
  const visibleEntry = selector => Array.from(doc.querySelectorAll(selector))
    .find(node => !node.disabled && !node.hidden && node.getAttribute('aria-hidden') !== 'true' && node.getClientRects().length);
  const entry = () => visibleEntry('#navbar button.ai-assistant-button')
    || visibleEntry('#navbar button:is([aria-label="打开 AI 智能专员"], [aria-label="Open AI assistant"], [aria-label="Open AI agent"])');
  const panel = () => doc.querySelector('.ai-assistant-panel[data-open="true"]:not([aria-hidden="true"])');
  const readIcon = trigger => {
    const artwork = trigger?.querySelector('.ai-assistant-entry-icon, img, svg');
    if (artwork?.localName === 'img') return artwork.currentSrc || artwork.src;
    if (artwork?.localName !== 'svg') return '';
    // Render the native drawing as an isolated image. Its CSS variables and
    // currentColor are scoped to the navbar, so resolve paint before copying.
    const copy = artwork.cloneNode(true);
    const original = [artwork, ...artwork.querySelectorAll('*')];
    [copy, ...copy.querySelectorAll('*')].forEach((node, index) => {
      if (!node.style) return;
      const style = win.getComputedStyle(original[index]);
      for (const prop of ['color', 'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'fill-opacity', 'stroke-opacity', 'stop-color']) {
        node.style.setProperty(prop, style.getPropertyValue(prop));
      }
    });
    return 'data:image/svg+xml,' + encodeURIComponent(new win.XMLSerializer().serializeToString(copy));
  };
  const refresh = records => {
    const trigger = entry();
    const next = Boolean(trigger);
    if (next !== available) {
      available = next;
      listeners.forEach(fn => fn(available));
    }
    if (iconListeners.size && (trigger !== lastEntry || !Array.isArray(records) ||
      records.some(({target}) => trigger && (trigger.contains(target) || target.contains(trigger))))) {
      const source = readIcon(trigger);
      if (source !== siteIcon) {
        siteIcon = source;
        iconListeners.forEach(fn => fn(source));
      }
    }
    lastEntry = trigger;
  };
  const onImageLoad = event => {
    if (iconListeners.size && lastEntry?.contains(event.target)) refresh();
  };
  const pause = (ms, signal) => new Promise(resolve => {
    if (signal.aborted) { resolve(); return; }
    const finish = () => { win.clearTimeout(timer); signal.removeEventListener('abort', finish); resolve(); };
    const timer = win.setTimeout(finish, ms);
    signal.addEventListener('abort', finish, {once: true});
  });
  const draftFor = input => {
    if (!drafts.has(input)) {
      const draft = {value: null, writing: false, composing: false};
      input.addEventListener('input', () => { if (!draft.writing) { draft.value = null; resets.forEach(fn => fn()); } });
      // Native change may arrive on blur after an older edit. Input tracks the
      // actual edit; treating delayed change as a new edit revokes fresh drafts.
      input.addEventListener('compositionstart', () => { draft.composing = true; draft.value = null; });
      input.addEventListener('compositionend', () => { draft.composing = false; });
      drafts.set(input, draft);
    }
    return drafts.get(input);
  };
  return {
    subscribe(fn, reset = () => {}, onIcon) {
      if (!observer) {
        observer = new win.MutationObserver(refresh);
        observer.observe(doc.documentElement || doc.body, {childList: true, subtree: true, attributes: true,
          attributeFilter: ['disabled', 'hidden', 'aria-hidden', 'aria-label', 'class', 'style', 'src', 'srcset', 'data-theme', 'd', 'fill', 'stroke', 'viewBox']});
        win.addEventListener('resize', refresh);
        doc.addEventListener?.('load', onImageLoad, true);
      }
      refresh();
      listeners.add(fn);
      resets.add(reset);
      fn(available);
      if (onIcon) {
        if (!iconListeners.size) siteIcon = readIcon(lastEntry);
        iconListeners.add(onIcon);
        onIcon(siteIcon);
      }
      return () => {
        listeners.delete(fn);
        resets.delete(reset);
        iconListeners.delete(onIcon);
        if (!listeners.size) {
          observer.disconnect(); observer = null;
          lastEntry = null;
          siteIcon = '';
          win.removeEventListener('resize', refresh);
          doc.removeEventListener?.('load', onImageLoad, true);
          pending?.abort();
        }
      };
    },
    async fill(query, {replacePrevious = true, signal: callerSignal} = {}) {
      if (callerSignal?.aborted) return 'cancelled';
      resets.forEach(fn => fn());
      pending?.abort();
      const controller = new win.AbortController();
      const {signal} = controller;
      pending = controller;
      const abort = () => controller.abort();
      callerSignal?.addEventListener('abort', abort, {once: true});
      try {
        if (!panel() && !opening) {
          const trigger = entry();
          if (!trigger) return 'unavailable';
          opening = true;
          trigger.click();
        }
        let currentPanel, input;
        for (let attempt = 0; attempt < 50 && !signal.aborted; attempt += 1) {
          currentPanel = panel();
          input = currentPanel?.querySelector('form.ai-assistant-input textarea');
          if (input) break;
          await pause(50, signal);
        }
        if (signal.aborted) return 'cancelled';
        if (!input) return 'unavailable';
        if (input.disabled || input.readOnly) return 'busy';
        const draft = draftFor(input);
        if (draft.composing || currentPanel.querySelector('.ai-assistant-image-preview-item')) {
          input.focus(); return 'draft';
        }
        if (input.value === query) { input.focus(); return 'filled'; }
        const ownsDraft = draft.value !== null && input.value === draft.value;
        if (input.value.trim() && !(replacePrevious && ownsDraft)) {
          input.focus(); return 'draft';
        }
        const setter = Object.getOwnPropertyDescriptor(win.HTMLTextAreaElement.prototype, 'value')?.set;
        if (!setter) return 'failed';
        draft.writing = true;
        try {
          setter.call(input, query);
          input.dispatchEvent(new win.Event('input', {bubbles: true}));
          draft.value = query;
        } finally { draft.writing = false; }
        // Wait for React's controlled input to commit. Never click Send or submit a form.
        await pause(0, signal);
        if (signal.aborted) return 'cancelled';
        if (panel() !== currentPanel || !input.isConnected || input.value !== query) {
          draft.value = null; return 'failed';
        }
        if (!input.disabled) input.focus();
        return 'filled';
      } catch {
        return signal.aborted ? 'cancelled' : 'failed';
      } finally {
        callerSignal?.removeEventListener('abort', abort);
        if (pending === controller) { pending = null; opening = false; }
      }
    }
  };
}

export function RkbAskAI({question, questions, label = '询问 AI 助手', icon, layout = 'list', replacePrevious = true, messages = {}}) {
  const [available, setAvailable] = useState(false);
  const [siteIcon, setSiteIcon] = useState('');
  const [status, setStatus] = useState('');
  const [working, setWorking] = useState(false);
  const adapter = useRef(null);
  const request = useRef(null);
  useEffect(() => {
    const key = Symbol.for('rkb.ask-ai.controller.v5');
    if (!window[key]) window[key] = rkbCreateAskAIController(document);
    adapter.current = window[key];
    const unsubscribe = adapter.current.subscribe(setAvailable, () => setStatus(''), icon === 'site' ? setSiteIcon : undefined);
    return () => { request.current?.abort(); unsubscribe(); };
  }, [icon]);
  const items = question ? [question] : questions || [];
  const single = items.length === 1;
  const labels = {
    filled: '',
    draft: '助手中已有待发送的内容或附件，请先处理后再选择问题。',
    busy: '助手正在回答，请结束后再选择问题。',
    unavailable: '助手暂未就绪，请稍后重试。',
    failed: '暂时无法带入问题，请在助手中输入。',
    ...messages
  };
  const choose = async value => {
    request.current?.abort();
    const current = new AbortController();
    request.current = current;
    setWorking(true); setStatus('');
    const result = await adapter.current.fill(value, {replacePrevious, signal: current.signal});
    if (current.signal.aborted || request.current !== current) return;
    setWorking(false); setStatus(result === 'cancelled' ? '' : labels[result]?.trim() || '');
  };
  if (!available || !items.length) return null;
  const source = icon === 'site' ? siteIcon : icon;
  const badge = (
    <span className="rkb-ask-ai-label">
      {icon === undefined
        ? <img className="rkb-ask-ai-icon rkb-ask-ai-robot" src="https://g-adoc.alcasset.com/web-widget/fab-logo/__preset__/logo-robot-20261027.svg" width="24" height="24" alt="" aria-hidden="true" />
        : source && <img className="rkb-ask-ai-icon" src={source} width="20" height="20" alt="" aria-hidden="true" />}
      {label}
    </span>
  );
  return (
    <div className={`rkb-ask-ai ${single ? 'rkb-ask-ai-single' : 'rkb-ask-ai-group'}`} data-layout={layout}>
      {!single && <div className="rkb-ask-ai-header">{badge}</div>}
      <div className="rkb-ask-ai-questions" role="group" aria-label={label} aria-busy={working}>
        {items.map(value => <button className="rkb-ask-ai-question" type="button" tabIndex={-1} key={value} onClick={() => choose(value)}>
          {single && badge}<span className="rkb-ask-ai-text">{value}</span>
          <svg className="rkb-ask-ai-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
        </button>)}
      </div>
      <div className="rkb-ask-ai-status" role="status" aria-live="polite">{status}</div>
    </div>
  );
}

<div className="help-center-hidden">
  <RkbAskAI icon="site" question={"调用文本、图像、语音等不同类型模型时，Base URL 和接口路径该如何选择？"} />
</div>

## 地域和服务部署范围的区别 <span id="h2-region-overview" /> <span id="地域概述" />

地域决定<strong>接入点和数据存储位置</strong>，就近选择可降低延迟。

- 服务部署范围：决定<strong>推理执行位置</strong>，有数据合规需求选择特定地理边界的部署范围，无合规需求选择全球部署范围（推理资源池更大）；
- 接入域名：影响<strong>并发上限、超时等服务保障</strong>，各地域具有独立的接入域名。

一次完整的模型调用流程如下：

1. 应用经接入域名将请求发送到所选<strong>地域</strong>，请求数据存于该地域；
2. 接入地域将请求转发至<strong>服务部署范围</strong>内的推理节点完成计算（传输全程加密）；
3. 推理结果回到接入地域存储，再响应给应用（用户静态数据始终存于所选地域）。

<img src="https://help-static-aliyun-doc.aliyuncs.com/assets/img/zh-CN/9377607871/CAEQchiBgICkyp3I_hkiIGFjZmY5ZThjZWM2MzRkMmJhNTk5NWVmYTkwMWY3ZGI07466796_20260515102254.505.svg" alt="image" />

## 选择地域和服务部署范围 <span id="h2_recommend" />

不同地域支持不同的服务部署范围，百炼将在所选范围内进行推理调度。例如美国（弗吉尼亚）支持全球和美国，德国（法兰克福）支持全球和欧盟等。各地域支持的服务部署范围和接入方式，请参见[华北2（北京）](https://help.aliyun.com/zh/model-studio/beijing-access-information)、[新加坡](https://help.aliyun.com/zh/model-studio/singapore-regional-access-information)、[美国（弗吉尼亚）](https://help.aliyun.com/zh/model-studio/usa-virginia-global)、[德国（法兰克福）](https://help.aliyun.com/zh/model-studio/germany-frankfurt-global)、[日本（东京）](https://help.aliyun.com/zh/model-studio/japan-tokyo-global)、[中国香港](https://help.aliyun.com/zh/model-studio/hong-kong-china-global)。

## 选择接入域名 <span id="39f66b0187bsx" />

百炼为模型推理 API 提供业务空间专属、DashScope 和试用三种接入域名，适用于从试用体验到企业级生产的不同场景。推荐使用<strong>业务空间专属域名</strong>，各域名的核心差异如下：

<Table style={{ tableLayout: "fixed" }}>
  <colgroup>
    <col style={{ width: "12.49%" }} />

    <col style={{ width: "33.81%" }} />

    <col style={{ width: "28.86%" }} />

    <col style={{ width: "24.84%" }} />
  </colgroup>

  <thead>
    <tr>
      <th>
        <strong>对比项</strong>
      </th>

      <th>
        <strong>业务空间专属域名（推荐）</strong>
      </th>

      <th>
        <strong>DashScope 域名（现有域名）</strong>
      </th>

      <th>
        <strong>试用域名</strong>
      </th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>
        <strong>域名格式</strong>
      </td>

      <td>
        `{WorkspaceId}.{region}.maas.aliyuncs.com`
      </td>

      <td>
        `dashscope.aliyuncs.com`

        > 以华北2（北京）地域为例
      </td>

      <td>
        `trial.{region}.maas.aliyuncs.com`
      </td>
    </tr>

    <tr>
      <td>
        <strong>适用场景</strong>
      </td>

      <td>
        推荐在生产环境中使用，具备更高并发承载能力与网络隔离性，保障大流量场景下的稳定、低延迟访问体验。
      </td>

      <td>
        存量业务兼容，建议[迁移至业务空间专属域名](/zh/model-studio/regions#h2_migrate_domain)。DashScope 域名（dashscope.aliyuncs.com）自2026年9月30日起不再支持新特性。
      </td>

      <td>
        快速体验、功能验证，不建议用于生产环境。
      </td>
    </tr>

    <tr>
      <td>
        <strong>鉴权方式</strong>
      </td>

      <td>
        仅访问当前业务空间
      </td>

      <td>
        可访问所有业务空间
      </td>

      <td>
        可访问所有业务空间
      </td>
    </tr>

    <tr>
      <td>
        <strong>限流额度</strong>
      </td>

      <td>
        RPM、TPM 按模型区分，主账号维度合并计算
      </td>

      <td>
        RPM、TPM 按模型区分，主账号维度合并计算
      </td>

      <td>
        RPM 为1000（主账号维度），TPM 按模型区分
      </td>
    </tr>

    <tr>
      <td>
        <strong>请求超时</strong>
      </td>

      <td>
        3600 秒
      </td>

      <td>
        600 秒
      </td>

      <td>
        600 秒
      </td>
    </tr>

    <tr>
      <td>
        <strong>协议支持</strong>
      </td>

      <td>
        HTTP、SSE、WebSocket、WebRTC、AOQ（AI over QUIC）
      </td>

      <td>
        HTTP、SSE、WebSocket
      </td>

      <td>
        HTTP、SSE
      </td>
    </tr>

    <tr>
      <td>
        <strong>SLA</strong>
      </td>

      <td>
        99.9%
      </td>

      <td>
        99.9%
      </td>

      <td>
        不提供
      </td>
    </tr>
  </tbody>
</Table>

## 各地域接入信息 <span id="h2_cc92e61c" />

每个地域有独立的接入域名、API Key 和模型列表，<strong>不能跨地域混用</strong>。

| 地域       | 地域ID             | 业务空间专属域名                                         | DashScope 域名                         | 试用域名                                     | API Key 入口                                                                          | 模型列表                                                                   |
| -------- | ---------------- | ------------------------------------------------ | ------------------------------------ | ---------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 华北2（北京）  | `cn-beijing`     | `{WorkspaceId}.cn-beijing.maas.aliyuncs.com`     | `dashscope.aliyuncs.com`             | `trial.cn-beijing.maas.aliyuncs.com`     | [API Key](https://bailian.console.aliyun.com/cn-beijing/model/settings/api-key)     | [可用模型](https://bailian.console.aliyun.com/cn-beijing/model/market)     |
| 新加坡      | `ap-southeast-1` | `{WorkspaceId}.ap-southeast-1.maas.aliyuncs.com` | `dashscope-intl.aliyuncs.com`        | `trial.ap-southeast-1.maas.aliyuncs.com` | [API Key](https://bailian.console.aliyun.com/ap-southeast-1/model/settings/api-key) | [可用模型](https://bailian.console.aliyun.com/ap-southeast-1/model/market) |
| 德国（法兰克福） | `eu-central-1`   | `{WorkspaceId}.eu-central-1.maas.aliyuncs.com`   | 不支持                                  | 暂不支持                                     | [API Key](https://bailian.console.aliyun.com/eu-central-1/model/settings/api-key)   | [可用模型](https://bailian.console.aliyun.com/eu-central-1/model/market)   |
| 日本（东京）   | `ap-northeast-1` | `{WorkspaceId}.ap-northeast-1.maas.aliyuncs.com` | 不支持                                  | 暂不支持                                     | [API Key](https://bailian.console.aliyun.com/ap-northeast-1/model/settings/api-key) | [可用模型](https://bailian.console.aliyun.com/ap-northeast-1/model/market) |
| 中国香港     | `cn-hongkong`    | `{WorkspaceId}.cn-hongkong.maas.aliyuncs.com`    | `cn-hongkong.dashscope.aliyuncs.com` | `trial.cn-hongkong.maas.aliyuncs.com`    | [API Key](https://bailian.console.aliyun.com/cn-hongkong/model/settings/api-key)    | [可用模型](https://bailian.console.aliyun.com/cn-hongkong/model/market)    |
| 美国（弗吉尼亚） | `us-east-1`      | `{WorkspaceId}.us-east-1.maas.aliyuncs.com`      | `dashscope-us.aliyuncs.com`          | 暂不支持                                     | [API Key](https://bailian.console.aliyun.com/us-east-1/model/settings/api-key)      | [可用模型](https://bailian.console.aliyun.com/us-east-1/model/market)      |

- <strong>新加坡、德国（法兰克福）、日本（东京）、中国香港、美国（弗吉尼亚）</strong>地域通过<strong>业务空间（Workspace）</strong>区分服务部署范围，开始调用前需前往业务空间管理页面创建业务空间并选择服务部署范围：[新加坡](https://bailian.console.aliyun.com/ap-southeast-1/settings/workspace)（国际/全球）、[德国（法兰克福）](https://bailian.console.aliyun.com/eu-central-1/settings/workspace)（全球/欧盟）、[日本（东京）](https://bailian.console.aliyun.com/ap-northeast-1/settings/workspace)（全球/日本）、[中国香港](https://bailian.console.aliyun.com/cn-hongkong/settings/workspace)（全球/中国香港）、[美国（弗吉尼亚）](https://bailian.console.aliyun.com/us-east-1/settings/workspace)（全球/美国）。

<Note>
  美国（弗吉尼亚）地域的部署模式已升级。如果正在使用带 `-us` 后缀的模型，请尽快完成切换升级，详情请参见[升级公告](https://www.aliyun.com/notice/118646)。
</Note>

## 迁移至业务空间专属域名 <span id="h2_migrate_domain" />

从 DashScope 域名或试用域名迁移到业务空间专属域名只需两步，无需修改业务逻辑代码：

1. <strong>获取业务空间专属域名</strong>：

   - 方式一：在[API Key 创建](https://bailian.console.aliyun.com/cn-beijing/model/settings/api-key)后的弹窗中，复制 <strong>API Host</strong> 。
   - 方式二：在[业务空间管理](https://bailian.console.aliyun.com/cn-beijing/settings/workspace)页面，复制 <strong>API Host</strong> 列的内容。
2. <strong>替换 Base URL 中的域名</strong>：将原域名替换为业务空间专属域名。以华北2（北京）地域为例，`llm-xxx` 为业务空间 ID：

   - OpenAI 兼容接口：从 `https://dashscope.aliyuncs.com/compatible-mode/v1` 替换为 `https://llm-xxx.cn-beijing.maas.aliyuncs.com/compatible-mode/v1`
   - DashScope 接口：从 `https://dashscope.aliyuncs.com/api/v1` 替换为 `https://llm-xxx.cn-beijing.maas.aliyuncs.com/api/v1`
   - Anthropic 兼容接口：从 `https://dashscope.aliyuncs.com/apps/anthropic` 替换为 `https://llm-xxx.cn-beijing.maas.aliyuncs.com/apps/anthropic`

## 各地域功能支持 <span id="h2_acc79c7f" />

| 功能       | 华北2（北京） | 新加坡 | 美国（弗吉尼亚） | 中国香港 | 德国（法兰克福） | 日本（东京） |
| -------- | ------- | --- | -------- | ---- | -------- | ------ |
| 实时推理     | 支持      | 支持  | 支持       | 支持   | 支持       | 支持     |
| 批量推理     | 支持      | 支持  | 不支持      | 不支持  | 不支持      | 不支持    |
| 模型体验     | 支持      | 支持  | 支持       | 支持   | 支持       | 支持     |
| 模型监控（普通） | 支持      | 支持  | 支持       | 支持   | 支持       | 支持     |
| 模型监控（高级） | 支持      | 支持  | 支持       | 不支持  | 不支持      | 不支持    |
| 模型告警     | 支持      | 支持  | 不支持      | 不支持  | 不支持      | 不支持    |
| 传输安全     | 支持      | 支持  | 支持       | 支持   | 支持       | 支持     |
| 权限管理     | 支持      | 支持  | 支持       | 支持   | 支持       | 支持     |
| 模型调优     | 支持      | 支持  | 不支持      | 不支持  | 不支持      | 不支持    |
| 应用开发     | 支持      | 不支持 | 不支持      | 不支持  | 不支持      | 不支持    |

<Note>
  新加坡全球部署模式不支持批量推理、传输安全和模型调优。
</Note>

模型调优在新加坡地域目前仅支持 SFT 微调（高效训练与全参训练）；DPO、CPT、RL、OPD 训练方式、数据集挂载与模型压缩仅华北2（北京）地域可用。

## 相关文档 <span id="h2_2caf88e3" />

- [通义千问 API 参考](qwen-api-reference.md)
- [选择模型](https://help.aliyun.com/zh/model-studio/models) — 各地域模型及上下文长度
- [模型调用计费](model-pricing.md) — 各地域价格
- [限流](rate-limit.md)— RPM、TPM 限制
- [获取与配置 API Key](get-api-key.md) — 创建和管理 Key
- [Base URL总览](https://help.aliyun.com/zh/model-studio/base-url) — 模型服务调用地址
- [Realtime API 协议选型](https://help.aliyun.com/zh/model-studio/realtime-api-overview#rtov-protocol-selection)
